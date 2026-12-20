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
        dust: 6e3,
        strand: 26e3,
        bloom: true
      },
      medium: {
        dust: 3e3,
        strand: 15e3,
        bloom: true
      },
      low: {
        dust: 1500,
        strand: 9e3,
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
    mode: "az",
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
  $("#alN").textContent = P.length;
  $("#alR").textContent = CATS.length;
  const types = new Set(P.map(p => p.cat + "/" + p.sub)).size;
  $("#alFigs").innerHTML = [ [ "Products", P.length ], [ "Ranges", CATS.length ], [ "Types", types ], [ "Datasheets", "Full" ] ].map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>`).join("");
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
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(isMobile() ? 52 : hfov(34), innerWidth / innerHeight, .1, 100), clock = new THREE.Clock;
    fitView(camera, ".al-copy");
    camera.position.set(0, 0, 10.5);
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
    const dust = new THREE.Points(dg, new THREE.ShaderMaterial({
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
    }));
    dust.frustumCulled = false;
    scene.add(dust);
    const helix = new THREE.Group;
    scene.add(helix);
    const RAD = 3.1, STEP = TAU / 9.5, RISE = .46, n = P.length, H = (n - 1) * RISE;
    const at = i => ({
      a: i * STEP,
      y: H / 2 - i * RISE
    });
    const S = tier.strand, sg = new THREE.BufferGeometry, sT = new Float32Array(S), sK = new Float32Array(S), sRand = new Float32Array(S);
    for (let i = 0; i < S; i++) {
      sT[i] = R();
      sK[i] = R() < .5 ? 0 : 1;
      sRand[i] = R();
    }
    sg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(S * 3), 3));
    sg.setAttribute("aT", new THREE.BufferAttribute(sT, 1));
    sg.setAttribute("aK", new THREE.BufferAttribute(sK, 1));
    sg.setAttribute("aRand", new THREE.BufferAttribute(sRand, 1));
    const stU = {
      uTime: uTime,
      uPR: uPR,
      uFocus: uFocus,
      uOpacity: {
        value: 1
      }
    };
    const strands = new THREE.Points(sg, new THREE.ShaderMaterial({
      uniforms: stU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uPR, uFocus; attribute float aT, aK, aRand; varying vec3 vC; varying float vA;\n      vec3 pal(float t){ vec3 b=vec3(0.0,0.178,0.497), p=vec3(0.107,0.03,0.351), r=vec3(0.863,0.027,0.041); t=fract(t); return t<0.5?mix(b,p,t*2.0):mix(p,r,(t-0.5)*2.0); }\n      void main(){ float steps = ${(n - 1).toFixed(1)}; float s = aT * steps; float a = s * ${STEP.toFixed(5)} + (aK > 0.5 ? 0.0 : 0.0);\n        float r = ${RAD.toFixed(2)} + (aK > 0.5 ? 0.55 : -0.55) + sin(s * 3.0 + uTime * 0.8 + aK * 3.0) * 0.05;\n        float y = ${(H / 2).toFixed(3)} - s * ${RISE.toFixed(3)} + (aK > 0.5 ? -0.9 : 0.9) * 0.5;\n        vec3 jit = (vec3(fract(aRand * 13.1), fract(aRand * 71.7), fract(aRand * 37.3)) - 0.5) * 0.09;\n        vec3 p = vec3(cos(a) * r, y, sin(a) * r) + jit;\n        float flow = fract(aT * 6.0 - uTime * 0.12);\n        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;\n        float coc = clamp(abs(-mv.z - uFocus) / uFocus * 1.2, 0.0, 1.0);\n        gl_PointSize = min(1.5 * (0.6 + aRand) * (1.0 + coc * 2.5) * uPR * (8.0 / -mv.z), 40.0);\n        vC = pal(aT * 1.4 + aK * 0.3) * (1.1 + smoothstep(0.9, 1.0, flow) * 1.6); vA = (0.35 + 0.65 * aRand) / (1.0 + coc * coc * 6.0); }`,
      fragmentShader: `uniform float uOpacity; varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if(d > 0.5) discard; float s = smoothstep(0.5, 0.0, d);\n      gl_FragColor = vec4(vC * (1.2 + s * 1.6), s * s * vA * uOpacity);\n      #include <colorspace_fragment>\n    }`
    }));
    strands.frustumCulled = false;
    helix.add(strands);
    const sV = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }";
    const sF = `uniform sampler2D uMap; uniform float uOpacity, uBright; varying vec2 vUv;\n    void main(){ vec4 c = texture2D(uMap, vUv); float a = c.a * uOpacity; if(a < 0.02) discard; gl_FragColor = vec4(c.rgb * uBright, a);\n      #include <colorspace_fragment>\n    }`;
    const items = (await Promise.all(P.map((p, i) => loadImg(p.thumb).then(img => {
      const tex = new THREE.Texture(img);
      tex.colorSpace = THREE.NoColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      const asp = img.width / img.height, h = asp > 1.3 ? .95 / asp * 1.3 : .95, w = h * asp;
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
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({
        uniforms: u,
        vertexShader: sV,
        fragmentShader: sF,
        transparent: true,
        depthWrite: false
      }));
      const {a: a, y: y} = at(i);
      m.position.set(Math.cos(a) * RAD, y, Math.sin(a) * RAD);
      m.userData = {
        i: i,
        p: p,
        u: u,
        hover: 0,
        a: a
      };
      helix.add(m);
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
    let rot = 0, vel = .08, drag = null, hovered = null;
    const ray = new THREE.Raycaster, ndc = new THREE.Vector2;
    canvas.addEventListener("pointerdown", e => {
      drag = {
        x: e.clientX,
        moved: 0
      };
    });
    addEventListener("pointermove", e => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      drag.x = e.clientX;
      drag.moved += Math.abs(dx);
      rot += dx * .005;
      vel = dx * .3;
    });
    addEventListener("pointerup", () => {
      if (drag && drag.moved < 6 && hovered && state.hero < .95) openQV(hovered.userData.p.id, true);
      drag = null;
    });
    let running = true;
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      clock.getDelta();
    });
    const lbl = {
      sub: $("#alLabelSub"),
      name: $("#alLabelName"),
      box: $("#alLabel")
    };
    let last = -1;
    const v = new THREE.Vector3, q = new THREE.Quaternion;
    function frame() {
      if (!running) return;
      const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
      uTime.value = t;
      grade.uniforms.uTime.value = t;
      const mob = isMobile(), k = state.reduced || STILL ? 30 : 4;
      if (!drag) {
        vel = damp(vel, state.reduced ? 0 : .09, 1.5, dt);
        rot += vel * dt;
      }
      const travel = clamp(state.hero, 0, 1);
      helix.rotation.y = -rot - travel * 3.4;
      helix.position.y = damp(helix.position.y, -H / 2 + 2.9 + travel * (H - 4.2) + sstep(1, 1.35, state.hero) * 3 + (mob ? 2.3 : 0), k, dt);
      helix.position.x = damp(helix.position.x, mob ? 0 : 3.05, k, dt);
      helix.scale.setScalar(damp(helix.scale.x, mob ? .66 : .82, k, dt));
      const fade = 1 - sstep(1, 1.3, state.hero);
      stU.uOpacity.value = .25 + .75 * fade;
      hovered = null;
      if (!coarse && state.hero < .98) {
        ndc.set(state.mouse.nx, -state.mouse.ny);
        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(items, false).filter(h => h.object.userData.u.uOpacity.value > .4).sort((a, b) => a.distance - b.distance)[0];
        if (hit) hovered = hit.object;
      }
      canvas.style.cursor = hovered ? "pointer" : drag ? "grabbing" : "grab";
      helix.updateMatrixWorld();
      camera.updateMatrixWorld();
      let front = null, fz = -1e9;
      items.forEach(m => {
        const ud = m.userData;
        helix.getWorldQuaternion(q);
        m.quaternion.copy(q.invert().multiply(camera.quaternion));
        m.getWorldPosition(v);
        const depth = clamp((v.z + RAD) / (2 * RAD) * helix.scale.x * 1.1, 0, 1), vis = clamp(1 - Math.abs(v.y - (mob ? 2.1 : 0)) / (mob ? 2.6 : 3.6));
        ud.hover = damp(ud.hover, m === hovered ? 1 : 0, 8, dt);
        m.scale.setScalar(.7 + .45 * depth + ud.hover * .18);
        ud.u.uOpacity.value = damp(ud.u.uOpacity.value, (.12 + .88 * Math.pow(depth, 1.4)) * vis * fade, k, dt);
        ud.u.uBright.value = .72 + .28 * depth + ud.hover * .08;
        m.renderOrder = Math.round(depth * 100);
        const score = depth * vis;
        if (score > fz) {
          fz = score;
          front = m;
        }
      });
      const show = hovered || front;
      if (show && show.userData.i !== last) {
        last = show.userData.i;
        const p = show.userData.p;
        lbl.sub.textContent = `${p.model} · ${p.catName}`;
        lbl.name.textContent = p.name;
      }
      lbl.box.style.opacity = fade;
      camera.position.x = damp(camera.position.x, state.mouse.nx * .35, 3, dt);
      camera.position.y = damp(camera.position.y, -state.mouse.ny * .2, 3, dt);
      camera.lookAt(mob ? 0 : 1.45, 0, 0);
      uFocus.value = camera.position.distanceTo(helix.position) - 1;
      composer.render();
    }
    addEventListener("resize", () => {
      camera.aspect = innerWidth / innerHeight;
      camera.fov = isMobile() ? 52 : hfov(34);
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
      composer.setSize(innerWidth, innerHeight);
      grade.uniforms.uRes.value.set(innerWidth, innerHeight);
    });
    addEventListener("pagehide", () => {
      dg.dispose();
      sg.dispose();
      renderer.dispose();
    });
    GL = {
      frame: frame
    };
    return GL;
  }
  const list = $("#brList");
  const key3 = p => p.specs.filter(([, v]) => v.length < 26).slice(0, 3);
  function cardHTML(p) {
    const checked = state.compare.includes(p.id) ? "checked" : "";
    return `<article class="card" data-id="${p.id}" data-cursor>\n    <label class="cmp"><input type="checkbox" ${checked} data-compare="${p.id}" aria-label="Compare ${esc(p.name)}">Compare</label>\n    <div class="card-media" data-qv="${p.id}"><img src="${p.images[0]}" alt="${esc(p.name)}" loading="lazy" decoding="async"></div>\n    <div class="card-body">\n      <span class="mono">${esc(p.subName || p.catName)} · ${p.model}</span>\n      <h3><button class="card-name" type="button" data-qv="${p.id}">${esc(p.name)}</button></h3>\n      <dl class="specs">${key3(p).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>\n      <div class="card-actions">\n        <button class="btn btn-light" type="button" data-quote data-product="${esc(p.name)} ${p.model}">Get quote</button>\n        <button class="btn btn-ghost" type="button" data-qv="${p.id}">Quick view</button>\n      </div>\n    </div></article>`;
  }
  const cardEls = Object.fromEntries(P.map(p => {
    const d = document.createElement("div");
    d.innerHTML = cardHTML(p);
    return [ p.id, d.firstElementChild ];
  }));
  const counts = Object.fromEntries(CATS.map(c => [ c.id, P.filter(p => p.cat === c.id).length ]));
  $("#brRanges").innerHTML = [ `<button class="chip" type="button" data-r="all" aria-pressed="true">All<span>${P.length}</span></button>` ].concat(CATS.map(c => `<button class="chip" type="button" data-r="${c.id}" aria-pressed="false">${esc(c.name)}<span>${counts[c.id]}</span></button>`)).join("");
  const LETTERS = "#ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  $("#brAz").innerHTML = LETTERS.map(L => `<button type="button" data-l="${L}">${L}</button>`).join("");
  function filtered() {
    const q = state.q.trim().toLowerCase();
    return P.filter(p => (state.range === "all" || p.cat === state.range) && (!q || [ p.name, p.model, p.catName, p.subName, p.specs.flat().join(" "), p.features.join(" ") ].join(" ").toLowerCase().includes(q)));
  }
  let firstRender = true;
  function render() {
    const items = filtered();
    const fs = !firstRender && !state.reduced ? Flip.getState($$(".card", list)) : null;
    let groups;
    if (state.mode === "az") {
      const by = {};
      items.slice().sort((a, b) => sortName(a).localeCompare(sortName(b))).forEach(p => (by[letter(p)] = by[letter(p)] || []).push(p));
      groups = LETTERS.filter(L => by[L]).map(L => ({
        id: "L-" + (L === "#" ? "num" : L),
        title: L,
        sub: `${by[L].length} ${by[L].length === 1 ? "product" : "products"}`,
        items: by[L],
        big: true
      }));
    } else {
      groups = CATS.map(c => ({
        id: "R-" + c.id,
        title: c.name,
        sub: c.blurb,
        items: items.filter(p => p.cat === c.id),
        link: c.id === "lab" ? "category.html" : "",
        cat: c
      })).filter(g => g.items.length);
    }
    list.replaceChildren();
    groups.forEach(g => {
      const sec = document.createElement("section");
      sec.className = "br-group" + (g.big ? " az" : " rg");
      sec.id = g.id;
      sec.innerHTML = `<header class="bg-head">${g.big ? `<span class="bg-letter" aria-hidden="true">${g.title}</span><h3 class="sr-only">${g.title === "#" ? "Numbers" : g.title}</h3>` : `<h3 class="display bg-title">${esc(g.title)}</h3>`}\n      <p class="mono bg-sub">${esc(g.sub)}</p>${g.link ? `<a class="btn btn-ghost btn-sm" href="${g.link}">View range</a>` : g.cat ? `<button class="btn btn-ghost btn-sm" type="button" data-quote data-product="${esc(g.title)} equipment">Quote this range</button>` : ""}</header>\n      <div class="grid"></div>`;
      const gr = $(".grid", sec);
      g.items.forEach(p => gr.appendChild(cardEls[p.id]));
      if (grid_list) gr.classList.add("list");
      list.appendChild(sec);
    });
    const have = new Set(items.map(letter));
    $$("#brAz button").forEach(b => {
      b.disabled = state.mode !== "az" || !have.has(b.dataset.l);
    });
    $("#brAz").classList.toggle("off", state.mode !== "az");
    $("#count").textContent = `Showing ${items.length} of ${P.length}` + (state.range !== "all" ? ` · ${catName(state.range)}` : "");
    $("#empty").hidden = items.length > 0;
    $("#emptyQ").textContent = state.q;
    $$("#brRanges .chip").forEach(b => b.setAttribute("aria-pressed", b.dataset.r === state.range));
    $$(".br-mode button").forEach(b => b.setAttribute("aria-selected", b.dataset.mode === state.mode));
    if (fs) Flip.from(fs, {
      targets: $$(".card", list),
      duration: .7,
      ease: "afro",
      stagger: .01,
      absolute: false,
      onEnter: els => gsap.fromTo(els, {
        opacity: 0,
        y: 24
      }, {
        opacity: 1,
        y: 0,
        duration: .6,
        stagger: .02
      })
    });
    if (!firstRender && !state.reduced) gsap.from(".bg-letter, .bg-title", {
      opacity: 0,
      x: -30,
      duration: .8,
      stagger: .04
    });
    firstRender = false;
    bindTilt();
    ScrollTrigger.refresh();
  }
  let grid_list = false;
  $$("[data-view]").forEach(b => b.addEventListener("click", () => {
    if (b.getAttribute("aria-pressed") === "true") return;
    const fs = state.reduced ? null : Flip.getState($$(".card", list));
    grid_list = b.dataset.view === "list";
    $$("[data-view]").forEach(x => x.setAttribute("aria-pressed", x === b));
    $$(".br-group .grid").forEach(g => g.classList.toggle("list", grid_list));
    try {
      localStorage.setItem("afro-view", b.dataset.view);
    } catch {}
    fs && Flip.from(fs, {
      duration: .7,
      ease: "afro",
      stagger: .01
    });
    ScrollTrigger.refresh();
  }));
  try {
    if (localStorage.getItem("afro-view") === "list") {
      grid_list = true;
      $$("[data-view]").forEach(x => x.setAttribute("aria-pressed", x.dataset.view === "list"));
    }
  } catch {}
  $(".br-mode").addEventListener("click", e => {
    const b = e.target.closest("[data-mode]");
    if (!b || b.dataset.mode === state.mode) return;
    state.mode = b.dataset.mode;
    render();
    scrollToEl($("#catalogue"), -40);
  });
  $("#brRanges").addEventListener("click", e => {
    const b = e.target.closest("[data-r]");
    if (!b) return;
    state.range = b.dataset.r;
    render();
  });
  $("#brAz").addEventListener("click", e => {
    const b = e.target.closest("[data-l]");
    if (!b || b.disabled) return;
    const el = $("#L-" + (b.dataset.l === "#" ? "num" : b.dataset.l));
    if (el) scrollToEl(el, -($("#brBar").offsetHeight + 20));
  });
  let qt;
  $("#q").addEventListener("input", e => {
    clearTimeout(qt);
    qt = setTimeout(() => {
      state.q = e.target.value;
      render();
    }, 180);
  });
  $("#clearSearch").addEventListener("click", () => {
    $("#q").value = "";
    state.q = "";
    render();
  });
  {
    const q0 = new URLSearchParams(location.search).get("q");
    if (q0 && !CONFIG.tiers[q0]) {
      state.q = q0;
      $("#q").value = q0;
    }
  }
  addEventListener("scroll", () => {
    if (state.mode !== "az") return;
    const off = $("#brBar").getBoundingClientRect().bottom + 30;
    let cur = null;
    $$(".br-group.az").forEach(s => {
      if (s.getBoundingClientRect().top < off) cur = s.id;
    });
    $$("#brAz button").forEach(b => b.classList.toggle("on", "L-" + (b.dataset.l === "#" ? "num" : b.dataset.l) === cur));
  }, {
    passive: true
  });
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
  list.addEventListener("change", e => {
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
    $$(".card", list).forEach(c => {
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
  {
    const tr = $("#mqTrack");
    const one = CATS.map(c => `<span><i></i>${esc(c.name)}</span>`).join("") + "<span><i></i>Request a quote</span>";
    tr.innerHTML = one + one + one;
    let x = 0, v = 1, lastY = scrollY;
    gsap.ticker.add(() => {
      const d = scrollY - lastY;
      lastY = scrollY;
      v += ((1 + Math.min(20, Math.abs(d)) * .5) * (d < 0 ? -1 : 1) - v) * .08;
      if (state.reduced) return;
      x -= v;
      const w = tr.scrollWidth / 3;
      if (x < -w) x += w;
      if (x > 0) x -= w;
      tr.style.transform = `translate3d(${x}px,0,0)`;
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
    const shown = $$(".card", list).map(c => P.find(p => p.id === c.dataset.id));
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
    const src = !from3D && cardEls[id]?.querySelector(".card-media img"), dst = $("#qvImgs img.on");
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
    const id = e.target.dataset.id, inp = cardEls[id]?.querySelector("[data-compare]");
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
    render();
    if (state.reduced || STILL) return;
    gsap.fromTo(".al-title span", {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".al-copy .eyebrow", ".al-lede", ".al-copy .cta-row", ".al-label", ".al-figs > div", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from([ ".br-head > *", ".br-row" ], {
      y: 40,
      opacity: 0,
      stagger: .07,
      duration: CONFIG.dur.l,
      scrollTrigger: {
        trigger: "#catalogue",
        start: "top 85%"
      }
    });
    ScrollTrigger.batch(".br-group .card", {
      start: "top 92%",
      once: true,
      onEnter: els => gsap.fromTo(els, {
        y: 50,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        stagger: .05,
        duration: CONFIG.dur.l,
        overwrite: true
      })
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
    ScrollTrigger.refresh();
  })();
})();