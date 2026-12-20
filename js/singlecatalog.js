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
    contact: window.AFRO_CONTACT,
    compareMax: 3,
    year: 2026,
    tiers: {
      high: {
        dust: 5e3,
        seg: 120,
        bloom: true
      },
      medium: {
        dust: 2500,
        seg: 90,
        bloom: true
      },
      low: {
        dust: 1300,
        seg: 64,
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
    compare: []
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
  const ORDER = CATS.flatMap(c => P.filter(p => p.cat === c.id));
  const pid = new URLSearchParams(location.search).get("p");
  const PR = P.find(p => p.id === pid) || P.find(p => p.id === "lt-cwc101") || P[0];
  const idx = ORDER.indexOf(PR);
  document.title = `${PR.name} ${PR.model} — Product catalogue — Afromeds`;
  const firstSentence = t => (t || "").split(/(?<=\.)\s/)[0];
  const overview = PR.application || `${PR.name} ${PR.model} from the Afromeds ${PR.catName.toLowerCase()} range.`;
  $("#pcRange").textContent = `${PR.catName} · ${PR.subName}`;
  $("#pcName").innerHTML = esc(PR.name).replace(/(\S+)$/, '<b class="grad">$1</b>');
  $("#pcModel").textContent = `Model ${PR.model} · ${CONFIG.year} edition`;
  $("#pcLede").textContent = firstSentence(overview);
  $("#pcQuote").dataset.product = `${PR.name} ${PR.model}`;
  $("#pcPick").innerHTML = CATS.map(c => `<optgroup label="${esc(c.name)}">${P.filter(p => p.cat === c.id).map(p => `<option value="${p.id}" ${p === PR ? "selected" : ""}>${esc(p.name)} · ${p.model}</option>`).join("")}</optgroup>`).join("");
  const go = p => {
    location.href = "singlecatalog.html?p=" + p.id;
  };
  $("#pcPick").addEventListener("change", e => go(P.find(p => p.id === e.target.value)));
  $("#pcPrev").addEventListener("click", () => go(ORDER[(idx - 1 + ORDER.length) % ORDER.length]));
  $("#pcNext").addEventListener("click", () => go(ORDER[(idx + 1) % ORDER.length]));
  $("#pcPdf").addEventListener("click", () => {
    try {
      window.print();
    } catch {}
  });
  $("#pcBook").dataset.bookId = PR.id;
  if (new URLSearchParams(location.search).has("book") && window.AfroBook) setTimeout(() => window.AfroBook.openProduct(PR.id), 1500);
  const volts = [ 100, 110, 115, 120, 220, 230, 240, 415, 480 ].map(v => `<option>${v} V</option>`).join("");
  const foot = n => `<footer class="dp-foot mono"><span>Afromeds · ${esc(PR.catName)} · ${PR.model}</span><span>${String(n).padStart(2, "0")}</span></footer>`;
  const head2 = t => `<header class="dp-head mono"><span>${t}</span><span>${esc(PR.name)}</span></header>`;
  const PAGES = [];
  PAGES.push({
    id: "cover",
    t: "Cover",
    html: `<article class="dp dp-cover" id="pg-cover">\n  <div class="dp-c-top"><span class="dp-logo"><img src="../assets/logo.png" alt="afromeds"></span><span class="mono">Product catalog · ${CONFIG.year}</span></div>\n  <p class="mono dp-k">${esc(PR.catName)} · ${esc(PR.subName)}</p>\n  <h2 class="dp-c-name">${esc(PR.name)}</h2><p class="mono dp-c-model">${PR.model}</p>\n  <div class="dp-c-photo"><img src="${PR.images[0]}" alt="${esc(PR.name)} ${PR.model}"></div>\n  <ul class="dp-c-feat">${PR.features.slice(0, 3).map(f => `<li>${esc(f)}</li>`).join("")}</ul>\n  <footer class="dp-c-foot mono"><span>${CONFIG.contact.email || "Request a quote at " + CONFIG.contact.web}</span><span>${CONFIG.contact.web}</span><span>01</span></footer></article>`
  });
  PAGES.push({
    id: "info",
    t: "Product information",
    html: `<article class="dp" id="pg-info">${head2("Product information")}\n  <h3 class="dp-h">Overview</h3><p class="dp-p">${esc(overview)}</p>\n  <h3 class="dp-h">Technical specifications</h3>\n  <table class="dp-spec"><tbody>${PR.specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>${foot(2)}</article>`
  });
  PAGES.push({
    id: "features",
    t: "Features & applications",
    html: `<article class="dp" id="pg-features">${head2("Product details")}\n  <p class="mono dp-k">Product benefits</p><h3 class="dp-h">Key features</h3>\n  <ol class="dp-feat">${(PR.features.length ? PR.features : [ "Full specification on request" ]).map(f => `<li>${esc(f)}</li>`).join("")}</ol>\n  <p class="mono dp-k">Where it is used</p><h3 class="dp-h">Applications</h3><p class="dp-p">${esc(overview)}</p>\n  <div class="dp-photo2">${PR.images.slice(1, 3).map(f => `<img src="${f}" alt="">`).join("") || `<img src="${PR.images[0]}" alt="">`}</div>${foot(3)}</article>`
  });
  const hasDetails = PR.tables.length || PR.std.length || PR.opt.length;
  if (hasDetails) PAGES.push({
    id: "details",
    t: "Product details",
    html: `<article class="dp" id="pg-details">${head2("Product information")}\n  <h3 class="dp-h">Product details</h3><p class="mono dp-k">${esc(PR.name)} ${PR.model}</p>\n  ${PR.tables.map(t => `<p class="dp-sub">${/rotor/i.test(t[0].join(" ")) ? "Rotors" : "Configurations"}</p><div class="dp-tbl"><table><thead><tr>${t[0].map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${t.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`).join("")}\n  ${PR.std.length ? `<p class="dp-sub">Standard accessories</p><ul class="dp-acc">${PR.std.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}\n  ${PR.opt.length ? `<p class="dp-sub">Optional accessories</p><ul class="dp-acc">${PR.opt.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${foot(4)}</article>`
  });
  PAGES.push({
    id: "request",
    t: "Request information",
    html: `<article class="dp dp-req" id="pg-request">${head2("Request product information")}\n  <h3 class="dp-h">Request product information</h3><p class="dp-p">Tell us the quantity and power supply you need. We reply with pricing, availability and the full technical file for ${esc(PR.model)}.</p>\n  <form class="dp-form" id="dpForm" novalidate>\n    <div class="field-row"><div class="field"><label for="d-name">Name</label><input id="d-name" name="name" autocomplete="name" required></div><div class="field"><label for="d-org">Hospital, clinic or lab</label><input id="d-org" name="organisation" autocomplete="organization"></div></div>\n    <div class="field-row"><div class="field"><label for="d-email">Email</label><input id="d-email" name="email" type="email" autocomplete="email"></div><div class="field"><label for="d-phone">Phone / WhatsApp</label><input id="d-phone" name="phone" type="tel" autocomplete="tel"></div></div>\n    <div class="field-row three"><div class="field"><label for="d-qty">Quantity</label><input id="d-qty" name="quantity" type="number" min="1" value="1"></div><div class="field"><label for="d-volt">Voltage</label><select id="d-volt" name="voltage"><option value="">Not sure</option>${volts}</select></div><div class="field"><label for="d-freq">Frequency</label><select id="d-freq" name="frequency"><option value="">Not sure</option><option>50 Hz</option><option>60 Hz</option></select></div></div>\n    <div class="field"><label for="d-msg">Message</label><textarea id="d-msg" name="message" rows="3" placeholder="Delivery city, timeline, accessories"></textarea></div>\n    <p class="form-note mono" id="dpNote" role="status"></p>\n    <button class="btn btn-light" type="submit">Send request</button>\n  </form>\n  <div class="dp-contact mono"><span>Afromeds</span><span>${CONFIG.contact.email || "Email on request"}</span><span>${CONFIG.contact.web}</span></div>${foot(PAGES.length + 1)}</article>`
  });
  $("#docPages").innerHTML = PAGES.map(p => p.html).join("");
  $("#docIndex").innerHTML = PAGES.map((p, i) => `<a href="#pg-${p.id}" data-pg="${p.id}"><b class="mono">${String(i + 1).padStart(2, "0")}</b><span>${esc(p.t)}</span></a>`).join("") + `<button type="button" class="btn btn-light btn-sm" id="docPdf">Download PDF</button>`;
  $("#docPdf").addEventListener("click", () => {
    try {
      window.print();
    } catch {}
  });
  $("#docIndex").addEventListener("click", e => {
    const a = e.target.closest("[data-pg]");
    if (!a) return;
    e.preventDefault();
    scrollToEl($("#pg-" + a.dataset.pg), -100);
  });
  addEventListener("scroll", () => {
    let cur = null;
    $$(".dp").forEach(el => {
      if (el.getBoundingClientRect().top < innerHeight * .5) cur = el.id.replace("pg-", "");
    });
    $$("#docIndex a").forEach(a => a.classList.toggle("on", a.dataset.pg === cur));
  }, {
    passive: true
  });
  $("#dpForm").addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target, note = $("#dpNote"), data = Object.fromEntries(new FormData(f));
    data.product = `${PR.name} ${PR.model}`;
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
  const more = P.filter(p => p.cat === PR.cat && p !== PR).slice(0, 10);
  $("#mcRail").innerHTML = more.map(p => `<a class="mc" href="singlecatalog.html?p=${p.id}"><span class="mc-sheet"><img src="${p.thumb}" alt=""><i class="mono">${p.model}</i></span><b>${esc(p.name)}</b><span class="mono">${esc(p.subName)}</span></a>`).join("");
  const SHEET = {
    w: 900,
    h: 1273
  };
  const fontsReady = Promise.race([ Promise.all([ document.fonts.load("300 60px Unbounded"), document.fonts.load('500 16px "Geist Mono"'), document.fonts.load("400 18px Geist"), document.fonts.load("600 18px Geist") ]), new Promise(r => setTimeout(r, 2500)) ]);
  function wrap(x, text, px, py, maxW, lh, maxLines = 99) {
    const words = String(text).split(" ");
    let line = "", y = py, n = 1;
    for (const w of words) {
      const t = line ? line + " " + w : w;
      if (x.measureText(t).width > maxW && line) {
        if (n >= maxLines) {
          x.fillText(line + "…", px, y);
          return y;
        }
        x.fillText(line, px, y);
        line = w;
        y += lh;
        n++;
      } else line = t;
    }
    x.fillText(line, px, y);
    return y;
  }
  async function drawCover() {
    await fontsReady;
    const c = document.createElement("canvas");
    c.width = SHEET.w;
    c.height = SHEET.h;
    const x = c.getContext("2d");
    {
      const bg = x.createLinearGradient(0, 0, 0, SHEET.h);
      bg.addColorStop(0, "#141826");
      bg.addColorStop(.55, "#0e1119");
      bg.addColorStop(1, "#0a0b11");
      x.fillStyle = bg;
      x.fillRect(0, 0, SHEET.w, SHEET.h);
    }
    const lg = x.createLinearGradient(0, 0, SHEET.w, 0);
    lg.addColorStop(0, "#1e8fe0");
    lg.addColorStop(.5, "#7d4fd6");
    lg.addColorStop(1, "#ff3d4a");
    x.fillStyle = lg;
    x.fillRect(0, 0, SHEET.w, 10);
    try {
      const logo = await loadImg("../assets/logo.png");
      const w = 200, h = w * logo.height / logo.width;
      x.fillStyle = "#ffffff";
      x.beginPath();
      x.roundRect(52, 48, w + 24, h + 20, 12);
      x.fill();
      x.drawImage(logo, 64, 58, w, h);
    } catch {}
    x.fillStyle = "#a585f2";
    x.font = '500 18px "Geist Mono", monospace';
    x.textAlign = "right";
    x.fillText("PRODUCT CATALOG " + CONFIG.year, SHEET.w - 64, 84);
    x.textAlign = "left";
    x.fillStyle = "#7f8798";
    x.font = '500 17px "Geist Mono", monospace';
    x.fillText(`${PR.catName} · ${PR.subName}`.toUpperCase(), 64, 190);
    x.fillStyle = "#eef0f6";
    x.font = "300 64px Unbounded, sans-serif";
    const yE = wrap(x, PR.name.toUpperCase(), 64, 268, SHEET.w - 128, 72, 3);
    x.fillStyle = "#a3aab8";
    x.font = '500 22px "Geist Mono", monospace';
    x.fillText(PR.model, 64, yE + 52);
    const ph = {
      y: yE + 100,
      h: 560
    };
    const rg = x.createRadialGradient(SHEET.w / 2, ph.y + ph.h * .62, 20, SHEET.w / 2, ph.y + ph.h * .62, 420);
    rg.addColorStop(0, "#2a3044");
    rg.addColorStop(1, "#0f121b");
    x.fillStyle = rg;
    x.beginPath();
    x.roundRect(64, ph.y, SHEET.w - 128, ph.h, 22);
    x.fill();
    try {
      const im = await loadImg(PR.images[0]);
      const s = Math.min((SHEET.w - 220) / im.width, (ph.h - 60) / im.height), w = im.width * s, h = im.height * s;
      x.save();
      x.shadowColor = "rgba(0,0,0,.55)";
      x.shadowBlur = 40;
      x.shadowOffsetY = 24;
      x.drawImage(im, SHEET.w / 2 - w / 2, ph.y + ph.h - 30 - h, w, h);
      x.restore();
    } catch {}
    x.font = "400 21px Geist, sans-serif";
    let fy = ph.y + ph.h + 64;
    PR.features.slice(0, 3).forEach(f => {
      x.fillStyle = lg;
      x.beginPath();
      x.arc(72, fy - 7, 6, 0, TAU);
      x.fill();
      x.fillStyle = "#d7dbe4";
      fy = wrap(x, f, 92, fy, SHEET.w - 160, 28, 1) + 40;
    });
    x.strokeStyle = "rgba(255,255,255,.12)";
    x.beginPath();
    x.moveTo(64, SHEET.h - 92);
    x.lineTo(SHEET.w - 64, SHEET.h - 92);
    x.stroke();
    x.fillStyle = "#7f8798";
    x.font = '500 16px "Geist Mono", monospace';
    x.fillText(CONFIG.contact.web.toUpperCase(), 64, SHEET.h - 56);
    x.textAlign = "right";
    x.fillText("01", SHEET.w - 64, SHEET.h - 56);
    x.textAlign = "left";
    return c;
  }
  async function drawInfo() {
    await fontsReady;
    const c = document.createElement("canvas");
    c.width = SHEET.w;
    c.height = SHEET.h;
    const x = c.getContext("2d");
    {
      const bg = x.createLinearGradient(0, 0, 0, SHEET.h);
      bg.addColorStop(0, "#141826");
      bg.addColorStop(.55, "#0e1119");
      bg.addColorStop(1, "#0a0b11");
      x.fillStyle = bg;
      x.fillRect(0, 0, SHEET.w, SHEET.h);
    }
    x.fillStyle = "#7f8798";
    x.font = '500 16px "Geist Mono", monospace';
    x.fillText("PRODUCT INFORMATION", 64, 84);
    x.textAlign = "right";
    x.fillText(PR.model, SHEET.w - 64, 84);
    x.textAlign = "left";
    x.strokeStyle = "rgba(255,255,255,.12)";
    x.beginPath();
    x.moveTo(64, 108);
    x.lineTo(SHEET.w - 64, 108);
    x.stroke();
    x.fillStyle = "#eef0f6";
    x.font = "300 44px Unbounded, sans-serif";
    x.fillText("OVERVIEW", 64, 186);
    x.fillStyle = "#b9bfcb";
    x.font = "400 22px Geist, sans-serif";
    let y = wrap(x, overview, 64, 240, SHEET.w - 128, 34, 6);
    x.fillStyle = "#eef0f6";
    x.font = "300 44px Unbounded, sans-serif";
    y += 90;
    x.fillText("SPECIFICATIONS", 64, y);
    y += 40;
    PR.specs.slice(0, 14).forEach(([k, v], i) => {
      y += 46;
      x.fillStyle = i % 2 ? "rgba(255,255,255,.025)" : "rgba(255,255,255,.06)";
      x.fillRect(64, y - 32, SHEET.w - 128, 46);
      x.fillStyle = "#a3aab8";
      x.font = "400 20px Geist, sans-serif";
      wrap(x, k, 80, y, 330, 22, 1);
      x.fillStyle = "#eef0f6";
      x.font = "600 20px Geist, sans-serif";
      x.textAlign = "right";
      wrap(x, v, SHEET.w - 80, y, 380, 22, 1);
      x.textAlign = "left";
    });
    x.fillStyle = "#7f8798";
    x.font = '500 16px "Geist Mono", monospace';
    x.textAlign = "right";
    x.fillText("02", SHEET.w - 64, SHEET.h - 56);
    x.textAlign = "left";
    return c;
  }
  let GL = null;
  async function initGL() {
    const THREE = window.AFRO3.THREE;
    THREE.ColorManagement.enabled = false;
    const {EffectComposer: EffectComposer, RenderPass: RenderPass, UnrealBloomPass: UnrealBloomPass, ShaderPass: ShaderPass} = window.AFRO3;
    const canvas = $("#gl");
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
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(isMobile() ? 48 : hfov(30), innerWidth / innerHeight, .1, 100), clock = new THREE.Clock;
    fitView(camera, ".sc1-copy");
    camera.position.set(0, 0, 11);
    const colorspace = s => s.includes("colorspace_fragment") ? s : s.replace(/}\s*$/, "  #include <colorspace_fragment>\n}");
    const [dv, pf, gf] = await Promise.all([ "dust.vert.glsl", "particles.frag.glsl", "grade.frag.glsl" ].map(loadShader));
    const R = Math.random, uTime = {
      value: 0
    }, uPR = {
      value: renderer.getPixelRatio()
    }, uFocus = {
      value: 11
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
    const W = 3.4, H = W * SHEET.h / SHEET.w;
    const tex = c => {
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.NoColorSpace;
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      t.minFilter = THREE.LinearMipmapLinearFilter;
      return t;
    };
    const [cv1, cv2] = await Promise.all([ drawCover(), drawInfo() ]);
    const doc = new THREE.Group;
    scene.add(doc);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(W * 2.4, H * 1.6), new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uO: {
          value: 1
        }
      },
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
      fragmentShader: `uniform float uO; varying vec2 vUv; void main(){ vec2 p = vUv - 0.5; float d = length(p * vec2(1.0, 1.4)); vec3 c = mix(vec3(0.03, 0.18, 0.5), vec3(0.3, 0.1, 0.55), vUv.x) * 0.9 + vec3(0.25, 0.0, 0.04) * smoothstep(0.6, 1.0, vUv.x); gl_FragColor = vec4(c * smoothstep(0.5, 0.0, d) * 0.55 * uO, 1.0);\n      #include <colorspace_fragment>\n    }`
    }));
    glow.position.z = -.6;
    doc.add(glow);
    const under = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({
      map: tex(cv2)
    }));
    under.position.z = -.01;
    doc.add(under);
    const cU = {
      uMap: {
        value: tex(cv1)
      },
      uCurl: {
        value: 0
      },
      uW: {
        value: W
      },
      uH: {
        value: H
      }
    };
    const cover = new THREE.Mesh(new THREE.PlaneGeometry(W, H, tier.seg, Math.round(tier.seg * H / W)), new THREE.ShaderMaterial({
      uniforms: cU,
      side: THREE.DoubleSide,
      vertexShader: `uniform float uCurl, uW, uH; varying vec2 vUv; varying float vTheta;\n      void main(){ vec3 p = position; vUv = uv; vec2 dir = normalize(vec2(1.0, 0.42));\n        float maxD = dot(vec2(uW * 0.5, uH * 0.5), dir) + 0.02; float span = 2.0 * maxD + 1.4;\n        float line = maxD - uCurl * span; float R = 0.32 + uCurl * 0.18; float dist = dot(p.xy, dir) - line; vTheta = 0.0;\n        if (dist > 0.0) { float th = dist / R; vec2 base = p.xy - dir * dist; float along; float z;\n          if (th < 3.14159265) { along = R * sin(th); z = R * (1.0 - cos(th)); } else { along = -(dist - 3.14159265 * R); z = 2.0 * R; }\n          p.xy = base + dir * along; p.z = z; vTheta = th; }\n        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
      fragmentShader: `uniform sampler2D uMap; varying vec2 vUv; varying float vTheta;\n      void main(){ float bend = sin(min(vTheta, 3.14159265)); vec3 c;\n        if (gl_FrontFacing) { c = texture2D(uMap, vUv).rgb * (1.0 - bend * 0.28); }\n        else { c = vec3(0.86, 0.87, 0.9) * (0.78 + 0.22 * (1.0 - bend)); }\n        gl_FragColor = vec4(c, 1.0);\n        #include <colorspace_fragment>\n      }`
    }));
    cover.position.z = .002;
    doc.add(cover);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uCurl: cU.uCurl,
        uW: cU.uW,
        uH: cU.uH
      },
      vertexShader: "varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
      fragmentShader: `uniform float uCurl, uW, uH; varying vec2 vP; void main(){ vec2 dir = normalize(vec2(1.0, 0.42)); float maxD = dot(vec2(uW * 0.5, uH * 0.5), dir) + 0.02; float span = 2.0 * maxD + 1.4;\n      float line = maxD - uCurl * span; float d = dot(vP, dir) - line; float a = smoothstep(0.6, 0.0, abs(d + 0.12)) * 0.45 * step(0.001, uCurl) * (1.0 - smoothstep(0.85, 1.0, uCurl)); gl_FragColor = vec4(0.0, 0.0, 0.0, a); }`
    }));
    shadow.position.z = -.005;
    doc.add(shadow);
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    let bloom = null;
    if (tier.bloom) {
      bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .25, .3, .99);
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
    let running = true;
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      clock.getDelta();
    });
    let shown = 0;
    function frame() {
      if (!running) return;
      const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
      uTime.value = t;
      grade.uniforms.uTime.value = t;
      const mob = isMobile(), k = state.reduced || STILL ? 30 : 4;
      const curl = STILL ? .38 : sstep(.04, .8, state.hero) * (1 - 0) + (state.hero < .04 ? .035 + Math.sin(t * 1.6) * .012 : 0);
      cU.uCurl.value = damp(cU.uCurl.value, curl, k, dt);
      shown = damp(shown, 1, 2.5, dt);
      doc.position.x = damp(doc.position.x, mob ? 0 : 2.35 + sstep(.6, 1, state.hero) * .9, k, dt);
      doc.position.y = damp(doc.position.y, (mob ? 1.8 + sstep(.04, .8, state.hero) * 1.9 : 0) + sstep(1, 1.35, state.hero) * 6, k, dt);
      doc.scale.setScalar(damp(doc.scale.x, (mob ? .56 : .95) * (.9 + shown * .1), k, dt));
      doc.rotation.y = damp(doc.rotation.y, -.32 + state.mouse.nx * .12 + sstep(.6, 1, state.hero) * .25, 3, dt);
      doc.rotation.x = damp(doc.rotation.x, -.06 + state.mouse.ny * .06, 3, dt);
      doc.rotation.z = Math.sin(t * .5) * .008;
      doc.visible = state.hero < 1.34;
      camera.position.x = damp(camera.position.x, state.mouse.nx * .25, 3, dt);
      camera.position.y = damp(camera.position.y, -state.mouse.ny * .15, 3, dt);
      camera.lookAt(mob ? 0 : 1.2, 0, 0);
      composer.render();
    }
    addEventListener("resize", () => {
      camera.aspect = innerWidth / innerHeight;
      camera.fov = isMobile() ? 48 : hfov(30);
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
    gsap.fromTo(".sc1-title", {
      clipPath: "inset(0 0 100% 0)",
      y: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      y: 0,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".sc1-copy .eyebrow", ".sc1-model", ".sc1-lede", ".sc1-copy .cta-row", ".sc1-switch", ".sc1-hint", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
    $$(".dp").forEach(el => gsap.fromTo(el, {
      rotateX: 14,
      y: 90,
      opacity: 0,
      transformPerspective: 1600,
      transformOrigin: "50% 100%"
    }, {
      rotateX: 0,
      y: 0,
      opacity: 1,
      duration: 1.3,
      ease: "expo.out",
      scrollTrigger: {
        trigger: el,
        start: "top 92%"
      }
    }));
    gsap.from(".mc", {
      y: 40,
      opacity: 0,
      stagger: .05,
      duration: 1,
      scrollTrigger: {
        trigger: "#mcRail",
        start: "top 90%"
      }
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
    if (new URLSearchParams(location.search).has("pdf")) {
      const imgs = $$("#docPages img");
      await Promise.race([ Promise.all(imgs.map(i => i.complete ? 1 : new Promise(r => {
        i.onload = i.onerror = r;
      }))), new Promise(r => setTimeout(r, 4e3)) ]);
      setTimeout(() => {
        try {
          window.print();
        } catch {}
      }, 400);
    }
  })();
})();