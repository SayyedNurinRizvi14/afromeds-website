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
    tiers: {
      high: {
        dust: 4200,
        halo: 16e3,
        bloom: true
      },
      medium: {
        dust: 2400,
        halo: 1e4,
        bloom: true
      },
      low: {
        dust: 1300,
        halo: 6e3,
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
  const keepRight = cam => {
    let right = 0;
    const measure = () => {
      const el = $(".sx-copy");
      right = el ? el.getBoundingClientRect().right + 24 : 0;
    };
    measure();
    addEventListener("resize", () => setTimeout(measure, 80));
    addEventListener("load", measure);
    let last = "";
    (function tick() {
      const W = innerWidth, H = innerHeight;
      let s = 1, x = 0, y = 0;
      if (right && !isMobile() && W < 1440) {
        const f0 = Math.min(.5, right / 1440), f = Math.min(.64, right / W);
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
  const TAU = Math.PI * 2;
  const STILL = new URLSearchParams(location.search).has("still");
  const esc = t => String(t).replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  }[c]));
  const P = DATA.products, CATS = DATA.categories;
  const byId = id => P.find(p => p.id === id);
  const thumb = p => p.thumb || p.images[0];
  const inCat = id => P.filter(p => p.cat === id);
  const inSub = (c, s) => P.filter(p => p.cat === c && p.sub === s);
  const SECT = {
    lab: {
      hero: "lt-hc303",
      tag: "The everyday bench.",
      color: 2002912,
      href: "category.html",
      blurb: "Centrifuges from 4,000 to 21,000 rpm, incubators that hold a culture within half a degree, water baths for serum work and balances that read to a milligram.",
      stats: [ [ "Instruments", () => inCat("lab").length ], [ "Top speed", "21,000", "rpm" ], [ "Readability", "0.001", "g" ] ]
    },
    steril: {
      hero: "lt-bsc201",
      tag: "Clean, then prove it.",
      color: 8212438,
      blurb: "Steam autoclaves from an 8 L benchtop to a 150 L horizontal chamber, a Class II A2 biosafety cabinet and an H14 HEPA laminar flow bench.",
      stats: [ [ "Instruments", () => inCat("steril").length ], [ "Steam", "134", "°C" ], [ "HEPA at 0.3 µm", "99.997", "%" ] ]
    },
    cold: {
      hero: "stuf-a11",
      tag: "Samples that cannot warm up.",
      color: 6732031,
      blurb: "An upright freezer that reaches −86 °C, blood bank and pharmacy refrigerators that hold 4 °C and 2 to 8 °C, and a freeze dryer with a −60 °C cold trap.",
      stats: [ [ "Instruments", () => inCat("cold").length ], [ "Coldest", "−86", "°C" ], [ "2 ml samples", "28,800", "" ] ]
    },
    anal: {
      hero: "lt-duv301",
      tag: "Measure, do not guess.",
      color: 11562239,
      blurb: "A double beam UV-Vis spectrophotometer from 190 to 1100 nm, a benchtop pH meter with temperature compensation and a potentiometric titrator.",
      stats: [ [ "Instruments", () => inCat("anal").length ], [ "Wavelength", "190–1100", "nm" ], [ "pH accuracy", "±0.01", "" ] ]
    },
    micro: {
      hero: "lt-bm101",
      tag: "See the section, then cut it.",
      color: 16738938,
      blurb: "Biological and stereo microscopes with infinity optics, and rotary and automatic microtomes that set the slice in half-micron steps.",
      stats: [ [ "Instruments", () => inCat("micro").length ], [ "Stereo zoom", "8–50", "×" ], [ "Slice steps", "0.5", "µm" ] ]
    },
    diag: {
      hero: "lt-rtp101",
      tag: "Results the clinic can act on.",
      color: 16727370,
      blurb: "Real-time PCR with four fluorescence channels, a gradient thermal cycler, a 22-parameter blood cell counter and a four-channel coagulation analyser.",
      stats: [ [ "Instruments", () => inCat("diag").length ], [ "PCR samples", "96", "" ], [ "Blood parameters", "22", "" ] ]
    }
  };
  const ORDER = CATS.map(c => c.id).filter(id => SECT[id]);
  const N = ORDER.length;
  const catOf = id => CATS.find(c => c.id === id);
  const pad = n => String(n).padStart(2, "0");
  const typeCount = CATS.reduce((a, c) => a + c.subs.length, 0);
  const TEMPS = [ {
    id: "lt-bta101",
    t: 134,
    show: "+134",
    note: "Steam sterilization from 116 to 134 °C, with three pre-vacuum pulses before each cycle."
  }, {
    id: "lt-gtc101",
    t: 105,
    show: "+105",
    note: "Sample block from 0 to 105 °C, heating and cooling at 6 °C every second."
  }, {
    id: "lt-ssb301",
    t: 100,
    show: "+100",
    note: "36 litres held anywhere from room temperature to 100 °C, within ±0.5 °C."
  }, {
    id: "lt-bi101",
    t: 60,
    show: "+60",
    note: "100 litres from 0 to 60 °C at ±0.5 °C, for BOD tests and bacterial cultures."
  }, {
    id: "lt-ci201",
    t: 37,
    show: "+37",
    note: "Cell culture at body temperature: ±0.3 °C at 37 °C, CO₂ set by an infrared sensor."
  }, {
    id: "stpr-a10",
    t: 5,
    show: "+5",
    unit: "°C · 2 to 8",
    note: "226 litres kept between 2 and 8 °C for vaccines and medicines."
  }, {
    id: "sbbr-a10",
    t: 4,
    show: "+4",
    note: "108 litres held at 4 ± 1 °C, with forced air so every bag is the same temperature."
  }, {
    id: "ssfd-a10",
    t: -60,
    show: "−60",
    note: "A −60 °C cold trap pulls 3 to 4 kg of water a day out of frozen samples."
  }, {
    id: "stuf-a11",
    t: -86,
    show: "−86",
    note: "408 litres from −40 to −86 °C: room for 28,800 two-millilitre samples."
  } ].filter(m => byId(m.id));
  const tempColor = t => {
    const stops = [ [ 134, [ 255, 61, 74 ] ], [ 100, [ 255, 138, 61 ] ], [ 60, [ 242, 201, 76 ] ], [ 20, [ 125, 79, 214 ] ], [ 0, [ 30, 143, 224 ] ], [ -86, [ 102, 217, 255 ] ] ];
    for (let i = 0; i < stops.length - 1; i++) {
      const [a, ca] = stops[i], [b, cb] = stops[i + 1];
      if (t <= a && t >= b) {
        const k = (a - t) / (a - b);
        return `rgb(${ca.map((v, j) => Math.round(lerp(v, cb[j], k))).join(",")})`;
      }
    }
    return t > 134 ? "rgb(255,61,74)" : "rgb(102,217,255)";
  };
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    hero: 0,
    j: -1,
    f: 0,
    ch: -1,
    mouse: {
      nx: 0,
      ny: 0
    },
    temp: 0,
    filter: "all"
  };
  try {
    const s = localStorage.getItem("afro-rm");
    if (s !== null) state.reduced = s === "1";
  } catch {}
  document.documentElement.classList.toggle("rm", state.reduced);
  window.__afroReady = true;
  gsap.registerPlugin(ScrollTrigger, CustomEase);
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
  const scrollToY = y => lenis ? lenis.scrollTo(y, {
    duration: 1.6
  }) : window.scrollTo({
    top: y,
    behavior: "smooth"
  });
  $("#sxN").textContent = N;
  $("#sxT").textContent = typeCount;
  $("#sxP").textContent = P.length;
  const journey = $("#journey");
  const chapterY = i => journey.offsetTop + (i + .55) * innerHeight;
  $("#sxIndex").innerHTML = ORDER.map((id, i) => `<li><a href="#journey" data-go="${i}" data-cursor><span class="mono">${pad(i + 1)}</span><b>${esc(catOf(id).name)}</b><i class="mono">${inCat(id).length} instruments · ${catOf(id).subs.length} types</i></a></li>`).join("");
  const statVal = s => typeof s[1] === "function" ? s[1]() : s[1];
  $("#sxChapters").innerHTML = ORDER.map((id, i) => {
    const c = catOf(id), S = SECT[id];
    const href = S.href || `allproduct.html?q=${encodeURIComponent(c.name)}`;
    return `<article class="sx-ch" data-i="${i}" id="ch-${id}" aria-labelledby="chT${i}" inert>\n    <p class="sx-ch-n mono"><span>${pad(i + 1)}</span> / ${pad(N)} · Section</p>\n    <h2 class="sx-ch-title" id="chT${i}">${esc(c.name)}</h2>\n    <p class="sx-ch-tag">${esc(S.tag)}</p>\n    <p class="sx-ch-blurb">${esc(S.blurb)}</p>\n    <dl class="sx-ch-stats">${S.stats.map(s => `<div><dt>${esc(s[0])}</dt><dd>${esc(statVal(s))}${s[2] ? `<small>${esc(s[2])}</small>` : ""}</dd></div>`).join("")}</dl>\n    <ul class="sx-ch-types">${c.subs.map(s => `<li><a href="allproduct.html?q=${encodeURIComponent(s.name)}" data-cursor>${esc(s.name)} <span>${inSub(id, s.id).length}</span></a></li>`).join("")}</ul>\n    <div class="cta-row"><a class="btn btn-light" href="${href}" data-cursor>Open ${esc(c.name)}</a><button class="btn btn-ghost" type="button" data-quote data-product="${esc(c.name)} equipment" data-cursor>Quote this section</button></div>\n  </article>`;
  }).join("");
  $("#sxRail").innerHTML = ORDER.map((id, i) => `<button type="button" data-go="${i}" aria-label="${esc(catOf(id).name)}"><span>${esc(catOf(id).name)}</span><i></i></button>`).join("");
  document.addEventListener("click", e => {
    const g = e.target.closest("[data-go]");
    if (!g) return;
    e.preventDefault();
    scrollToY(chapterY(+g.dataset.go));
  });
  $("#sxWalk").addEventListener("click", e => {
    e.preventDefault();
    scrollToY(chapterY(0));
  });
  $("#tpTrack").innerHTML = TEMPS.map(m => {
    const p = byId(m.id), c = tempColor(m.t);
    return `<li class="tp-m" style="--c:${c}"><a class="tp-card" href="allproduct.html?q=${encodeURIComponent(p.model)}" data-cursor>\n    <span class="tp-t">${m.show}<small>${m.unit || "°C"}</small></span>\n    <span class="tp-photo"><img src="${thumb(p)}" alt="${esc(p.name)}" loading="lazy"></span>\n    <p class="tp-name">${esc(p.name)}<span>${esc(p.model)} · ${esc(p.catName)}</span></p>\n    <p class="tp-note">${esc(m.note)}</p></a></li>`;
  }).join("");
  const TYPES = CATS.flatMap(c => c.subs.map(s => ({
    cat: c.id,
    catName: c.name,
    id: s.id,
    name: s.name,
    items: inSub(c.id, s.id)
  }))).filter(t => t.items.length).sort((a, b) => a.name.localeCompare(b.name));
  $("#tyFilter").innerHTML = `<button type="button" data-f="all" aria-pressed="true">All<span>${TYPES.length}</span></button>` + ORDER.map(id => `<button type="button" data-f="${id}" aria-pressed="false">${esc(catOf(id).name)}<span>${catOf(id).subs.length}</span></button>`).join("");
  $("#tyGrid").innerHTML = TYPES.map(t => {
    const lead = t.items[0], models = [ ...new Set(t.items.map(p => p.model)) ];
    return `<a class="ty-card" data-cat="${t.cat}" href="allproduct.html?q=${encodeURIComponent(t.name)}" data-cursor>\n    <span class="ty-media"><img src="${thumb(lead)}" alt="${esc(lead.name)}" loading="lazy"><span class="ty-count">${pad(t.items.length)}</span></span>\n    <span class="ty-body"><span class="ty-sec">${esc(t.catName)}</span><span class="ty-name">${esc(t.name)}</span>\n      <span class="ty-models">${t.items.length} ${t.items.length === 1 ? "model" : "models"} · ${esc(models.slice(0, 3).join(", "))}${models.length > 3 ? " …" : ""}</span>\n      <span class="ty-go">See them →</span></span></a>`;
  }).join("");
  $("#tyFilter").addEventListener("click", e => {
    const b = e.target.closest("button[data-f]");
    if (!b) return;
    state.filter = b.dataset.f;
    $$("#tyFilter button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    const cards = $$(".ty-card");
    cards.forEach(c => {
      c.hidden = !(state.filter === "all" || c.dataset.cat === state.filter);
    });
    if (!state.reduced) gsap.fromTo(cards.filter(c => !c.hidden), {
      opacity: 0,
      y: 24
    }, {
      opacity: 1,
      y: 0,
      stagger: .04,
      duration: .7
    });
    ScrollTrigger.refresh();
  });
  const loadImg = src => new Promise((res, rej) => {
    const i = new Image;
    i.decoding = "async";
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = window.__IMG && window.__IMG[src] || src;
  });
  async function loadShader(name) {
    if (window.__SHADERS && window.__SHADERS[name]) return window.__SHADERS[name];
    const r = await fetch(`../shaders/${name}`);
    if (!r.ok) throw new Error(name);
    return r.text();
  }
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
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(isMobile() ? 50 : hfov(34), innerWidth / innerHeight, .1, 120), clock = new THREE.Clock;
    camera.position.set(0, 1.2, 11);
    keepRight(camera);
    await Promise.race([ document.fonts.ready, new Promise(r => setTimeout(r, 1500)) ]);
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
      dp[i * 3] = (R() - .5) * 28;
      dp[i * 3 + 1] = (R() - .5) * 16;
      dp[i * 3 + 2] = -16 + R() * 20;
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
    const world = new THREE.Group;
    scene.add(world);
    const ring = new THREE.Group;
    world.add(ring);
    const RAD = 3.3, MW = 1.25, MH = 2.7, MD = .34, STEP = TAU / N, FLOOR = -MH / 2 - .05;
    const tex = img => {
      const t = new THREE.Texture(img);
      t.colorSpace = THREE.NoColorSpace;
      t.anisotropy = 8;
      t.needsUpdate = true;
      return t;
    };
    const label = (n, name) => {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 128;
      const x = c.getContext("2d");
      x.fillStyle = "rgba(255,255,255,.55)";
      x.font = '500 30px "Geist Mono", monospace';
      x.fillText(n, 8, 46);
      x.fillStyle = "#fff";
      x.font = '300 44px "Unbounded", sans-serif';
      x.fillText(name.toUpperCase(), 8, 106);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.NoColorSpace;
      t.anisotropy = 8;
      return t;
    };
    const HN = tier.halo, hg = new THREE.BufferGeometry, hA = new Float32Array(HN), hR = new Float32Array(HN);
    for (let i = 0; i < HN; i++) {
      hA[i] = R() * TAU;
      hR[i] = R() < .55 ? RAD + 1.1 + (R() - .5) * .14 : Math.sqrt(R()) * (RAD + 1);
    }
    hg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(HN * 3), 3));
    hg.setAttribute("aA", new THREE.BufferAttribute(hA, 1));
    hg.setAttribute("aR", new THREE.BufferAttribute(hR, 1));
    const hU = {
      uTime: uTime,
      uPR: uPR,
      uRot: {
        value: 0
      },
      uFade: {
        value: 1
      }
    };
    ring.add(Object.assign(new THREE.Points(hg, new THREE.ShaderMaterial({
      uniforms: hU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uPR, uRot; attribute float aA, aR; varying vec3 vC; varying float vA;\n      vec3 pal(float t){ vec3 b=vec3(0.0,0.178,0.497), p=vec3(0.107,0.03,0.351), r=vec3(0.863,0.027,0.041); t=fract(t); return t<0.5?mix(b,p,t*2.0):mix(p,r,(t-0.5)*2.0); }\n      void main(){ bool rim = aR > ${(RAD + .8).toFixed(2)}; float a = aA + uRot * (rim ? 1.0 : -.4); vec3 p = vec3(cos(a) * aR, ${FLOOR.toFixed(3)}, sin(a) * aR);\n        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = (rim ? 2.0 : 1.1) * uPR * (8.0 / -mv.z);\n        vC = pal(aA / 6.2831 + uTime * .02) * (rim ? 1.4 : .45); vA = rim ? .95 : .28; }`,
      fragmentShader: `uniform float uFade; varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if(d > 0.5) discard; float s = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vC * (1.3 + s * 1.6), s * s * vA * uFade);\n      #include <colorspace_fragment>\n    }`
    })), {
      frustumCulled: false
    }));
    const glassV = `varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position,1.); vP = position; vN = normalize(normalMatrix * normal); vec4 mv = viewMatrix * w; vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
    const glassF = `uniform float uTime, uOn, uHover, uFade, uH; uniform vec3 uColor; varying vec3 vN; varying vec3 vV; varying vec3 vP;\n    void main(){ float fr = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.2);\n      float y = vP.y / uH + .5; vec3 g = y < .5 ? mix(vec3(.12,.56,.88), vec3(.49,.31,.84), y * 2.) : mix(vec3(.49,.31,.84), vec3(1.,.24,.29), (y - .5) * 2.);\n      g = mix(g, uColor, .35);\n      float scan = smoothstep(.0, .02, abs(fract(y * 1. - uTime * .12) - .5) - .47);\n      float lvl = .18 + uOn * .9 + uHover * .45;\n      vec3 c = g * (fr * 1.5 + .05 + scan * .25 * uOn) * lvl;\n      gl_FragColor = vec4(c, (fr * .8 + .06) * uFade * (.4 + lvl)); }`;
    const mono = [];
    const heroImgs = await Promise.all(ORDER.map(id => loadImg(thumb(byId(SECT[id].hero))).catch(() => null)));
    ORDER.forEach((id, i) => {
      const g = new THREE.Group;
      ring.add(g);
      const a = i * STEP;
      g.position.set(Math.sin(a) * RAD, 0, Math.cos(a) * RAD);
      g.rotation.y = a;
      const u = {
        uTime: uTime,
        uOn: {
          value: 0
        },
        uHover: {
          value: 0
        },
        uFade: {
          value: 1
        },
        uH: {
          value: MH
        },
        uColor: {
          value: new THREE.Color(SECT[id].color)
        }
      };
      const glass = new THREE.Mesh(new THREE.BoxGeometry(MW, MH, MD), new THREE.ShaderMaterial({
        uniforms: u,
        vertexShader: glassV,
        fragmentShader: glassF,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide
      }));
      g.add(glass);
      const eg = new THREE.EdgesGeometry(new THREE.BoxGeometry(MW, MH, MD)), ep = eg.attributes.position, ec = new Float32Array(ep.count * 3);
      for (let k = 0; k < ep.count; k++) {
        const y = ep.getY(k) / MH + .5;
        const c = (new THREE.Color).setRGB(...y < .5 ? [ lerp(.12, .49, y * 2), lerp(.56, .31, y * 2), lerp(.88, .84, y * 2) ] : [ lerp(.49, 1, (y - .5) * 2), lerp(.31, .24, (y - .5) * 2), lerp(.84, .29, (y - .5) * 2) ]);
        ec.set([ c.r, c.g, c.b ], k * 3);
      }
      eg.setAttribute("color", new THREE.BufferAttribute(ec, 3));
      const edges = new THREE.LineSegments(eg, new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: .5,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      }));
      g.add(edges);
      let photo = null, refl = null;
      const img = heroImgs[i];
      if (img) {
        const t = tex(img), asp = img.width / img.height, h = MW * .82 / Math.max(asp, .6), w = h * asp;
        photo = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({
          map: t,
          transparent: true,
          depthWrite: false
        }));
        photo.position.set(0, -MH / 2 + h / 2 + .25, 0);
        photo.renderOrder = 2;
        g.add(photo);
        refl = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({
          map: t,
          transparent: true,
          opacity: .12,
          depthWrite: false
        }));
        refl.scale.y = -1;
        refl.position.set(0, FLOOR - h / 2 - .02 + .02, 0);
        g.add(refl);
      }
      const lb = new THREE.Mesh(new THREE.PlaneGeometry(MW * .92, MW * .23), new THREE.MeshBasicMaterial({
        map: label(pad(i + 1), catOf(id).name),
        transparent: true,
        depthWrite: false
      }));
      lb.position.set(0, MH / 2 - .32, MD / 2 + .01);
      lb.renderOrder = 3;
      g.add(lb);
      const beamU = {
        uTime: uTime,
        uOn: {
          value: 0
        },
        uColor: {
          value: new THREE.Color(SECT[id].color)
        }
      };
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(.35, 1, 7, 32, 1, true), new THREE.ShaderMaterial({
        uniforms: beamU,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
        fragmentShader: "uniform float uTime, uOn; uniform vec3 uColor; varying vec2 vUv; void main(){ float s = sin(vUv.x * 6.2831 * 3. + uTime * .6) * .5 + .5; float a = pow(vUv.y, 1.6) * (1. - vUv.y) * 2.4 * (.55 + s * .45); gl_FragColor = vec4(mix(uColor, vec3(1.), .25) * a * uOn * .55, 1.); }"
      }));
      beam.position.y = MH / 2 + 2.6 - 1.6;
      g.add(beam);
      mono.push({
        id: id,
        i: i,
        g: g,
        glass: glass,
        u: u,
        edges: edges,
        photo: photo,
        refl: refl,
        lb: lb,
        beamU: beamU,
        hover: 0,
        on: 0
      });
    });
    const orbitRoot = new THREE.Group;
    world.add(orbitRoot);
    const orbits = {};
    await Promise.all(ORDER.map(async id => {
      const grp = new THREE.Group;
      grp.visible = false;
      orbitRoot.add(grp);
      orbits[id] = {
        grp: grp,
        items: [],
        w: 0
      };
      const list = inCat(id).slice(0, 14);
      const imgs = await Promise.all(list.map(p => loadImg(thumb(p)).catch(() => null)));
      imgs.forEach((img, k) => {
        if (!img) return;
        const m = new THREE.SpriteMaterial({
          map: tex(img),
          transparent: true,
          depthWrite: false,
          opacity: 0
        });
        const s = new THREE.Sprite(m);
        const asp = img.width / img.height, h = .78;
        s.scale.set(h * asp, h, 1);
        s.userData = {
          a: k / list.length * TAU,
          r: 1.55 + k % 3 * .28,
          y: (k * .618 % 1 - .5) * 2.1,
          sp: .16 + k % 4 * .03,
          h: h,
          asp: asp
        };
        grp.add(s);
        orbits[id].items.push(s);
      });
    }));
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    let bloom = null;
    if (tier.bloom) {
      bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .5, .4, .9);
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
    let hovered = null, rot = 0, spin = 0, fade = 1;
    const ray = new THREE.Raycaster, ndc = new THREE.Vector2;
    canvas.addEventListener("click", () => {
      if (hovered && state.hero < .9) scrollToY(chapterY(hovered.i));
    });
    let running = true;
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      clock.getDelta();
    });
    const lbl = {
      sub: $("#sxLabelSub"),
      name: $("#sxLabelName"),
      box: $("#sxLabel")
    };
    let lastFront = -1;
    const front = new THREE.Vector3;
    function frame() {
      if (!running) return;
      const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
      uTime.value = t;
      grade.uniforms.uTime.value = t;
      const mob = isMobile(), k = state.reduced || STILL ? 30 : 3.2;
      const inJ = sstep(-.6, .25, state.j), after = sstep(6.15, 6.9, state.j);
      const exitPx = Math.max(0, scrollY - (heroEl.offsetTop + heroEl.offsetHeight - innerHeight)), liftM = mob ? clamp(exitPx / innerHeight) * 10 * (1 - inJ) : 0;
      if (!state.reduced && !STILL) spin += dt * .07 * (1 - inJ);
      const target = inJ > .01 ? -state.f * STEP : -spin;
      const tgt = target + TAU * Math.round((rot - target) / TAU);
      rot = damp(rot, tgt, inJ > .01 ? 3.2 : 30, dt);
      ring.rotation.y = rot;
      hU.uRot.value = t * .05;
      const sc = mob ? lerp(.38, .46, inJ) : lerp(.66, .7, inJ);
      world.position.x = damp(world.position.x, mob ? 0 : lerp(2.55, 3.05, inJ), k, dt);
      world.position.y = damp(world.position.y, (mob ? lerp(3.15, 2.2, inJ) + liftM : lerp(-.1, -.35, inJ)) + after * 4 + sstep(.85, 1.25, state.hero) * (1 - inJ) * .4, k, dt);
      world.position.z = damp(world.position.z, inJ * (mob ? .6 : .9), k, dt);
      world.scale.setScalar(damp(world.scale.x, sc, k, dt));
      fade = damp(fade, 1 - after, 4, dt);
      hU.uFade.value = fade;
      hovered = null;
      if (!coarse && state.hero < .9 && inJ < .1) {
        ndc.set(state.mouse.nx, -state.mouse.ny);
        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(mono.map(m => m.glass), false)[0];
        if (hit) hovered = mono.find(m => m.glass === hit.object);
      }
      canvas.style.cursor = hovered ? "pointer" : "";
      let fi = 0, fz = -9;
      mono.forEach(m => {
        const wz = Math.cos(m.i * STEP + rot);
        if (wz > fz) {
          fz = wz;
          fi = m.i;
        }
        const isOn = inJ > .5 ? Math.max(0, 1 - Math.abs(state.f - m.i) * 1.6) : m === hovered ? .7 : wz > .9 ? .35 : 0;
        m.on = damp(m.on, isOn, 5, dt);
        m.hover = damp(m.hover, m === hovered ? 1 : 0, 8, dt);
        m.vis = damp(m.vis == null ? 1 : m.vis, lerp(1, Math.pow(Math.max(0, wz), 6), inJ), 5, dt);
        const mf = fade * m.vis;
        m.u.uOn.value = m.on;
        m.u.uHover.value = m.hover;
        m.u.uFade.value = mf;
        m.beamU.uOn.value = m.on * mf;
        m.edges.material.opacity = (.25 + m.on * .6 + m.hover * .3) * mf;
        if (m.photo) {
          m.photo.material.opacity = (.55 + m.on * .45) * mf * (1 - m.on * inJ * .65);
          m.photo.rotation.y = Math.sin(t * .6 + m.i) * .25;
          m.photo.position.y = -MH / 2 + m.photo.geometry.parameters.height / 2 + .25 + Math.sin(t * 1.1 + m.i) * .05 + m.on * .12;
        }
        if (m.refl) m.refl.material.opacity = .1 * mf;
        m.lb.material.opacity = (.55 + m.on * .45) * mf;
        m.g.scale.setScalar(1 + m.on * .12 + m.hover * .05);
      });
      if (fi !== lastFront && inJ < .5) {
        lastFront = fi;
        lbl.sub.textContent = `${pad(fi + 1)} / ${pad(N)} · ${inCat(ORDER[fi]).length} instruments`;
        lbl.name.textContent = catOf(ORDER[fi]).name;
        $$("#sxIndex a").forEach((a, i) => a.classList.toggle("on", i === fi));
      }
      lbl.box.style.opacity = (1 - sstep(.6, .95, state.hero)) * (1 - inJ);
      world.updateMatrixWorld();
      front.set(0, 0, RAD).applyMatrix4(ring.matrixWorld);
      orbitRoot.position.copy(front);
      orbitRoot.position.sub(world.position).divideScalar(world.scale.x);
      ORDER.forEach((id, i) => {
        const o = orbits[id];
        const w = inJ * (1 - after) * Math.max(0, 1 - Math.abs(state.f - i) * 1.8);
        o.w = damp(o.w, w, 4, dt);
        o.grp.visible = o.w > .01;
        if (!o.grp.visible) return;
        o.items.forEach((s, k) => {
          const u = s.userData, a = u.a + t * u.sp * (state.reduced ? 0 : 1), r = u.r * (.55 + o.w * .45);
          s.position.set(Math.sin(a) * r * .85 + (mob ? 0 : .35), u.y * o.w * (mob ? .7 : 1) + Math.sin(t * .8 + k) * .06, Math.cos(a) * r * .55 + .2);
          const near = (Math.cos(a) + 1) / 2;
          s.material.opacity = o.w * (.3 + near * .7);
          const sz = u.h * (.62 + near * .38) * (.6 + o.w * .4);
          s.scale.set(sz * u.asp, sz, 1);
          s.renderOrder = 4 + Math.round(near * 10);
        });
      });
      camera.position.x = damp(camera.position.x, state.mouse.nx * .35, 3, dt);
      camera.position.y = damp(camera.position.y, 1.2 - state.mouse.ny * .2 - inJ * .25, 3, dt);
      camera.position.z = damp(camera.position.z, 11 - inJ * (mob ? .8 : 1.4), 3, dt);
      camera.lookAt(mob ? 0 : 1.2 + inJ * .15, mob ? .6 : -.05, 0);
      uFocus.value = camera.position.distanceTo(world.position);
      grade.uniforms.uPulse.value = damp(grade.uniforms.uPulse.value, 0, 3, dt);
      composer.render();
    }
    addEventListener("resize", () => {
      camera.aspect = innerWidth / innerHeight;
      camera.fov = isMobile() ? 50 : hfov(34);
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
      composer.setSize(innerWidth, innerHeight);
      grade.uniforms.uRes.value.set(innerWidth, innerHeight);
      uPR.value = renderer.getPixelRatio();
    });
    GL = {
      frame: frame,
      pulse: () => {
        if (!state.reduced) grade.uniforms.uPulse.value = .6;
      }
    };
    return GL;
  }
  const heroEl = $("#hero"), tempEl = $("#temp"), track = $("#tpTrack"), tpNow = $("#tpNow"), tpWhat = $("#tpWhat"), jbar = $("#sxJbar");
  function setChapter(ci) {
    if (ci === state.ch) return;
    const prev = state.ch;
    state.ch = ci;
    $$(".sx-ch").forEach((el, i) => {
      const on = i === ci;
      el.classList.toggle("on", on);
      if (on) el.removeAttribute("inert"); else el.setAttribute("inert", "");
    });
    $$("#sxRail button").forEach((b, i) => b.classList.toggle("on", i === ci));
    if (ci < 0) return;
    $("#sxHudN").textContent = pad(ci + 1);
    $("#sxHudName").textContent = catOf(ORDER[ci]).name;
    GL && GL.pulse();
    if (state.reduced || STILL) return;
    const el = $$(".sx-ch")[ci], dir = prev < 0 || ci > prev ? 1 : -1;
    gsap.fromTo(el.querySelector(".sx-ch-title"), {
      yPercent: 70 * dir,
      opacity: 0,
      clipPath: "inset(0 0 100% 0)"
    }, {
      yPercent: 0,
      opacity: 1,
      clipPath: "inset(0 0 0% 0)",
      duration: 1.1,
      overwrite: true
    });
    gsap.fromTo(el.querySelectorAll(".sx-ch-n, .sx-ch-tag, .sx-ch-blurb, .sx-ch-stats > div, .sx-ch-types li, .cta-row"), {
      y: 26 * dir,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      stagger: .035,
      duration: .9,
      delay: .08,
      overwrite: true
    });
  }
  let trackMax = 0;
  const measureTrack = () => {
    trackMax = Math.max(0, track.scrollWidth - innerWidth);
  };
  function onScroll() {
    const H = innerHeight;
    state.hero = clamp((scrollY - heroEl.offsetTop) / Math.max(1, heroEl.offsetHeight - H), 0, 1.4);
    state.j = (scrollY - journey.offsetTop) / H;
    const j = clamp(state.j - .05, 0, N - 1 + .999), base = Math.floor(j), frac = j - base;
    state.f = Math.min(N - 1, base + sstep(.62, .98, frac));
    setChapter(state.j > -.35 && state.j < N + .2 ? clamp(Math.round(state.f), 0, N - 1) : -1);
    jbar.style.transform = `scaleX(${clamp(state.j / N).toFixed(4)})`;
    if (!isMobile() && trackMax > 0) {
      const p = clamp((scrollY - tempEl.offsetTop) / Math.max(1, tempEl.offsetHeight - H));
      track.style.transform = `translate3d(${(-p * trackMax).toFixed(1)}px,0,0)`;
      const pos = p * (TEMPS.length - 1), a = Math.floor(pos), b = Math.min(TEMPS.length - 1, a + 1), f = pos - a, tv = lerp(TEMPS[a].t, TEMPS[b].t, f);
      const shown = Math.round(tv);
      tpNow.textContent = (shown > 0 ? "+" : shown < 0 ? "−" : "") + Math.abs(shown);
      tempEl.style.setProperty("--tp-c", tempColor(tv));
      const near = TEMPS[f < .5 ? a : b];
      tpWhat.textContent = `${byId(near.id).name} · ${byId(near.id).model}`;
    } else track.style.transform = "";
  }
  addEventListener("scroll", onScroll, {
    passive: true
  });
  addEventListener("resize", () => {
    measureTrack();
    onScroll();
  });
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
  addEventListener("pointermove", e => {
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
    if (state.reduced || STILL) return;
    gsap.fromTo(".sx-title span", {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".sx-copy .eyebrow", ".sx-lede", ".sx-copy .cta-row", ".sx-index li", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from(".tp-m", {
      y: 60,
      opacity: 0,
      stagger: .06,
      duration: 1.2,
      scrollTrigger: {
        trigger: "#temp",
        start: "top 70%"
      }
    });
    gsap.from(".st-list li", {
      y: 40,
      opacity: 0,
      stagger: .07,
      duration: 1.1,
      scrollTrigger: {
        trigger: ".st-list",
        start: "top 85%"
      }
    });
    gsap.from(".ty-card", {
      y: 40,
      autoAlpha: 0,
      stagger: .03,
      duration: 1,
      immediateRender: false,
      scrollTrigger: {
        trigger: "#tyGrid",
        start: "top 92%",
        once: true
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
    measureTrack();
    onScroll();
    intro();
    ScrollTrigger.refresh();
    addEventListener("load", () => {
      measureTrack();
      onScroll();
    });
  })();
})();