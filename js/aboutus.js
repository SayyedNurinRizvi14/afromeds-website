(() => {
  const DATA = window.ALLP;
  const CONFIG = {
    ease: "0.22,1,0.36,1",
    dur: {
      s: .6,
      m: .9,
      l: 1.4
    },
    contact: window.AFRO_CONTACT,
    tiers: {
      high: {
        n: 22e3,
        bloom: true
      },
      medium: {
        n: 15e3,
        bloom: true
      },
      low: {
        n: 1e4,
        bloom: false
      }
    }
  };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [ ...r.querySelectorAll(s) ];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const sstep = (a, b, v) => {
    const t = clamp((v - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  const isMobile = () => matchMedia("(max-width: 760px)").matches || innerWidth / innerHeight <= .8;
  const coarse = matchMedia("(pointer: coarse)").matches;
  const STILL = new URLSearchParams(location.search).has("still");
  const esc = t => String(t).replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  }[c]));
  const pad = (n, l = 2) => String(n).padStart(l, "0");
  const AC = window.AFRO_CONTACT || {};
  const STUDY = [ {
    id: "lt-cwc101",
    model: "LT-CWC101",
    dims: [ 485, 320, 255 ]
  }, {
    id: "stuf-a11",
    model: "STUF-A11",
    dims: [ 872, 1028, 1945.5 ]
  }, {
    id: "lt-bsc201",
    model: "LT-BSC201",
    dims: [ 1180, 790, 2080 ]
  } ];
  const fmt = v => (Math.round(v * 10) / 10).toLocaleString("en-IN");
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    mouse: {
      nx: 0,
      ny: 0
    },
    p: 0,
    ch: 0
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
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href="#work"]');
    if (!a) return;
    e.preventDefault();
    const el = $("#work");
    lenis ? lenis.scrollTo(el, {
      offset: -80,
      duration: 1.6
    }) : el.scrollIntoView({
      behavior: "smooth"
    });
  });
  const HERO = {
    lab: "lt-hc303",
    steril: "lt-bsc201",
    cold: "stuf-a11",
    anal: "lt-duv301",
    micro: "lt-bm101",
    diag: "lt-rtp101"
  };
  if (DATA) $("#abGrid").innerHTML = DATA.categories.map((c, i) => {
    const items = DATA.products.filter(p => p.cat === c.id), h = DATA.products.find(p => p.id === HERO[c.id]) || items[0];
    const href = c.id === "lab" ? "category.html" : `allproduct.html?q=${encodeURIComponent(c.name)}`;
    return `<a class="ab-sec" href="${href}" data-cursor><span class="ab-sec-ph"><img src="${h.thumb || h.images[0]}" alt="" loading="lazy"></span>\n    <span class="ab-sec-tx"><span class="mono">${pad(i + 1)} · ${items.length} instruments · ${c.subs.length} types</span><b>${esc(c.name)}</b><p>${esc(c.blurb)}</p></span></a>`;
  }).join("");
  const glow = $("#hwGlow"), steps = $$(".hw-step");
  let traceLen = 0;
  try {
    traceLen = glow.getTotalLength();
    glow.style.strokeDasharray = traceLen;
    glow.style.strokeDashoffset = traceLen;
  } catch {}
  function trace() {
    const sec = $(".ab-work"), r = sec.getBoundingClientRect(), p = state.reduced ? 1 : clamp((innerHeight * .78 - r.top) / (r.height * .75));
    if (traceLen) glow.style.strokeDashoffset = traceLen * (1 - p);
    steps.forEach((s, i) => s.classList.toggle("on", p >= (i + .35) / steps.length || state.reduced));
  }
  $$("[data-count]").forEach(el => {
    const to = +el.dataset.count;
    if (state.reduced) return;
    el.textContent = "0";
    ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      once: true,
      onEnter: () => {
        const o = {
          v: 0
        };
        gsap.to(o, {
          v: to,
          duration: 1.6,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = Math.round(o.v);
          }
        });
      }
    });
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
  $("#quoteForm").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target, n = $("#formNote"), data = Object.fromEntries(new FormData(f));
    if (!data.name || !(data.email || data.phone)) {
      n.textContent = "Add your name and an email or phone number.";
      return;
    }
    afroSend(data, n, f);
  });
  $$("[data-whatsapp]").forEach(a => {
    a.href = `https://wa.me/${AC.whatsapp}?text=${encodeURIComponent("Hello Afromeds, ")}`;
    a.target = "_blank";
    a.rel = "noopener";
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
        y: (e.clientY - r.top - r.height / 2) * .3,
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
  const hero = $("#hero"), chs = $$(".ab-ch"), N_CH = STUDY.length;
  const pct = $("#abPct"), slice = $("#abSlice"), modelEl = $("#abModel"), dimsEl = $("#abDims"), dimW = $("#abDimW"), dimH = $("#abDimH"), prog = $("#abProg"), chN = $("#abChN");
  const study = {
    scan: 0,
    morph: 0,
    ch: 0
  };
  function onScroll() {
    const p = clamp((scrollY - hero.offsetTop) / Math.max(1, hero.offsetHeight - innerHeight)) * N_CH;
    state.p = p;
    const c = Math.min(N_CH - 1, Math.floor(p)), f = p - c;
    const scan = state.reduced ? 1 : sstep(.04, .62, f) * (c < N_CH - 1 ? 1 - sstep(.8, .9, f) : 1);
    study.scan = scan;
    study.morph = c + (c < N_CH - 1 ? sstep(.84, 1, f) : 0);
    const shown = Math.min(N_CH - 1, Math.round(study.morph));
    if (shown !== study.ch || !modelEl.dataset.set) {
      study.ch = shown;
      modelEl.dataset.set = 1;
      const s = STUDY[shown];
      chs.forEach((el, i) => el.classList.toggle("on", i === shown));
      chN.textContent = pad(shown + 1);
      modelEl.textContent = s.model;
      dimsEl.textContent = `${fmt(s.dims[0])} × ${fmt(s.dims[1])} × ${fmt(s.dims[2])} mm`;
      dimW.textContent = `W ${fmt(s.dims[0])} mm`;
      dimH.textContent = `H ${fmt(s.dims[2])} mm`;
    }
    pct.textContent = pad(Math.round(scan * 100), 3);
    slice.textContent = `Slice ${fmt(Math.round(scan * STUDY[shown].dims[2]))} mm`;
    prog.style.transform = `scaleX(${(p / N_CH).toFixed(4)})`;
    trace();
  }
  addEventListener("scroll", onScroll, {
    passive: true
  });
  addEventListener("resize", onScroll);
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
  const loadImg = src => new Promise((res, rej) => {
    const i = new Image;
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = location.protocol === "file:" && window.__IMG && window.__IMG[src] || src;
  });
  async function sample(id, H, N) {
    const p = DATA && DATA.products.find(x => x.id === id), src = `../assets/products/all/thumb/${id}.webp`;
    const out = {
      pos: new Float32Array(N * 3),
      col: new Float32Array(N * 3),
      w: H * .8
    };
    let px = null, W = 0, Hh = 0;
    try {
      const im = await loadImg(src);
      W = 170;
      Hh = Math.round(W * im.height / im.width);
      if (Hh > 210) {
        Hh = 210;
        W = Math.round(Hh * im.width / im.height);
      }
      const c = document.createElement("canvas");
      c.width = W;
      c.height = Hh;
      const x = c.getContext("2d");
      x.drawImage(im, 0, 0, W, Hh);
      px = x.getImageData(0, 0, W, Hh).data;
    } catch {
      px = null;
    }
    const pts = [];
    if (px) {
      for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) {
        const k = (y * W + x) * 4;
        if (px[k + 3] > 70) pts.push([ x, y, px[k] / 255, px[k + 1] / 255, px[k + 2] / 255 ]);
      }
    }
    const sc = H / (Hh || 1);
    out.w = (W || 1) * sc;
    if (!pts.length) {
      out.w = H * .7;
      for (let i = 0; i < N; i++) {
        const f = Math.floor(Math.random() * 6), u = Math.random() - .5, v = Math.random() - .5;
        const P = [ [ u, v, .5 ], [ u, v, -.5 ], [ .5, u, v ], [ -.5, u, v ], [ u, .5, v ], [ u, -.5, v ] ][f];
        out.pos.set([ P[0] * out.w, P[1] * H, P[2] * out.w * .5 ], i * 3);
        out.col.set([ .7, .74, .8 ], i * 3);
      }
      return out;
    }
    for (let i = pts.length - 1; i > 0; i--) {
      const r = Math.random() * (i + 1) | 0;
      const t = pts[i];
      pts[i] = pts[r];
      pts[r] = t;
    }
    for (let i = 0; i < N; i++) {
      const q = pts[i % pts.length], rep = i >= pts.length, j = rep ? Math.random() - .5 : 0, k = rep ? Math.random() - .5 : 0;
      const lum = q[2] * .3 + q[3] * .59 + q[4] * .11;
      out.pos.set([ (q[0] + j - W / 2) * sc, (Hh / 2 - q[1] - k) * sc, (lum - .55) * .32 + (Math.random() - .5) * .05 ], i * 3);
      out.col.set([ q[2], q[3], q[4] ], i * 3);
    }
    return out;
  }
  let GL = null;
  async function initGL() {
    const THREE = window.AFRO3.THREE;
    THREE.ColorManagement.enabled = false;
    const {EffectComposer: EffectComposer, RenderPass: RenderPass, UnrealBloomPass: UnrealBloomPass, OutputPass: OutputPass} = window.AFRO3;
    const canvas = $("#gl");
    canvas.style.touchAction = "pan-y";
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    const tier = CONFIG.tiers[pickTier(renderer.getContext())];
    renderer.setClearColor(526863, 1);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(innerWidth, innerHeight, false);
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 100), clock = new THREE.Clock;
    camera.position.set(0, 0, 12);
    const H = 3.4, N = tier.n, uTime = {
      value: 0
    }, uPR = {
      value: renderer.getPixelRatio()
    };
    const shapes = await Promise.all(STUDY.map(s => sample(s.id, H, N)));
    const g = new THREE.BufferGeometry, rnd = new Float32Array(N), dir = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      rnd[i] = Math.random();
      const a = Math.random() * Math.PI * 2, b = Math.acos(Math.random() * 2 - 1);
      dir.set([ Math.sin(b) * Math.cos(a), Math.sin(b) * Math.sin(a), Math.cos(b) ], i * 3);
    }
    g.setAttribute("position", new THREE.BufferAttribute(shapes[0].pos, 3));
    shapes.forEach((s, i) => {
      g.setAttribute("aP" + i, new THREE.BufferAttribute(s.pos, 3));
      g.setAttribute("aC" + i, new THREE.BufferAttribute(s.col, 3));
    });
    g.setAttribute("aR", new THREE.BufferAttribute(rnd, 1));
    g.setAttribute("aDir", new THREE.BufferAttribute(dir, 3));
    const U = {
      uTime: uTime,
      uPR: uPR,
      uMorph: {
        value: 0
      },
      uScan: {
        value: 0
      },
      uH: {
        value: H
      },
      uSize: {
        value: isMobile() ? 3.4 : 3.1
      },
      uFade: {
        value: 1
      }
    };
    const pts = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: U,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uPR, uMorph, uScan, uH, uSize; attribute vec3 aP0, aP1, aP2, aC0, aC1, aC2, aDir; attribute float aR;\n      varying vec3 vC; varying float vA, vBand;\n      vec3 pick3(int i, vec3 a, vec3 b, vec3 c){ return i == 0 ? a : (i == 1 ? b : c); }\n      void main(){\n        int i = int(floor(uMorph)); float f = uMorph - float(i); int j = i < 2 ? i + 1 : 2;\n        float ff = smoothstep(aR * .45, aR * .45 + .55, f);\n        vec3 A = pick3(i, aP0, aP1, aP2), B = pick3(j, aP0, aP1, aP2);\n        vec3 p = mix(A, B, ff) + aDir * sin(ff * 3.14159) * (1.1 + aR * 1.4);\n        p += aDir * .012 * sin(uTime * 1.3 + aR * 40.);\n        vec3 c = mix(pick3(i, aC0, aC1, aC2), pick3(j, aC0, aC1, aC2), ff);\n        // the scan plane runs from the top of the instrument down\n        float sy = uH * .5 - uScan * uH * 1.02, d = p.y - sy;\n        float done = step(0., d) * step(.001, uScan), band = smoothstep(.07, 0., abs(d)) * step(.001, uScan) * step(uScan, .995);\n        float wire = step(aR, .6);\n        vec3 ice = vec3(.42, .68, 1.);\n        vC = mix(ice * .75, c * .95 + vec3(.03, .05, .08), done) + vec3(.75, .9, 1.) * band * 1.6;\n        vA = mix(wire * .62, .1 + wire * .08, done) + band; vBand = band;\n        float moving = sin(ff * 3.14159); vA = mix(vA, .5 + aR * .4, moving); vC = mix(vC, mix(ice, c, .5), moving);\n        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv;\n        gl_PointSize = uSize * uPR * (mix(.8, 1., done) + band * 1.4) * (12. / -mv.z);\n      }`,
      fragmentShader: `uniform float uFade; varying vec3 vC; varying float vA, vBand; void main(){ vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard;\n      float s = smoothstep(.5, .1, d); gl_FragColor = vec4(vC * s * vA * uFade, s * vA * uFade);\n      #include <colorspace_fragment>\n    }`
    }));
    pts.frustumCulled = false;
    const world = new THREE.Group, body = new THREE.Group;
    scene.add(world);
    world.add(body);
    body.add(pts);
    const photos = STUDY.map((st, i) => {
      const pr = DATA && DATA.products.find(x => x.id === st.id), full = pr ? pr.images[0] : "", th = `../assets/products/all/thumb/${st.id}.webp`;
      const src = location.protocol === "file:" ? window.__IMG && window.__IMG[th] || th : full || th;
      const tex = (new THREE.TextureLoader).load(src);
      tex.colorSpace = THREE.NoColorSpace;
      tex.anisotropy = 8;
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uMap: {
            value: tex
          },
          uScan: {
            value: 0
          },
          uOp: {
            value: 0
          },
          uH: {
            value: H
          },
          uTime: uTime
        },
        transparent: true,
        depthWrite: false,
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
        fragmentShader: `uniform sampler2D uMap; uniform float uScan, uOp, uH, uTime; varying vec2 vUv;\n        void main(){ vec4 t = texture2D(uMap, vUv); float y = (vUv.y - .5) * uH, sy = uH * .5 - uScan * uH * 1.02;\n          float rev = smoothstep(sy - .005, sy + .04, y), edge = smoothstep(.09, 0., abs(y - sy));\n          vec3 c = t.rgb * (.94 + .06 * sin(vUv.y * 900.)); c = mix(c, c * vec3(.86, .95, 1.08), .22) + vec3(.45, .75, 1.) * edge * .5;\n          gl_FragColor = vec4(c, t.a * rev * uOp);\n          #include <colorspace_fragment>\n        }`
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(shapes[i].w, H), mat);
      m.renderOrder = 2;
      body.add(m);
      return m;
    });
    const box = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({
      color: 10275327,
      transparent: true,
      opacity: .22,
      depthWrite: false
    }));
    body.add(box);
    const ticks = [];
    {
      const tp = [];
      for (let i = 0; i <= 20; i++) {
        const y = -.5 + i / 20, L = i % 5 === 0 ? .06 : .03;
        tp.push(.5, y, 0, .5 + L, y, 0);
      }
      const tg = new THREE.BufferGeometry;
      tg.setAttribute("position", new THREE.Float32BufferAttribute(tp, 3));
      const t = new THREE.LineSegments(tg, new THREE.LineBasicMaterial({
        color: 10275327,
        transparent: true,
        opacity: .45,
        depthWrite: false
      }));
      body.add(t);
      ticks.push(t);
    }
    const planeMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: uTime,
        uOp: {
          value: 0
        }
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: `uniform float uTime, uOp; varying vec2 vUv; void main(){ float e = smoothstep(0., .08, vUv.x) * smoothstep(1., .92, vUv.x) * smoothstep(0., .1, vUv.y) * smoothstep(1., .9, vUv.y);\n      float grid = max(smoothstep(.02, 0., abs(fract(vUv.x * 16.) - .5) - .47), smoothstep(.02, 0., abs(fract(vUv.y * 8.) - .5) - .47)) * .35;\n      float edge = smoothstep(.04, 0., abs(vUv.y - .5)) * .8;\n      vec3 c = vec3(.45, .75, 1.); float a = (e * (.06 + grid * .25) + edge * e) * uOp; gl_FragColor = vec4(c * a, a);\n      #include <colorspace_fragment>\n    }`
    });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), planeMat);
    plane.rotation.x = -Math.PI / 2;
    body.add(plane);
    let composer = null;
    if (tier.bloom) {
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .55, .45, .25));
      if (OutputPass) composer.addPass(new OutputPass);
    }
    const halfH = () => Math.tan(camera.fov * Math.PI / 360) * camera.position.z, halfW = () => halfH() * camera.aspect;
    const frame = $("#abScan");
    const place = () => {
      const r = frame.getBoundingClientRect(), W = innerWidth, Hs = innerHeight;
      const cx = (r.left + r.width / 2) / W, cy = (r.top + r.height / 2) / Hs, wpp = halfH() * 2 / Hs;
      const s = Math.min(r.height * .74 * wpp / H, r.width * .62 * wpp / 2.6);
      return {
        x: (cx * 2 - 1) * halfW(),
        y: (1 - cy * 2) * halfH(),
        s: s
      };
    };
    let cur = null;
    const v = new THREE.Vector3;
    const project = (x, y, z) => {
      v.set(x, y, z);
      body.localToWorld(v);
      v.project(camera);
      return [ (v.x * .5 + .5) * innerWidth, (-v.y * .5 + .5) * innerHeight ];
    };
    const fr = frame.getBoundingClientRect.bind(frame);
    const api = {};
    api.frame = () => {
      const dt = Math.min(.05, clock.getDelta());
      if (!state.reduced) uTime.value += dt;
      const t = uTime.value;
      const tg = place();
      if (!cur) cur = {
        ...tg
      };
      const k = 1 - Math.exp(-8 * dt);
      for (const key in tg) cur[key] = lerp(cur[key], tg[key], k);
      world.position.set(cur.x, cur.y, 0);
      world.scale.setScalar(cur.s);
      U.uMorph.value = lerp(U.uMorph.value, study.morph, 1 - Math.exp(-7 * dt));
      U.uScan.value = lerp(U.uScan.value, study.scan, 1 - Math.exp(-9 * dt));
      const m = U.uMorph.value, i = Math.min(2, Math.floor(m)), f = m - i, j = Math.min(2, i + 1);
      const w = lerp(shapes[i].w, shapes[j].w, f), dpt = w * .45, sy = H * .5 - U.uScan.value * H * 1.02;
      box.scale.set(w * 1.08, H * 1.06, dpt);
      ticks[0].scale.set(w * 1.08, H * 1.06, 1);
      ticks[0].position.set(0, 0, dpt * .5);
      plane.scale.set(w * 1.3, dpt * 1.6, 1);
      plane.position.y = sy;
      planeMat.uniforms.uOp.value = (U.uScan.value > .002 && U.uScan.value < .995 ? 1 : 0) * (1 - Math.sin(f * Math.PI));
      photos.forEach((ph, k) => {
        const wgt = k === i ? 1 - f : k === j && j !== i ? f : 0;
        ph.material.uniforms.uOp.value = Math.pow(clamp(1 - Math.sin(f * Math.PI) * 1.4), 1) * (wgt > .5 ? 1 : 0);
        ph.material.uniforms.uScan.value = U.uScan.value;
      });
      body.rotation.y = state.reduced ? -.3 : -.32 + Math.sin(t * .22) * .16 + state.mouse.nx * .12;
      body.rotation.x = .08 + state.mouse.ny * .05;
      if (!isMobile() || true) {
        const [ax, ay] = project(0, -H * .53, dpt * .5), [bx, by] = project(w * .54 + .1, 0, dpt * .5);
        dimW.style.transform = `translate(${ax}px,${ay + 16}px) translate(-50%,-50%)`;
        dimH.style.transform = `translate(${bx + 40}px,${by}px) translate(-50%,-50%)`;
        const on = Math.sin(f * Math.PI) < .2 && hero.getBoundingClientRect().bottom > innerHeight * .5;
        dimW.classList.toggle("on", on);
        dimH.classList.toggle("on", on);
      }
      camera.position.x = lerp(camera.position.x, state.mouse.nx * .25, .04);
      camera.position.y = lerp(camera.position.y, -state.mouse.ny * .18, .04);
      camera.lookAt(camera.position.x * .5, camera.position.y * .5, 0);
      if (composer) composer.render(); else renderer.render(scene, camera);
    };
    addEventListener("resize", () => {
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
      composer && composer.setSize(innerWidth, innerHeight);
    });
    return api;
  }
  document.body.appendChild(dimW);
  document.body.appendChild(dimH);
  Object.assign(dimW.style, {
    position: "fixed",
    zIndex: 3
  });
  Object.assign(dimH.style, {
    position: "fixed",
    zIndex: 3
  });
  function intro() {
    document.body.classList.add("ready");
    if (state.reduced || STILL) return;
    gsap.fromTo(".ab-title span", {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".ab-copy .eyebrow", ".ab-chs", ".ab-copy .cta-row", ".ab-scan", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .06,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from(".ab-sec", {
      y: 50,
      autoAlpha: 0,
      stagger: .07,
      duration: 1.2,
      immediateRender: false,
      scrollTrigger: {
        trigger: "#abGrid",
        start: "top 88%",
        once: true
      }
    });
    gsap.from(".pr-card", {
      y: 40,
      autoAlpha: 0,
      stagger: .08,
      duration: 1.1,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".pr-list",
        start: "top 88%",
        once: true
      }
    });
    gsap.from(".who-list li", {
      y: 20,
      autoAlpha: 0,
      stagger: .04,
      duration: .9,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".who-list",
        start: "top 92%",
        once: true
      }
    });
  }
  (async () => {
    onScroll();
    try {
      GL = await Promise.race([ initGL(), new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 15e3)) ]);
      gsap.ticker.add(GL.frame);
    } catch (e) {
      console.warn("WebGL unavailable → static fallback", e);
      document.documentElement.classList.add("no-webgl");
    }
    await Promise.race([ document.fonts.ready, new Promise(r => setTimeout(r, 2e3)) ]);
    onScroll();
    intro();
    ScrollTrigger.refresh();
  })();
})();