'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');

// Use the same router and catalogue that produce the interactive pages.
// Data is committed so Pages can deploy with its existing empty build command.
async function main() {
  const origin = 'https://podlookup.co.uk/';
  const output = 'data/route-pages.json';
  const sitemap = new JSDOM(fs.readFileSync('sitemap.xml', 'utf8'), { contentType: 'application/xml' });
  const paths = [...sitemap.window.document.querySelectorAll('loc')]
    .map(el => new URL(el.textContent).searchParams.get('p')).filter(Boolean).sort();
  sitemap.window.close();
  // Legal, disclosure and B2B pages are crawlable routes linked from the footer but
  // deliberately kept out of sitemap.xml; they still get full server-rendered pages.
  const extraPaths = ['affiliate-disclosure', 'b2b-widget', 'privacy', 'terms'];
  paths.push(...extraPaths.filter(extra => !paths.includes(extra)));
  paths.sort();

  const dom = new JSDOM(fs.readFileSync('index.html', 'utf8'), {
    url: origin,
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse(window) { window.scrollTo = () => {}; }
  });
  const { window } = dom;
  const { document } = window;
  await new Promise(resolve => window.addEventListener('load', resolve, { once: true }));

  // Keep full-catalogue diagnostics in every build check, off the visitor's startup path.
  assert.deepEqual(Array.from(window.__geoAudit.errors), [], 'Entity integrity audit');
  assert.deepEqual(Array.from(window.__masterDatasetAuditResult.errors), [], 'Catalogue integrity audit');

  function staticBody(view, path) {
    const copy = view.cloneNode(true);
    copy.querySelectorAll('script, style, iframe, object, embed, form, select, button, input, textarea, label, #podFinderResult')
      .forEach(node => node.remove());
    for (const node of copy.querySelectorAll('*')) {
      for (const attr of [...node.attributes]) {
        if (attr.name.startsWith('on') || attr.name === 'srcdoc') node.removeAttribute(attr.name);
      }
      if (node.hasAttribute('href')) {
        const url = new URL(node.getAttribute('href'), origin);
        if (!['https:', 'http:'].includes(url.protocol)) node.removeAttribute('href');
      }
    }
    assert.equal(copy.querySelectorAll('h1').length, 1, path);
    assert(copy.querySelectorAll('h2').length >= 2, path);
    assert(copy.textContent.trim().length > 300, path);
    return copy.innerHTML;
  }

  // Structured data exactly as the client writes it after rendering the route, stored
  // so functions/index.js can serve the same nodes before any JavaScript runs.
  const schemaIds = ['product-schema', 'faq-schema', 'site-schema', 'geo-schema'];
  function isEmptyLd(value) {
    if (Array.isArray(value)) return value.length === 0 || value.every(isEmptyLd);
    if (value && typeof value === 'object') return Object.keys(value).length === 0;
    return false;
  }
  function hasInvalidProduct(value) {
    if (Array.isArray(value)) return value.some(hasInvalidProduct);
    if (!value || typeof value !== 'object') return false;
    const types = [].concat(value['@type'] || []);
    if (types.includes('Product') && !(value.offers || value.review || value.aggregateRating)) return true;
    return Object.values(value).some(hasInvalidProduct);
  }
  function routeSchemas(path) {
    const out = {};
    for (const id of schemaIds) {
      const el = document.getElementById(id);
      assert(el, 'Missing #' + id);
      const value = JSON.parse(el.textContent);
      assert(!isEmptyLd(value), 'Empty JSON-LD #' + id + ' on ' + path);
      assert(!hasInvalidProduct(value), 'Product JSON-LD without offers/review/aggregateRating in #' + id + ' on ' + path);
      out[id] = value;
    }
    return out;
  }
  function routeOgImage() {
    const el = document.head.querySelector('meta[property="og:image"]');
    return el ? el.getAttribute('content') : '';
  }

  function render(path) {
    window.history.replaceState(null, '', '?p=' + path);
    window.dispatchEvent(new window.PopStateEvent('popstate'));
    const view = document.querySelector('#geoView');
    const heading = view.querySelector('h1')?.textContent.trim();
    const description = document.querySelector('meta[name="description"]').content;
    const intro = (view.querySelector('.geo-answer p') || view.querySelector('article p'))?.textContent.trim() || description;
    const canonical = document.querySelector('link[rel="canonical"]')?.href;
    assert(heading && document.title && description && intro && !view.hidden, 'Incomplete route ' + path);
    const page = { title: document.title, description, heading, intro };
    // The not-found view is intentionally short; only real routes get a full body.
    if (path !== 'unlisted-reference-route') page.bodyHtml = staticBody(view, path);
    const ogImage = routeOgImage();
    if (ogImage) page.ogImage = ogImage;
    page.schema = routeSchemas(path);
    return { canonical, page };
  }

  const home = { ogImage: routeOgImage(), schema: routeSchemas('/') };
  assert(home.ogImage, 'Homepage og:image missing');
  const pages = {};
  const families = new Set();
  for (const path of paths) {
    const { canonical, page } = render(path);
    assert.equal(canonical, origin + '?p=' + path, path);
    pages[path] = page;
    if (path.startsWith('devices/')) {
      const row = [...document.querySelectorAll('#geoView tr')].find(tr => tr.cells[0]?.textContent === 'Device family');
      const family = row?.cells[1]?.textContent.trim();
      assert(family, 'Missing device family on ' + path);
      families.add(path.split('/')[1] + '/' + family.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
    }
  }
  const aliases = {};
  for (const family of [...families].sort()) {
    for (const section of ['devices/', 'compatibility/']) {
      const alias = section + family;
      if (Object.hasOwn(pages, alias)) continue;
      const target = new URL(render(alias).canonical).searchParams.get('p');
      assert(Object.hasOwn(pages, target), 'Missing canonical target for ' + alias);
      aliases[alias] = target;
    }
  }
  const missing = render('unlisted-reference-route');
  assert.equal(missing.canonical, undefined);
  assert.match(document.querySelector('meta[name="robots"]').content, /noindex/);
  window.close();
  const json = JSON.stringify({ pages, aliases, missing: missing.page, home }, null, 2) + '\n';
  if (process.argv.includes('--check')) {
    assert.equal(fs.readFileSync(output, 'utf8'), json, 'Regenerate route pages with npm run generate:routes');
  } else {
    fs.mkdirSync('data', { recursive: true });
    fs.writeFileSync(output, json);
  }
  console.log(paths.length + ' reference pages and ' + Object.keys(aliases).length + ' legacy aliases verified.');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
