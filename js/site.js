window.AFRO_CONTACT = {
  whatsapp: "918356899033",
  whatsappShow: "+91 83568 99033",
  phone: "+91 81080 57319",
  phoneTel: "+918108057319",
  phoneWa: "918108057319",
  email: "info.afromeds@gmail.com",
  web: "afromeds.com",
  address: ""
};

window.afroSend = function(data, note, form, title) {
  const C = window.AFRO_CONTACT, L = {
    product: "Product",
    catalogue: "Catalogue",
    name: "Name",
    facility: "Hospital / lab",
    company: "Company",
    email: "Email",
    phone: "Phone",
    city: "City",
    country: "Country",
    qty: "Quantity",
    quantity: "Quantity",
    voltage: "Voltage",
    frequency: "Frequency",
    accessories: "Accessories",
    topic: "Topic",
    message: "Message"
  };
  const lines = [ title || "New quote request — afromeds.com", "" ];
  Object.keys(data).forEach(k => {
    const v = String(data[k] || "").trim();
    if (v) lines.push(`${L[k] || k[0].toUpperCase() + k.slice(1)}: ${v}`);
  });
  const text = lines.join("\n"), wa = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`, mail = `mailto:${C.email}?subject=${encodeURIComponent(title || "Quote request")}&body=${encodeURIComponent(text)}`;
  let w = null;
  try {
    w = window.open(wa, "_blank", "noopener");
  } catch (e) {}
  if (note) note.innerHTML = `${w === null ? "" : "WhatsApp is opening with your request — press send. "}<a href="${wa}" target="_blank" rel="noopener">Open WhatsApp</a> · <a href="${mail}">Send by email instead</a>`;
  if (form) setTimeout(() => form.reset && form.reset(), 400);
};

(() => {
  const CAT = window.AFRO_CATALOGUE;
  if (!CAT) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [ ...r.querySelectorAll(s) ];
  const page = (location.pathname.split("/").pop() || "index.html").replace(/\?.*$/, "");
  const catById = id => CAT.categories.find(c => c.id === id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  }[c]));
  const VOLTS = [ "100 V", "110 V", "115 V", "120 V", "220 V", "230 V", "240 V", "415 V", "480 V" ];
  const productLink = p => p.href ? p.href : p.cat === "lab" ? `category.html?q=${encodeURIComponent(p.name)}` : "";
  const categoryLink = c => c.href ? c.href : `index.html#cat-${c.id}`;
  function openQuote(product, note) {
    const dlg = $("#quote");
    if (!dlg) return;
    const msg = $("#q-msg");
    if (msg) msg.value = product ? `Quote for: ${product}\n` : "";
    const prod = $("#q-product");
    if (prod && product) prod.value = product;
    const n = $("#formNote");
    if (n) n.textContent = note || "";
    if (!dlg.open) dlg.showModal();
    const first = $("#q-name");
    first && first.focus();
  }
  window.AFRO_openQuote = openQuote;
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-site-quote]");
    if (!el) return;
    e.preventDefault();
    openQuote(el.dataset.product || "", el.dataset.note || "");
  });
  function enrichQuoteForm(form) {
    if (!form || form.dataset.enriched) return;
    form.dataset.enriched = "1";
    const msgField = $('textarea[name="message"]', form)?.closest(".field");
    if (!msgField) return;
    const px = form.id === "quoteForm" ? "q" : form.id;
    const block = document.createElement("div");
    block.className = "q-extra";
    block.innerHTML = `\n      <div class="field-row">\n\n        <div class="field"><label for="${px}-qty-x">Quantity</label><input id="${px}-qty-x" name="quantity" type="number" min="1" value="1" inputmode="numeric"></div>\n      </div>\n      <div class="field-row">\n        <div class="field"><label for="${px}-voltage">Voltage <span>(optional)</span></label><select id="${px}-voltage" name="voltage"><option value="">Select voltage</option>${VOLTS.map(v => `<option>${v}</option>`).join("")}</select></div>\n        <div class="field"><label for="${px}-freq">Frequency <span>(optional)</span></label><select id="${px}-freq" name="frequency"><option value="">Select frequency</option><option>50 Hz</option><option>60 Hz</option></select></div>\n      </div>\n      <fieldset class="field seg"><legend>Accessories</legend>\n        <label><input type="radio" name="accessories" value="With accessories" checked><span>With accessories</span></label>\n        <label><input type="radio" name="accessories" value="Without accessories"><span>Without accessories</span></label>\n      </fieldset>`;
    if ($("#q-qty", form)) block.querySelector(`#${px}-qty-x`).closest(".field").remove();
    if ($("#q-volt", form)) block.querySelector(`#${px}-voltage`).closest(".field-row").remove();
    msgField.before(block);
  }
  $$("#quoteForm, #inlineQuote").forEach(enrichQuoteForm);
  const nav = $(".nav");
  if (nav) {
    const btn = document.createElement("button");
    btn.className = "nav-search";
    btn.type = "button";
    btn.setAttribute("aria-label", "Search equipment");
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg><span>Search</span><kbd>/</kbd>';
    const pill = $(".nav-pill", nav);
    (pill || nav.lastElementChild).before(btn);
    btn.addEventListener("click", openSearch);
    $$(".nav-pill a", nav).forEach(a => {
      const h = a.getAttribute("href") || "";
      if (h.split("?")[0] === page) a.setAttribute("aria-current", "page");
    });
  }
  const overlay = document.createElement("div");
  overlay.className = "search-ov";
  overlay.hidden = true;
  overlay.setAttribute("data-lenis-prevent", "");
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Search equipment");
  overlay.innerHTML = `<div class="search-box">\n      <div class="search-row"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>\n        <input id="siteSearch" type="search" placeholder="Search equipment, e.g. centrifuge, freezer, PCR" autocomplete="off"><button type="button" class="search-close" aria-label="Close search">Esc</button></div>\n      <div class="search-results" id="searchResults"></div></div>`;
  document.body.appendChild(overlay);
  const sInput = $("#siteSearch", overlay), sRes = $("#searchResults", overlay);
  function renderResults(q) {
    q = q.trim().toLowerCase();
    const cats = CAT.categories.filter(c => !q || c.name.toLowerCase().includes(q));
    const prods = CAT.products.filter(p => !q || (p.name + " " + p.sub + " " + p.variant + " " + catById(p.cat).name).toLowerCase().includes(q)).slice(0, q ? 12 : 8);
    sRes.innerHTML = (q ? `<a class="sr-all" href="searchproduct.html?search=${encodeURIComponent(q)}">See all results for “${esc(q)}” <span>→</span></a>` : "") + (cats.length ? `<p class="sr-group">Categories</p><div class="sr-cats">${cats.map(c => `<a class="sr-cat" href="${categoryLink(c)}">${esc(c.name)}<span>${c.count}</span></a>`).join("")}</div>` : "") + (prods.length ? `<p class="sr-group">Products</p><ul class="sr-list">${prods.map(p => {
      const link = productLink(p);
      return `<li><${link ? `a href="${link}"` : `button type="button" data-site-quote data-product="${esc(p.name)}"`} class="sr-item">\n          <img src="${p.file}" alt=""><span><b>${esc(p.name)}${p.variant ? ` · ${esc(p.variant)}` : ""}</b><small>${esc(catById(p.cat).name)} · ${esc(p.sub)}</small></span><i>${link ? "View" : "Get quote"}</i></${link ? "a" : "button"}></li>`;
    }).join("")}</ul>` : "") + (!cats.length && !prods.length ? `<p class="sr-empty">Nothing found for “${esc(q)}”. <button type="button" data-site-quote data-product="${esc(q)}">Ask us for it →</button></p>` : "");
  }
  let lastFocus = null;
  function openSearch() {
    lastFocus = document.activeElement;
    overlay.hidden = false;
    document.documentElement.classList.add("search-open");
    renderResults("");
    sInput.value = "";
    setTimeout(() => sInput.focus(), 30);
  }
  function closeSearch() {
    overlay.hidden = true;
    document.documentElement.classList.remove("search-open");
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  sInput.addEventListener("input", () => renderResults(sInput.value));
  sInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      const q = sInput.value.trim();
      if (q) location.href = "searchproduct.html?search=" + encodeURIComponent(q); else {
        const first = $(".sr-item, .sr-cat", sRes);
        first && first.click();
      }
    }
  });
  overlay.addEventListener("click", e => {
    if (e.target === overlay || e.target.closest(".search-close")) closeSearch();
    if (e.target.closest("[data-site-quote]")) closeSearch();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !overlay.hidden) closeSearch();
    if (e.key === "/" && overlay.hidden && !/input|textarea|select/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      openSearch();
    }
  });
  const footer = $(".footer");
  if (footer) {
    const AC = window.AFRO_CONTACT;
    const popular = [ "lt-cwc101", "lt-hc101", "lt-bi101", "cold-1", "diag-1", "micro-1" ].map(id => CAT.products.find(p => p.id === id)).filter(Boolean);
    footer.innerHTML = `<div class="ft-grid">\n        <div class="ft-brand"><a class="footer-logo" href="index.html" aria-label="afromeds home"><img src="../assets/logo.png" alt="afromeds" width="2029" height="346" loading="lazy"></a>\n          <p>Laboratory, sterilization, cold-chain, analytical and diagnostic equipment for hospitals, clinics and laboratories.</p>\n          <button class="btn btn-light btn-sm" type="button" data-site-quote>Request a quote</button></div>\n        <nav class="ft-col" aria-label="Company"><h3>Company</h3><a href="index.html">Home</a><a href="category.html">All laboratory equipment</a><a href="aboutus.html">About us</a><a href="gallery.html">Gallery</a><a href="career.html">Careers</a><a href="compare.html">Compare products</a><a href="faq.html">FAQ</a><a href="contactus.html">Contact us</a><a href="signin.html">Sign in</a><a href="myaccount.html">My account</a><a href="addtocart.html">Equipment list</a></nav>\n        <nav class="ft-col" aria-label="Categories"><h3>Categories</h3><a href="section.html">All sections<span>${CAT.categories.length}</span></a>${CAT.categories.map(c => `<a href="${categoryLink(c)}">${esc(c.name)}<span>${c.count}</span></a>`).join("")}</nav>\n        <nav class="ft-col" aria-label="Popular products"><h3>Popular products</h3>${popular.map(p => {
      const l = productLink(p);
      return l ? `<a href="${l}">${esc(p.name)}</a>` : `<button type="button" data-site-quote data-product="${esc(p.name)}">${esc(p.name)}</button>`;
    }).join("")}</nav>\n        <nav class="ft-col" aria-label="Resources"><h3>Resources</h3><a href="allcatalog.html">Catalogue download</a><a href="blog.html">Guides</a><button type="button" class="ft-search">Search equipment</button><button type="button" data-site-quote data-product="Technical advice">Expert advice</button></nav>\n        <div class="ft-col ft-contact"><h3>Talk to us</h3>\n          <a href="https://wa.me/${AC.whatsapp}" target="_blank" rel="noopener"><i class="ft-ic wa" aria-hidden="true"></i><span><small>WhatsApp</small>${AC.whatsappShow}</span></a>\n          <a href="tel:${AC.phoneTel}"><i class="ft-ic ph" aria-hidden="true"></i><span><small>Call or WhatsApp</small>${AC.phone}</span></a>\n          <a href="mailto:${AC.email}"><i class="ft-ic em" aria-hidden="true"></i><span><small>Email</small>${AC.email}</span></a></div>\n      </div>\n      <div class="ft-bottom"><span>© 2026 Afromeds</span><span class="ft-legal"><a href="privacypolicy.html">Privacy policy</a><a href="termsandconditions.html">Terms</a><a href="sitemap.html">Sitemap</a><a href="faq.html">FAQ</a><a href="contactus.html">Contact</a></span><span>Medical &amp; laboratory equipment</span></div>`;
    $(".ft-search", footer).addEventListener("click", openSearch);
  }
  if (!/contactus/.test(page)) {
    const AC = window.AFRO_CONTACT, fab = document.createElement("a");
    fab.className = "afro-wa";
    const ftc = document.querySelector(".ft-contact");
    let nearFoot = false;
    if (ftc && "IntersectionObserver" in window) new IntersectionObserver(([e]) => {
      nearFoot = e.isIntersecting;
      chk();
    }).observe(ftc);
    fab.href = `https://wa.me/${AC.whatsapp}?text=${encodeURIComponent("Hello Afromeds, I would like a quote for ")}`;
    fab.target = "_blank";
    fab.rel = "noopener";
    fab.setAttribute("aria-label", "Chat with Afromeds on WhatsApp");
    fab.innerHTML = '<i aria-hidden="true"></i><b>WhatsApp us<small>Chat with our team</small></b>';
    document.body.appendChild(fab);
    let tk = 0;
    const chk = () => {
      tk = 0;
      fab.classList.toggle("on", scrollY > innerHeight * .6 && !nearFoot);
      const r = fab.getBoundingClientRect(), cy = innerHeight - 18 - r.height / 2;
      let lift = 0;
      [ [ r.left + r.width / 2, cy ], [ r.left + 6, cy ], [ r.right - 6, cy ] ].flatMap(([x, y]) => document.elementsFromPoint(x, y)).forEach(el => {
        if (el === fab || fab.contains(el) || el === document.body || el === document.documentElement) return;
        const cs = getComputedStyle(el);
        if ((cs.position === "fixed" || cs.position === "sticky") && el.tagName !== "CANVAS" && cs.pointerEvents !== "none" && cs.visibility !== "hidden" && +cs.opacity > .05) {
          const b = el.getBoundingClientRect();
          if (b.height > innerHeight * .4) return;
          lift = Math.max(lift, innerHeight - 18 - b.top + 10);
        }
      });
      if (lift && !fab.__lift) {
        fab.style.setProperty("--lift", lift + "px");
        fab.classList.add("lift");
        fab.__lift = 1;
      } else if (lift) fab.style.setProperty("--lift", lift + "px"); else if (fab.__lift && !fab.matches(":hover")) {
        fab.__lift = 0;
        fab.classList.remove("lift");
      }
    };
    addEventListener("scroll", () => {
      if (!tk) tk = setTimeout(chk, 160);
    }, {
      passive: true
    });
    addEventListener("resize", chk);
    setTimeout(chk, 1200);
    new MutationObserver(() => document.documentElement.classList.toggle("dlg-open", !!document.querySelector("dialog[open]"))).observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: [ "open" ]
    });
  }
  const catsEl = $('[data-afro="categories"]');
  if (catsEl) catsEl.innerHTML = CAT.categories.map((c, i) => {
    const p = CAT.products.find(x => x.cat === c.id);
    return `<a class="cat-tile" href="${categoryLink(c)}" data-cat="${c.id}">\n      <span class="ct-n">${String(i + 1).padStart(2, "0")}</span>\n      <span class="ct-img"><img src="${p.file}" alt="" loading="lazy"></span>\n      <span class="ct-txt"><b>${esc(c.name)}</b><small>${c.count} ${c.count === 1 ? "product" : "products"}</small></span>\n      <span class="ct-go" aria-hidden="true">→</span></a>`;
  }).join("");
  const featEl = $('[data-afro="featured"]');
  if (featEl) {
    const p = CAT.products.find(x => x.id === "lt-cwc101");
    featEl.innerHTML = `<div class="feat-media"><img src="../assets/products/cwc/2.webp" alt="${esc(p.name)}" loading="lazy"></div>\n      <div class="feat-body"><p class="eyebrow mono">Featured equipment · ${esc(p.sub)}</p><h2 class="display feat-title">${esc(p.name)}</h2>\n        <p class="feat-lede">Cell washing for Rh typing, ABO compatibility and Coombs’ testing, with dedicated SERO and HLA rotors.</p>\n        <dl class="feat-specs">${p.specs.slice(0, 4).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>\n        <div class="cta-row"><a class="btn btn-light" href="description.html">View details</a><a class="btn btn-ghost" href="compare.html?ids=lt-cwc101,lt-bsc101,lt-hc101">Compare</a><button class="btn btn-ghost" type="button" data-site-quote data-product="${esc(p.name)}">Get quote</button></div></div>`;
  }
  const popEl = $('[data-afro="popular"]');
  if (popEl) {
    const tabs = $('[data-afro="popular-tabs"]');
    const ids = [ "lt-cwc101", "lt-hc101", "lt-bsc101", "lt-bi101", "lt-ci201", "lt-ab103", "steril-1", "steril-2", "cold-1", "cold-2", "cold-3", "anal-1", "anal-2", "micro-1", "micro-2", "diag-1", "diag-2" ];
    const list = ids.map(id => CAT.products.find(p => p.id === id)).filter(Boolean);
    const card = p => {
      const l = productLink(p), cmp = p.cat === "lab" ? `compare.html?ids=${[ p.id ].concat(CAT.products.filter(x => x.cat === "lab" && x.sub === p.sub && x.id !== p.id).slice(0, 2).map(x => x.id)).join(",")}` : "";
      return `<article class="pcard" data-cat="${p.cat}">\n        <div class="pcard-media"><img src="${p.file}" alt="${esc(p.name)}" loading="lazy"></div>\n        <div class="pcard-body"><span class="mono">${esc(catById(p.cat).name)} · ${esc(p.sub)}</span><h3>${esc(p.name)}${p.variant ? `<small>${esc(p.variant)}</small>` : ""}</h3>\n          <dl>${p.specs.slice(0, 3).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>\n          <div class="pcard-actions"><button class="btn btn-light btn-sm" type="button" data-site-quote data-product="${esc(p.name)}">Get quote</button>${l ? `<a class="btn btn-ghost btn-sm" href="${l}">Details</a>` : cmp ? `<a class="btn btn-ghost btn-sm" href="${cmp}">Compare</a>` : ""}</div></div></article>`;
    };
    popEl.innerHTML = list.map(card).join("");
    if (tabs) {
      tabs.innerHTML = `<button type="button" role="tab" aria-selected="true" data-f="all">All</button>` + CAT.categories.map(c => `<button type="button" role="tab" aria-selected="false" data-f="${c.id}">${esc(c.name)}</button>`).join("");
      tabs.addEventListener("click", e => {
        const b = e.target.closest("[data-f]");
        if (!b) return;
        $$("[data-f]", tabs).forEach(x => x.setAttribute("aria-selected", x === b));
        $$(".pcard", popEl).forEach(c => c.hidden = !(b.dataset.f === "all" || c.dataset.cat === b.dataset.f));
        popEl.scrollTo({
          left: 0,
          behavior: "smooth"
        });
      });
    }
    $$("[data-afro-scroll]").forEach(b => b.addEventListener("click", () => popEl.scrollBy({
      left: (b.dataset.afroScroll === "next" ? 1 : -1) * popEl.clientWidth * .8,
      behavior: "smooth"
    })));
  }
  const zone = $("#catalogue-zone");
  if (zone && "IntersectionObserver" in window) new IntersectionObserver(([e]) => document.documentElement.classList.toggle("in-zone", e.isIntersecting), {
    rootMargin: "0px 0px -40% 0px"
  }).observe(zone);
  const iq = $("#inlineQuote");
  if (iq) {
    const sel = $("#iq-product", iq);
    if (sel) sel.innerHTML = '<option value="">Choose equipment</option>' + CAT.categories.map(c => `<optgroup label="${esc(c.name)}">${CAT.products.filter(p => p.cat === c.id).map(p => `<option>${esc(p.name)}${p.variant ? " (" + esc(p.variant) + ")" : ""}</option>`).join("")}</optgroup>`).join("") + "<option>Other / not listed</option>";
    iq.addEventListener("submit", e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(iq)), note = $("#iqNote", iq);
      if (!d.name || !(d.email || d.phone)) {
        note.textContent = "Add your name and an email or phone number.";
        return;
      }
      window.afroSend(d, note, iq);
    });
  }
  const nl = $("#newsletter");
  if (nl) nl.addEventListener("submit", e => {
    e.preventDefault();
    const v = $("input", nl).value.trim(), n = $("#nlNote");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) {
      n.textContent = "Enter a valid email address.";
      return;
    }
    location.href = `mailto:${window.AFRO_CONTACT.email}?subject=${encodeURIComponent("Subscribe me to Afromeds updates")}&body=${encodeURIComponent("Please add " + v + " to Afromeds product updates.")}`;
    n.textContent = "Your email app is opening — press send to subscribe.";
  });
})();

(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [ ...r.querySelectorAll(s) ];
  const P = id => window.ALLP && window.ALLP.products.find(p => p.id === id);
  const get = () => {
    try {
      return JSON.parse(localStorage.getItem("afro-cart") || "[]") || [];
    } catch {
      return [];
    }
  };
  const units = () => get().reduce((a, x) => a + (x.qty || 0), 0);
  function add(id) {
    if (!P(id)) return;
    const c = get(), f = c.find(x => x.id === id);
    if (f) f.qty = Math.min(99, f.qty + 1); else c.push({
      id: id,
      qty: 1,
      power: "230 V · 50 Hz"
    });
    try {
      localStorage.setItem("afro-cart", JSON.stringify(c));
    } catch {}
    paint(true);
    toast(P(id));
  }
  window.afroCartAdd = add;
  const nav = $(".nav"), page = location.pathname.split("/").pop() || "index.html";
  let link = null;
  if (nav && page !== "addtocart.html") {
    link = document.createElement("a");
    link.className = "nav-cart";
    link.href = "addtocart.html";
    link.setAttribute("aria-label", "Your equipment list");
    link.setAttribute("data-cursor", "");
    link.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 7h18l-1.6 11.2a2 2 0 0 1-2 1.8H6.6a2 2 0 0 1-2-1.8L3 7z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.5 7V5.5a3.5 3.5 0 0 1 7 0V7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><b class="nav-cart-n" aria-live="polite"></b>';
    const s = $(".nav-search", nav), cta = $(".nav-cta", nav);
    if (s) s.after(link); else if (cta) cta.before(link); else nav.appendChild(link);
  }
  function paint(bump) {
    if (!link) return;
    const n = units(), b = $(".nav-cart-n", link);
    b.textContent = n > 99 ? "99+" : n || "";
    link.classList.toggle("has", n > 0);
    link.setAttribute("aria-label", `Your equipment list, ${n} unit${n === 1 ? "" : "s"}`);
    if (bump) {
      link.classList.remove("bump");
      void link.offsetWidth;
      link.classList.add("bump");
    }
  }
  paint();
  addEventListener("storage", e => {
    if (e.key === "afro-cart") paint();
  });
  addEventListener("afro-cart", () => paint());
  let tEl = null, tT = 0;
  function toast(p) {
    if (!tEl) {
      tEl = document.createElement("div");
      tEl.className = "afro-toast";
      tEl.setAttribute("role", "status");
      document.body.appendChild(tEl);
    }
    tEl.innerHTML = `<img src="${p.thumb}" alt=""><span><b>Added to your list</b>${p.name}</span><a href="addtocart.html">View list →</a>`;
    tEl.classList.add("on");
    clearTimeout(tT);
    tT = setTimeout(() => tEl.classList.remove("on"), 3800);
  }
  const mk = (getId, cls = "btn btn-ghost") => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = cls + " afro-add";
    b.setAttribute("data-cursor", "");
    b.innerHTML = "<span>Add to list</span>";
    b.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      const id = getId();
      if (!id) return;
      add(id);
      b.classList.add("done");
      b.firstChild.textContent = "Added ✓";
      setTimeout(() => {
        b.classList.remove("done");
        b.firstChild.textContent = "Add to list";
      }, 1800);
    });
    return b;
  };
  function scan() {
    const qa = $(".qv-actions");
    if (qa && !$(".afro-add", qa)) {
      const ref = $(".qv-book", qa) || $("#qvFull", qa);
      const b = mk(() => $("#qvCmp") && $("#qvCmp").dataset.id || "");
      ref ? ref.after(b) : qa.appendChild(b);
    }
    $$("[data-book-id]").forEach(el => {
      if (el.closest(".qv-actions") || el.dataset.cartDone) return;
      el.dataset.cartDone = "1";
      const sm = el.classList.contains("btn-sm");
      el.after(mk(() => el.dataset.bookId, "btn btn-ghost" + (sm ? " btn-sm" : "")));
    });
    if (page === "description.html") {
      const row = $("main .cta-row");
      if (row && !$(".afro-add", row)) row.appendChild(mk(() => "lt-cwc101"));
    }
  }
  scan();
  new MutationObserver(() => {
    clearTimeout(scan.t);
    scan.t = setTimeout(scan, 120);
  }).observe(document.body, {
    childList: true,
    subtree: true
  });
})();