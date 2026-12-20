(() => {
  const CONFIG = {
    colors: {
      bg: 460812
    },
    ease: "0.22,1,0.36,1",
    dur: {
      s: .6,
      m: .9,
      l: 1.4
    },
    tiers: {
      high: {
        particles: 18e4,
        dust: 9e3,
        dpr: 2,
        bloom: true,
        bloomScale: .6,
        streak: 0,
        bg: 1
      },
      medium: {
        particles: 8e4,
        dust: 4500,
        dpr: 2,
        bloom: true,
        bloomScale: .4,
        streak: 0,
        bg: 1
      },
      low: {
        particles: 36e3,
        dust: 2200,
        dpr: 2,
        bloom: false,
        bloomScale: .4,
        streak: 0,
        bg: 1
      }
    },
    logo: {
      src: "../assets/logo.png",
      markCrop: [ 0, 0, 380, 346 ]
    },
    video: {
      hero: null,
      product: null,
      team: null
    },
    productImage: "../assets/products/hero-product.webp",
    quoteEndpoint: "",
    contact: window.AFRO_CONTACT,
    categories: [ {
      id: "lab",
      name: "Laboratory",
      types: [ "Centrifuges", "Incubators", "Water baths", "Balances" ],
      waveFreq: 1,
      waveAmp: 1,
      products: [ {
        name: "Blood serum centrifuge",
        file: "../assets/products/lab-1.webp"
      }, {
        name: "Biochemical incubator",
        file: "../assets/products/lab-2.webp"
      } ]
    }, {
      id: "steril",
      name: "Sterilization",
      types: [ "Autoclaves", "Sterilizers", "Biosafety cabinets", "Laminar flow" ],
      waveFreq: 1.5,
      waveAmp: .7,
      products: [ {
        name: "Bench-top autoclave",
        file: "../assets/products/steril-1.webp"
      }, {
        name: "Class II biosafety cabinet",
        file: "../assets/products/steril-2.webp"
      } ]
    }, {
      id: "cold",
      name: "Cold chain",
      types: [ "ULT freezers", "Blood bank refrigerators", "Pharmacy refrigerators", "Freeze dryers" ],
      waveFreq: .6,
      waveAmp: 1.3,
      products: [ {
        name: "−86 °C ULT upright freezer",
        file: "../assets/products/cold-1.webp"
      }, {
        name: "Blood bank refrigerator",
        file: "../assets/products/cold-2.webp"
      }, {
        name: "Laboratory freeze dryer",
        file: "../assets/products/cold-3.webp"
      } ]
    }, {
      id: "anal",
      name: "Analytical",
      types: [ "Spectrophotometers", "HPLC", "pH meters", "Moisture analyzers" ],
      waveFreq: 2,
      waveAmp: .55,
      products: [ {
        name: "UV-Vis spectrophotometer",
        file: "../assets/products/anal-1.webp"
      }, {
        name: "Benchtop pH meter",
        file: "../assets/products/anal-2.webp"
      } ]
    }, {
      id: "micro",
      name: "Microscopy",
      types: [ "Biological microscopes", "Stereo microscopes", "Microtomes", "Colony counters" ],
      waveFreq: 1.2,
      waveAmp: .9,
      products: [ {
        name: "Biological microscope",
        file: "../assets/products/micro-1.webp"
      }, {
        name: "Rotary microtome",
        file: "../assets/products/micro-2.webp"
      } ]
    }, {
      id: "diag",
      name: "Diagnostics",
      types: [ "PCR systems", "Thermal cyclers", "Cell counters", "Analyzers" ],
      waveFreq: 2.6,
      waveAmp: .45,
      products: [ {
        name: "Real-time PCR system",
        file: "../assets/products/diag-1.webp"
      }, {
        name: "Blood cell counter",
        file: "../assets/products/diag-2.webp"
      } ]
    } ],
    people: [ {
      file: "../assets/people/01.jpg",
      name: "Clinical consultation",
      role: "Photo · Vitaly Gariev / Unsplash"
    }, {
      file: "../assets/people/02.jpg",
      name: "Outpatient care",
      role: "Photo · Vitaly Gariev / Unsplash"
    } ],
    stats: [ {
      value: null,
      suffix: "",
      label: "Facilities supplied"
    }, {
      value: null,
      suffix: "",
      label: "Products in catalogue"
    }, {
      value: null,
      suffix: "",
      label: "Years in operation"
    } ],
    certs: [],
    clients: []
  };
  const CHAPTERS = [ {
    id: "hero",
    enter: 0,
    cam: [ [ 0, 0, 10.6 ], [ 0, .15, 9.6 ], [ 0, .3, 8.8 ] ],
    look: [ [ 0, 0, 0 ], [ 0, 0, 0 ], [ 0, 0, 0 ] ],
    g: {
      d: [ 0, 0, 1 ],
      m: [ 0, .35, .62 ]
    },
    ring: {
      d: [ 0, 0, 1, 4.1, 1 ],
      m: [ 0, -.2, .62, 4.6, .7 ]
    },
    pr: 0,
    focus: -3.6,
    lb: 0,
    morph: () => 0
  }, {
    id: "morph",
    enter: .3,
    cam: [ [ 0, .3, 8.8 ], [ -1.2, .6, 7.4 ], [ 1, -.2, 7.4 ], [ .2, .3, 7.6 ] ],
    look: [ [ 0, 0, 0 ], [ 0, 0, 0 ], [ 0, 0, 0 ], [ 0, 0, 0 ] ],
    g: {
      d: [ 0, 0, 1 ],
      m: [ 0, .9, .62 ]
    },
    ring: {
      d: [ 0, 0, 1, 10, 0 ],
      m: [ 0, .9, .62, 10, 0 ]
    },
    pr: 0,
    focus: 0,
    lb: .075,
    morph: p => seg(p, .36, .6) + seg(p, .7, .93)
  }, {
    id: "product",
    enter: .33,
    cam: [ [ .2, .3, 7.6 ], [ 0, .2, 6.8 ], [ 2.2, .7, 6.3 ], [ -2, .4, 6.5 ] ],
    look: [ [ 0, 0, 0 ], [ 0, 0, 0 ], [ 0, 0, 0 ], [ 0, 0, 0 ] ],
    g: {
      d: [ 1.75, -.05, .92 ],
      m: [ 0, .3, .6 ]
    },
    ring: {
      d: [ 0, 0, 1, 10, 0 ],
      m: [ 0, .3, .6, 10, 0 ]
    },
    pr: 1,
    focus: 0,
    lb: .075,
    morph: () => 2
  }, {
    id: "categories",
    enter: .33,
    cam: [ [ -2, .4, 6.5 ], [ 0, 1.1, 8.4 ], [ 0, 1.4, 7.6 ], [ .3, 1.3, 7.4 ] ],
    look: [ [ 0, 0, 0 ], [ 0, -.15, 0 ], [ 0, -.2, 0 ], [ 0, -.2, 0 ] ],
    g: {
      d: [ 1.3, 0, 1 ],
      m: [ 0, .25, .75 ]
    },
    ring: {
      d: [ 1.75, .3, .8, 2.35, 1 ],
      m: [ 0, .55, .52, 3.3, 1 ]
    },
    pr: 0,
    focus: -2.8,
    lb: 0,
    morph: p => 2 + seg(p, .05, .4)
  }, {
    id: "trust",
    enter: .2,
    cam: [ [ .3, 1.3, 7.4 ], [ .4, 1.9, 8 ], [ -.2, 1.2, 8.2 ] ],
    look: [ [ 0, -.2, 0 ], [ .9, .1, 0 ], [ .7, 0, 0 ] ],
    g: {
      d: [ 0, 0, 1 ],
      m: [ 0, 0, .75 ]
    },
    ring: {
      d: [ 0, 0, 1, 12, 0 ],
      m: [ 0, 0, .6, 12, 0 ]
    },
    pr: 0,
    focus: 0,
    lb: 0,
    morph: () => 3
  }, {
    id: "finale",
    enter: .6,
    cam: [ [ -.6, 1.6, 8.4 ], [ 0, .4, 8.6 ], [ 0, 0, 8.2 ] ],
    look: [ [ 0, -.3, 0 ], [ 0, 0, 0 ], [ 0, 0, 0 ] ],
    g: {
      d: [ 2.5, .1, 1 ],
      m: [ 0, 1.9, .5 ]
    },
    ring: {
      d: [ 0, 0, 1, 12, 0 ],
      m: [ 0, 0, .6, 12, 0 ]
    },
    pr: 0,
    focus: 0,
    lb: 0,
    morph: p => 3 + seg(p, .15, .7)
  } ];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [ ...r.querySelectorAll(s) ];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const sstep = (a, b, v) => {
    const t = clamp((v - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  function seg(p, a, b) {
    return sstep(a, b, p);
  }
  const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
  const isMobile = () => matchMedia("(max-width: 760px)").matches || innerWidth / innerHeight <= .8;
  const hfov = d => {
    const a = innerWidth / innerHeight;
    return a >= 1.6 ? d : 2 * Math.atan(Math.tan(d * Math.PI / 360) * 1.6 / a) * 180 / Math.PI;
  };
  const coarse = matchMedia("(pointer: coarse)").matches;
  const TAU = Math.PI * 2;
  const STILL = new URLSearchParams(location.search).has("still");
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    global: 0,
    globalS: 0,
    local: Object.fromEntries(CHAPTERS.map(c => [ c.id, 0 ])),
    chapter: 0,
    morph: 0,
    mouse: {
      nx: 0,
      ny: 0,
      px: -1,
      py: -1,
      active: 0
    },
    category: 0,
    zoom: 0,
    hot: -1
  };
  window.__afroReady = true;
  gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText);
  CustomEase.create("afro", CONFIG.ease);
  gsap.defaults({
    ease: "afro",
    duration: CONFIG.dur.m
  });
  let lenis = null;
  function initScroll() {
    if (lenis) {
      lenis.destroy();
      lenis = null;
    }
    if (!state.reduced && window.Lenis) {
      lenis = new Lenis({
        lerp: .085,
        smoothWheel: true
      });
      lenis.on("scroll", ScrollTrigger.update);
    }
  }
  gsap.ticker.add(t => {
    lenis && lenis.raf(t * 1e3);
  });
  gsap.ticker.lagSmoothing(0);
  async function loadShader(name) {
    if (window.__SHADERS && window.__SHADERS[name]) return window.__SHADERS[name];
    const r = await fetch(`../shaders/${name}`);
    if (!r.ok) throw new Error("shader " + name);
    return r.text();
  }
  const loadImg = src => new Promise((res, rej) => {
    const i = new Image;
    i.decoding = "async";
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = window.__IMG && window.__IMG[src] || src;
  });
  function roundRect(x, X, Y, W, H, R) {
    x.beginPath();
    x.moveTo(X + R, Y);
    x.arcTo(X + W, Y, X + W, Y + H, R);
    x.arcTo(X + W, Y + H, X, Y + H, R);
    x.arcTo(X, Y + H, X, Y, R);
    x.arcTo(X, Y, X + W, Y, R);
    x.closePath();
  }
  function brandBar(x, X, Y, w) {
    [ "#0075bb", "#5c30a0", "#ef2d38" ].forEach((c, i) => {
      x.fillStyle = c;
      x.fillRect(X + i * (w / 3 + 4), Y, w / 3, 3);
    });
  }
  function categoryCard(cat, i, photo) {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 640;
    const x = c.getContext("2d");
    x.clearRect(0, 0, 1024, 640);
    x.fillStyle = "rgba(255,255,255,.62)";
    x.font = '500 20px "Geist Mono", monospace';
    x.fillText(`${String(i + 1).padStart(2, "0")} / ${String(CONFIG.categories.length).padStart(2, "0")}`, 56, 76);
    x.textAlign = "right";
    x.fillText("AFROMEDS · CATEGORY", 968, 76);
    x.textAlign = "left";
    const tw = photo ? 520 : 900;
    x.fillStyle = "#fff";
    let fs = 92;
    x.font = `300 ${fs}px "Unbounded", sans-serif`;
    while (x.measureText(cat.name.toUpperCase()).width > tw && fs > 48) {
      fs -= 4;
      x.font = `300 ${fs}px "Unbounded", sans-serif`;
    }
    x.fillText(cat.name.toUpperCase(), 52, 250);
    x.font = '400 27px "Geist", sans-serif';
    x.fillStyle = "rgba(255,255,255,.78)";
    cat.types.forEach((t, k) => {
      x.fillText(t, 58, 330 + k * 44);
      x.fillStyle = "rgba(255,255,255,.3)";
      x.fillRect(56, 340 + k * 44 + 6, 0, 0);
      x.fillStyle = "rgba(255,255,255,.78)";
    });
    x.fillStyle = "rgba(255,255,255,.18)";
    x.fillRect(56, 540, 912, 1);
    x.fillStyle = "rgba(255,255,255,.85)";
    x.font = '500 20px "Geist Mono", monospace';
    x.fillText("REQUEST A QUOTE  →", 56, 586);
    brandBar(x, 830, 578, 138);
    if (photo) drawProduct(x, photo, 800, 300, 330, 380);
    return c;
  }
  function drawProduct(x, photo, cx, cy, maxW, maxH) {
    const s = Math.min(maxW / photo.width, maxH / photo.height), w = photo.width * s, h = photo.height * s, top = cy - h / 2;
    const g = x.createRadialGradient(cx, cy + h * .1, 10, cx, cy + h * .1, maxW * .75);
    g.addColorStop(0, "rgba(125,79,214,.55)");
    g.addColorStop(.5, "rgba(30,143,224,.18)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g;
    x.fillRect(cx - maxW, cy - maxH, maxW * 2, maxH * 2);
    const fl = x.createRadialGradient(cx, top + h, 4, cx, top + h, w * .6);
    fl.addColorStop(0, "rgba(0,0,0,.55)");
    fl.addColorStop(1, "rgba(0,0,0,0)");
    x.save();
    x.scale(1, .18);
    x.fillStyle = fl;
    x.beginPath();
    x.arc(cx, (top + h) / .18, w * .6, 0, TAU);
    x.fill();
    x.restore();
    x.save();
    x.globalAlpha = .16;
    x.translate(0, (top + h) * 2);
    x.scale(1, -1);
    x.drawImage(photo, cx - w / 2, top, w, h);
    x.restore();
    const fade = x.createLinearGradient(0, top + h, 0, top + h + h * .45);
    fade.addColorStop(0, "rgba(0,0,0,0)");
    fade.addColorStop(1, "rgba(8,9,14,1)");
    x.save();
    x.globalCompositeOperation = "destination-out";
    x.fillStyle = fade;
    x.fillRect(cx - w, top + h, w * 2, h * .5);
    x.restore();
    x.drawImage(photo, cx - w / 2, top, w, h);
  }
  function productCard(photo) {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 640;
    const x = c.getContext("2d");
    x.fillStyle = "rgba(255,255,255,.6)";
    x.font = '500 20px "Geist Mono", monospace';
    x.fillText("FEATURED INSTRUMENT", 56, 76);
    x.textAlign = "right";
    x.fillText("MODEL RANGE ON REQUEST", 968, 76);
    x.textAlign = "left";
    x.fillStyle = "#fff";
    x.font = '300 66px "Unbounded", sans-serif';
    x.fillText("LABORATORY", 52, 200);
    x.fillText("CENTRIFUGE", 52, 280);
    x.font = '500 20px "Geist Mono", monospace';
    [ [ "SPEED", "Programmable" ], [ "SAFETY", "Lid interlock" ], [ "CONTROL", "Digital display" ] ].forEach(([k, v], i) => {
      const Y = 382 + i * 52;
      x.fillStyle = "rgba(255,255,255,.18)";
      x.fillRect(56, Y + 18, 500, 1);
      x.fillStyle = "rgba(255,255,255,.55)";
      x.fillText(k, 56, Y);
      x.fillStyle = "#fff";
      x.textAlign = "right";
      x.fillText(v.toUpperCase(), 556, Y);
      x.textAlign = "left";
    });
    const cx = 800, cy = 320;
    if (photo) {
      brandBar(x, 56, 586, 138);
      return c;
    }
    x.strokeStyle = "rgba(255,255,255,.85)";
    x.lineWidth = 2;
    x.beginPath();
    x.arc(cx, cy, 170, 0, TAU);
    x.stroke();
    x.strokeStyle = "rgba(255,255,255,.3)";
    x.beginPath();
    x.arc(cx, cy, 140, 0, TAU);
    x.stroke();
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU;
      const g = x.createRadialGradient(cx + Math.cos(a) * 105, cy + Math.sin(a) * 105, 2, cx + Math.cos(a) * 105, cy + Math.sin(a) * 105, 24);
      const col = [ "#2a8fe0", "#7d4fd6", "#ff3d4a" ][i % 3];
      g.addColorStop(0, col);
      g.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = g;
      x.beginPath();
      x.arc(cx + Math.cos(a) * 105, cy + Math.sin(a) * 105, 24, 0, TAU);
      x.fill();
      x.strokeStyle = "rgba(255,255,255,.7)";
      x.beginPath();
      x.arc(cx + Math.cos(a) * 105, cy + Math.sin(a) * 105, 22, 0, TAU);
      x.stroke();
    }
    x.strokeStyle = "rgba(255,255,255,.85)";
    x.beginPath();
    x.arc(cx, cy, 30, 0, TAU);
    x.stroke();
    x.beginPath();
    x.arc(cx, cy, 6, 0, TAU);
    x.stroke();
    x.setLineDash([ 4, 8 ]);
    x.strokeStyle = "rgba(255,255,255,.25)";
    x.beginPath();
    x.moveTo(cx - 200, cy);
    x.lineTo(cx + 200, cy);
    x.moveTo(cx, cy - 200);
    x.lineTo(cx, cy + 200);
    x.stroke();
    x.setLineDash([]);
    brandBar(x, 56, 586, 138);
    return c;
  }
  function sampleImage(img, crop, keep, maxSide = 300) {
    const [sx, sy, sw, sh] = crop || [ 0, 0, img.naturalWidth, img.naturalHeight ];
    const sc = Math.min(1, maxSide / Math.max(sw, sh)), w = Math.round(sw * sc), h = Math.round(sh * sc);
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const x = c.getContext("2d", {
      willReadFrequently: true
    });
    x.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
    const d = x.getImageData(0, 0, w, h).data, pts = [];
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const k = (j * w + i) * 4;
      if (keep(d[k], d[k + 1], d[k + 2], d[k + 3])) pts.push([ i / w - .5, -(j / h - .5) * (h / w), d[k] / 255, d[k + 1] / 255, d[k + 2] / 255 ]);
    }
    return pts;
  }
  function pickTier(gl) {
    let name = "high";
    try {
      const dbg = gl.getExtension("WEBGL_debug_renderer_info");
      const gpu = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "" : "";
      const weak = /mali-4|mali-t|mali-g5|adreno \(tm\) [1-5]\d\d|powervr|intel.*hd graphics [2-5]/i.test(gpu);
      const cores = navigator.hardwareConcurrency || 4;
      if (coarse || isMobile()) name = weak || cores <= 4 ? "low" : "medium"; else if (weak || cores <= 2) name = "medium";
      if (/swiftshader|llvmpipe/i.test(gpu)) name = "low";
    } catch (e) {
      name = "medium";
    }
    const q = new URLSearchParams(location.search).get("q");
    if (q && CONFIG.tiers[q]) name = q;
    return name;
  }
  let GL = null;
  async function initGL() {
    const THREE = window.AFRO3.THREE;
    THREE.ColorManagement.enabled = false;
    const {EffectComposer: EffectComposer} = window.AFRO3;
    const {RenderPass: RenderPass} = window.AFRO3;
    const {UnrealBloomPass: UnrealBloomPass} = window.AFRO3;
    const {ShaderPass: ShaderPass} = window.AFRO3;
    const {OutputPass: OutputPass} = window.AFRO3;
    const canvas = $("#gl");
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        powerPreference: "high-performance"
      });
    } catch (e) {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: false
      });
    }
    const tierName = pickTier(renderer.getContext()), tier = CONFIG.tiers[tierName];
    document.documentElement.dataset.tier = tierName;
    THREE.ColorManagement.enabled = false;
    renderer.setClearColor(CONFIG.colors.bg, 1);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(innerWidth, innerHeight, false);
    renderer.toneMapping = THREE.NoToneMapping;
    const scene = new THREE.Scene;
    scene.fog = new THREE.FogExp2(CONFIG.colors.bg, .04);
    const camera = new THREE.PerspectiveCamera(isMobile() ? 54 : hfov(35), innerWidth / innerHeight, .1, 100);
    camera.position.set(0, 0, 10.6);
    camera.layers.enable(1);
    const clock = new THREE.Clock;
    const colorspace = s => s.includes("colorspace_fragment") ? s : s.replace(/}\s*$/, "  #include <colorspace_fragment>\n}");
    const [pv, pf, dv, panelF, gf, vialF, liqF] = await Promise.all([ "particles.vert.glsl", "particles.frag.glsl", "dust.vert.glsl", "panel.frag.glsl", "grade.frag.glsl", "vial.frag.glsl", "liquid.frag.glsl" ].map(loadShader));
    await Promise.race([ document.fonts.ready, new Promise(r => setTimeout(r, 2500)) ]);
    const group = new THREE.Group;
    scene.add(group);
    const N = tier.particles, R = Math.random;
    const geo = new THREE.BufferGeometry;
    const helix = new Float32Array(N * 3), cross = new Float32Array(N * 3), ring = new Float32Array(N * 3), logo = new Float32Array(N * 3), logoCol = new Float32Array(N * 3), tone = new Float32Array(N * 3), grid = new Float32Array(N * 2), rnd = new Float32Array(N);
    const GW = Math.ceil(Math.sqrt(N * 1.6)), GH = Math.ceil(N / GW);
    for (let i = 0; i < N; i++) {
      const i3 = i * 3;
      rnd[i] = R();
      const t = R(), y = (t - .5) * 7.4, a = t * TAU * 2.4;
      if (R() < .7) {
        const s = R() < .5 ? 0 : 1, j = .05 + R() * .05;
        helix[i3] = Math.cos(a + s * Math.PI) * 1 + (R() - .5) * j;
        helix[i3 + 1] = y + (R() - .5) * j;
        helix[i3 + 2] = Math.sin(a + s * Math.PI) * 1 + (R() - .5) * j;
        tone[i3] = s ? .97 : .03;
      } else {
        const k = Math.round(t * 42) / 42, ak = k * TAU * 2.4, u = R() * 2 - 1;
        helix[i3] = Math.cos(ak) * u;
        helix[i3 + 1] = (k - .5) * 7.4;
        helix[i3 + 2] = Math.sin(ak) * u;
        tone[i3] = .5 + u * .12;
      }
      {
        const vert = R() < .5, w = vert ? 1.15 : 3.9, h = vert ? 3.9 : 1.15, d = 1.15, f = R() * 6 | 0, u = R() - .5, v = R() - .5;
        let px, py, pz;
        if (f < 2) {
          px = u * w;
          py = v * h;
          pz = (f ? .5 : -.5) * d;
        } else if (f < 4) {
          px = (f === 2 ? .5 : -.5) * w;
          py = v * h;
          pz = u * d;
        } else {
          px = u * w;
          py = (f === 4 ? .5 : -.5) * h;
          pz = v * d;
        }
        cross[i3] = px;
        cross[i3 + 1] = py;
        cross[i3 + 2] = pz;
        tone[i3 + 1] = clamp(.5 + px * .14 - py * .05 + (R() - .5) * .1);
      }
      {
        const q = R();
        if (q < .78) {
          const u = R() * TAU, v = R() * TAU, Rr = 2.25, r = .55;
          ring[i3] = (Rr + r * Math.cos(v)) * Math.cos(u);
          ring[i3 + 1] = (Rr + r * Math.cos(v)) * Math.sin(u);
          ring[i3 + 2] = r * Math.sin(v) * 1.4;
          tone[i3 + 2] = Math.cos(u) * .5 + .5;
        } else if (q < .9) {
          const u = R() * TAU;
          ring[i3] = Math.cos(u) * 1.66;
          ring[i3 + 1] = Math.sin(u) * 1.66;
          ring[i3 + 2] = (R() - .5) * 1.4;
          tone[i3 + 2] = .5;
        } else {
          ring[i3] = (R() - .5) * .9;
          ring[i3 + 1] = -1 + (R() - .5) * .08;
          ring[i3 + 2] = (R() - .5) * 6.5;
          tone[i3 + 2] = .5;
        }
      }
      grid[i * 2] = i % GW / GW;
      grid[i * 2 + 1] = Math.floor(i / GW) / GH;
      logo[i3] = ring[i3];
      logo[i3 + 1] = ring[i3 + 1];
      logo[i3 + 2] = ring[i3 + 2];
      logoCol[i3] = .1;
      logoCol[i3 + 1] = .05;
      logoCol[i3 + 2] = .35;
    }
    const at = (g, n, arr, s) => g.setAttribute(n, new THREE.BufferAttribute(arr, s));
    at(geo, "position", helix, 3);
    at(geo, "aHelix", helix, 3);
    at(geo, "aCross", cross, 3);
    at(geo, "aRing", ring, 3);
    at(geo, "aLogo", logo, 3);
    at(geo, "aLogoColor", logoCol, 3);
    at(geo, "aTone", tone, 3);
    at(geo, "aGrid", grid, 2);
    at(geo, "aRand", rnd, 1);
    const baseSize = {
      high: 1.35,
      medium: 1.8,
      low: 2.4
    }[tierName];
    const pU = {
      uTime: {
        value: 0
      },
      uMorph: {
        value: 0
      },
      uSize: {
        value: baseSize
      },
      uPixelRatio: {
        value: renderer.getPixelRatio()
      },
      uMouse: {
        value: new THREE.Vector3(99, 99, 99)
      },
      uMouseStrength: {
        value: 0
      },
      uScatter: {
        value: 1
      },
      uWaveFreq: {
        value: 1
      },
      uWaveAmp: {
        value: 1
      },
      uFocus: {
        value: 8
      },
      uAperture: {
        value: .18
      },
      uOpacity: {
        value: 1
      },
      uWarmMix: {
        value: 0
      },
      uAssemble: {
        value: state.reduced ? 0 : 1
      }
    };
    const pMat = new THREE.ShaderMaterial({
      vertexShader: pv,
      fragmentShader: colorspace(pf),
      uniforms: pU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const points = new THREE.Points(geo, pMat);
    points.frustumCulled = false;
    group.add(points);
    loadImg(CONFIG.logo.src).then(img => {
      const pts = sampleImage(img, CONFIG.logo.markCrop, (r, g, b, a) => a > 140, 320);
      if (!pts.length) return;
      const S = 4;
      for (let i = 0; i < N; i++) {
        const p = pts[R() * pts.length | 0], i3 = i * 3;
        logo[i3] = p[0] * S + (R() - .5) * .015;
        logo[i3 + 1] = p[1] * S + (R() - .5) * .015;
        logo[i3 + 2] = (R() - .5) * .3;
        logoCol[i3] = p[2] ** 2.2;
        logoCol[i3 + 1] = p[3] ** 2.2;
        logoCol[i3 + 2] = p[4] ** 2.2;
      }
      geo.attributes.aLogo.needsUpdate = true;
      geo.attributes.aLogoColor.needsUpdate = true;
    }).catch(() => {});
    const D = tier.dust, dg = new THREE.BufferGeometry, dp = new Float32Array(D * 3), dc = new Float32Array(D * 3), dr = new Float32Array(D);
    const pal = [ [ 0, .178, .497 ], [ .107, .03, .351 ], [ .863, .027, .041 ], [ .6, .65, .75 ] ];
    for (let i = 0; i < D; i++) {
      dp[i * 3] = (R() - .5) * 28;
      dp[i * 3 + 1] = (R() - .5) * 16;
      dp[i * 3 + 2] = -16 + R() * 22;
      const c = pal[R() < .38 ? 0 : R() < .55 ? 1 : R() < .75 ? 2 : 3];
      const b = .25 + R() * .5;
      dc[i * 3] = c[0] * b;
      dc[i * 3 + 1] = c[1] * b;
      dc[i * 3 + 2] = c[2] * b;
      dr[i] = R();
    }
    at(dg, "position", dp, 3);
    at(dg, "aColor", dc, 3);
    at(dg, "aRand", dr, 1);
    const dU = {
      uTime: pU.uTime,
      uSize: {
        value: 1.2
      },
      uPixelRatio: pU.uPixelRatio,
      uFocus: pU.uFocus,
      uDrift: {
        value: new THREE.Vector3
      },
      uOpacity: {
        value: 1
      },
      uWarmMix: pU.uWarmMix
    };
    const dust = new THREE.Points(dg, new THREE.ShaderMaterial({
      vertexShader: dv,
      fragmentShader: colorspace(pf),
      uniforms: dU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    }));
    dust.frustumCulled = false;
    scene.add(dust);
    const bgRT = new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType
    });
    const drawSize = new THREE.Vector2;
    const sizeRT = () => {
      renderer.getDrawingBufferSize(drawSize);
      bgRT.setSize(Math.max(2, drawSize.x * tier.bg | 0), Math.max(2, drawSize.y * tier.bg | 0));
    };
    sizeRT();
    const panelGeo = new THREE.PlaneGeometry(2.6, 1.625, 40, 1);
    {
      const p = panelGeo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i);
        p.setZ(i, -x * x * .085);
      }
      panelGeo.computeVertexNormals();
    }
    const panelV = `varying vec2 vUv; varying vec3 vN; varying vec3 vView;\n    void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vView = -mv.xyz; gl_Position = projectionMatrix * mv; }`;
    const panelFrag = panelF.replace("vec2 uv = vUv;", "vec2 uv = gl_FrontFacing ? vUv : vec2(1.0 - vUv.x, vUv.y);");
    const emptyTex = new THREE.DataTexture(new Uint8Array([ 0, 0, 0, 0 ]), 1, 1);
    emptyTex.needsUpdate = true;
    const makePanel = tex => {
      const u = {
        uBg: {
          value: bgRT.texture
        },
        uRes: {
          value: drawSize
        },
        uTexA: {
          value: tex || emptyTex
        },
        uTexB: {
          value: tex || emptyTex
        },
        uMix: {
          value: 0
        },
        uTime: pU.uTime,
        uOpacity: {
          value: 1
        },
        uHover: {
          value: 0
        },
        uOpaque: {
          value: 0
        }
      };
      const m = new THREE.Mesh(panelGeo, new THREE.ShaderMaterial({
        vertexShader: panelV,
        fragmentShader: panelFrag,
        uniforms: u,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false
      }));
      m.layers.set(1);
      m.renderOrder = 3;
      return m;
    };
    const cardTex = c => {
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.NoColorSpace;
      t.anisotropy = 4;
      return t;
    };
    const carousel = new THREE.Group;
    scene.add(carousel);
    const panels = CONFIG.categories.map((cat, i) => {
      const m = makePanel(cardTex(categoryCard(cat, i)));
      const th = i / CONFIG.categories.length * TAU;
      m.userData = {
        i: i,
        th: th,
        y: Math.sin(i * 1.7) * .45,
        tilt: (i % 2 ? 1 : -1) * .06
      };
      carousel.add(m);
      loadImg(cat.products[0].file).then(img => {
        const old = m.material.uniforms.uTexA.value;
        const t = cardTex(categoryCard(cat, i, img));
        m.material.uniforms.uTexA.value = t;
        m.material.uniforms.uTexB.value = t;
        old.dispose();
      }).catch(() => {});
      return m;
    });
    const productPanel = makePanel(cardTex(productCard()));
    group.add(productPanel);
    productPanel.position.z = .05;
    const spriteV = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }";
    const spriteF = `uniform sampler2D uMap; uniform float uOpacity; uniform float uRefl; varying vec2 vUv;\n    void main(){ vec2 uv = uRefl > 0.5 ? vec2(vUv.x, 1.0 - vUv.y) : vUv; vec4 c = texture2D(uMap, uv);\n      float a = c.a * uOpacity * (uRefl > 0.5 ? 0.22 * smoothstep(0.55, 1.0, vUv.y) : 1.0);\n      gl_FragColor = vec4(c.rgb, a);\n      #include <colorspace_fragment>\n    }`;
    let productSprite = null;
    loadImg(CONFIG.productImage).then(img => {
      const old = productPanel.material.uniforms.uTexA.value;
      const t = cardTex(productCard(img));
      productPanel.material.uniforms.uTexA.value = t;
      productPanel.material.uniforms.uTexB.value = t;
      old.dispose();
      const tex = new THREE.Texture(img);
      tex.colorSpace = THREE.NoColorSpace;
      tex.anisotropy = 8;
      tex.needsUpdate = true;
      const H = 1.4, W = H * img.width / img.height, geo2 = new THREE.PlaneGeometry(W, H);
      const mk = refl => new THREE.Mesh(geo2, new THREE.ShaderMaterial({
        vertexShader: spriteV,
        fragmentShader: spriteF,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uMap: {
            value: tex
          },
          uOpacity: {
            value: 0
          },
          uRefl: {
            value: refl
          }
        }
      }));
      productSprite = new THREE.Group;
      const main = mk(0), ref = mk(1);
      ref.position.y = -H * .98;
      [ main, ref ].forEach(m => {
        m.layers.set(1);
        m.renderOrder = 6;
        productSprite.add(m);
      });
      productSprite.userData = {
        main: main,
        ref: ref,
        W: W,
        H: H
      };
      productSprite.position.set(.8, .05, .45);
      productPanel.add(productSprite);
    }).catch(() => {});
    const videos = {};
    function loadVideo(key, onLive) {
      if (videos[key]) return;
      const v = CONFIG.video[key];
      if (!v || location.protocol === "file:") return;
      const el = document.createElement("video");
      Object.assign(el, {
        muted: true,
        playsInline: true,
        loop: key !== "product",
        preload: "auto",
        crossOrigin: "anonymous"
      });
      el.setAttribute("muted", "");
      el.setAttribute("playsinline", "");
      videos[key] = {
        el: el,
        live: false
      };
      const first = coarse && v.mobile ? v.mobile : v.src, second = coarse && v.mobile ? v.src : null;
      el.onerror = () => {
        if (second && el.src.indexOf(second) < 0) {
          el.src = second;
          el.load();
        }
      };
      el.addEventListener("loadeddata", () => {
        const t = new THREE.VideoTexture(el);
        t.colorSpace = THREE.NoColorSpace;
        videos[key].live = true;
        videos[key].tex = t;
        onLive(t);
        if (key !== "product") el.play().catch(() => {});
      }, {
        once: true
      });
      el.src = first;
      el.load();
    }
    const dissolve = (mesh, tex, opaque) => {
      const u = mesh.material.uniforms;
      u.uTexB.value = tex;
      gsap.to(u.uMix, {
        value: 1,
        duration: state.reduced ? .01 : 1.2,
        ease: "power2.inOut",
        onComplete: () => {
          u.uTexA.value = tex;
          u.uMix.value = 0;
          u.uOpaque.value = opaque;
        }
      });
    };
    loadVideo("hero", t => dissolve(panels[0], t, 1));
    const teamPanel = makePanel(null);
    teamPanel.material.uniforms.uOpaque.value = 1;
    scene.add(teamPanel);
    teamPanel.visible = false;
    let teamLive = false;
    const vials = new THREE.Group;
    scene.add(vials);
    vials.visible = false;
    const VH = 2.3, VR = .3, prof = [];
    for (let i = 0; i <= 14; i++) {
      const a = i / 14 * Math.PI / 2;
      prof.push(new THREE.Vector2(Math.sin(a) * VR, -VH / 2 + VR - Math.cos(a) * VR));
    }
    prof.push(new THREE.Vector2(VR, VH / 2 - .1), new THREE.Vector2(VR + .04, VH / 2 - .05), new THREE.Vector2(VR + .04, VH / 2), new THREE.Vector2(VR - .015, VH / 2));
    const glassGeo = new THREE.LatheGeometry(prof, 72);
    const liqProf = [];
    const LR = VR * .86, LH = VH * .78;
    for (let i = 0; i <= 14; i++) {
      const a = i / 14 * Math.PI / 2;
      liqProf.push(new THREE.Vector2(Math.sin(a) * LR, LR - Math.cos(a) * LR));
    }
    liqProf.push(new THREE.Vector2(LR, LH), new THREE.Vector2(0, LH));
    const liqGeo = new THREE.LatheGeometry(liqProf, 64);
    const vialV = `varying vec3 vN; varying vec3 vView; varying vec3 vWorldN;\n    void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vWorldN = normalize(mat3(modelMatrix) * normal); vView = -mv.xyz; gl_Position = projectionMatrix * mv; }`;
    const liqV = `uniform float uTime; uniform float uLevel; varying vec3 vN; varying vec3 vView; varying float vH;\n    void main(){ vec3 p = position; vH = p.y / ${LH.toFixed(3)};\n      if(vH > 0.98) p.y += sin(uTime*2.2 + p.x*9.0) * 0.015 + cos(uTime*1.7 + p.z*7.0) * 0.012;\n      vec4 mv = modelViewMatrix * vec4(p,1.0); vN = normalize(normalMatrix * normal); vView = -mv.xyz; gl_Position = projectionMatrix * mv; }`;
    const vialCols = [ [ 0, .2, .62 ], [ .16, .045, .5 ], [ .95, .04, .06 ] ];
    const vialList = vialCols.map((col, i) => {
      const g = new THREE.Group;
      const liquid = new THREE.Mesh(liqGeo, new THREE.ShaderMaterial({
        vertexShader: liqV,
        fragmentShader: liqF,
        transparent: true,
        uniforms: {
          uColor: {
            value: new THREE.Color(...col)
          },
          uTime: pU.uTime,
          uLevel: {
            value: .5
          },
          uOpacity: {
            value: 1
          }
        }
      }));
      liquid.position.y = -VH / 2 + .05;
      g.add(liquid);
      const glass = new THREE.Mesh(glassGeo, new THREE.ShaderMaterial({
        vertexShader: vialV,
        fragmentShader: vialF,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms: {
          uBg: {
            value: bgRT.texture
          },
          uRes: {
            value: drawSize
          },
          uOpacity: {
            value: 1
          },
          uTint: {
            value: new THREE.Color(...col)
          }
        }
      }));
      glass.layers.set(1);
      glass.renderOrder = 4;
      g.add(glass);
      g.userData = {
        liquid: liquid,
        glass: glass,
        i: i
      };
      vials.add(g);
      return g;
    });
    let portrait = null;
    loadImg(CONFIG.people[0].file).then(img => {
      const pts = sampleImage(img, null, () => true, 220);
      const M = Math.min(pts.length, tierName === "low" ? 15e3 : 36e3);
      const pg = new THREE.BufferGeometry, P = new Float32Array(M * 3), C = new Float32Array(M * 3), Rn = new Float32Array(M);
      for (let i = 0; i < M; i++) {
        const p = pts[i * pts.length / M | 0];
        P[i * 3] = p[0] * 3.4;
        P[i * 3 + 1] = p[1] * 3.4;
        P[i * 3 + 2] = (p[2] + p[3] + p[4]) * .1;
        C[i * 3] = p[2] ** 2.2;
        C[i * 3 + 1] = p[3] ** 2.2;
        C[i * 3 + 2] = p[4] ** 2.2;
        Rn[i] = R();
      }
      [ "position", "aHelix", "aCross", "aRing", "aLogo" ].forEach(n => at(pg, n, P, 3));
      at(pg, "aLogoColor", C, 3);
      at(pg, "aTone", new Float32Array(M * 3), 3);
      at(pg, "aGrid", new Float32Array(M * 2), 2);
      at(pg, "aRand", Rn, 1);
      const u = THREE.UniformsUtils.clone(pU);
      u.uMorph.value = 4;
      u.uOpacity.value = 0;
      u.uSize.value = 2.2;
      u.uAperture.value = 0;
      portrait = new THREE.Points(pg, new THREE.ShaderMaterial({
        vertexShader: pv,
        fragmentShader: colorspace(pf),
        uniforms: u,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      }));
      portrait.frustumCulled = false;
      portrait.position.set(-2.6, .4, 1);
      scene.add(portrait);
    }).catch(() => {});
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    let bloom = null;
    if (tier.bloom) {
      bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .55, .35, .96);
      composer.addPass(bloom);
    }
    const grade = new ShaderPass({
      defines: {
        STREAK_TAPS: tier.streak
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
          value: 1
        },
        uGrain: {
          value: .04
        },
        uStreak: {
          value: 1.2
        },
        uPulse: {
          value: 0
        }
      },
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
      fragmentShader: gf
    });
    composer.addPass(grade);
    const ray = new THREE.Raycaster, ndc = new THREE.Vector2, hit = new THREE.Vector3;
    const planeZ = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), planeY = new THREE.Plane(new THREE.Vector3(0, 1, 0), .7), inv = new THREE.Matrix4;
    let hovered = null;
    canvas.style.pointerEvents = "none";
    addEventListener("click", e => {
      if (state.chapter !== 3 && state.chapter !== 0) return;
      if (e.target.closest("button,a,input,select,textarea,dialog")) return;
      if (hovered) {
        selectCategory(hovered.userData.i);
        zoomPulse();
      }
    });
    const V = a => new THREE.Vector3(...a);
    CHAPTERS.forEach(c => {
      c.camCurve = new THREE.CatmullRomCurve3(c.cam.map(V));
      c.lookCurve = new THREE.CatmullRomCurve3(c.look.map(V));
    });
    const introCam = {
      z: state.reduced ? 0 : 7,
      y: state.reduced ? 0 : 1.2
    };
    const camPos = new THREE.Vector3, lookT = new THREE.Vector3, look = new THREE.Vector3;
    const koV = new THREE.Vector3, heroTitleEl = document.getElementById("heroTitle");
    const L = {
      gx: 0,
      gy: 0,
      gs: 1,
      rx: 0,
      ry: 0,
      rs: 1,
      rr: 4,
      ro: 1,
      pr: 0,
      focus: 0,
      lb: 0
    }, C = {
      ...L
    };
    let vialO = 0, lastCi = -1, first = true, ringRot = 0, frames = 0, acc = 0, guarded = false, running = true;
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      clock.getDelta();
    });
    function layout(ci, p) {
      const m = isMobile() ? "m" : "d", c = CHAPTERS[ci], pv = CHAPTERS[Math.max(0, ci - 1)];
      const k = ci === 0 ? 1 : sstep(0, Math.max(.15, c.enter * .9), p);
      const g0 = pv.g[m], g1 = c.g[m], r0 = pv.ring[m], r1 = c.ring[m];
      L.gx = lerp(g0[0], g1[0], k);
      L.gy = lerp(g0[1], g1[1], k);
      L.gs = lerp(g0[2], g1[2], k);
      const kg = r0[4] === r1[4] ? k : r1[4] > r0[4] ? 1 : 0;
      L.rx = lerp(r0[0], r1[0], kg);
      L.ry = lerp(r0[1], r1[1], kg);
      L.rs = lerp(r0[2], r1[2], kg);
      L.rr = lerp(r0[3], r1[3], kg);
      L.ro = lerp(r0[4], r1[4], r1[4] < r0[4] ? Math.min(1, k * 3) : k);
      L.pr = lerp(pv.pr, c.pr, k);
      L.focus = lerp(pv.focus, c.focus, k);
      L.lb = lerp(pv.lb, c.lb, k);
      if (ci === 2) L.pr *= 1 - sstep(.94, 1, p);
      if (ci === 0) L.ro *= 1 - sstep(.72, .97, p); else if (ci === 1) L.ro = 0;
      if (ci === 3) L.pr *= 1 - sstep(0, .1, p);
    }
    const lbEls = $$(".letterbox span");
    function frame() {
      if (!running) return;
      const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
      if (!guarded && document.body.classList.contains("pl-done")) {
        frames++;
        acc += dt;
        if (frames === 100) {
          guarded = true;
          if (acc / frames > 1 / 38) {
            if (bloom) bloom.enabled = false;
            renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
            composer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
            pU.uPixelRatio.value = 1;
            sizeRT();
          }
        }
      }
      const ci = state.chapter, c = CHAPTERS[ci], p = state.local[c.id];
      layout(ci, p);
      const k = state.reduced || STILL ? 20 : 4;
      pU.uMorph.value = first ? state.morph : damp(pU.uMorph.value, state.morph, k, dt);
      for (const key in L) C[key] = first ? L[key] : damp(C[key], L[key], k, dt);
      first = false;
      c.camCurve.getPoint(clamp(p), camPos);
      c.lookCurve.getPoint(clamp(p), lookT);
      const par = state.reduced ? 0 : .4;
      camPos.x += state.mouse.nx * par;
      camPos.y -= state.mouse.ny * par * .6;
      camPos.lerp(lookT, state.zoom * .25);
      camPos.z += introCam.z;
      camPos.y += introCam.y;
      if (!camera.userData.init) {
        camera.position.copy(camPos);
        look.copy(lookT);
        camera.userData.init = 1;
      }
      camera.position.x = damp(camera.position.x, camPos.x, k, dt);
      camera.position.y = damp(camera.position.y, camPos.y, k, dt);
      camera.position.z = damp(camera.position.z, camPos.z, k, dt);
      look.x = damp(look.x, lookT.x, k, dt);
      look.y = damp(look.y, lookT.y, k, dt);
      look.z = damp(look.z, lookT.z, k, dt);
      camera.lookAt(look);
      camera.rotation.z += state.reduced ? 0 : Math.sin(t * .2) * .006;
      group.position.set(C.gx, C.gy, 0);
      group.scale.setScalar(C.gs);
      if (ci <= 1) points.rotation.y += state.reduced ? 0 : dt * .14; else points.rotation.y = damp(points.rotation.y, Math.round(points.rotation.y / TAU) * TAU, 2.5, dt);
      const cat = CONFIG.categories[state.category];
      pU.uTime.value = t;
      pU.uScatter.value = state.reduced ? .1 : 1;
      pU.uWaveFreq.value = damp(pU.uWaveFreq.value, cat.waveFreq, 2, dt);
      pU.uWaveAmp.value = damp(pU.uWaveAmp.value, ci === 4 ? cat.waveAmp * .6 : cat.waveAmp, 2, dt);
      pU.uOpacity.value = damp(pU.uOpacity.value, ci === 0 ? .85 : ci === 2 ? .75 : ci === 4 ? .5 : 1, 3, dt);
      pU.uWarmMix.value = damp(pU.uWarmMix.value, sstep(.4, .9, state.globalS), 3, dt);
      const focusDist = camera.position.distanceTo(look) + C.focus;
      pU.uFocus.value = Math.max(1.5, focusDist);
      carousel.position.set(C.rx, C.ry, 0);
      carousel.scale.setScalar(C.rs);
      const sel = state.category, n = panels.length;
      const targetRot = ci === 3 ? -sel / n * TAU : ringRot + (state.reduced ? 0 : dt * .08);
      if (ci === 3) {
        let d = targetRot - ringRot;
        d = ((d + Math.PI) % TAU + TAU) % TAU - Math.PI;
        ringRot += d * (1 - Math.exp(-3 * dt));
      } else ringRot = targetRot;
      panels.forEach(m => {
        const th = m.userData.th + ringRot, ud = m.userData;
        m.position.set(Math.sin(th) * C.rr, ud.y + Math.sin(t * .5 + ud.i) * .06, Math.cos(th) * C.rr);
        m.rotation.set(ud.tilt, th, 0);
        const front = Math.cos(th);
        const isSel = ci === 3 && ud.i === sel;
        m.material.uniforms.uOpacity.value = C.ro * (ci === 3 ? isSel ? 1 : .14 + .2 * clamp(front) : ci <= 1 ? .16 + .64 * clamp(1 - front) : .45 + .55 * clamp(front * .5 + .5));
        m.visible = C.ro > .01;
        m.material.uniforms.uHover.value = damp(m.material.uniforms.uHover.value, m === hovered ? 1 : 0, 5, dt);
      });
      {
        const hEl = ci === 0 ? heroTitleEl : null, R = hEl && hEl.getBoundingClientRect();
        carousel.updateMatrixWorld(true);
        panels.forEach(m => {
          const ud = m.userData;
          let keep = 1;
          if (R && R.height > 0) {
            koV.setFromMatrixPosition(m.matrixWorld).project(camera);
            const sx = (koV.x * .5 + .5) * innerWidth, sy = (-koV.y * .5 + .5) * innerHeight, px = innerWidth * .16, py = innerHeight * .14;
            const dx = Math.max(R.left - px - sx, sx - R.right - px, 0), dy = Math.max(R.top - py - sy, sy - R.bottom - py, 0);
            keep = .1 + .9 * clamp(Math.max(dx / (innerWidth * .08), dy / (innerHeight * .08)));
          }
          ud.ko = first ? keep : damp(ud.ko == null ? 1 : ud.ko, keep, 5, dt);
          m.material.uniforms.uOpacity.value *= ud.ko;
        });
      }
      productPanel.visible = C.pr > .01;
      productPanel.material.uniforms.uOpacity.value = C.pr;
      productPanel.scale.setScalar(.92 + C.pr * .08);
      productPanel.rotation.y = Math.sin(t * .35) * .04;
      if (productSprite) {
        const ud = productSprite.userData;
        ud.main.material.uniforms.uOpacity.value = C.pr;
        ud.ref.material.uniforms.uOpacity.value = C.pr;
        productSprite.position.y = .05 + Math.sin(t * .9) * .03;
        productSprite.position.x = .8;
        productSprite.rotation.y = -productPanel.rotation.y * 2 + state.mouse.nx * .12;
      }
      if (ci === 2 && p > .1) loadVideo("product", tx => dissolve(productPanel, tx, 1));
      if (ci === 2 && videos.product && videos.product.live) {
        const v = videos.product.el;
        if (v.duration) {
          const tt = sstep(c.enter, 1, p) * (v.duration - .05);
          if (Math.abs(v.currentTime - tt) > .04) v.currentTime = tt;
        }
      }
      if (ci >= 3) loadVideo("team", tx => {
        teamPanel.material.uniforms.uTexA.value = tx;
        teamPanel.material.uniforms.uTexB.value = tx;
        teamLive = true;
      });
      const to = teamLive && ci === 4 ? sstep(.15, .3, p) * (1 - sstep(.55, .7, p)) : 0;
      teamPanel.visible = to > .01;
      teamPanel.material.uniforms.uOpacity.value = to;
      teamPanel.position.set(isMobile() ? 0 : 2.6, isMobile() ? 1.6 : 1.4, .8);
      teamPanel.rotation.y = isMobile() ? 0 : -.3;
      state.mouse.active = damp(state.mouse.active, 0, .9, dt);
      ndc.set(state.mouse.nx, -state.mouse.ny);
      ray.setFromCamera(ndc, camera);
      camera.updateMatrixWorld();
      group.updateMatrixWorld();
      inv.copy(group.matrixWorld).invert();
      const lr = ray.ray.clone().applyMatrix4(inv);
      if (lr.intersectPlane(pU.uMorph.value > 2.5 && pU.uMorph.value < 3.5 ? planeY : planeZ, hit)) pU.uMouse.value.copy(hit);
      pU.uMouseStrength.value = state.reduced ? 0 : clamp(state.mouse.active);
      hovered = null;
      if (!coarse && (ci === 0 || ci === 3) && C.ro > .5) {
        ray.layers.set(1);
        const h = ray.intersectObjects(panels, false)[0];
        if (h && h.object.material.uniforms.uOpacity.value > .5) hovered = h.object;
      }
      document.body.classList.toggle("over-panel", !!hovered);
      if (portrait) {
        const u = portrait.material.uniforms, o = ci === 4 ? sstep(.1, .3, p) * (1 - sstep(.6, .8, p)) : 0;
        u.uOpacity.value = damp(u.uOpacity.value, o, 3, dt);
        u.uTime.value = t;
        u.uMouse.value.copy(hit).sub(portrait.position);
        u.uMouseStrength.value = pU.uMouseStrength.value;
        portrait.visible = u.uOpacity.value > .01;
      }
      {
        const o = ci === 4 ? sstep(.12, .32, p) * (1 - sstep(.86, 1, p)) : 0;
        vialO = damp(vialO, o, STILL ? 20 : 3, dt);
        vials.visible = vialO > .01;
        if (vials.visible) {
          const mob = isMobile();
          vials.position.set(mob ? 0 : 2.2, mob ? 1.25 : .2, 1.2);
          vials.scale.setScalar((mob ? .55 : .8) * (.85 + vialO * .15));
          vials.rotation.set(state.mouse.ny * .08, state.mouse.nx * .18, 0);
          vialList.forEach((g, i) => {
            const ud = g.userData;
            g.position.set((i - 1) * (mob ? 1.05 : .95), Math.sin(t * .8 + i * 1.3) * .08 + (i === 1 ? .25 : 0), i === 1 ? .25 : 0);
            g.rotation.set(.05 * Math.sin(t * .5 + i), t * .2 + i, (i - 1) * -.06);
            const lvl = clamp(.25 + sstep(.15 + i * .08, .7 + i * .08, p) * .7, .05, 1);
            ud.liquid.scale.set(1, lvl, 1);
            ud.liquid.material.uniforms.uOpacity.value = vialO;
            ud.glass.material.uniforms.uOpacity.value = vialO;
          });
        }
      }
      if (ci !== lastCi) {
        if (lastCi >= 0 && !state.reduced) gsap.fromTo(grade.uniforms.uPulse, {
          value: 1
        }, {
          value: 0,
          duration: .9,
          ease: "power2.out"
        });
        lastCi = ci;
      }
      const lb = (C.lb * innerHeight).toFixed(1) + "px";
      if (lbEls[0].style.height !== lb) {
        lbEls[0].style.height = lb;
        lbEls[1].style.height = lb;
      }
      grade.uniforms.uTime.value = t;
      grade.uniforms.uWarm.value = pU.uWarmMix.value;
      camera.layers.set(0);
      renderer.setRenderTarget(bgRT);
      renderer.clear();
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      camera.layers.enableAll();
      composer.render();
      hud(camera.position);
      if (ci === 2) placeHotspots(THREE, productSprite ? productSprite.userData.main : productPanel, camera, p, c.enter, !!productSprite); else hideHotspots();
    }
    function resize() {
      camera.aspect = innerWidth / innerHeight;
      camera.fov = isMobile() ? 54 : hfov(35);
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
      composer.setSize(innerWidth, innerHeight);
      sizeRT();
      grade.uniforms.uRes.value.set(innerWidth, innerHeight);
      if (bloom) bloom.resolution.set(innerWidth, innerHeight);
    }
    addEventListener("resize", resize);
    addEventListener("pagehide", () => {
      [ geo, dg, panelGeo ].forEach(g => g.dispose());
      bgRT.dispose();
      renderer.dispose();
    });
    const intro = () => {
      if (state.reduced || STILL) {
        introCam.z = 0;
        introCam.y = 0;
        pU.uAssemble.value = 0;
        return;
      }
      gsap.to(pU.uAssemble, {
        value: 0,
        duration: 3.4,
        ease: "power3.out"
      });
      gsap.fromTo(introCam, {
        z: 7,
        y: 1.2
      }, {
        z: 0,
        y: 0,
        duration: 3.6,
        ease: "power3.out"
      });
      gsap.fromTo(grade.uniforms.uPulse, {
        value: .8
      }, {
        value: 0,
        duration: 1.2
      });
    };
    GL = {
      frame: frame,
      pU: pU,
      tierName: tierName,
      intro: intro
    };
    return GL;
  }
  const HOT = [ [ -.75, .38 ], [ .35, -.3 ], [ .95, .45 ] ];
  const HOT_SPRITE = [ [ 0, .62 ], [ -.12, -.02 ], [ .3, -.3 ] ];
  let _v = null;
  function placeHotspots(THREE, panel, camera, p, enter, isSprite) {
    _v = _v || new THREE.Vector3;
    const on = p > enter + .03, svg = $("#leaders");
    let html = "";
    const active = state.hot >= 0 ? state.hot : Math.min(2, Math.floor(sstep(enter + .05, .95, p) * 3));
    const rect = $("#hotspots").getBoundingClientRect();
    $$(".hotspot").forEach((el, i) => {
      if (isSprite) {
        const g = panel.geometry.parameters;
        _v.set(HOT_SPRITE[i][0] * g.width, HOT_SPRITE[i][1] * g.height * .5, .02);
      } else _v.set(HOT[i][0], HOT[i][1], .02);
      panel.localToWorld(_v);
      _v.project(camera);
      const lx = (_v.x * .5 + .5) * innerWidth - rect.left, ly = (-_v.y * .5 + .5) * innerHeight - rect.top;
      el.style.transform = `translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px)`;
      el.style.opacity = on ? 1 : 0;
      el.classList.toggle("on", i === active);
      const co = $$(".callout")[i];
      co.classList.toggle("on", i === active);
      if (on && i === active) {
        const r = co.getBoundingClientRect();
        html += `<line x1="${lx}" y1="${ly}" x2="${r.left - rect.left}" y2="${r.top - rect.top + r.height / 2}"/>`;
      }
    });
    svg.innerHTML = html;
  }
  function hideHotspots() {
    $$(".hotspot").forEach(el => el.style.opacity = 0);
    const s = $("#leaders");
    if (s.innerHTML) s.innerHTML = "";
  }
  const hudEls = {
    pct: $("#hudPct"),
    coord: $("#hudCoord"),
    fill: $("#hudFill"),
    ch: $("#hudChapter")
  };
  let lastHud = "";
  function hud(pos) {
    const pct = String(Math.round(state.globalS * 100)).padStart(3, "0");
    const co = pos ? `X ${pos.x.toFixed(2)}  Y ${pos.y.toFixed(2)}  Z ${pos.z.toFixed(2)}` : "";
    if (pct + co === lastHud) return;
    lastHud = pct + co;
    hudEls.pct.textContent = pct;
    if (pos) hudEls.coord.textContent = co;
    hudEls.fill.style.width = (state.globalS * 100).toFixed(2) + "%";
  }
  const SCR = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/·";
  function scramble(el, {duration: duration = 1.2, delay: delay = 0} = {}) {
    if (state.reduced) return;
    const nodes = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) nodes.push({
      n: w.currentNode,
      t: w.currentNode.textContent
    });
    const total = nodes.reduce((a, b) => a + b.t.length, 0), o = {
      p: 0
    };
    gsap.to(o, {
      p: 1,
      duration: duration,
      delay: delay,
      ease: "none",
      onUpdate() {
        let idx = 0;
        nodes.forEach(({n: n, t: t}) => {
          let s = "";
          for (let i = 0; i < t.length; i++, idx++) {
            const ch = t[i];
            s += ch === " " || o.p > idx / total * .8 + .2 ? ch : SCR[Math.random() * SCR.length | 0];
          }
          n.textContent = s;
        });
      },
      onComplete() {
        nodes.forEach(({n: n, t: t}) => n.textContent = t);
      }
    });
  }
  function hoverScramble(el) {
    const txt = el.textContent;
    let busy = false;
    el.closest("a,button").addEventListener("pointerenter", () => {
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
          el.textContent = [ ...txt ].map((c, i) => c === " " || i / txt.length < o.p ? c : SCR[Math.random() * SCR.length | 0]).join("");
        },
        onComplete() {
          el.textContent = txt;
          busy = false;
        }
      });
    });
  }
  function revealLines() {
    if (state.reduced) return;
    $$(".reveal-lines").forEach(el => {
      const s = SplitText.create(el, {
        type: "lines",
        mask: "lines"
      });
      gsap.from(s.lines, {
        yPercent: 110,
        duration: CONFIG.dur.l,
        stagger: .08,
        scrollTrigger: {
          trigger: el,
          start: "top 85%"
        }
      });
    });
  }
  function selectCategory(i) {
    if (i === state.category && $("#catProducts").children.length) return;
    state.category = i;
    $$(".cat-item").forEach((b, k) => b.setAttribute("aria-selected", k === i));
    renderProducts(i);
    const btn = $$(".cat-item")[i];
    if (btn && isMobile()) btn.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: "smooth"
    });
  }
  function zoomPulse() {
    gsap.timeline().to(state, {
      zoom: 1,
      duration: CONFIG.dur.s
    }).to(state, {
      zoom: 0,
      duration: CONFIG.dur.l
    });
  }
  function renderProducts(i) {
    const c = CONFIG.categories[i], box = $("#catProducts");
    box.setAttribute("aria-labelledby", `tab-${c.id}`);
    box.innerHTML = c.products.map((p, j) => `\n    <article class="prod"><div class="prod-thumb"><img src="${p.file}" alt="${p.name}" loading="lazy" decoding="async"></div>\n      <div><span class="mono">${c.name} · ${String(j + 1).padStart(2, "0")}</span><h3>${p.name}</h3></div>\n      <a href="#" data-quote data-product="${p.name}">Get quote</a></article>`).join("");
    $$("img", box).forEach(img => img.addEventListener("error", () => {
      const ph = document.createElement("div");
      ph.className = "mono-tile";
      ph.textContent = img.alt.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
      ph.title = "Photo: " + img.getAttribute("src");
      img.replaceWith(ph);
    }, {
      once: true
    }));
    if (!state.reduced) gsap.from($$(".prod", box), {
      y: 18,
      opacity: 0,
      stagger: .07,
      duration: CONFIG.dur.m
    });
    bindQuote(box);
    bindCursor(box);
  }
  function buildCategories() {
    const list = $("#catList"), sel = $("#q-cat");
    CONFIG.categories.forEach((c, i) => {
      list.insertAdjacentHTML("beforeend", `<li><button class="cat-item" role="tab" id="tab-${c.id}" aria-selected="${i === 0}" aria-controls="catProducts" data-cursor><span class="mono">${String(i + 1).padStart(2, "0")}</span><span class="t">${c.name}</span><span class="arrow">→</span></button></li>`);
      sel.insertAdjacentHTML("beforeend", `<option>${c.name}</option>`);
    });
    sel.insertAdjacentHTML("beforeend", "<option>Other / not sure</option>");
    $$(".cat-item").forEach((b, i) => {
      b.addEventListener("pointerenter", () => !coarse && selectCategory(i));
      b.addEventListener("click", () => {
        selectCategory(i);
        zoomPulse();
      });
      b.addEventListener("keydown", e => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1, n = (i + d + CONFIG.categories.length) % CONFIG.categories.length;
          selectCategory(n);
          $$(".cat-item")[n].focus();
        }
      });
    });
    $$(".cat-item .t").forEach(hoverScramble);
    renderProducts(0);
  }
  function buildTrust() {
    const ppl = $("#people");
    ppl.innerHTML = CONFIG.people.map(p => `<figure class="person" hidden><div class="frame"><img src="${p.file}" alt="${p.name}, ${p.role}" loading="lazy" decoding="async"></div><figcaption><b>${p.name}</b><span class="mono">${p.role}</span></figcaption></figure>`).join("");
    $$("img", ppl).forEach(img => img.addEventListener("load", () => {
      img.closest(".person").hidden = false;
      ppl.hidden = false;
      ScrollTrigger.refresh();
    }, {
      once: true
    }));
    const real = CONFIG.stats.filter(s => s.value != null);
    if (real.length) {
      const st = $("#stats");
      st.hidden = false;
      st.innerHTML = real.map(s => `<div class="stat"><div class="num" data-v="${s.value}" data-s="${s.suffix}">0${s.suffix}</div><div class="lbl mono">${s.label}</div></div>`).join("");
      $$(".stat .num", st).forEach(el => {
        const v = parseFloat(el.dataset.v), o = {
          n: 0
        };
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          once: true,
          onEnter: () => gsap.to(o, {
            n: v,
            duration: 2,
            onUpdate: () => el.textContent = Math.round(o.n).toLocaleString() + el.dataset.s
          })
        });
      });
    }
    if (CONFIG.certs.length) {
      $("#certs").hidden = false;
      $("#certList").innerHTML = CONFIG.certs.map(c => `<li class="mono">${c}</li>`).join("");
    }
    if (CONFIG.clients.length) {
      $("#ribbonWrap").hidden = false;
      const cl = CONFIG.clients.map(c => c.file ? `<span><img src="${c.file}" alt="${c.name}" height="28"></span>` : `<span class="mono">${c.name}</span>`);
      $("#ribbon").innerHTML = cl.join("") + cl.join("");
    }
  }
  const dlg = $("#quote");
  function openQuote(product) {
    $("#q-msg").value = product ? `Quote for: ${product}\n` : "";
    if ($("#q-cat").options[state.category]) $("#q-cat").selectedIndex = state.category;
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
  function bindQuote(root = document) {
    $$("[data-quote]", root).forEach(el => {
      if (el.__q) return;
      el.__q = 1;
      el.addEventListener("click", e => {
        e.preventDefault();
        openQuote(el.dataset.product);
      });
    });
  }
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
  function bindWhatsApp() {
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
    const {phone: phone, email: email, address: address} = CONFIG.contact;
    if ((phone || email) && $("#contactLine")) {
      $("#contactLine").hidden = false;
      $$('[data-copy="phone"]').forEach(s => s.innerHTML = `<a href="tel:${CONFIG.contact.phoneTel}">${phone}</a>`);
      $$('[data-copy="email"]').forEach(s => s.innerHTML = `<a href="mailto:${email}">${email}</a>`);
    }
    if (phone || email || address) {
      const f = $("#footerAddr");
      if (!f) return;
      f.hidden = false;
      f.innerHTML = [ address, phone, email ].filter(Boolean).join("<br>");
    }
  }
  const cur = $(".cursor");
  const qx = gsap.quickTo(cur, "x", {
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
    state.mouse.active = Math.min(1, state.mouse.active + .25);
  }, {
    passive: true
  });
  addEventListener("touchmove", e => {
    const t = e.touches[0];
    if (!t) return;
    state.mouse.nx = t.clientX / innerWidth * 2 - 1;
    state.mouse.ny = t.clientY / innerHeight * 2 - 1;
    state.mouse.active = 1;
  }, {
    passive: true
  });
  const hoverObs = new MutationObserver(() => cur.classList.toggle("hover", document.body.classList.contains("over-panel") || cur.__h));
  hoverObs.observe(document.body, {
    attributes: true,
    attributeFilter: [ "class" ]
  });
  function bindCursor(root = document) {
    $$("a,button,[data-cursor]", root).forEach(el => {
      if (el.__c) return;
      el.__c = 1;
      el.addEventListener("pointerenter", () => {
        cur.__h = 1;
        cur.classList.add("hover");
      });
      el.addEventListener("pointerleave", () => {
        cur.__h = 0;
        cur.classList.remove("hover");
      });
    });
  }
  function bindMagnetic() {
    if (coarse) return;
    $$(".magnetic").forEach(el => {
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
  }
  function buildTriggers() {
    ScrollTrigger.create({
      trigger: "main",
      start: "top top",
      end: "bottom bottom",
      onUpdate: s => state.global = s.progress
    });
    CHAPTERS.forEach((c, i) => {
      const el = document.getElementById(c.id);
      ScrollTrigger.create({
        trigger: el,
        start: i === 0 ? "top top" : "top bottom",
        end: "bottom bottom",
        onUpdate: s => {
          state.local[c.id] = s.progress;
        },
        onRefresh: s => {
          state.local[c.id] = s.progress;
        },
        onToggle: s => {
          if (s.isActive) hudEls.ch.textContent = el.dataset.chapter;
        }
      });
    });
    gsap.ticker.add(() => {
      let ci = 0;
      CHAPTERS.forEach((c, i) => {
        if (i === 0 || state.local[c.id] > 0) ci = i;
      });
      state.chapter = ci;
      state.morph = CHAPTERS[ci].morph(state.local[CHAPTERS[ci].id]);
      state.globalS = lerp(state.globalS, state.global, .1);
      morphText();
      if (!GL) hud(null);
    });
    gsap.to(".hero-title", {
      yPercent: -18,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom bottom",
        scrub: true
      }
    });
    gsap.to([ ".hero-foot", ".hero-eyebrow" ], {
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "10% top",
        end: "60% top",
        scrub: true
      }
    });
  }
  let morphStep = -1;
  function morphText() {
    if (state.chapter > 2) return;
    const s = state.morph < .5 ? 0 : state.morph < 1.5 ? 1 : 2;
    if (s === morphStep) return;
    const prev = morphStep;
    morphStep = s;
    $$(".morph-line").forEach((l, i) => {
      if (i === s) {
        gsap.fromTo(l, {
          opacity: 0,
          y: prev < 0 ? 0 : i > prev ? 40 : -40
        }, {
          opacity: 1,
          y: 0,
          duration: CONFIG.dur.m,
          delay: prev < 0 ? 0 : .32,
          overwrite: true
        });
        if (prev >= 0) scramble(l, {
          duration: .7,
          delay: .32
        });
      } else gsap.to(l, {
        opacity: 0,
        y: i < s ? -40 : 40,
        duration: .3,
        ease: "power2.in",
        overwrite: true
      });
    });
    $$(".morph-index li").forEach((li, i) => li.classList.toggle("on", i === s));
  }
  $$(".hotspot").forEach((h, i) => {
    h.addEventListener("pointerenter", () => state.hot = i);
    h.addEventListener("pointerleave", () => state.hot = -1);
    h.addEventListener("click", () => state.hot = state.hot === i ? -1 : i);
  });
  const mt = $("#motionToggle");
  function setReduced(v) {
    state.reduced = v;
    document.documentElement.classList.toggle("rm", v);
    mt.setAttribute("aria-pressed", v);
    try {
      localStorage.setItem("afro-rm", v ? "1" : "0");
    } catch {}
    initScroll();
  }
  mt.addEventListener("click", () => setReduced(!state.reduced));
  try {
    const s = localStorage.getItem("afro-rm");
    if (s !== null) state.reduced = s === "1";
  } catch {}
  document.documentElement.classList.toggle("rm", state.reduced);
  mt.setAttribute("aria-pressed", state.reduced);
  function preloader(ready) {
    const pl = $("#preloader"), count = $("#plCount"), line = $("#plLine");
    const o = {
      p: 0
    };
    let target = 0, done = false;
    gsap.to(".pl-logo", {
      clipPath: "inset(0 0% 0 0)",
      duration: 1.5
    });
    const tick = () => {
      o.p = lerp(o.p, target, .09);
      if (target === 1 && o.p > .99) o.p = 1;
      count.textContent = String(Math.round(o.p * 100)).padStart(3, "0");
      line.style.width = o.p * 100 + "%";
      if (o.p === 1 && !done) finish();
    };
    gsap.ticker.add(tick);
    const fake = {
      v: 0
    };
    gsap.to(fake, {
      v: .86,
      duration: 1.7,
      ease: "none",
      onUpdate: () => target = Math.max(target, fake.v)
    });
    ready.then(() => gsap.delayedCall(.2, () => target = 1));
    function finish() {
      done = true;
      gsap.ticker.remove(tick);
      gsap.timeline({
        onComplete: () => pl.remove()
      }).to(".pl-inner", {
        opacity: 0,
        y: -10,
        duration: CONFIG.dur.s
      }).to(".pl-top", {
        yPercent: -100,
        duration: CONFIG.dur.l
      }, "<.1").to(".pl-bottom", {
        yPercent: 100,
        duration: CONFIG.dur.l
      }, "<").add(() => {
        document.body.classList.remove("loading");
        document.body.classList.add("pl-done");
        intro();
      }, "<.15");
    }
    $("#skipIntro").addEventListener("click", () => {
      target = 1;
      o.p = 1;
    });
  }
  function intro() {
    GL && GL.intro && GL.intro();
    scramble($("#heroTitle"), {
      duration: 1.6
    });
    gsap.fromTo(".ht-1", {
      letterSpacing: "0.12em",
      opacity: 0
    }, {
      letterSpacing: "-0.04em",
      opacity: 1,
      duration: 2.2
    });
    gsap.from([ ".hero-eyebrow", ".ht-2", ".hero-foot", ".nav > *", ".hud", ".motion-toggle" ], {
      opacity: 0,
      y: 18,
      stagger: .07,
      duration: CONFIG.dur.l,
      delay: .35
    });
  }
  {
    const b = $("#fsToggle"), el = document.documentElement;
    const can = !!(el.requestFullscreen || el.webkitRequestFullscreen);
    if (!can || coarse) b.hidden = true;
    const sync = () => {
      b.textContent = document.fullscreenElement ? "Exit full screen" : "Full screen";
    };
    b.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen(); else await (el.requestFullscreen ? el.requestFullscreen() : el.webkitRequestFullscreen());
      } catch {
        b.textContent = "Press F11 for full screen";
      }
    });
    document.addEventListener("fullscreenchange", () => {
      sync();
      ScrollTrigger.refresh();
    });
  }
  document.body.classList.add("loading");
  buildCategories();
  buildTrust();
  bindQuote();
  bindWhatsApp();
  bindCursor();
  bindMagnetic();
  initScroll();
  buildTriggers();
  revealLines();
  $$(".scr").forEach(hoverScramble);
  const ready = (async () => {
    try {
      const glP = initGL();
      const gl = await Promise.race([ glP, new Promise(r => setTimeout(() => r(null), 12e3)) ]);
      if (!gl) {
        document.documentElement.classList.add("no-webgl");
        glP.then(g => {
          gsap.ticker.add(g.frame);
          document.documentElement.classList.remove("no-webgl");
          GL && GL.intro && GL.intro();
          ScrollTrigger.refresh();
        }).catch(e => console.warn("WebGL unavailable → static fallback", e));
        return;
      }
      gsap.ticker.add(gl.frame);
      if (new URLSearchParams(location.search).has("debug")) {
        const {default: GUI} = await (import("https://cdn.jsdelivr.net/npm/lil-gui@0.19.2/+esm"));
        const g = new GUI;
        g.add(gl.pU.uSize, "value", .5, 5).name("particle size");
        g.add(gl.pU.uAperture, "value", 0, 2).name("bokeh");
      }
    } catch (err) {
      console.warn("WebGL unavailable → static fallback", err);
      document.documentElement.classList.add("no-webgl");
    }
    await Promise.race([ document.fonts.ready, new Promise(r => setTimeout(r, 2500)) ]);
  })();
  preloader(ready);
  ready.then(() => ScrollTrigger.refresh());
  function goCat(id) {
    const i = CONFIG.categories.findIndex(c => c.id === id);
    if (i < 0) return;
    const sec = document.getElementById("categories"), y = sec.offsetTop + innerHeight * 1.1;
    lenis ? lenis.scrollTo(y, {
      duration: 1.6
    }) : scrollTo({
      top: y,
      behavior: "smooth"
    });
    setTimeout(() => selectCategory(i), 300);
  }
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="index.html#cat-"]');
    if (!a) return;
    e.preventDefault();
    goCat(a.getAttribute("href").split("#cat-")[1]);
  });
  if (location.hash.startsWith("#cat-")) ready.then(() => setTimeout(() => goCat(location.hash.slice(5)), 900));
})();