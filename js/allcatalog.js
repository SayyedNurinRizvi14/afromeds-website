(() => {
  const DATA = window.ALLP;
  const CONFIG = {
    ease: "0.22,1,0.36,1",
    dur: {
      s: .6,
      m: .9,
      l: 1.4
    },
    quoteEndpoint: "",
    catalogueEndpoint: "",
    contact: window.AFRO_CONTACT,
    compareMax: 3,
    year: 2026,
    tiers: {
      high: {
        dust: 5e3,
        halo: 2e4,
        bloom: true
      },
      medium: {
        dust: 2500,
        halo: 12e3,
        bloom: true
      },
      low: {
        dust: 1300,
        halo: 7e3,
        bloom: false
      }
    }
  };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [ ...r.querySelectorAll(s) ];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
  const sstep = (a, b, v) => {
    const t = clamp((v - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  const isMobile = () => matchMedia("(max-width: 760px)").matches || innerWidth / innerHeight <= .8;
  const hfov = d => {
    const a = innerWidth / innerHeight;
    return a >= 1.6 ? d : 2 * Math.atan(Math.tan(d * Math.PI / 360) * 1.6 / a) * 180 / Math.PI;
  };
  const fitView = (cam, sel) => {
    const el = document.querySelector(sel), sec = el && (el.closest("section") || el);
    if (!el) return;
    let right = 0;
    const measure = () => {
      right = el.getBoundingClientRect().right + 24;
    };
    measure();
    addEventListener("resize", () => setTimeout(measure, 80));
    addEventListener("load", measure);
    let last = "";
    (function tick() {
      const W = innerWidth, H = innerHeight;
      let s = 1, x = 0, y = 0;
      if (right && !isMobile() && W < 1440) {
        const b = sec.getBoundingClientRect().bottom, k = Math.max(0, Math.min(1, (b - H * .45) / (H * .45)));
        const f0 = Math.min(.5, right / 1440), f = f0 + (Math.min(.64, right / W) - f0) * k;
        if (f > f0 + .004) {
          s = (1 - f) / (1 - f0);
          x = -(W * (f - f0 * s));
          y = -(H * (1 - s) / 2);
        }
      }
      const key = `${s.toFixed(4)}|${x.toFixed(1)}|${W}|${H}`;
      if (key !== last) {
        last = key;
        if (s === 1) cam.clearViewOffset(); else cam.setViewOffset(W * s, H * s, x, y, W, H);
      }
      requestAnimationFrame(tick);
    })();
  };
  const coarse = matchMedia("(pointer: coarse)").matches;
  const TAU = Math.PI * 2;
  const STILL = new URLSearchParams(location.search).has("still");
  const esc = t => String(t).replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  }[c]));
  const P = DATA.products, CATS = DATA.categories;
  const catName = id => (CATS.find(c => c.id === id) || {}).name || id;
  const sortName = p => p.name.replace(/^[−\-+]?\s*\d+\s*(?:°|º|˚)?\s*C\b\s*|^[−\-+]?\s*\d+\s*℃\s*/i, "").trim();
  const letter = p => {
    const c = sortName(p)[0].toUpperCase();
    return /[A-Z]/.test(c) ? c : "#";
  };
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    hero: 0,
    mouse: {
      nx: 0,
      ny: 0
    },
    compare: [],
    q: ""
  };
  try {
    const s = localStorage.getItem("afro-rm");
    if (s !== null) state.reduced = s === "1";
  } catch {}
  try {
    state.compare = JSON.parse(localStorage.getItem("afro-compare") || "[]").filter(id => P.some(p => p.id === id));
  } catch {}
  document.documentElement.classList.toggle("rm", state.reduced);
  window.__afroReady = true;
  gsap.registerPlugin(ScrollTrigger, CustomEase, Flip);
  CustomEase.create("afro", CONFIG.ease);
  gsap.defaults({
    ease: "afro",
    duration: CONFIG.dur.m
  });
  let lenis = null;
  if (!state.reduced && window.Lenis) {
    lenis = new Lenis({
      lerp: .085,
      smoothWheel: true
    });
    lenis.on("scroll", ScrollTrigger.update);
  }
  gsap.ticker.add(t => lenis && lenis.raf(t * 1e3));
  gsap.ticker.lagSmoothing(0);
  const scrollToEl = (el, off = -110) => lenis ? lenis.scrollTo(el, {
    offset: off
  }) : window.scrollTo({
    top: el.getBoundingClientRect().top + scrollY + off,
    behavior: "smooth"
  });
  async function loadShader(name) {
    if (window.__SHADERS && window.__SHADERS[name]) return window.__SHADERS[name];
    const r = await fetch(`../shaders/${name}`);
    if (!r.ok) throw new Error(name);
    return r.text();
  }
  const loadImg = src => new Promise((res, rej) => {
    const i = new Image;
    i.decoding = "async";
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = window.__IMG && window.__IMG[src] || src;
  });
  function pickTier(gl) {
    let name = "high";
    try {
      const dbg = gl.getExtension("WEBGL_debug_renderer_info"), gpu = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "" : "";
      const weak = /mali-4|mali-t|mali-g5|adreno \(tm\) [1-5]\d\d|powervr|intel.*hd graphics [2-5]/i.test(gpu), cores = navigator.hardwareConcurrency || 4;
      if (coarse || isMobile()) name = weak || cores <= 4 ? "low" : "medium"; else if (weak || cores <= 2) name = "medium";
      if (/swiftshader|llvmpipe/i.test(gpu)) name = "low";
    } catch {
      name = "medium";
    }
    const q = new URLSearchParams(location.search).get("q");
    return q && CONFIG.tiers[q] ? q : name;
  }
  const BOOKS = CATS.map(c => {
    const items = P.filter(p => p.cat === c.id);
    const subs = c.subs.map(s => ({
      ...s,
      items: items.filter(p => p.sub === s.id)
    })).filter(s => s.items.length);
    return {
      ...c,
      items: items,
      subs: subs,
      hero: items.find(p => /cwc101|stuf|bsc201|duv301|bm101|rtp101/.test(p.id)) || items[0]
    };
  });
  $("#cgN").textContent = BOOKS.length;
  $("#cgT").textContent = BOOKS.reduce((a, b) => a + b.subs.length, 0);
  const COVER = {
    w: 600,
    h: 820
  };
  const fontsReady = Promise.race([ Promise.all([ document.fonts.load("300 60px Unbounded"), document.fonts.load('500 16px "Geist Mono"'), document.fonts.load("400 18px Geist") ]), new Promise(r => setTimeout(r, 2500)) ]);
  let logoImg = null;
  const logoP = loadImg("../assets/logo.png").then(i => logoImg = i).catch(() => null);
  function wrap(ctx, text, x, y, maxW, lh) {
    const words = text.split(" ");
    let line = "", yy = y;
    words.forEach(w => {
      const t = line ? line + " " + w : w;
      if (ctx.measureText(t).width > maxW && line) {
        ctx.fillText(line, x, yy);
        line = w;
        yy += lh;
      } else line = t;
    });
    ctx.fillText(line, x, yy);
    return yy;
  }
  async function drawCover(b) {
    await fontsReady;
    await logoP;
    const c = document.createElement("canvas");
    c.width = COVER.w;
    c.height = COVER.h;
    const x = c.getContext("2d");
    const g = x.createRadialGradient(COVER.w * .5, COVER.h * .55, 40, COVER.w * .5, COVER.h * .55, COVER.h * .8);
    g.addColorStop(0, "#171b28");
    g.addColorStop(1, "#05060a");
    x.fillStyle = g;
    x.fillRect(0, 0, COVER.w, COVER.h);
    x.strokeStyle = "rgba(214,222,240,.05)";
    x.lineWidth = 1;
    for (let i = 0; i < COVER.w; i += 40) {
      x.beginPath();
      x.moveTo(i + .5, 0);
      x.lineTo(i + .5, COVER.h);
      x.stroke();
    }
    for (let j = 0; j < COVER.h; j += 40) {
      x.beginPath();
      x.moveTo(0, j + .5);
      x.lineTo(COVER.w, j + .5);
      x.stroke();
    }
    const lg = x.createLinearGradient(0, 0, COVER.w, 0);
    lg.addColorStop(0, "#1e8fe0");
    lg.addColorStop(.5, "#7d4fd6");
    lg.addColorStop(1, "#ff3d4a");
    x.fillStyle = lg;
    x.fillRect(0, 0, 14, COVER.h);
    if (logoImg) {
      const lw = 170, lh = lw * logoImg.height / logoImg.width;
      x.fillStyle = "#fff";
      x.beginPath();
      x.roundRect(44, 44, lw + 28, lh + 22, 10);
      x.fill();
      x.drawImage(logoImg, 58, 55, lw, lh);
    }
    x.fillStyle = "#8e95a3";
    x.font = '500 15px "Geist Mono", monospace';
    x.textAlign = "right";
    x.fillText(`CATALOGUE ${CONFIG.year}`, COVER.w - 44, 72);
    x.textAlign = "left";
    x.fillStyle = "#eef1f6";
    x.font = "300 66px Unbounded, sans-serif";
    const yEnd = wrap(x, b.name.toUpperCase(), 44, 190, COVER.w - 88, 72);
    x.fillStyle = lg;
    x.fillRect(44, yEnd + 26, 120, 3);
    x.fillStyle = "#a3aab8";
    x.font = "400 19px Geist, sans-serif";
    wrap(x, b.subs.map(s => s.name).join(" · "), 44, yEnd + 66, COVER.w - 88, 27);
    try {
      const im = await loadImg(b.hero.thumb);
      const s = Math.min(380 / im.width, 330 / im.height), w = im.width * s, h = im.height * s, cx = COVER.w / 2, base = COVER.h - 120;
      const gl = x.createRadialGradient(cx, base, 10, cx, base, 220);
      gl.addColorStop(0, "rgba(125,79,214,.55)");
      gl.addColorStop(1, "rgba(125,79,214,0)");
      x.fillStyle = gl;
      x.fillRect(0, base - 220, COVER.w, 260);
      x.drawImage(im, cx - w / 2, base - h, w, h);
    } catch {}
    x.fillStyle = "#8e95a3";
    x.font = '500 14px "Geist Mono", monospace';
    x.fillText(`${b.items.length} PRODUCTS · ${b.subs.length} TYPES`, 44, COVER.h - 44);
    x.textAlign = "right";
    x.fillText("AFROMEDS.COM", COVER.w - 44, COVER.h - 44);
    x.textAlign = "left";
    return c;
  }
  const covers = {};
  const coverURL = async b => {
    if (!covers[b.id]) covers[b.id] = await drawCover(b);
    try {
      return covers[b.id].toDataURL("image/webp", .9);
    } catch {
      return b.hero.thumb;
    }
  };
  const main = $("#lbMain");
  function libraryHTML() {
    return BOOKS.map(b => `<article class="lb-book" id="cat-${b.id}" data-book="${b.id}">\n    <button class="lb-cover" type="button" data-open="${b.id}" aria-label="Open the ${esc(b.name)} catalogue"><img alt="" data-cover="${b.id}" src="${b.hero.thumb}"><span class="lb-open mono">Open catalogue</span></button>\n    <div class="lb-info">\n      <p class="mono lb-meta">${b.items.length} products · ${b.subs.length} types · ${b.items.length + 3} pages</p>\n      <h3 class="display lb-name">${esc(b.name)}</h3>\n      <p class="lb-desc">${esc(b.blurb)} This catalogue brings together the full datasheet of every ${esc(b.name.toLowerCase())} model we supply, with specifications, features and typical applications.</p>\n      <div class="cta-row"><button class="btn btn-light btn-sm" type="button" data-open="${b.id}">Read online</button><button class="btn btn-ghost btn-sm" type="button" data-req="${esc(b.name)} catalogue (full range)">Email me the PDF</button></div>\n      <p class="mono lb-pdf">PDF catalogues by type</p>\n      <ul class="lb-types">${b.subs.map(s => `<li><span><b>${esc(s.name)}</b><i class="mono">${s.items.length} ${s.items.length === 1 ? "model" : "models"} · ${s.items.map(p => p.model).slice(0, 3).join(", ")}${s.items.length > 3 ? "…" : ""}</i></span>\n        <button type="button" class="lb-dl" data-open="${b.id}" data-at="${s.items[0].id}">Preview</button><button type="button" class="lb-dl" data-req="${esc(s.name)} catalogue">Download</button></li>`).join("")}</ul>\n    </div></article>`).join("");
  }
  main.innerHTML = libraryHTML();
  $("#lbToc").innerHTML = BOOKS.map(b => `<a href="#cat-${b.id}" data-toc="${b.id}">${esc(b.name)}<span>${b.items.length}</span></a>` + b.subs.map(s => `<a class="sub" href="#cat-${b.id}" data-toc="${b.id}">${esc(s.name)}<span>${s.items.length}</span></a>`).join("")).join("");
  BOOKS.forEach(async b => {
    const u = await coverURL(b);
    $$(`[data-cover="${b.id}"]`).forEach(i => i.src = u);
  });
  $("#lbToc").addEventListener("click", e => {
    const a = e.target.closest("[data-toc]");
    if (!a) return;
    e.preventDefault();
    scrollToEl($("#cat-" + a.dataset.toc), -100);
  });
  addEventListener("scroll", () => {
    let cur = null;
    $$(".lb-book").forEach(el => {
      if (el.getBoundingClientRect().top < innerHeight * .45) cur = el.dataset.book;
    });
    $$("#lbToc a:not(.sub)").forEach(a => a.classList.toggle("on", a.dataset.toc === cur));
  }, {
    passive: true
  });
  $("#lbQ").addEventListener("input", e => {
    const q = e.target.value.trim().toLowerCase();
    let n = 0;
    $$(".lb-book").forEach(el => {
      const b = BOOKS.find(x => x.id === el.dataset.book);
      const hay = [ b.name, b.blurb, ...b.subs.map(s => s.name), ...b.items.map(p => p.name + " " + p.model) ].join(" ").toLowerCase();
      const on = !q || hay.includes(q);
      el.hidden = !on;
      n += on;
    });
    $("#lbEmpty").hidden = n > 0;
    ScrollTrigger.refresh();
  });
  $("#lbClear").addEventListener("click", () => {
    $("#lbQ").value = "";
    $("#lbQ").dispatchEvent(new Event("input"));
  });
  const fb = $("#fb"), book = $("#fbBook");
  let pages = [], spread = 0, curBook = null, turning = false;
  const single = () => innerWidth < 900;
  function pageHTML(b, kind, p, n) {
    const foot = `<footer class="pg-foot mono"><span>Afromeds · ${esc(b.name)}</span><span>${String(n).padStart(2, "0")}</span></footer>`;
    if (kind === "cover") return `<div class="pg pg-cover"><img alt="${esc(b.name)} catalogue cover" data-cover="${b.id}" src=""></div>`;
    if (kind === "contents") return `<div class="pg pg-contents"><p class="mono pg-k">Contents</p><h3 class="display">${esc(b.name)}</h3><p class="pg-intro">${esc(b.blurb)}</p>\n    <ol>${b.subs.map(s => `<li class="pg-sec">${esc(s.name)}</li>` + s.items.map(it => `<li><button type="button" data-goto="${it.id}"><span>${esc(it.name)}</span><i class="mono">${it.model}</i><b class="mono">${String(pages.findIndex(x => x.p && x.p.id === it.id) + 1 || "").padStart(2, "0")}</b></button></li>`).join("")).join("")}</ol>${foot}</div>`;
    if (kind === "back") return `<div class="pg pg-back"><p class="mono pg-k">Afromeds</p><h3 class="display">Every figure<br>from the <b class="grad">datasheet.</b></h3><p>Prices depend on voltage, accessories and delivery location. Send us your list and we’ll reply with one written quote.</p><button class="btn btn-light btn-sm" type="button" data-quote data-product="${esc(b.name)} equipment">Request a quote</button><p class="mono pg-ed">Catalogue ${CONFIG.year} · specifications from the manufacturers’ datasheets</p></div>`;
    const specs = p.specs.slice(0, 9), app = (p.application || "").split(/(?<=\.)\s/)[0];
    return `<div class="pg pg-prod"><header class="pg-head mono"><span>${esc(p.subName)}</span><span>${p.model}</span></header>\n    <div class="pg-photo"><img src="${p.images[0]}" alt="${esc(p.name)}" loading="lazy"></div>\n    <h3 class="pg-name">${esc(p.name)}</h3>${app ? `<p class="pg-app">${esc(app)}</p>` : ""}\n    <dl class="pg-specs">${specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>\n    ${p.features.length ? `<ul class="pg-feat">${p.features.slice(0, 4).map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}\n    <div class="pg-act"><a class="lb-dl" href="singlecatalog.html?p=${p.id}">Product catalogue</a> <button type="button" class="lb-dl" data-quote data-product="${esc(p.name)} ${p.model}">Quote this model</button></div>${foot}</div>`;
  }
  function buildPages(b) {
    pages = [ {
      kind: "cover"
    }, {
      kind: "contents"
    } ];
    b.subs.forEach(s => s.items.forEach(p => pages.push({
      kind: "prod",
      p: p
    })));
    pages.push({
      kind: "back"
    });
    pages.forEach((pg, i) => pg.html = null);
  }
  const html = i => {
    const pg = pages[i];
    if (!pg) return '<div class="pg pg-blank"></div>';
    return pg.html || (pg.html = pageHTML(curBook, pg.kind, pg.p, i + 1));
  };
  const spreads = () => single() ? pages.map((_, i) => [ i ]) : (() => {
    const out = [ [ -1, 0 ] ];
    for (let i = 1; i < pages.length; i += 2) out.push([ i, i + 1 ]);
    return out;
  })();
  function show(si) {
    const sp = spreads();
    spread = clamp(si, 0, sp.length - 1);
    const [a, b] = sp[spread];
    book.className = "fb-book" + (single() ? " one" : "");
    book.innerHTML = single() ? `<div class="fb-page r">${html(a)}</div>` : `<div class="fb-page l">${a >= 0 ? html(a) : '<div class="pg pg-blank"></div>'}</div><div class="fb-page r">${b < pages.length ? html(b) : '<div class="pg pg-blank"></div>'}</div>`;
    fillCovers(book);
    $("#fbPage").textContent = single() ? `${a + 1} / ${pages.length}` : a < 0 ? `Cover · ${pages.length} pages` : `${a + 1}–${Math.min(b + 1, pages.length)} / ${pages.length}`;
    $$("#fbStrip button").forEach((t, i) => t.setAttribute("aria-selected", i === spread));
    const st = $('#fbStrip button[aria-selected="true"]');
    st && st.scrollIntoView({
      block: "nearest",
      inline: "center"
    });
    $("#fbPrev").disabled = spread === 0;
    $("#fbNext").disabled = spread === sp.length - 1;
  }
  function fillCovers(root) {
    $$("img[data-cover]", root).forEach(async i => {
      if (!i.getAttribute("src")) i.src = await coverURL(BOOKS.find(b => b.id === i.dataset.cover));
    });
  }
  function turn(dir) {
    const sp = spreads(), to = spread + dir;
    if (turning || to < 0 || to >= sp.length) return;
    if (state.reduced || single()) {
      if (!state.reduced && single()) gsap.fromTo(".fb-page.r", {
        opacity: 0,
        x: 40 * dir
      }, {
        opacity: 1,
        x: 0,
        duration: .45
      });
      show(to);
      if (single() && !state.reduced) gsap.fromTo(".fb-page.r", {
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
    fillCovers(leaf);
    if (dir > 0) $(".fb-page.r", book).innerHTML = nb < pages.length ? html(nb) : '<div class="pg pg-blank"></div>'; else $(".fb-page.l", book).innerHTML = na >= 0 ? html(na) : '<div class="pg pg-blank"></div>';
    fillCovers(book);
    gsap.fromTo(leaf, {
      rotateY: dir > 0 ? 0 : 0
    }, {
      rotateY: dir > 0 ? -180 : 180,
      duration: .95,
      ease: "power2.inOut",
      onComplete: () => {
        turning = false;
        show(to);
      }
    });
    gsap.fromTo(leaf.querySelector(".front"), {
      "--shade": 0
    }, {
      "--shade": .6,
      duration: .95,
      ease: "power2.in"
    });
  }
  function openBook(id, atProduct) {
    curBook = BOOKS.find(b => b.id === id);
    buildPages(curBook);
    $("#fbSub").textContent = `Catalogue ${CONFIG.year} · ${curBook.items.length} products · ${pages.length} pages`;
    $("#fbTitle").textContent = curBook.name;
    $("#fbReq").dataset.req = `${curBook.name} catalogue (full range)`;
    const sp = spreads();
    $("#fbStrip").innerHTML = sp.map((s, i) => {
      const pg = pages[s[s.length - 1]] || pages[s[0]];
      const label = s[0] < 0 ? "Cover" : s.map(x => x + 1).filter(x => x <= pages.length).join("–");
      const img = pg && pg.p ? `<img src="${pg.p.thumb}" alt="">` : `<span class="st-k mono">${pg && pg.kind === "contents" ? "Index" : pg && pg.kind === "back" ? "End" : "Cover"}</span>`;
      return `<button type="button" role="tab" data-sp="${i}" aria-label="Pages ${label}">${img}<i class="mono">${label}</i></button>`;
    }).join("");
    let si = 0;
    if (atProduct) {
      const pi = pages.findIndex(x => x.p && x.p.id === atProduct);
      si = sp.findIndex(s => s.includes(pi));
    }
    show(Math.max(0, si));
    lenis && lenis.stop();
    fb.showModal();
    document.documentElement.classList.add("qv-open");
    if (!state.reduced) {
      gsap.fromTo(".fb-book", {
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
      gsap.from([ ".fb-top", ".fb-strip" ], {
        opacity: 0,
        y: 14,
        duration: .7,
        delay: .2
      });
    }
  }
  function closeBook() {
    if (!fb.open) return;
    const done = () => {
      fb.close();
      document.documentElement.classList.remove("qv-open");
      lenis && lenis.start();
    };
    state.reduced ? done() : gsap.to(".fb-book", {
      rotateX: 14,
      y: 40,
      opacity: 0,
      duration: .35,
      onComplete: () => {
        gsap.set(".fb-book", {
          clearProps: "all"
        });
        done();
      }
    });
  }
  $("#fbPrev").addEventListener("click", () => turn(-1));
  $("#fbNext").addEventListener("click", () => turn(1));
  $("#fbClose").addEventListener("click", closeBook);
  fb.addEventListener("cancel", e => {
    e.preventDefault();
    closeBook();
  });
  fb.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") turn(1);
    if (e.key === "ArrowLeft") turn(-1);
  });
  $("#fbStrip").addEventListener("click", e => {
    const b = e.target.closest("[data-sp]");
    if (b) show(+b.dataset.sp);
  });
  book.addEventListener("click", e => {
    const g = e.target.closest("[data-goto]");
    if (g) {
      const pi = pages.findIndex(x => x.p && x.p.id === g.dataset.goto);
      show(spreads().findIndex(s => s.includes(pi)));
      return;
    }
    if (e.target.closest("button,a")) return;
    const r = book.getBoundingClientRect();
    turn(e.clientX > r.left + r.width / 2 ? 1 : -1);
  });
  let sx = null;
  book.addEventListener("touchstart", e => sx = e.touches[0].clientX, {
    passive: true
  });
  book.addEventListener("touchend", e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) turn(dx < 0 ? 1 : -1);
    sx = null;
  });
  addEventListener("resize", () => {
    if (fb.open) show(0);
  });
  document.addEventListener("click", e => {
    const o = e.target.closest("[data-open]");
    if (o) {
      e.preventDefault();
      openBook(o.dataset.open, o.dataset.at);
    }
  });
  const req = $("#req");
  function openReq(what) {
    $("#reqWhat").textContent = what;
    $("#reqNote").textContent = "";
    req.dataset.what = what;
    lenis && lenis.stop();
    req.showModal();
    $("#r-name").focus();
  }
  req.addEventListener("close", () => {
    if (!fb.open) lenis && lenis.start();
  });
  $("#reqClose").addEventListener("click", () => req.close());
  req.addEventListener("click", e => {
    if (e.target === req) req.close();
  });
  document.addEventListener("click", e => {
    const r = e.target.closest("[data-req]");
    if (r) {
      e.preventDefault();
      openReq(r.dataset.req);
    }
  });
  $("#cgAll").addEventListener("click", () => openReq(`All ${BOOKS.length} Afromeds catalogues`));
  $("#reqForm").addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target, note = $("#reqNote"), data = Object.fromEntries(new FormData(f));
    data.catalogue = req.dataset.what;
    if (!data.name || !/^\S+@\S+\.\S+$/.test(data.email || "")) {
      note.textContent = "Add your name and a valid email address.";
      return;
    }
    if (!CONFIG.catalogueEndpoint) {
      afroSend(data, note, f, "Catalogue request — afromeds.com");
      return;
    }
    try {
      const r = await fetch(CONFIG.catalogueEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      note.textContent = r.ok ? "Sent. Check your inbox in a few minutes." : "Could not send. Please try again or WhatsApp us.";
      if (r.ok) f.reset();
    } catch {
      note.textContent = "Could not send. Please try again or WhatsApp us.";
    }
  });
  let GL = null;
  async function initGL() {
    const THREE = window.AFRO3.THREE;
    THREE.ColorManagement.enabled = false;
    const {EffectComposer: EffectComposer, RenderPass: RenderPass, UnrealBloomPass: UnrealBloomPass, ShaderPass: ShaderPass} = window.AFRO3;
    const canvas = $("#gl");
    canvas.style.touchAction = "pan-y";
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    const tier = CONFIG.tiers[pickTier(renderer.getContext())];
    renderer.setClearColor(460812, 1);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(innerWidth, innerHeight, false);
    renderer.toneMapping = THREE.NoToneMapping;
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(isMobile() ? 50 : hfov(32), innerWidth / innerHeight, .1, 100), clock = new THREE.Clock;
    fitView(camera, ".cg-copy");
    camera.position.set(0, 1.3, 10);
    const colorspace = s => s.includes("colorspace_fragment") ? s : s.replace(/}\s*$/, "  #include <colorspace_fragment>\n}");
    const [dv, pf, gf] = await Promise.all([ "dust.vert.glsl", "particles.frag.glsl", "grade.frag.glsl" ].map(loadShader));
    const R = Math.random, uTime = {
      value: 0
    }, uPR = {
      value: renderer.getPixelRatio()
    }, uFocus = {
      value: 10
    };
    const D = tier.dust, dg = new THREE.BufferGeometry, dp = new Float32Array(D * 3), dc = new Float32Array(D * 3), dr = new Float32Array(D);
    const pal = [ [ 0, .178, .497 ], [ .107, .03, .351 ], [ .863, .027, .041 ], [ .6, .65, .75 ] ];
    for (let i = 0; i < D; i++) {
      dp[i * 3] = (R() - .5) * 26;
      dp[i * 3 + 1] = (R() - .5) * 15;
      dp[i * 3 + 2] = -14 + R() * 18;
      const c = pal[R() < .38 ? 0 : R() < .55 ? 1 : R() < .75 ? 2 : 3], b = .25 + R() * .5;
      dc.set([ c[0] * b, c[1] * b, c[2] * b ], i * 3);
      dr[i] = R();
    }
    dg.setAttribute("position", new THREE.BufferAttribute(dp, 3));
    dg.setAttribute("aColor", new THREE.BufferAttribute(dc, 3));
    dg.setAttribute("aRand", new THREE.BufferAttribute(dr, 1));
    scene.add(Object.assign(new THREE.Points(dg, new THREE.ShaderMaterial({
      vertexShader: dv,
      fragmentShader: colorspace(pf),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: uTime,
        uSize: {
          value: 1.1
        },
        uPixelRatio: uPR,
        uFocus: uFocus,
        uDrift: {
          value: new THREE.Vector3
        },
        uOpacity: {
          value: 1
        },
        uWarmMix: {
          value: 0
        }
      }
    })), {
      frustumCulled: false
    }));
    const shelf = new THREE.Group;
    scene.add(shelf);
    const RAD = 3.4, BW = 1.5, BH = BW * COVER.h / COVER.w, BD = .2, FLOOR = -BH / 2;
    const N = tier.halo, hg = new THREE.BufferGeometry, hA = new Float32Array(N), hR = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      hA[i] = R() * TAU;
      hR[i] = R() < .6 ? RAD + .9 + (R() - .5) * .16 : Math.sqrt(R()) * (RAD + .8);
    }
    hg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    hg.setAttribute("aA", new THREE.BufferAttribute(hA, 1));
    hg.setAttribute("aR", new THREE.BufferAttribute(hR, 1));
    const hU = {
      uTime: uTime,
      uPR: uPR,
      uRot: {
        value: 0
      }
    };
    shelf.add(Object.assign(new THREE.Points(hg, new THREE.ShaderMaterial({
      uniforms: hU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uPR, uRot; attribute float aA, aR; varying vec3 vC; varying float vA;\n      vec3 pal(float t){ vec3 b=vec3(0.0,0.178,0.497), p=vec3(0.107,0.03,0.351), r=vec3(0.863,0.027,0.041); t=fract(t); return t<0.5?mix(b,p,t*2.0):mix(p,r,(t-0.5)*2.0); }\n      void main(){ bool rim = aR > ${(RAD + .6).toFixed(2)}; float a = aA + uRot * (rim ? 1.0 : .5); vec3 p = vec3(cos(a) * aR, ${FLOOR.toFixed(3)} - 0.02, sin(a) * aR);\n        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = (rim ? 1.8 : 1.1) * uPR * (8.0 / -mv.z);\n        vC = pal(aA / 6.2831) * (rim ? 1.3 : .4); vA = rim ? 0.9 : 0.3; }`,
      fragmentShader: `varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if(d > 0.5) discard; float s = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vC * (1.3 + s * 1.6), s * s * vA);\n      #include <colorspace_fragment>\n    }`
    })), {
      frustumCulled: false
    }));
    const tex = c => {
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.NoColorSpace;
      t.anisotropy = 8;
      return t;
    };
    const edgeC = document.createElement("canvas");
    edgeC.width = 64;
    edgeC.height = 256;
    {
      const x = edgeC.getContext("2d");
      x.fillStyle = "#d9dce3";
      x.fillRect(0, 0, 64, 256);
      for (let i = 0; i < 64; i += 2) {
        x.fillStyle = `rgba(0,0,0,${.05 + Math.random() * .08})`;
        x.fillRect(i, 0, 1, 256);
      }
    }
    const spineC = document.createElement("canvas");
    spineC.width = 64;
    spineC.height = 512;
    {
      const x = spineC.getContext("2d");
      const g = x.createLinearGradient(0, 0, 0, 512);
      g.addColorStop(0, "#1e8fe0");
      g.addColorStop(.5, "#7d4fd6");
      g.addColorStop(1, "#ff3d4a");
      x.fillStyle = g;
      x.fillRect(0, 0, 64, 512);
    }
    const edgeT = tex(edgeC), spineT = tex(spineC);
    const books = [];
    for (let i = 0; i < BOOKS.length; i++) {
      const b = BOOKS[i], cv = await drawCover(b);
      covers[b.id] = covers[b.id] || cv;
      const coverT = tex(cv);
      const ic = document.createElement("canvas");
      ic.width = 600;
      ic.height = 820;
      {
        const x = ic.getContext("2d");
        {
          const bg = x.createLinearGradient(0, 0, 0, 820);
          bg.addColorStop(0, "#151927");
          bg.addColorStop(1, "#0b0d14");
          x.fillStyle = bg;
        }
        x.fillRect(0, 0, 600, 820);
        x.fillStyle = "#a585f2";
        x.font = '500 14px "Geist Mono", monospace';
        x.fillText("CONTENTS", 44, 70);
        x.fillStyle = "#eef0f6";
        x.font = "300 40px Unbounded, sans-serif";
        x.fillText(b.name.toUpperCase(), 44, 130);
        x.font = "400 18px Geist, sans-serif";
        b.items.slice(0, 16).forEach((p, k) => {
          x.fillStyle = "#d7dbe4";
          x.fillText(p.name, 44, 190 + k * 36);
          x.fillStyle = "#7f8798";
          x.textAlign = "right";
          x.fillText(String(k + 3).padStart(2, "0"), 556, 190 + k * 36);
          x.textAlign = "left";
        });
      }
      const g = new THREE.Group;
      const dark = new THREE.MeshBasicMaterial({
        color: 724243
      });
      const block = new THREE.Mesh(new THREE.BoxGeometry(BW * .985, BH * .985, BD * .8), [ new THREE.MeshBasicMaterial({
        map: edgeT
      }), new THREE.MeshBasicMaterial({
        map: spineT
      }), new THREE.MeshBasicMaterial({
        map: edgeT
      }), new THREE.MeshBasicMaterial({
        map: edgeT
      }), new THREE.MeshBasicMaterial({
        map: tex(ic)
      }), dark ]);
      g.add(block);
      const back = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), dark);
      back.position.z = -BD * .42;
      back.rotation.y = Math.PI;
      g.add(back);
      const pivot = new THREE.Group;
      pivot.position.set(-BW / 2, 0, BD * .42);
      g.add(pivot);
      const cover = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), new THREE.MeshBasicMaterial({
        map: coverT,
        side: THREE.FrontSide
      }));
      cover.position.x = BW / 2;
      pivot.add(cover);
      const inner = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), new THREE.MeshBasicMaterial({
        color: 1382442,
        side: THREE.BackSide
      }));
      inner.position.x = BW / 2;
      pivot.add(inner);
      const refl = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), new THREE.MeshBasicMaterial({
        map: coverT,
        transparent: true,
        opacity: .1,
        depthWrite: false
      }));
      refl.scale.y = -1;
      refl.position.set(0, -BH - .02, BD * .42);
      g.add(refl);
      g.userData = {
        b: b,
        pivot: pivot,
        a: i / BOOKS.length * TAU,
        open: 0,
        hover: 0,
        cover: cover
      };
      shelf.add(g);
      books.push(g);
    }
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    let bloom = null;
    if (tier.bloom) {
      bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .35, .3, .98);
      composer.addPass(bloom);
    }
    const sV = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }";
    const grade = new ShaderPass({
      defines: {
        STREAK_TAPS: 0
      },
      uniforms: {
        tDiffuse: {
          value: null
        },
        uRes: {
          value: new THREE.Vector2(innerWidth, innerHeight)
        },
        uTime: {
          value: 0
        },
        uWarm: {
          value: 0
        },
        uAberration: {
          value: 0
        },
        uGrain: {
          value: 0
        },
        uStreak: {
          value: 0
        },
        uPulse: {
          value: 0
        }
      },
      vertexShader: sV,
      fragmentShader: gf
    });
    composer.addPass(grade);
    let rot = 0, rotT = 0, drag = null, hovered = null, idle = 0;
    const ray = new THREE.Raycaster, ndc = new THREE.Vector2, STEP = TAU / BOOKS.length;
    canvas.addEventListener("pointerdown", e => {
      drag = {
        x: e.clientX,
        r: rotT,
        moved: 0
      };
    });
    addEventListener("pointermove", e => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      drag.moved = Math.max(drag.moved, Math.abs(dx));
      rotT = drag.r + dx * .006;
    });
    addEventListener("pointerup", () => {
      if (!drag) return;
      const click = drag.moved < 6;
      drag = null;
      rotT = Math.round(rotT / STEP) * STEP;
      idle = 0;
      if (click && hovered && state.hero < .9) {
        const front = frontBook();
        if (hovered === front) openBook(hovered.userData.b.id); else {
          const k = books.indexOf(hovered);
          rotT = -books[k].userData.a + Math.PI / 2 * 0;
          rotT = nearestRot(k);
        }
      }
    });
    const nearestRot = k => {
      const target = -books[k].userData.a;
      let best = target;
      for (let m = -3; m <= 3; m++) {
        const c = target + m * TAU;
        if (Math.abs(c - rotT) < Math.abs(best - rotT)) best = c;
      }
      return best;
    };
    const frontBook = () => books.reduce((a, g) => Math.cos(g.userData.a + rot) > Math.cos(a.userData.a + rot) ? g : a, books[0]);
    let running = true;
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      clock.getDelta();
    });
    const lbl = {
      sub: $("#cgLabelSub"),
      name: $("#cgLabelName"),
      box: $("#cgLabel")
    };
    let last = null;
    function frame() {
      if (!running) return;
      const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
      uTime.value = t;
      grade.uniforms.uTime.value = t;
      const mob = isMobile(), k = state.reduced || STILL ? 30 : 3.5;
      idle += dt;
      if (!drag && !STILL && !state.reduced && idle > 4.5) {
        idle = 0;
        rotT -= STEP;
      }
      rot = damp(rot, rotT - state.hero * 2.2, k, dt);
      hU.uRot.value = rot * .4 + t * .03;
      shelf.position.x = damp(shelf.position.x, mob ? 0 : 2.5, k, dt);
      shelf.position.y = damp(shelf.position.y, (mob ? 1.2 : 0) + sstep(.9, 1.3, state.hero) * 2.5, k, dt);
      shelf.scale.setScalar(damp(shelf.scale.x, mob ? .52 : .78, k, dt));
      shelf.visible = state.hero < 1.22;
      hovered = null;
      if (!coarse && state.hero < .9) {
        ndc.set(state.mouse.nx, -state.mouse.ny);
        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(books.map(g => g.userData.cover), false)[0];
        if (hit) hovered = books.find(g => g.userData.cover === hit.object);
      }
      canvas.style.cursor = hovered ? "pointer" : drag ? "grabbing" : "grab";
      const front = frontBook();
      books.forEach(g => {
        const ud = g.userData, a = ud.a + rot, depth = (Math.cos(a) + 1) / 2;
        g.position.set(Math.sin(a) * RAD, Math.sin(t * .7 + ud.a * 3) * .04 + (g === front ? .12 : 0), Math.cos(a) * RAD);
        g.rotation.y = a * .55 + (g === front ? state.mouse.nx * .18 : 0);
        ud.hover = damp(ud.hover, g === hovered ? 1 : 0, 8, dt);
        ud.open = damp(ud.open, g === front ? .42 + ud.hover * .25 + Math.sin(t * 1.2) * .03 : ud.hover * .2, 3, dt);
        ud.pivot.rotation.y = -ud.open * 1.35;
        g.scale.setScalar(.8 + depth * .32 + ud.hover * .05);
      });
      if (front !== last) {
        last = front;
        const b = front.userData.b;
        lbl.sub.textContent = `${b.items.length} products · ${b.subs.length} types`;
        lbl.name.textContent = b.name;
      }
      lbl.box.style.opacity = 1 - sstep(.7, 1, state.hero);
      camera.position.x = damp(camera.position.x, state.mouse.nx * .3, 3, dt);
      camera.position.y = damp(camera.position.y, 1.3 - state.mouse.ny * .15, 3, dt);
      camera.lookAt(mob ? 0 : 1.25, .05, 0);
      uFocus.value = camera.position.distanceTo(shelf.position);
      composer.render();
    }
    addEventListener("resize", () => {
      camera.aspect = innerWidth / innerHeight;
      camera.fov = isMobile() ? 50 : hfov(32);
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
      composer.setSize(innerWidth, innerHeight);
      grade.uniforms.uRes.value.set(innerWidth, innerHeight);
    });
    GL = {
      frame: frame
    };
    return GL;
  }
  const dlg = $("#quote");
  function openQuote(product) {
    $("#q-msg").value = product ? `Quote for: ${product}\n` : "";
    $("#formNote").textContent = "";
    lenis && lenis.stop();
    dlg.showModal();
    $("#q-name").focus();
  }
  dlg.addEventListener("close", () => lenis && lenis.start());
  $("#quoteClose").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => {
    if (e.target === dlg) dlg.close();
  });
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-quote]");
    if (!el) return;
    e.preventDefault();
    openQuote(el.dataset.product);
  });
  $("#quoteForm").addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target, note = $("#formNote"), data = Object.fromEntries(new FormData(f));
    if (!data.name || !(data.email || data.phone)) {
      note.textContent = "Add your name and an email or phone number.";
      return;
    }
    if (!CONFIG.quoteEndpoint) {
      afroSend(data, note, f);
      return;
    }
    try {
      const r = await fetch(CONFIG.quoteEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      note.textContent = r.ok ? "Request received. We will reply within working hours." : "Could not send. Please call or WhatsApp us.";
      if (r.ok) f.reset();
    } catch {
      note.textContent = "Could not send. Please call or WhatsApp us.";
    }
  });
  $$("[data-whatsapp]").forEach(a => {
    if (CONFIG.contact.whatsapp) {
      a.href = `https://wa.me/${CONFIG.contact.whatsapp}`;
      a.target = "_blank";
      a.rel = "noopener";
    } else a.addEventListener("click", e => {
      e.preventDefault();
      openQuote();
      $("#formNote").textContent = "WhatsApp number not added yet (CONFIG.contact.whatsapp).";
    });
  });
  const cur = $(".cursor"), qx = gsap.quickTo(cur, "x", {
    duration: .22,
    ease: "power3"
  }), qy = gsap.quickTo(cur, "y", {
    duration: .22,
    ease: "power3"
  });
  addEventListener("pointermove", e => {
    qx(e.clientX);
    qy(e.clientY);
    state.mouse.nx = e.clientX / innerWidth * 2 - 1;
    state.mouse.ny = e.clientY / innerHeight * 2 - 1;
  }, {
    passive: true
  });
  if (!coarse) $$(".magnetic").forEach(el => {
    el.addEventListener("pointermove", e => {
      if (state.reduced) return;
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - r.left - r.width / 2) * .3,
        y: (e.clientY - r.top - r.height / 2) * .35,
        duration: CONFIG.dur.s
      });
    });
    el.addEventListener("pointerleave", () => gsap.to(el, {
      x: 0,
      y: 0,
      duration: CONFIG.dur.m
    }));
  });
  const SCR = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/";
  $$(".scr").forEach(el => {
    const txt = el.textContent;
    let busy = false;
    el.closest("a").addEventListener("pointerenter", () => {
      if (busy || state.reduced) return;
      busy = true;
      const o = {
        p: 0
      };
      gsap.to(o, {
        p: 1,
        duration: .5,
        ease: "none",
        onUpdate() {
          el.textContent = [ ...txt ].map((c, i) => i / txt.length < o.p ? c : SCR[Math.random() * SCR.length | 0]).join("");
        },
        onComplete() {
          el.textContent = txt;
          busy = false;
        }
      });
    });
  });
  const heroEl = $("#hero");
  const heroProgress = () => {
    const span = heroEl.offsetHeight - innerHeight;
    return clamp((scrollY - heroEl.offsetTop) / Math.max(1, span), 0, 1.4);
  };
  addEventListener("scroll", () => {
    state.hero = heroProgress();
  }, {
    passive: true
  });
  state.hero = heroProgress();
  function intro() {
    document.body.classList.add("ready");
    if (state.reduced || STILL) return;
    gsap.fromTo(".cg-title span", {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".cg-copy .eyebrow", ".cg-lede", ".cg-copy .cta-row", ".cg-label", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from([ ".lb-head > *", ".lb-side" ], {
      y: 40,
      opacity: 0,
      stagger: .07,
      duration: CONFIG.dur.l,
      scrollTrigger: {
        trigger: "#library",
        start: "top 85%"
      }
    });
    $$(".lb-book").forEach(el => {
      gsap.from($(".lb-cover", el), {
        rotateY: -35,
        x: -40,
        opacity: 0,
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%"
        }
      });
      gsap.from($$(".lb-info > *", el), {
        y: 30,
        opacity: 0,
        stagger: .05,
        duration: 1.1,
        scrollTrigger: {
          trigger: el,
          start: "top 85%"
        }
      });
    });
  }
  (async () => {
    try {
      const gl = await Promise.race([ initGL(), new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 2e4)) ]);
      gsap.ticker.add(gl.frame);
    } catch (e) {
      console.warn("WebGL unavailable → static fallback", e);
      document.documentElement.classList.add("no-webgl");
    }
    await Promise.race([ document.fonts.ready, new Promise(r => setTimeout(r, 2e3)) ]);
    intro();
    ScrollTrigger.refresh();
    const open = new URLSearchParams(location.search).get("open");
    if (open && BOOKS.some(b => b.id === open)) openBook(open);
  })();
})();