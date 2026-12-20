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
    tiers: {
      high: {
        dust: 5e3,
        ring: 9e3,
        bloom: true
      },
      medium: {
        dust: 2500,
        ring: 6e3,
        bloom: true
      },
      low: {
        dust: 1300,
        ring: 4e3,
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
    mouse: {
      nx: 0,
      ny: 0
    },
    compare: [],
    range: "all",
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
  const norm = t => String(t).toLowerCase().replace(/[−–]/g, "-").replace(/℃|º\s*c|˚\s*c/g, "°c").replace(/(\d)\s*°\s*c/g, "$1°c").replace(/\s+/g, " ").trim();
  const SYN = {
    fridge: "refrigerator",
    fridges: "refrigerator",
    refrigerators: "refrigerator",
    freezers: "freezer",
    ult: "-86°c",
    deep: "freezer",
    pcr: "pcr",
    qpcr: "real-time pcr",
    thermocycler: "thermal cycler",
    spectro: "spectrophotometer",
    spectrometer: "spectrophotometer",
    uv: "uv",
    sterilizer: "autoclave",
    steriliser: "autoclave",
    sterilization: "autoclave",
    centrifuges: "centrifuge",
    spinner: "centrifuge",
    scale: "balance",
    scales: "balance",
    weighing: "balance",
    microscopes: "microscope",
    incubators: "incubator",
    lyophilizer: "freeze dryer",
    lyophiliser: "freeze dryer",
    blood: "blood",
    hematology: "haematology",
    cbc: "cell counter",
    biosafety: "safety cabinet",
    laminar: "laminar",
    "water-bath": "water bath",
    ph: "ph",
    titrator: "titrator",
    microtome: "microtome"
  };
  const FIELDS = p => [ [ p.model, 12 ], [ p.name, 9 ], [ p.subName, 7 ], [ p.catName, 5 ], [ p.specs.map(s => s.join(" ")).join(" | "), 3 ], [ p.features.join(" | "), 2 ], [ p.application || "", 1 ] ].map(([t, w]) => [ norm(t), w ]);
  const INDEX = P.map(p => ({
    p: p,
    f: FIELDS(p)
  }));
  const tokens = q => {
    const t = norm(q);
    if (!t) return [];
    const out = [];
    t.split(" ").forEach(w => {
      if (!w) return;
      const syn = SYN[w.replace(/s$/, "")] || SYN[w];
      out.push(syn ? syn : w);
    });
    return out;
  };
  function score(e, toks) {
    let total = 0, hits = 0;
    for (const tk of toks) {
      let best = 0;
      for (const [txt, w] of e.f) {
        if (txt.includes(tk)) {
          const exactWord = new RegExp("(^|[^a-z0-9])" + tk.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z0-9]|$)").test(txt);
          best = Math.max(best, w * (exactWord ? 1.5 : 1));
        }
      }
      if (best) hits++;
      total += best;
    }
    return {
      total: total,
      hits: hits
    };
  }
  function search(q) {
    const toks = tokens(q);
    if (!toks.length) return {
      toks: toks,
      list: P.map(p => ({
        p: p,
        s: 0
      })),
      partial: false
    };
    const scored = INDEX.map(e => ({
      p: e.p,
      ...score(e, toks)
    }));
    let list = scored.filter(r => r.hits === toks.length).sort((a, b) => b.total - a.total), partial = false;
    if (!list.length) {
      list = scored.filter(r => r.hits > 0).sort((a, b) => b.hits - a.hits || b.total - a.total);
      partial = list.length > 0;
    }
    return {
      toks: toks,
      list: list.map(r => ({
        p: r.p,
        s: r.total
      })),
      partial: partial
    };
  }
  const VOCAB = [ ...new Set(P.flatMap(p => norm([ p.name, p.subName, p.catName ].join(" ")).split(/[^a-z0-9°-]+/)).filter(w => w.length > 3)) ];
  function lev(a, b) {
    const m = a.length, n = b.length, d = Array.from({
      length: m + 1
    }, (_, i) => [ i, ...Array(n).fill(0) ]);
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  function didYouMean(q) {
    const ws = norm(q).split(" ").filter(Boolean);
    let changed = false;
    const out = ws.map(w => {
      if (VOCAB.includes(w) || w.length < 4) return w;
      let best = null, bd = 3;
      VOCAB.forEach(v => {
        const dd = lev(w, v);
        if (dd < bd) {
          bd = dd;
          best = v;
        }
      });
      if (best) {
        changed = true;
        return best;
      }
      return w;
    });
    return changed ? out.join(" ") : null;
  }
  const mark = (text, toks) => {
    let h = esc(text);
    toks.forEach(tk => {
      if (tk.length < 2) return;
      const re = new RegExp("(" + esc(tk).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
      h = h.replace(re, "<mark>$1</mark>");
    });
    return h;
  };
  function matchedSpec(p, toks) {
    if (!toks.length) return null;
    for (const [k, v] of p.specs) {
      const t = norm(k + " " + v);
      if (toks.some(tk => t.includes(tk))) return [ k, v ];
    }
    const f = p.features.find(x => toks.some(tk => norm(x).includes(tk)));
    return f ? [ "Feature", f ] : null;
  }
  const grid = $("#grid"), input = $("#seQ"), sug = $("#seSug");
  const params = new URLSearchParams(location.search);
  state.q = params.get("search") || "";
  state.range = "all";
  state.sort = "rel";
  state.sel = -1;
  input.value = state.q;
  $("#seN").textContent = P.length;
  const POPULAR = [ "Centrifuge", "−86 °C", "Autoclave", "PCR", "Microscope", "Balance", "Incubator", "Refrigerator", "Spectrophotometer" ];
  $("#sePop").innerHTML = POPULAR.map(w => `<button type="button" class="se-chip" data-term="${esc(w)}">${esc(w)}</button>`).join("");
  const RKEY = "afro-recent";
  const recent = {
    get() {
      try {
        return JSON.parse(localStorage.getItem(RKEY) || "[]");
      } catch {
        return [];
      }
    },
    add(q) {
      q = q.trim();
      if (!q) return;
      const r = [ q, ...this.get().filter(x => x.toLowerCase() !== q.toLowerCase()) ].slice(0, 6);
      try {
        localStorage.setItem(RKEY, JSON.stringify(r));
      } catch {}
      this.render();
    },
    render() {
      const r = this.get();
      $("#seRecentWrap").hidden = !r.length;
      $("#seRecent").innerHTML = r.map(w => `<button type="button" class="se-chip ghost" data-term="${esc(w)}">${esc(w)}</button>`).join("");
    }
  };
  recent.render();
  $("#seRecentClear").addEventListener("click", () => {
    try {
      localStorage.removeItem(RKEY);
    } catch {}
    recent.render();
  });
  function cardHTML(p, toks) {
    const checked = state.compare.includes(p.id) ? "checked" : "", m = matchedSpec(p, toks);
    const rows = p.specs.filter(([, v]) => v.length < 26).slice(0, 3);
    return `<article class="card" data-id="${p.id}" data-cursor>\n    <label class="cmp"><input type="checkbox" ${checked} data-compare="${p.id}" aria-label="Compare ${esc(p.name)}">Compare</label>\n    <div class="card-media" data-qv="${p.id}"><img src="${p.images[0]}" alt="${esc(p.name)}" loading="lazy" decoding="async"></div>\n    <div class="card-body">\n      <span class="mono">${mark(p.subName || p.catName, toks)} · ${mark(p.model, toks)}</span>\n      <h3><button class="card-name" type="button" data-qv="${p.id}">${mark(p.name, toks)}</button></h3>\n      ${m ? `<p class="hit"><span class="mono">Matched</span>${esc(m[0])}: ${mark(m[1], toks)}</p>` : ""}\n      <dl class="specs">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${mark(v, toks)}</dd></div>`).join("")}</dl>\n      <div class="card-actions">\n        <button class="btn btn-light" type="button" data-quote data-product="${esc(p.name)} ${p.model}">Get quote</button>\n        <button class="btn btn-ghost" type="button" data-qv="${p.id}">Quick view</button>\n      </div>\n    </div></article>`;
  }
  let last = null, listView = false;
  try {
    listView = localStorage.getItem("afro-view") === "list";
  } catch {}
  function run(push = true) {
    const q = state.q.trim(), res = search(q);
    last = res;
    let rows = res.list.filter(r => state.range === "all" || r.p.cat === state.range);
    if (state.sort === "az") rows = rows.slice().sort((a, b) => a.p.name.localeCompare(b.p.name));
    if (state.sort === "za") rows = rows.slice().sort((a, b) => b.p.name.localeCompare(a.p.name));
    $("#srTitle").innerHTML = q ? `${res.partial ? "Close to" : "Results for"} <b class="grad">“${esc(q)}”</b>` : `All <b class="grad">${P.length} products</b>`;
    const byCat = {};
    res.list.forEach(r => byCat[r.p.cat] = (byCat[r.p.cat] || 0) + 1);
    $("#srMeta").textContent = q ? `${res.list.length} ${res.list.length === 1 ? "product" : "products"}${res.partial ? " match some of your words" : ""} · searched names, models, specifications and features` : "Type above to search, or pick a popular search";
    $("#srRanges").innerHTML = [ `<button class="chip" type="button" data-r="all" aria-pressed="${state.range === "all"}">All<span>${res.list.length}</span></button>` ].concat(CATS.filter(c => byCat[c.id]).map(c => `<button class="chip" type="button" data-r="${c.id}" aria-pressed="${state.range === c.id}">${esc(c.name)}<span>${byCat[c.id]}</span></button>`)).join("");
    const types = q ? [ ...new Map(res.list.map(r => [ r.p.cat + "/" + r.p.sub, r.p ])).values() ].slice(0, 6) : [];
    $("#srCats").innerHTML = types.length ? `<span class="mono">Types</span>` + types.map(p => `<button type="button" class="se-chip ghost" data-term="${esc(p.subName)}">${mark(p.subName, res.toks)} <i>${P.filter(x => x.sub === p.sub && x.cat === p.cat).length}</i></button>`).join("") : "";
    const fs = !state.reduced && grid.children.length ? Flip.getState($$(".card", grid)) : null;
    grid.innerHTML = rows.map(r => cardHTML(r.p, res.toks)).join("");
    grid.classList.toggle("list", listView);
    if (fs) Flip.from(fs, {
      targets: $$(".card", grid),
      duration: .6,
      ease: "afro",
      absolute: false,
      onEnter: els => gsap.fromTo(els, {
        opacity: 0,
        y: 26
      }, {
        opacity: 1,
        y: 0,
        duration: .55,
        stagger: .025
      })
    }); else if (!state.reduced) gsap.fromTo($$(".card", grid), {
      opacity: 0,
      y: 30
    }, {
      opacity: 1,
      y: 0,
      duration: .7,
      stagger: .03
    });
    bindTilt();
    $("#srNone").hidden = rows.length > 0 && !(q && res.partial && false);
    if (!rows.length) {
      const dy = q ? didYouMean(q) : null;
      $("#srDidYou").innerHTML = dy ? `Did you mean <button type="button" class="se-link" data-term="${esc(dy)}">${esc(dy)}</button>?` : "";
      $("#srAsk").dataset.product = q;
    }
    if (push) {
      try {
        const u = new URLSearchParams(location.search);
        q ? u.set("search", q) : u.delete("search");
        history.replaceState(null, "", "?" + u.toString());
      } catch {}
    }
    GL && GL.setMatches(new Set(q ? res.list.map(r => r.p.id) : []), !!q);
    ScrollTrigger.refresh();
  }
  function setQuery(q, {go: go = false, save: save = true} = {}) {
    state.q = q;
    input.value = q;
    state.range = "all";
    closeSug();
    run();
    if (save && q.trim()) recent.add(q);
    if (go) scrollToEl($("#results"), -90);
  }
  function openSug(items) {
    sug.innerHTML = items;
    sug.hidden = !items;
    input.setAttribute("aria-expanded", !!items);
    state.sel = -1;
  }
  function closeSug() {
    sug.hidden = true;
    input.setAttribute("aria-expanded", "false");
  }
  function suggest() {
    const q = input.value.trim();
    if (!q) {
      closeSug();
      return;
    }
    const res = search(q), prods = res.list.slice(0, 5).map(r => r.p);
    const types = [ ...new Map(res.list.map(r => [ r.p.sub, r.p ])).values() ].slice(0, 3);
    const html = types.map(p => `<li role="option" class="sg type" data-term="${esc(p.subName)}"><span class="mono">Type</span><b>${mark(p.subName, res.toks)}</b><i>${P.filter(x => x.sub === p.sub).length}</i></li>`).join("") + prods.map(p => `<li role="option" class="sg prod" data-pick="${p.id}"><img src="${p.thumb}" alt=""><span><b>${mark(p.name, res.toks)}</b><small class="mono">${mark(p.model, res.toks)} · ${esc(p.catName)}</small></span><i>Open</i></li>`).join("") + `<li role="option" class="sg all" data-term="${esc(q)}">See all results for “${esc(q)}” <span>→</span></li>`;
    openSug(html);
  }
  let tq;
  input.addEventListener("input", () => {
    suggest();
    clearTimeout(tq);
    tq = setTimeout(() => {
      state.q = input.value;
      state.range = "all";
      run();
    }, 220);
  });
  input.addEventListener("focus", suggest);
  input.addEventListener("keydown", e => {
    const opts = $$(".sg", sug);
    if (sug.hidden || !opts.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      state.sel = (state.sel + (e.key === "ArrowDown" ? 1 : -1) + opts.length) % opts.length;
      opts.forEach((o, i) => o.setAttribute("aria-selected", i === state.sel));
      opts[state.sel].scrollIntoView({
        block: "nearest"
      });
    }
    if (e.key === "Escape") closeSug();
    if (e.key === "Enter" && state.sel >= 0) {
      e.preventDefault();
      opts[state.sel].click();
    }
  });
  $("#seForm").addEventListener("submit", e => {
    e.preventDefault();
    setQuery(input.value, {
      go: true
    });
  });
  sug.addEventListener("mousedown", e => e.preventDefault());
  sug.addEventListener("click", e => {
    const o = e.target.closest(".sg");
    if (!o) return;
    if (o.dataset.pick) {
      closeSug();
      recent.add(input.value);
      openQV(o.dataset.pick);
    } else setQuery(o.dataset.term, {
      go: true
    });
  });
  document.addEventListener("click", e => {
    if (!e.target.closest(".se-form")) closeSug();
    const t = e.target.closest("[data-term]");
    if (t && !t.closest("#seSug")) setQuery(t.dataset.term, {
      go: !t.closest(".se-hero") || true
    });
  });
  $("#srRanges").addEventListener("click", e => {
    const b = e.target.closest("[data-r]");
    if (!b) return;
    state.range = b.dataset.r;
    run(false);
  });
  $("#srSort").addEventListener("change", e => {
    state.sort = e.target.value;
    run(false);
  });
  $$("[data-view]").forEach(b => {
    b.setAttribute("aria-pressed", b.dataset.view === "list" === listView);
    b.addEventListener("click", () => {
      listView = b.dataset.view === "list";
      $$("[data-view]").forEach(x => x.setAttribute("aria-pressed", x === b));
      const fs = state.reduced ? null : Flip.getState($$(".card", grid));
      grid.classList.toggle("list", listView);
      try {
        localStorage.setItem("afro-view", b.dataset.view);
      } catch {}
      fs && Flip.from(fs, {
        duration: .7,
        ease: "afro"
      });
    });
  });
  addEventListener("keydown", e => {
    if (e.key === "/" && document.activeElement !== input && !/input|textarea|select/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      input.focus();
    }
  }, true);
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
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(isMobile() ? 60 : hfov(40), innerWidth / innerHeight, .1, 100), clock = new THREE.Clock;
    camera.position.set(0, 0, 8);
    const colorspace = s => s.includes("colorspace_fragment") ? s : s.replace(/}\s*$/, "  #include <colorspace_fragment>\n}");
    const [dv, pf, gf] = await Promise.all([ "dust.vert.glsl", "particles.frag.glsl", "grade.frag.glsl" ].map(loadShader));
    const R = Math.random, uTime = {
      value: 0
    }, uPR = {
      value: renderer.getPixelRatio()
    }, uFocus = {
      value: 8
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
    const field = new THREE.Group;
    scene.add(field);
    const RN = tier.ring, rg = new THREE.BufferGeometry, rA = new Float32Array(RN), rR = new Float32Array(RN);
    for (let i = 0; i < RN; i++) {
      rA[i] = R() * TAU;
      rR[i] = R();
    }
    rg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(RN * 3), 3));
    rg.setAttribute("aA", new THREE.BufferAttribute(rA, 1));
    rg.setAttribute("aRand", new THREE.BufferAttribute(rR, 1));
    const ringU = {
      uTime: uTime,
      uPR: uPR,
      uPulse: {
        value: 0
      },
      uOpacity: {
        value: 1
      }
    };
    const ring = new THREE.Points(rg, new THREE.ShaderMaterial({
      uniforms: ringU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uPR, uPulse; attribute float aA, aRand; varying vec3 vC; varying float vA;\n      vec3 pal(float t){ vec3 b=vec3(0.0,0.178,0.497), p=vec3(0.107,0.03,0.351), r=vec3(0.863,0.027,0.041); t=fract(t); return t<0.5?mix(b,p,t*2.0):mix(p,r,(t-0.5)*2.0); }\n      void main(){ float r = 2.2 + uPulse * 7.0 + (aRand - 0.5) * 0.12; float a = aA + uTime * 0.15;\n        vec3 p = vec3(cos(a) * r, -1.9 + sin(a * 6.0 + uTime) * 0.03, sin(a) * r - 3.0);\n        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = (1.2 + aRand * 1.6) * uPR * (8.0 / -mv.z);\n        vC = pal(aA / 6.2831 + uTime * 0.03) * 1.4; vA = (0.4 + 0.6 * aRand) * (1.0 - uPulse * 0.85); }`,
      fragmentShader: `uniform float uOpacity; varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if(d > 0.5) discard; float s = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vC * (1.2 + s * 1.6), s * s * vA * uOpacity);\n      #include <colorspace_fragment>\n    }`
    }));
    ring.frustumCulled = false;
    field.add(ring);
    const sV = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }";
    const sF = `uniform sampler2D uMap; uniform float uOpacity, uBright; varying vec2 vUv; void main(){ vec4 c = texture2D(uMap, vUv); float a = c.a * uOpacity; if(a < 0.02) discard; gl_FragColor = vec4(c.rgb * uBright, a);\n      #include <colorspace_fragment>\n    }`;
    const COLS = Math.ceil(P.length / 3), RADW = 11;
    const items = (await Promise.all(P.map((p, i) => loadImg(p.thumb).then(img => {
      const tex = new THREE.Texture(img);
      tex.colorSpace = THREE.NoColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      const asp = img.width / img.height, h = asp > 1.3 ? 1.05 / asp * 1.3 : 1.05;
      const u = {
        uMap: {
          value: tex
        },
        uOpacity: {
          value: 0
        },
        uBright: {
          value: 1
        }
      };
      const m = new THREE.Mesh(new THREE.PlaneGeometry(h * asp, h), new THREE.ShaderMaterial({
        uniforms: u,
        vertexShader: sV,
        fragmentShader: sF,
        transparent: true,
        depthWrite: false
      }));
      const col = i % COLS, row = Math.floor(i / COLS), a = (col / (COLS - 1) - .5) * 2.4 + row % 2 * .06;
      const base = new THREE.Vector3(Math.sin(a) * RADW, (1 - row) * 1.5 + .3, -Math.cos(a) * RADW + 3.2);
      m.position.copy(base);
      m.lookAt(0, base.y, 6);
      m.userData = {
        p: p,
        u: u,
        base: base,
        f: 0,
        seed: R() * TAU
      };
      field.add(m);
      return m;
    }).catch(() => null)))).filter(Boolean);
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    let bloom = null;
    if (tier.bloom) {
      bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .45, .35, .97);
      composer.addPass(bloom);
    }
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
    let matches = new Set, active = false, start = 0;
    let running = true;
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      clock.getDelta();
    });
    function frame() {
      if (!running) return;
      const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
      uTime.value = t;
      grade.uniforms.uTime.value = t;
      const k = state.reduced || STILL ? 30 : 3.2, mob = isMobile();
      const sc = clamp(scrollY / innerHeight), fade = 1 - sstep(.4, 1, sc);
      ringU.uPulse.value = STILL ? 0 : clamp((t - start) / 1.6);
      ringU.uOpacity.value = fade;
      const order = items.filter(m => matches.has(m.userData.p.id));
      const nM = order.length;
      items.forEach(m => {
        const ud = m.userData, hit = active && matches.has(ud.p.id), j = order.indexOf(m);
        let target = ud.base.clone();
        if (hit) {
          if (mob) {
            const span = Math.min(nM, 3), a = nM > 1 ? (j % span / Math.max(1, span - 1) - .5) * .9 : 0, row = Math.floor(j / span);
            target.set(Math.sin(a) * 6, -2.6 - row * 1.1, -Math.cos(a) * 6 + 2.6);
          } else {
            const side = j % 2 ? 1 : -1, k2 = Math.floor(j / 2), col = k2 % 3, row = Math.floor(k2 / 3), a = side * (.62 + col * .2);
            target.set(Math.sin(a) * 6.4, .9 - row * 1.25, -Math.cos(a) * 6.4 + 3.1);
          }
        }
        ud.f = damp(ud.f, hit ? 1 : 0, k, dt);
        m.position.lerp(target, 1 - Math.exp(-k * dt));
        m.position.y += Math.sin(t * .8 + ud.seed) * .002;
        m.lookAt(camera.position.x, m.position.y, camera.position.z);
        const want = (active ? hit ? 1 : .12 : .42) * fade * (STILL ? 1 : clamp(t * .6));
        ud.u.uOpacity.value = damp(ud.u.uOpacity.value, want, k, dt);
        ud.u.uBright.value = active ? hit ? 1 : .55 : .8;
        m.scale.setScalar(damp(m.scale.x, hit ? mob ? .75 : .95 : .82, k, dt));
        m.renderOrder = hit ? 10 : 1;
      });
      camera.position.x = damp(camera.position.x, state.mouse.nx * .4, 3, dt);
      camera.position.y = damp(camera.position.y, -state.mouse.ny * .25 + sc * 1.5, 3, dt);
      camera.lookAt(0, sc * 1.5, 0);
      composer.render();
    }
    addEventListener("resize", () => {
      camera.aspect = innerWidth / innerHeight;
      camera.fov = isMobile() ? 60 : hfov(40);
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
      composer.setSize(innerWidth, innerHeight);
      grade.uniforms.uRes.value.set(innerWidth, innerHeight);
    });
    GL = {
      frame: frame,
      setMatches(set, on) {
        matches = set;
        active = on;
        start = clock.elapsedTime;
      }
    };
    return GL;
  }
  function saveCompare() {
    try {
      localStorage.setItem("afro-compare", JSON.stringify(state.compare));
    } catch {}
  }
  function renderTray() {
    const tray = $("#tray");
    tray.hidden = state.compare.length === 0;
    $("#trayItems").innerHTML = state.compare.map(id => {
      const p = P.find(x => x.id === id);
      return `<img src="${p.thumb}" alt="${esc(p.name)}" title="${esc(p.name)}">`;
    }).join("");
    $("#trayNote").textContent = `${state.compare.length} / ${CONFIG.compareMax} selected`;
    $("#trayGo").textContent = `Compare (${state.compare.length})`;
    $("#trayGo").href = "compare.html?ids=" + state.compare.join(",");
  }
  grid.addEventListener("change", e => {
    const inp = e.target.closest("[data-compare]");
    if (!inp) return;
    const id = inp.dataset.compare;
    if (inp.checked) {
      if (state.compare.length >= CONFIG.compareMax) {
        inp.checked = false;
        $("#trayNote").textContent = `Up to ${CONFIG.compareMax} at a time`;
        gsap.fromTo("#tray", {
          x: -6
        }, {
          x: 0,
          duration: .4,
          ease: "elastic.out(1,.3)"
        });
        return;
      }
      state.compare.push(id);
    } else state.compare = state.compare.filter(x => x !== id);
    saveCompare();
    renderTray();
  });
  $("#trayClear").addEventListener("click", () => {
    state.compare = [];
    saveCompare();
    $$("[data-compare]").forEach(i => i.checked = false);
    renderTray();
  });
  renderTray();
  function bindTilt() {
    if (coarse) return;
    $$(".card", grid).forEach(c => {
      if (c.__t) return;
      c.__t = 1;
      c.addEventListener("pointermove", e => {
        if (state.reduced) return;
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        gsap.to(c, {
          rotateY: x * 7,
          rotateX: -y * 7,
          transformPerspective: 900,
          duration: .5
        });
      });
      c.addEventListener("pointerleave", () => gsap.to(c, {
        rotateY: 0,
        rotateX: 0,
        duration: .8
      }));
    });
  }
  const qv = $("#qv"), qvImgs = $("#qvImgs");
  let qvList = [], qvI = 0, qvPhoto = 0, qvTab = "specs";
  function qvFill(p, dir = 0) {
    const imgs = p.images;
    $("#qvSub").textContent = `${p.catName} · ${p.subName}`;
    $("#qvName").textContent = p.name;
    $("#qvModel").textContent = "Model " + p.model;
    const app = (p.application || "").split(/(?<=\.)\s/)[0];
    $("#qvApp").textContent = app;
    $("#qvApp").hidden = !app;
    $("#qvFigs").innerHTML = p.specs.filter(([, v]) => v.length < 22).slice(0, 4).map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
    const tabs = [ [ "specs", `Specifications · ${p.specs.length}` ] ];
    if (p.features.length) tabs.push([ "features", `Features · ${p.features.length}` ]);
    if (p.tables.length) tabs.push([ "tables", /rotor/i.test(p.tables[0][0].join(" ")) ? `Rotors · ${p.tables[0].length - 1}` : "Options" ]);
    if (p.std.length || p.opt.length) tabs.push([ "acc", "Accessories" ]);
    if (!tabs.some(t => t[0] === qvTab)) qvTab = "specs";
    $("#qvTabs").innerHTML = tabs.map(([id, t]) => `<button type="button" role="tab" data-tab="${id}" aria-selected="${id === qvTab}">${t}</button>`).join("");
    const panel = () => qvTab === "features" ? `<ol class="qv-feat">${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ol>` : qvTab === "tables" ? p.tables.map(t => `<div class="qv-tbl"><table><thead><tr>${t[0].map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${t.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`).join("") : qvTab === "acc" ? `<dl class="qv-specs">${[ [ "Standard", p.std.join(", ") ], [ "Optional", p.opt.join(", ") ] ].filter(x => x[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : `<dl class="qv-specs">${p.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
    $("#qvPanel").innerHTML = panel();
    qvFill.panel = panel;
    qvImgs.innerHTML = imgs.map((f, i) => `<img src="${f}" alt="${i ? "" : esc(p.name)}" class="${i === 0 ? "on" : ""}" draggable="false">`).join("");
    qvPhoto = 0;
    $("#qvThumbs").innerHTML = imgs.length > 1 ? imgs.map((f, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-ph="${i}" aria-label="Photo ${i + 1}"><img src="${f}" alt=""></button>`).join("") : "";
    $("#qvThumbs").hidden = imgs.length < 2;
    $("#qvIdx").textContent = `${String(qvI + 1).padStart(2, "0")} / ${String(qvList.length).padStart(2, "0")}`;
    $("#qvCmp").checked = state.compare.includes(p.id);
    $("#qvCmp").dataset.id = p.id;
    $("#qvFull").hidden = !p.href;
    $("#qvFull").href = p.href || "#";
    $("#qvFull").textContent = p.href === "description.html" ? "Full product page" : p.href === "subcategory.html" ? "All high-speed models" : "View range";
    $("#qvQuote").dataset.product = `${p.name} ${p.model}`;
    if (dir && !state.reduced) {
      gsap.fromTo("#qvImgs img.on", {
        xPercent: 18 * dir,
        opacity: 0,
        rotateY: -12 * dir
      }, {
        xPercent: 0,
        opacity: 1,
        rotateY: 0,
        duration: .8
      });
      gsap.fromTo([ "#qvSub", "#qvName", "#qvModel", "#qvApp", "#qvFigs > div", "#qvTabs", "#qvPanel" ], {
        y: 14,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        stagger: .03,
        duration: .6
      });
    }
  }
  function openQV(id, from3D) {
    const shown = $$(".card", grid).map(c => P.find(p => p.id === c.dataset.id));
    qvList = shown.some(p => p.id === id) ? shown : P.slice();
    qvI = Math.max(0, qvList.findIndex(p => p.id === id));
    qvFill(qvList[qvI]);
    lenis && lenis.stop();
    qv.showModal();
    document.documentElement.classList.add("qv-open");
    if (state.reduced) return;
    gsap.fromTo(".qv-in", {
      opacity: 0,
      scale: .97
    }, {
      opacity: 1,
      scale: 1,
      duration: .6
    });
    gsap.fromTo([ ".qv-info > *" ], {
      y: 20,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      stagger: .035,
      duration: .7,
      delay: .15
    });
    gsap.fromTo(".qv-ring", {
      scale: .6,
      opacity: 0
    }, {
      scale: 1,
      opacity: 1,
      duration: 1.2,
      delay: .1
    });
    const src = !from3D && grid.querySelector(`.card[data-id="${id}"] .card-media img`), dst = $("#qvImgs img.on");
    if (src && dst) {
      const a = src.getBoundingClientRect(), b = dst.getBoundingClientRect();
      if (b.width && a.width) gsap.fromTo(dst, {
        x: a.left + a.width / 2 - (b.left + b.width / 2),
        y: a.top + a.height / 2 - (b.top + b.height / 2),
        scale: a.width / b.width
      }, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "expo.out"
      });
    } else if (dst) gsap.fromTo(dst, {
      scale: .6,
      opacity: 0,
      rotateY: 30
    }, {
      scale: 1,
      opacity: 1,
      rotateY: 0,
      duration: 1.1,
      ease: "expo.out"
    });
  }
  function closeQV() {
    if (!qv.open) return;
    const done = () => {
      qv.close();
      document.documentElement.classList.remove("qv-open");
      lenis && lenis.start();
    };
    state.reduced ? done() : gsap.to(".qv-in", {
      opacity: 0,
      scale: .97,
      duration: .35,
      onComplete: () => {
        gsap.set(".qv-in", {
          clearProps: "all"
        });
        done();
      }
    });
  }
  function stepQV(d) {
    if (qvList.length < 2) return;
    qvI = (qvI + d + qvList.length) % qvList.length;
    qvFill(qvList[qvI], d);
  }
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-qv]");
    if (t && !e.target.closest(".cmp")) {
      e.preventDefault();
      openQV(t.dataset.qv);
    }
  });
  $("#qvClose").addEventListener("click", closeQV);
  qv.addEventListener("cancel", e => {
    e.preventDefault();
    closeQV();
  });
  qv.addEventListener("click", e => {
    if (e.target === qv) closeQV();
  });
  $("#qvPrev").addEventListener("click", () => stepQV(-1));
  $("#qvNext").addEventListener("click", () => stepQV(1));
  qv.addEventListener("keydown", e => {
    if (e.target.closest("input")) return;
    if (e.key === "ArrowRight") stepQV(1);
    if (e.key === "ArrowLeft") stepQV(-1);
  });
  $("#qvTabs").addEventListener("click", e => {
    const b = e.target.closest("[data-tab]");
    if (!b) return;
    qvTab = b.dataset.tab;
    $$("#qvTabs button").forEach(x => x.setAttribute("aria-selected", x === b));
    $("#qvPanel").innerHTML = qvFill.panel();
    !state.reduced && gsap.fromTo("#qvPanel > *", {
      y: 10,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: .5
    });
  });
  $("#qvThumbs").addEventListener("click", e => {
    const b = e.target.closest("[data-ph]");
    if (!b) return;
    const i = +b.dataset.ph;
    if (i === qvPhoto) return;
    const ims = $$("#qvImgs img");
    $$("#qvThumbs button").forEach(x => x.setAttribute("aria-selected", x === b));
    ims[qvPhoto].classList.remove("on");
    ims[i].classList.add("on");
    !state.reduced && gsap.fromTo(ims[i], {
      opacity: 0,
      scale: 1.06,
      filter: "blur(8px)"
    }, {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      duration: .7
    });
    qvPhoto = i;
  });
  $("#qvQuote").addEventListener("click", () => {
    const n = $("#qvQuote").dataset.product;
    closeQV();
    setTimeout(() => openQuote(n), 380);
  });
  $("#qvCmp").addEventListener("change", e => {
    const id = e.target.dataset.id, inp = grid.querySelector(`[data-compare="${id}"]`);
    if (!inp) return;
    inp.checked = e.target.checked;
    inp.dispatchEvent(new Event("change", {
      bubbles: true
    }));
    e.target.checked = inp.checked;
  });
  $("#qvStage").addEventListener("pointermove", e => {
    if (state.reduced || coarse) return;
    const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    gsap.to("#qvImgs", {
      rotateY: x * 14,
      rotateX: -y * 10,
      transformPerspective: 1100,
      duration: .6
    });
  });
  $("#qvStage").addEventListener("pointerleave", () => gsap.to("#qvImgs", {
    rotateY: 0,
    rotateX: 0,
    duration: .9
  }));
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
  function intro() {
    document.body.classList.add("ready");
    run(false);
    if (state.reduced || STILL) return;
    gsap.fromTo(".se-title span", {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .2
    });
    gsap.from([ ".se-in .eyebrow", ".se-box", ".se-pop", ".se-recent", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .06,
      duration: CONFIG.dur.l,
      delay: .4
    });
    gsap.fromTo(".se-box", {
      "--glow": 0
    }, {
      "--glow": 1,
      duration: 1.6,
      delay: .9
    });
  }
  (async () => {
    try {
      const gl = await Promise.race([ initGL(), new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 15e3)) ]);
      gsap.ticker.add(gl.frame);
    } catch (e) {
      console.warn("WebGL unavailable → static fallback", e);
      document.documentElement.classList.add("no-webgl");
    }
    await Promise.race([ document.fonts.ready, new Promise(r => setTimeout(r, 2e3)) ]);
    intro();
    if (state.q) recent.add(state.q); else if (!coarse && !STILL) input.focus({
      preventScroll: true
    });
    ScrollTrigger.refresh();
  })();
})();