import catalogue from '../data/route-pages.json';
import analyticsConfig from '../data/analytics.json';

const origin = 'https://podlookup.co.uk/';
const canonicalHost = 'podlookup.co.uk';
// Only these exact hosts are redirected. Preview hosts such as
// <hash>.podlookup.pages.dev or <branch>.podlookup.pages.dev are left alone.
const redirectHosts = new Set(['www.podlookup.co.uk', 'podlookup.pages.dev']);
const escapeHtml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
// JSON-LD inside a <script> element: keep "<" from ending the element early.
const jsonLd = value => JSON.stringify(value).replaceAll('<', '\\u003c');
const schemaIds = ['product-schema', 'faq-schema', 'site-schema', 'geo-schema'];

// /?p=about/ -> /?p=about, keeping any other query parameters in place.
function stripTrailingRouteSlash(target) {
  const raw = target.searchParams.getAll('p').pop();
  if (!raw || !/\/$/.test(raw)) return;
  const values = target.searchParams.getAll('p');
  values[values.length - 1] = raw.replace(/\/+$/, '');
  const others = [...target.searchParams.entries()].filter(([name]) => name !== 'p');
  target.search = '';
  for (const [name, value] of others) target.searchParams.append(name, value);
  for (const value of values) target.searchParams.append('p', value);
}

function permanentRedirect(location) {
  return new Response(null, {
    status: 301,
    headers: { Location: location, 'Cache-Control': 'public, max-age=0, must-revalidate' }
  });
}

function openGraphTags(title, description, url, image) {
  const tags = [
    '<meta property="og:title" content="' + escapeHtml(title) + '">',
    '<meta property="og:description" content="' + escapeHtml(description) + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:url" content="' + escapeHtml(url) + '">'
  ];
  if (image) tags.push('<meta property="og:image" content="' + escapeHtml(image) + '">');
  return tags.join('');
}

function schemaTags(schema) {
  return schemaIds.filter(id => schema && schema[id])
    .map(id => '<script type="application/ld+json" id="' + id + '">' + jsonLd(schema[id]) + '<\/script>')
    .join('');
}

// Replace the four JSON-LD blocks in place so their ids and positions stay the same.
function replaceSchemas(rewriter, schema) {
  if (!schema) return rewriter;
  for (const id of schemaIds) {
    if (!schema[id]) continue;
    rewriter = rewriter.on('script[type="application/ld+json"]#' + id, {
      element(el) { el.setInnerContent(jsonLd(schema[id]), { html: true }); }
    });
  }
  return rewriter;
}

// Analytics config hook (data/analytics.json). Returns '' unless analytics is
// explicitly enabled and the selected provider has a real token/ID, so the
// default configuration loads no third-party script and sends no tracking request.
function analyticsTag(config) {
  if (!config || config.enabled !== true) return '';
  const real = value => typeof value === 'string' && /^[A-Za-z0-9_-]{4,64}$/.test(value) && !/PLACEHOLDER/i.test(value);
  if (config.provider === 'cloudflare' && real(config.cloudflareWebAnalyticsToken)) {
    const beacon = JSON.stringify({ token: config.cloudflareWebAnalyticsToken }).replaceAll('<', '\\u003c');
    return '<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'' + beacon + '\'></script>';
  }
  if (config.provider === 'ga4' && real(config.ga4MeasurementId) && /^G-[A-Z0-9]+$/.test(config.ga4MeasurementId)) {
    const id = config.ga4MeasurementId;
    return '<script async src="https://www.googletagmanager.com/gtag/js?id=' + id + '"></script>'
      + '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag(\'js\',new Date());gtag(\'config\',\'' + id + '\');</script>';
  }
  return '';
}

function withAnalytics(response, tag) {
  if (!tag || !response.headers.get('content-type')?.includes('text/html')) return response;
  const headers = new Headers(response.headers);
  for (const header of ['etag', 'content-length']) headers.delete(header);
  return new HTMLRewriter()
    .on('head', { element(el) { el.append(tag, { html: true }); } })
    .transform(new Response(response.body, { status: response.status, statusText: response.statusText, headers }));
}

export async function onRequest({ request, env, next }) {
  const analytics = analyticsTag(analyticsConfig);
  const url = new URL(request.url);
  const isRead = ['GET', 'HEAD'].includes(request.method);

  if (isRead && redirectHosts.has(url.hostname)) {
    // Canonicalise the host and, in the same hop, drop a trailing slash from ?p=.
    const target = new URL(url.href);
    target.protocol = 'https:';
    target.hostname = canonicalHost;
    target.port = '';
    stripTrailingRouteSlash(target);
    return permanentRedirect('https://' + canonicalHost + target.pathname + target.search);
  }

  // Match the browser router, including its last-value rule for duplicate p keys.
  const raw = url.searchParams.getAll('p').pop();

  // Canonical query form: /?p=about/ -> /?p=about (other parameters preserved).
  if (isRead && raw && /\/$/.test(raw)) {
    const target = new URL(url.href);
    stripTrailingRouteSlash(target);
    // Relative Location keeps the visitor on the host they used (apex or a preview host).
    return permanentRedirect(target.pathname + target.search);

  }

  if (!raw || !isRead) return analytics ? withAnalytics(await next(), analytics) : next();
  const path = raw.split('/').filter(Boolean).join('/');
  const key = Object.hasOwn(catalogue.aliases, path) ? catalogue.aliases[path] : path;
  const found = Object.hasOwn(catalogue.pages, key);
  const page = found ? catalogue.pages[key] : catalogue.missing;
  const canonical = found ? origin + '?p=' + key : '';

  // Always read the complete shared document. Its ETag and byte ranges describe
  // a different representation from the HTML returned for this particular URL.
  const asset = await env.ASSETS.fetch(new URL('/', url).href);
  if (!asset.ok || !asset.headers.get('content-type')?.includes('text/html')) return asset;
  const headers = new Headers(asset.headers);
  for (const header of ['etag', 'last-modified', 'content-length', 'accept-ranges', 'content-range']) headers.delete(header);
  headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  if (!found) headers.set('X-Robots-Tag', 'noindex, follow');
  const init = { status: found ? 200 : 404, headers };
  if (request.method === 'HEAD') return new Response(null, init);

  const ogImage = found ? (page.ogImage || catalogue.home.ogImage) : '';
  const extraHead = found
    ? openGraphTags(page.title, page.description, canonical, ogImage)
    : '<meta name="robots" content="noindex, follow">' +
      '<meta property="og:title" content="' + escapeHtml(page.title) + '">' +
      '<meta property="og:description" content="' + escapeHtml(page.description) + '">';
  const introduction = '<section class="section geo"><div class="wrap"><h1>' + escapeHtml(page.heading) +
    '</h1><p>' + escapeHtml(page.intro) + '</p><a data-geo-back href="/">PodLookup home</a></div></section>';

  let rewriter = new HTMLRewriter()
    .on('head > title', { element(el) { el.setInnerContent(page.title); } })
    .on('head > meta[name="description"]', { element(el) { el.setAttribute('content', page.description); } })
    .on('head > link[rel="canonical"]', { element(el) { if (found) el.setAttribute('href', canonical); else el.remove(); } })
    // The homepage already carries server-side Open Graph tags; a route page gets its own.
    .on('head > meta[property^="og:"]', { element(el) { el.remove(); } })
    .on('head', { element(el) { el.append(extraHead, { html: true }); } })
    .on('#homeView', { element(el) { el.setAttribute('hidden', ''); } })
    // One <h1> per route document: the hidden homepage heading becomes a <p> with the
    // same styling; client script restores the <h1> when the visitor returns home.
    .on('#homeView h1', { element(el) { el.tagName = 'p'; el.setAttribute('class', 'pl-home-title'); } })
    .on('#geoView', { element(el) { el.removeAttribute('hidden'); el.setInnerContent(page.bodyHtml || introduction, { html: true }); } });
  if (found) rewriter = replaceSchemas(rewriter, page.schema);
  const rendered = rewriter.transform(new Response(asset.body, init));
  return analytics ? withAnalytics(rendered, analytics) : rendered;
}
