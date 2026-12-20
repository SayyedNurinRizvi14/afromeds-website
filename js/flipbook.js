(() => {
  const DATA = window.ALLP;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [ ...r.querySelectorAll(s) ];
  const esc = t => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  }[c]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const G = window.gsap;
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("rm");
  const single = () => innerWidth < 900;
  const AC = window.AFRO_CONTACT || {};
  const pad = n => String(n).padStart(2, "0");
  const logoSrc = () => {
    const i = $(".nav-logo img");
    return i ? i.getAttribute("src") : "../assets/logo.png";
  };
  const byId = id => DATA && DATA.products.find(p => p.id === id);
  const go = id => {
    location.href = `singlecatalog.html?p=${encodeURIComponent(id)}&book=1`;
  };
  let fb, book, pages = [], spread = 0, turning = false, cur = null;
  function ensure() {
    if (fb) return;
    fb = document.createElement("dialog");
    fb.className = "fb ab-prod";
    fb.id = "afroBook";
    fb.setAttribute("data-lenis-prevent", "");
    fb.setAttribute("aria-labelledby", "abTitle");
    fb.innerHTML = `<div class="fb-top"><div><p class="fb-sub mono" id="abSub"></p><h2 class="display fb-title" id="abTitle"></h2></div>\n      <div class="fb-tools"><span class="mono" id="abPage"></span><button class="btn btn-light btn-sm" type="button" id="abQuote">Get quote</button><button class="qv-close fb-close" type="button" id="abClose" aria-label="Close">×</button></div></div>\n    <div class="fb-stage"><button class="fb-nav prev" type="button" id="abPrev" aria-label="Previous page">←</button><div class="fb-book" id="abBook"></div><button class="fb-nav next" type="button" id="abNext" aria-label="Next page">→</button></div>\n    <div class="fb-strip" id="abStrip" role="tablist" aria-label="Pages"></div>`;
    document.body.appendChild(fb);
    book = $("#abBook", fb);
    $("#abPrev", fb).addEventListener("click", () => turn(-1));
    $("#abNext", fb).addEventListener("click", () => turn(1));
    $("#abClose", fb).addEventListener("click", close);
    fb.addEventListener("cancel", e => {
      e.preventDefault();
      close();
    });
    fb.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") turn(1);
      if (e.key === "ArrowLeft") turn(-1);
    });
    fb.addEventListener("click", e => {
      if (e.target === fb) close();
    });
    $("#abStrip", fb).addEventListener("click", e => {
      const b = e.target.closest("[data-sp]");
      if (b) show(+b.dataset.sp);
    });
    $("#abQuote", fb).addEventListener("click", () => quote());
    book.addEventListener("click", e => {
      if (e.target.closest("[data-ab-quote]")) {
        e.preventDefault();
        quote();
      }
    });
    let sx = 0, sy = 0;
    book.addEventListener("touchstart", e => {
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }, {
      passive: true
    });
    book.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) turn(dx < 0 ? 1 : -1);
    }, {
      passive: true
    });
    addEventListener("resize", () => {
      if (fb.open) {
        buildStrip();
        show(spread);
      }
    });
  }
  function quote() {
    const name = `${cur.name} ${cur.model}`;
    const btn = document.querySelector("[data-quote]");
    close(() => {
      if (btn) {
        const t = document.createElement("button");
        t.type = "button";
        t.hidden = true;
        t.setAttribute("data-quote", "");
        t.dataset.product = name;
        document.body.appendChild(t);
        t.click();
        t.remove();
      } else window.open(`https://wa.me/${AC.whatsapp}?text=${encodeURIComponent("Hello Afromeds, please quote: " + name)}`, "_blank", "noopener");
    });
  }
  function productPages(p) {
    const L = [], specs = p.specs || [], feats = p.features || [], imgs = p.images || [];
    const app = (() => {
      const t = String(p.application || ""), ss = t.split(/(?<=\.)\s/);
      let o = "";
      for (const x of ss) {
        if ((o + " " + x).length > 230 && o) break;
        o = (o ? o + " " : "") + x;
      }
      return o.length > 260 ? o.slice(0, 257) + "…" : o;
    })();
    const foot = n => `<footer class="pg-foot mono"><span>Afromeds · ${esc(p.name)}</span><span>${pad(n)}</span></footer>`;
    const head = t => `<header class="pg-head mono"><span>${esc(t)}</span><span>${esc(p.model)}</span></header>`;
    L.push({
      k: "Cover",
      html: () => `<div class="pg pg-pcover">\n      <div class="pg-ptop"><span class="pg-plate"><img src="${logoSrc()}" alt="afromeds"></span><span class="mono pg-pk">Product catalogue ${(new Date).getFullYear()}</span></div>\n      <p class="mono pg-pmodel">${esc(p.catName)} · ${esc(p.subName)}</p>\n      <h3 class="pg-ptitle">${esc(p.name)}</h3><p class="mono pg-pmodel">Model ${esc(p.model)}</p>\n      <div class="pg-pphoto"><img src="${imgs[0] || p.thumb}" alt="${esc(p.name)}"></div>\n      <div class="pg-pfoot mono"><span>${specs.length} specifications · ${feats.length} features</span><span>${esc(AC.web || "afromeds.com")}</span></div></div>`
    });
    const figs = specs.filter(([, v]) => String(v).length < 22).slice(0, 4);
    L.push({
      k: "Overview",
      thumb: p.thumb,
      html: n => `<div class="pg">${head("Overview")}<p class="pg-k mono">What it is for</p><h3 class="pg-name">${esc(p.name)}</h3>\n      <p class="pg-big">${esc(app || `${p.name} ${p.model}, from the Afromeds ${p.subName.toLowerCase()} range.`)}</p>\n      <dl class="pg-figs">${figs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>\n      <div class="pg-photo pg-ophoto"><img src="${imgs[1] || imgs[0] || p.thumb}" alt=""></div>${foot(n)}</div>`
    });
    const PER = 13;
    for (let i = 0; i < specs.length; i += PER) {
      const part = specs.slice(i, i + PER), more = specs.length > PER;
      L.push({
        k: "Specs",
        html: n => `<div class="pg">${head("Specifications")}<p class="pg-k mono">Specifications${more ? ` · ${Math.floor(i / PER) + 1} of ${Math.ceil(specs.length / PER)}` : ""}</p>\n      <dl class="pg-specs one">${part.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>${foot(n)}</div>`
      });
    }
    if (feats.length) L.push({
      k: "Features",
      html: n => `<div class="pg">${head("Features")}<p class="pg-k mono">Features</p><h3 class="pg-name">Built to be <b class="grad">relied on.</b></h3>\n      <ol class="pg-flist">${feats.slice(0, 12).map(f => `<li>${esc(f)}</li>`).join("")}</ol>${foot(n)}</div>`
    });
    (p.tables || []).forEach((t, ti) => {
      if (!t || !t.length) return;
      const rows = t.slice(1, 15);
      L.push({
        k: "Options",
        html: n => `<div class="pg">${head("Rotors & options")}<p class="pg-k mono">Rotors & options${p.tables.length > 1 ? ` · ${ti + 1}` : ""}</p>\n      <div class="pg-tbl"><table><thead><tr>${t[0].map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${foot(n)}</div>`
      });
    });
    if (p.std && p.std.length || p.opt && p.opt.length) L.push({
      k: "Supply",
      html: n => `<div class="pg">${head("Supplied with")}\n      ${p.std && p.std.length ? `<p class="pg-k mono">Standard</p><ol class="pg-flist">${p.std.slice(0, 8).map(f => `<li>${esc(Array.isArray(f) ? f.join(" · ") : f)}</li>`).join("")}</ol>` : ""}\n      ${p.opt && p.opt.length ? `<p class="pg-k mono">Optional</p><ol class="pg-flist">${p.opt.slice(0, 8).map(f => `<li>${esc(Array.isArray(f) ? f.join(" · ") : f)}</li>`).join("")}</ol>` : ""}${foot(n)}</div>`
    });
    if (imgs.length > 1) L.push({
      k: "Photos",
      html: n => `<div class="pg">${head("Photographs")}<p class="pg-k mono">Photographs · ${Math.min(imgs.length, 4)}</p>\n      <div class="pg-gal">${imgs.slice(0, 4).map(s => `<figure><img src="${s}" alt="" loading="lazy"></figure>`).join("")}</div>${foot(n)}</div>`
    });
    L.push({
      k: "End",
      html: () => `<div class="pg pg-back"><p class="mono pg-k">Afromeds · ${esc(p.model)}</p><h3 class="display">Your voltage.<br>Your <b class="grad">quote.</b></h3>\n      <p>Prices depend on voltage, frequency, accessories and delivery. Tell us yours and we will reply with one written quotation for the ${esc(p.name)}.</p>\n      <div class="pg-btns"><button class="btn btn-light btn-sm" type="button" data-ab-quote>Request a quote</button>${AC.whatsapp ? `<a class="btn btn-ghost btn-sm" href="https://wa.me/${AC.whatsapp}?text=${encodeURIComponent(`Hello Afromeds, I would like a quote for the ${p.name} ${p.model}.`)}" target="_blank" rel="noopener">WhatsApp</a>` : ""}</div>\n      <div class="pg-cts mono">${AC.whatsappShow ? `<span>WhatsApp · <a href="https://wa.me/${AC.whatsapp}" target="_blank" rel="noopener">${AC.whatsappShow}</a></span>` : ""}${AC.phone ? `<span>Call · <a href="tel:${AC.phoneTel}">${AC.phone}</a></span>` : ""}${AC.email ? `<span>Email · <a href="mailto:${AC.email}">${AC.email}</a></span>` : ""}</div></div>`
    });
    return L;
  }
  const html = i => {
    const pg = pages[i];
    if (!pg) return '<div class="pg pg-blank"></div>';
    return pg.cache || (pg.cache = pg.html(i + 1));
  };
  const spreads = () => single() ? pages.map((_, i) => [ i ]) : (() => {
    const out = [ [ -1, 0 ] ];
    for (let i = 1; i < pages.length; i += 2) out.push([ i, i + 1 ]);
    return out;
  })();
  function buildStrip() {
    const imgs = cur.images || [];
    $("#abStrip", fb).innerHTML = spreads().map((s, i) => {
      const label = s[0] < 0 ? "Cover" : s.map(x => x + 1).filter(x => x <= pages.length).join("–");
      const pg = pages[s[s.length - 1]] || pages[s[0]];
      const ic = pg && (pg.k === "Cover" || pg.k === "Overview" || pg.k === "Photos") ? `<img src="${cur.thumb || imgs[0]}" alt="">` : `<span class="st-k mono">${pg ? pg.k : ""}</span>`;
      return `<button type="button" role="tab" data-sp="${i}" aria-label="Pages ${label}">${ic}<i class="mono">${label}</i></button>`;
    }).join("");
  }
  function show(si) {
    const sp = spreads();
    spread = clamp(si, 0, sp.length - 1);
    const [a, b] = sp[spread];
    book.className = "fb-book" + (single() ? " one" : "");
    book.innerHTML = single() ? `<div class="fb-page r">${html(a)}</div>` : `<div class="fb-page l">${a >= 0 ? html(a) : '<div class="pg pg-blank"></div>'}</div><div class="fb-page r">${b < pages.length ? html(b) : '<div class="pg pg-blank"></div>'}</div>`;
    $("#abPage", fb).textContent = single() ? `${a + 1} / ${pages.length}` : a < 0 ? `Cover · ${pages.length} pages` : `${a + 1}–${Math.min(b + 1, pages.length)} / ${pages.length}`;
    $$("#abStrip button", fb).forEach((t, i) => t.setAttribute("aria-selected", i === spread));
    const st = $('#abStrip button[aria-selected="true"]', fb);
    if (st) {
      const s = st.parentElement;
      s.scrollTo({
        left: st.offsetLeft - s.clientWidth / 2 + st.offsetWidth / 2,
        behavior: "smooth"
      });
    }
    $("#abPrev", fb).disabled = spread === 0;
    $("#abNext", fb).disabled = spread === sp.length - 1;
  }
  function turn(dir) {
    const sp = spreads(), to = spread + dir;
    if (turning || to < 0 || to >= sp.length) return;
    if (reduced() || single() || !G) {
      show(to);
      if (G && !reduced()) G.fromTo($(".fb-page.r", book), {
        opacity: 0,
        x: 40 * dir
      }, {
        opacity: 1,
        x: 0,
        duration: .45
      });
      return;
    }
    turning = true;
    const [na, nb] = sp[to], [ca, cb] = sp[spread];
    const leaf = document.createElement("div");
    leaf.className = "fb-leaf " + (dir > 0 ? "fwd" : "back");
    leaf.innerHTML = dir > 0 ? `<div class="face front">${html(cb)}</div><div class="face backf">${na >= 0 ? html(na) : ""}</div>` : `<div class="face front">${ca >= 0 ? html(ca) : ""}</div><div class="face backf">${html(nb)}</div>`;
    book.appendChild(leaf);
    if (dir > 0) $(".fb-page.r", book).innerHTML = nb < pages.length ? html(nb) : '<div class="pg pg-blank"></div>'; else $(".fb-page.l", book).innerHTML = na >= 0 ? html(na) : '<div class="pg pg-blank"></div>';
    G.fromTo(leaf, {
      rotateY: 0
    }, {
      rotateY: dir > 0 ? -180 : 180,
      duration: .95,
      ease: "power2.inOut",
      onComplete: () => {
        turning = false;
        show(to);
      }
    });
    G.fromTo(leaf.querySelector(".front"), {
      "--shade": 0
    }, {
      "--shade": .6,
      duration: .95,
      ease: "power2.in"
    });
  }
  function open(p) {
    ensure();
    cur = p;
    pages = productPages(p);
    turning = false;
    $("#abSub", fb).textContent = `Product catalogue · ${p.model} · ${pages.length} pages`;
    $("#abTitle", fb).textContent = p.name;
    buildStrip();
    show(0);
    if (window.__afroLenis) window.__afroLenis.stop();
    if (!fb.open) fb.showModal();
    document.documentElement.classList.add("qv-open", "ab-open");
    if (G && !reduced()) {
      G.fromTo(book, {
        rotateX: 18,
        y: 60,
        opacity: 0
      }, {
        rotateX: 0,
        y: 0,
        opacity: 1,
        duration: 1.1,
        ease: "expo.out"
      });
      G.from([ $(".fb-top", fb), $(".fb-strip", fb) ], {
        opacity: 0,
        y: 14,
        duration: .7,
        delay: .2
      });
    }
  }
  function close(after) {
    if (!fb || !fb.open) {
      typeof after === "function" && after();
      return;
    }
    const done = () => {
      fb.close();
      document.documentElement.classList.remove("ab-open");
      if (!document.querySelector("dialog[open]")) document.documentElement.classList.remove("qv-open");
      if (window.__afroLenis && !document.querySelector("dialog[open]")) window.__afroLenis.start();
      typeof after === "function" && after();
    };
    if (!G || reduced()) return done();
    G.to(book, {
      rotateX: 14,
      y: 40,
      opacity: 0,
      duration: .35,
      onComplete: () => {
        G.set(book, {
          clearProps: "all"
        });
        done();
      }
    });
  }
  const openProduct = id => {
    const p = byId(id);
    if (p) open(p); else go(id);
  };
  window.AfroBook = {
    openProduct: openProduct,
    close: close
  };
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-book-id]");
    if (!t) return;
    e.preventDefault();
    openProduct(t.dataset.bookId);
  });
  const qa = $(".qv-actions");
  if (qa && !$(".qv-book", qa)) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn btn-ghost qv-book";
    b.textContent = "Catalogue book";
    b.setAttribute("data-cursor", "");
    const full = $("#qvFull", qa);
    full ? qa.insertBefore(b, full) : qa.appendChild(b);
    b.addEventListener("click", () => {
      const id = $("#qvCmp") && $("#qvCmp").dataset.id || "";
      if (id) openProduct(id);
    });
  }
})();