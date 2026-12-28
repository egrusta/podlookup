/*!
 * PodLookup embeddable compatibility widget (prototype, local only, not published).
 * Zero dependencies. Renders inside Shadow DOM so the host shop theme is not affected.
 * Data: data/compatibility-export.json (recorded values only; UNKNOWN stays UNKNOWN).
 *
 * Usage (Shopify Custom Liquid / WooCommerce Custom HTML):
 *   <podlookup-widget data-src="/path/to/compatibility-export.json"></podlookup-widget>
 *   <script src="/path/to/podlookup-widget.js" defer></script>
 *
 * Optional attributes:
 *   data-src                 URL of compatibility-export.json (default: ../data/compatibility-export.json
 *                            relative to this script).
 *   data-site-origin         Origin used for "View record" links (default https://podlookup.co.uk).
 *   data-show-compliance     "true" shows the ukCompliance badge even without configured values.
 *   data-uk-act-2027-status  Retailer-configured Tobacco and Vapes Act 2027 status (default UNKNOWN).
 *   data-uk-duty-band        Retailer-configured UK Vaping Products Duty band (default UNKNOWN).
 *
 * Photo-to-Pod: the selected/dropped photo never leaves the browser. By default only the
 * file name is matched locally. A shop can plug in its own client-side OCR/vision model:
 *   PodLookupWidget.onPhotoIdentify = async function (file) { return "label text or device name"; };
 * or per element: document.querySelector("podlookup-widget").onPhotoIdentify = fn;
 * The hook may return a string, { text }, { device }, { brand, device } or an array of those.
 */
(function () {
  "use strict";

  if (typeof window === "undefined" || window.customElements === undefined) return;
  if (window.customElements.get("podlookup-widget")) return;

  var scriptUrl = (document.currentScript && document.currentScript.src) || "";
  var DEFAULT_ORIGIN = "https://podlookup.co.uk";

  var api = window.PodLookupWidget || {};
  api.version = "0.1.0-prototype";
  api.onPhotoIdentify = api.onPhotoIdentify || null;
  window.PodLookupWidget = api;

  function defaultDataSrc() {
    try {
      if (scriptUrl) return new URL("../data/compatibility-export.json", scriptUrl).href;
    } catch (_) {}
    return "/data/compatibility-export.json";
  }

  function normalize(value) {
    return String(value == null ? "" : value)
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\.(jpe?g|png|webp|gif|heic|heif|avif|bmp|tiff?)$/i, "")
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .replace(/\s+/g, " ");
  }

  function containsPhrase(haystack, needle) {
    if (!needle) return false;
    return (" " + haystack + " ").indexOf(" " + needle + " ") !== -1;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function bestProduct(data, hay) {
    var products = (data.pods || []).concat(data.coils || []);
    var best = null;
    products.forEach(function (p) {
      var n = normalize(p.name);
      if ((hay === n || containsPhrase(hay, n)) && (!best || n.length > normalize(best.name).length)) best = p;
    });
    return best;
  }

  function fullName(device) {
    return device.brand + " " + device.device;
  }

  var STYLE = [
    ":host{display:block;font-family:system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#1d2433;line-height:1.5;font-size:15px}",
    "*{box-sizing:border-box}",
    ".plw{border:1px solid #d9dee8;border-radius:12px;background:#fff;padding:16px;max-width:640px}",
    ".plw-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin:0 0 10px}",
    ".plw-title{font-size:1.1rem;font-weight:700;margin:0}",
    ".plw-badges{display:flex;flex-wrap:wrap;gap:6px}",
    ".plw-badge{display:inline-block;border-radius:999px;padding:2px 10px;font-size:.78rem;font-weight:700;border:1px solid #b42318;color:#b42318;background:#fff5f4}",
    ".plw-badge-compliance{border-color:#475467;color:#344054;background:#f2f4f7;font-weight:600}",
    ".plw-label{display:block;font-weight:600;margin:10px 0 4px}",
    "select,input[type=text],textarea{width:100%;font:inherit;padding:8px 10px;border:1px solid #c3cad6;border-radius:8px;background:#fff;color:inherit}",
    "textarea{min-height:64px;resize:vertical}",
    ".plw-photo{margin-top:12px;border:2px dashed #c3cad6;border-radius:10px;padding:12px;background:#f8fafc}",
    ".plw-photo.is-drag{border-color:#2563eb;background:#eff4ff}",
    ".plw-photo p{margin:4px 0;font-size:.88rem;color:#475467}",
    ".plw-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}",
    "button{font:inherit;font-weight:600;border-radius:8px;border:1px solid #2563eb;background:#2563eb;color:#fff;padding:7px 12px;cursor:pointer}",
    "button.secondary{background:#fff;color:#2563eb}",
    "button:focus-visible,select:focus-visible,input:focus-visible,textarea:focus-visible,a:focus-visible{outline:3px solid #93b4ff;outline-offset:2px}",
    ".plw-result{margin-top:14px;border-top:1px solid #e6e9f0;padding-top:12px}",
    ".plw-result h3{font-size:1rem;margin:0 0 6px}",
    ".plw-result h4{font-size:.92rem;margin:10px 0 4px}",
    ".plw-result ul{margin:4px 0 4px 18px;padding:0}",
    ".plw-muted{color:#475467;font-size:.88rem}",
    ".plw-unknown{display:inline-block;font-weight:700;color:#7a4b00;background:#fff4e0;border:1px solid #f0c27a;border-radius:6px;padding:0 6px}",
    ".plw-status{font-size:.85rem;margin:6px 0 0;color:#344054}",
    ".plw-candidates{list-style:none;margin:6px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:6px}",
    ".plw-candidates button{background:#fff;color:#1d2433;border-color:#c3cad6;font-weight:500}",
    ".plw-foot{margin-top:12px;font-size:.8rem;color:#475467}",
    ".plw-foot a,.plw-result a{color:#1d4ed8}",
    "[hidden]{display:none!important}"
  ].join("");

  var TEMPLATE =
    '<div class="plw" part="container">' +
      '<div class="plw-head"><p class="plw-title">Which pods fit your device?</p>' +
        '<div class="plw-badges"><span class="plw-badge" title="Vaping products are for adults only">18+ only</span>' +
        '<span class="plw-badge plw-badge-compliance" data-compliance hidden></span></div></div>' +
      '<label class="plw-label" data-for-device>Choose your device</label>' +
      '<select data-device><option value="">Loading devices…</option></select>' +
      '<div class="plw-photo" data-drop>' +
        '<label class="plw-label" data-for-photo>Photo-to-Pod: add a photo of your device or its label</label>' +
        '<input type="file" accept="image/*" data-photo>' +
        '<p>Or drag and drop a photo here. The photo stays in your browser and is not uploaded.</p>' +
        '<label class="plw-label" data-for-text>Or type or paste the text printed on the device or label</label>' +
        '<textarea data-text placeholder="e.g. Vaporesso XROS 5 Mini"></textarea>' +
        '<div class="plw-actions"><button type="button" data-match>Find matching device</button>' +
        '<button type="button" class="secondary" data-clear>Clear</button></div>' +
        '<p class="plw-status" data-photo-status role="status" aria-live="polite"></p>' +
      '</div>' +
      '<div class="plw-result" data-result aria-live="polite"><p class="plw-muted">Select a device to see its recorded pod platform, pods and coils.</p></div>' +
      '<p class="plw-foot">Compatibility data: <a data-credit href="https://podlookup.co.uk/?p=b2b-widget" target="_blank" rel="noopener">PodLookup.co.uk</a>. ' +
        'Recorded manufacturer evidence only; check the device and packaging before buying. 18+ only. Nicotine is addictive.</p>' +
    '</div>';

  var counter = 0;

  class PodLookupWidget extends HTMLElement {
    constructor() {
      super();
      this._root = this.attachShadow({ mode: "open" });
      this._data = null;
      this._uid = "plw-" + (++counter);
      this.onPhotoIdentify = null;
    }

    static get observedAttributes() {
      return ["data-src", "data-uk-act-2027-status", "data-uk-duty-band", "data-show-compliance"];
    }

    connectedCallback() {
      if (!this._built) this._build();
      this._load();
    }

    attributeChangedCallback(name, oldValue, newValue) {
      if (!this._built || oldValue === newValue) return;
      if (name === "data-src") this._load();
      else this._renderCompliance();
    }

    _build() {
      this._built = true;
      var style = document.createElement("style");
      style.textContent = STYLE;
      var wrap = document.createElement("div");
      wrap.innerHTML = TEMPLATE;
      this._root.appendChild(style);
      this._root.appendChild(wrap.firstChild);
      var q = (sel) => this._root.querySelector(sel);
      this._select = q("[data-device]");
      this._photo = q("[data-photo]");
      this._text = q("[data-text]");
      this._drop = q("[data-drop]");
      this._status = q("[data-photo-status]");
      this._result = q("[data-result]");
      this._compliance = q("[data-compliance]");

      [["[data-for-device]", this._select], ["[data-for-photo]", this._photo], ["[data-for-text]", this._text]]
        .forEach((pair, i) => {
          var id = this._uid + "-" + i;
          pair[1].id = id;
          q(pair[0]).setAttribute("for", id);
        });

      this._select.addEventListener("change", () => {
        var idx = this._select.value;
        if (idx === "") this._showEmpty();
        else this._showDevice(this._data.devices[Number(idx)], "Selected device");
      });
      this._photo.addEventListener("change", () => {
        if (this._photo.files && this._photo.files[0]) this._handlePhoto(this._photo.files[0]);
      });
      ["dragenter", "dragover"].forEach((type) => this._drop.addEventListener(type, (e) => {
        e.preventDefault();
        this._drop.classList.add("is-drag");
      }));
      ["dragleave", "drop"].forEach((type) => this._drop.addEventListener(type, (e) => {
        e.preventDefault();
        this._drop.classList.remove("is-drag");
      }));
      this._drop.addEventListener("drop", (e) => {
        var files = e.dataTransfer && e.dataTransfer.files;
        if (files && files[0]) { this._handlePhoto(files[0]); return; }
        var text = e.dataTransfer && e.dataTransfer.getData("text");
        if (text) { this._text.value = text; this._matchText(text, "Dropped text"); }
      });
      q("[data-match]").addEventListener("click", () => this._matchText(this._text.value, "Label text"));
      this._text.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) this._matchText(this._text.value, "Label text");
      });
      q("[data-clear]").addEventListener("click", () => {
        this._text.value = "";
        this._photo.value = "";
        this._status.textContent = "";
        this._select.value = "";
        this._showEmpty();
      });
    }

    _load() {
      var src = this.getAttribute("data-src") || defaultDataSrc();
      var self = this;
      this._src = src;
      fetch(src, { credentials: "omit" })
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .then(function (data) {
          if (self._src !== src) return;
          if (!data || !Array.isArray(data.devices)) throw new Error("Invalid data");
          self._data = data;
          self._fillDevices();
          self._renderCompliance();
          self._showEmpty();
          self.dispatchEvent(new CustomEvent("podlookup:ready", { bubbles: true, composed: true }));
        })
        .catch(function () {
          self._select.innerHTML = "";
          self._select.appendChild(new Option("Compatibility data unavailable", ""));
          self._result.textContent = "";
          self._result.appendChild(el("p", "plw-muted", "Compatibility data unavailable."));
        });
    }

    _fillDevices() {
      var select = this._select;
      select.textContent = "";
      select.appendChild(new Option("Select your device…", ""));
      var groups = {};
      this._data.devices.forEach(function (d, i) {
        var g = groups[d.brand];
        if (!g) {
          g = document.createElement("optgroup");
          g.label = d.brand;
          groups[d.brand] = g;
          select.appendChild(g);
        }
        g.appendChild(new Option(d.device, String(i)));
      });
    }

    _origin() {
      return (this.getAttribute("data-site-origin") || DEFAULT_ORIGIN).replace(/\/+$/, "");
    }

    _renderCompliance() {
      var fromData = (this._data && this._data.ukCompliance) || null;
      var attrStatus = this.getAttribute("data-uk-act-2027-status");
      var attrDuty = this.getAttribute("data-uk-duty-band");
      var show = this.getAttribute("data-show-compliance") === "true" || !!fromData || attrStatus != null || attrDuty != null;
      if (!show) { this._compliance.hidden = true; return; }
      var status = attrStatus || (fromData && fromData.tobaccoAndVapesAct2027Status) || "UNKNOWN";
      var duty = attrDuty || (fromData && fromData.dutyBand) || "UNKNOWN";
      this._compliance.textContent = "UK Tobacco & Vapes Act 2027 status: " + status + " · Duty band: " + duty;
      this._compliance.hidden = false;
    }

    _showEmpty() {
      this._result.textContent = "";
      this._result.appendChild(el("p", "plw-muted", "Select a device to see its recorded pod platform, pods and coils."));
    }

    _platformFor(device) {
      if (!device.platformKey || device.platformStatus !== "VERIFIED") return null;
      var list = this._data.platforms || [];
      for (var i = 0; i < list.length; i++) if (list[i].key === device.platformKey) return list[i];
      return null;
    }

    _routeLink(route, label) {
      var a = el("a", "", label);
      a.href = this._origin() + "/" + route;
      a.target = "_blank";
      a.rel = "noopener";
      return a;
    }

    _list(title, items) {
      var frag = document.createDocumentFragment();
      frag.appendChild(el("h4", "", title));
      var ul = el("ul");
      items.forEach(function (t) { ul.appendChild(el("li", "", t)); });
      frag.appendChild(ul);
      return frag;
    }

    _showDevice(device, heading) {
      var out = this._result;
      out.textContent = "";
      if (heading) out.appendChild(el("p", "plw-muted", heading));
      out.appendChild(el("h3", "", fullName(device)));

      var platform = this._platformFor(device);
      var line = el("p");
      line.appendChild(document.createTextNode("Recorded platform: "));
      if (platform) {
        line.appendChild(document.createTextNode(device.platform || platform.key + " "));
        line.appendChild(this._routeLink(platform.route, "(platform record)"));
      } else {
        line.appendChild(el("span", "plw-unknown", "UNKNOWN"));
        line.appendChild(document.createTextNode(" — compatibility information currently unavailable."));
      }
      out.appendChild(line);

      if (platform) {
        var pods = (this._data.pods || []).filter(function (p) { return p.platformKey === platform.key; });
        var coils = (this._data.coils || []).filter(function (c) { return c.platformKey === platform.key; });
        if (pods.length) {
          out.appendChild(this._list("Compatible pod products (recorded platform)", pods.map(function (p) {
            return p.name + (platform.podOhms && platform.podOhms.length ? " — pod resistances: " + platform.podOhms.join(", ") : "");
          })));
        }
        if (coils.length) {
          out.appendChild(this._list("Compatible coil products (recorded platform)", coils.map(function (c) {
            return c.name + (c.ohms && c.ohms.length ? " — " + c.ohms.join(", ") : "");
          })));
        }
        if (!pods.length && !coils.length) out.appendChild(el("p", "plw-muted", "No pod or coil product is recorded for this platform."));
      } else if (device.coilOhms && device.coilOhms.length) {
        out.appendChild(this._list("Recorded coil resistance options (no shared pod platform established)", [device.coilOhms.join(", ")]));
      }

      var ohms = el("p", "plw-muted");
      ohms.appendChild(document.createTextNode("Device-supported resistances: "));
      if (device.ohmsStatus === "VERIFIED" && device.ohms && device.ohms.length) ohms.appendChild(document.createTextNode(device.ohms.join(", ")));
      else ohms.appendChild(el("span", "plw-unknown", "UNKNOWN"));
      out.appendChild(ohms);

      if (device.note) out.appendChild(el("p", "plw-muted", device.note));
      var links = el("p", "plw-muted");
      links.appendChild(this._routeLink(device.compatibilityRoute, "View the full compatibility record"));
      if (device.source) {
        links.appendChild(document.createTextNode(" · "));
        var s = el("a", "", "Manufacturer source");
        s.href = device.source;
        s.target = "_blank";
        s.rel = "noopener noreferrer";
        links.appendChild(s);
      }
      out.appendChild(links);
    }

    /** Match free text (label text, OCR output or a file name) against recorded devices. */
    matchText(text) {
      var hay = normalize(text);
      if (!hay || !this._data) return { exact: null, candidates: [] };
      var scored = [];
      this._data.devices.forEach(function (d, i) {
        var full = normalize(fullName(d));
        var model = normalize(d.device);
        var score = 0;
        var len = 0;
        if (hay === full) { score = 10000 + full.length; len = full.length; }
        else if (containsPhrase(hay, full)) { score = 5000 + full.length; len = full.length; }
        else if (hay === model) { score = 4000 + model.length; len = model.length; }
        else if (containsPhrase(hay, model)) { score = 3000 + model.length; len = model.length; }
        if (score) scored.push({ index: i, device: d, score: score, len: len, key: score >= 4000 && score < 5000 || (score < 4000) ? model : full });
      });
      // A recorded pod/coil product name that covers more of the text than the best device
      // name (e.g. "Uwell Caliburn GPP Pods" vs the device "Uwell Caliburn") wins, unless the
      // text is exactly a device name.
      var product = bestProduct(this._data, hay);
      var exactDevice = scored.some(function (s) { return s.score >= 10000 || (s.score >= 4000 && s.score < 5000); });
      var bestLen = scored.reduce(function (m, s) { return Math.max(m, s.len); }, 0);
      if (product && !exactDevice && normalize(product.name).length > bestLen) scored = [];
      if (!scored.length) {
        // Fall back to a recorded pod/coil product name, then list the devices on its platform.
        var best = product;
        if (best) {
          var platformKey = best.platformKey;
          var devs = [];
          this._data.devices.forEach(function (d, i) { if (d.platformKey === platformKey && d.platformStatus === "VERIFIED") devs.push({ index: i, device: d }); });
          return { exact: null, candidates: devs, product: best };
        }
        return { exact: null, candidates: [] };
      }
      scored.sort(function (a, b) { return b.score - a.score; });
      var top = scored[0].score;
      var ties = scored.filter(function (s) { return s.score === top; });
      // Matches whose names are not contained in the top match name are separate devices
      // named in the same text (e.g. "XROS 4 / Xlim GO"): ask the shopper to choose.
      var distinct = scored.filter(function (s) { return s === scored[0] || !containsPhrase(scored[0].key, s.key); });
      if (ties.length === 1 && distinct.length === 1) return { exact: ties[0], candidates: scored };
      var seen = {};
      var list = ties.concat(distinct).filter(function (s) { if (seen[s.index]) return false; seen[s.index] = true; return true; });
      return { exact: null, candidates: list };
    }

    _matchText(text, sourceLabel) {
      if (!this._data) return;
      var m = this.matchText(text);
      if (m.exact) {
        this._select.value = String(m.exact.index);
        this._status.textContent = sourceLabel + " matched: " + fullName(m.exact.device) + ".";
        this._showDevice(m.exact.device, sourceLabel + " match");
        return;
      }
      this._result.textContent = "";
      if (m.candidates.length) {
        this._status.textContent = m.candidates.length + " possible matches. Choose the exact device.";
        this._result.appendChild(el("h3", "", m.product ? "Devices recorded for " + m.product.name : "Possible matches"));
        this._result.appendChild(el("p", "plw-muted", "More than one recorded device could match. Choose the exact model:"));
        var ul = el("ul", "plw-candidates");
        var self = this;
        m.candidates.forEach(function (c) {
          var li = el("li");
          var b = el("button", "", fullName(c.device));
          b.type = "button";
          b.addEventListener("click", function () {
            self._select.value = String(c.index);
            self._showDevice(c.device, "Selected device");
          });
          li.appendChild(b);
          ul.appendChild(li);
        });
        this._result.appendChild(ul);
        return;
      }
      this._status.textContent = "No recorded device matched.";
      this._result.appendChild(el("p", "", "No recorded device matched. Compatibility: "));
      this._result.lastChild.appendChild(el("span", "plw-unknown", "UNKNOWN"));
      this._result.appendChild(el("p", "plw-muted", "Try the full brand and model name, or choose the device from the list."));
    }

    _hookText(result) {
      if (result == null) return "";
      if (typeof result === "string") return result;
      if (Array.isArray(result)) return result.map(this._hookText.bind(this)).join(" ");
      if (typeof result === "object") {
        if (result.brand || result.device) return [result.brand, result.device].filter(Boolean).join(" ");
        if (result.text) return String(result.text);
      }
      return "";
    }

    async _handlePhoto(file) {
      if (!file) return;
      if (file.type && file.type.indexOf("image/") !== 0) {
        this._status.textContent = "Please choose an image file.";
        return;
      }
      var hook = typeof this.onPhotoIdentify === "function" ? this.onPhotoIdentify
        : (typeof api.onPhotoIdentify === "function" ? api.onPhotoIdentify : null);
      var text = "";
      var source = "Photo file name";
      if (hook) {
        this._status.textContent = "Identifying photo locally…";
        try {
          text = this._hookText(await hook(file, { data: this._data }));
          if (text) source = "Photo identification";
        } catch (_) {
          text = "";
        }
      }
      if (!text) text = file.name || "";
      this._matchText(text, source);
      if (!hook && source === "Photo file name") {
        this._status.textContent += " (Matched from the file name only; no vision model is connected. Type the label text for a better match.)";
      }
    }
  }

  window.customElements.define("podlookup-widget", PodLookupWidget);
  api.matchNormalize = normalize;
})();
