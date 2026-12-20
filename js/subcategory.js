(() => {
  const DATA = window.SUBCAT;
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
        rotor: 42e3,
        bloom: true
      },
      medium: {
        dust: 3e3,
        rotor: 24e3,
        bloom: true
      },
      low: {
        dust: 1500,
        rotor: 14e3,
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
  const fmt = n => Math.round(n).toLocaleString("en-US");
  const P = DATA.products;
  const TOP = P.reduce((a, p) => p.rpm > a.rpm ? p : a, P[0]);
  const MAX_RPM = TOP.rpm, MAX_RCF = Math.max(...P.map(p => p.rcf)), HERO = P.find(p => p.id === "lt-hc305") || TOP;
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    hero: 0,
    mouse: {
      nx: 0,
      ny: 0
    },
    compare: [],
    rcf: 0,
    rpm: 0,
    tube: 0,
    sort: "rcf"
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
  $("#scCount").textContent = P.length;
  $("#scIntro").textContent = DATA.intro;
  const maxCap = P.reduce((a, p) => p.tube > a.tube ? p : a, P[0]);
  $("#scFigs").innerHTML = [ [ "Models", P.length ], [ "Top speed", fmt(MAX_RPM) + "<small>rpm</small>" ], [ "Max force", fmt(MAX_RCF) + "<small>× g</small>" ], [ "Largest load", esc(maxCap.cap) ] ].map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>`).join("");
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
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(isMobile() ? 50 : hfov(30), innerWidth / innerHeight, .1, 100), clock = new THREE.Clock;
    fitView(camera, ".sc-copy");
    camera.position.set(0, 1.4, 9);
    const colorspace = s => s.includes("colorspace_fragment") ? s : s.replace(/}\s*$/, "  #include <colorspace_fragment>\n}");
    const [dv, pf, gf] = await Promise.all([ "dust.vert.glsl", "particles.frag.glsl", "grade.frag.glsl" ].map(loadShader));
    const R = Math.random, uTime = {
      value: 0
    }, uPR = {
      value: renderer.getPixelRatio()
    }, uFocus = {
      value: 9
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
    const rig = new THREE.Group;
    scene.add(rig);
    const N = tier.rotor, POCKETS = 12, RR = 2.05;
    const g = new THREE.BufferGeometry, aK = new Float32Array(N), aT = new Float32Array(N), aU = new Float32Array(N), aV = new Float32Array(N), aRand = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const r = R();
      aRand[i] = R();
      if (r < .62) {
        aK[i] = 0;
        aT[i] = Math.floor(R() * POCKETS);
        aU[i] = R();
        aV[i] = R() * TAU;
      } else if (r < .9) {
        aK[i] = 1;
        aT[i] = R() < .5 ? 0 : 1;
        aU[i] = R() * TAU;
        aV[i] = (R() - .5) * .06;
      } else {
        aK[i] = 2;
        aT[i] = 0;
        aU[i] = R() * TAU;
        aV[i] = Math.sqrt(R());
      }
    }
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    [ [ "aK", aK ], [ "aT", aT ], [ "aU", aU ], [ "aV", aV ], [ "aRand", aRand ] ].forEach(([n, a]) => g.setAttribute(n, new THREE.BufferAttribute(a, 1)));
    const rU = {
      uTime: uTime,
      uPR: uPR,
      uFocus: uFocus,
      uAng: {
        value: 0
      },
      uSpeed: {
        value: 0
      },
      uOpacity: {
        value: 1
      }
    };
    const rotor = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: rU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uPR, uFocus, uAng, uSpeed; attribute float aK, aT, aU, aV, aRand; varying vec3 vC; varying float vA;\n      vec3 pal(float t){ vec3 b=vec3(0.0,0.178,0.497), p=vec3(0.107,0.03,0.351), r=vec3(0.863,0.027,0.041); t=fract(t); return t<0.5?mix(b,p,t*2.0):mix(p,r,(t-0.5)*2.0); }\n      void main(){\n        float RR = ${RR.toFixed(2)}; vec3 p; float hue;\n        // motion smear: at speed each particle trails behind its pocket\n        float smear = -aRand * uSpeed * 0.55;\n        if (aK < 0.5) {                      // tube: a short cylinder tilted toward the axis\n          float a0 = aT / ${POCKETS}.0 * 6.2831853;\n          float tilt = 0.6; float len = 0.95; float rad = 0.085 + 0.01 * sin(aV * 3.0);\n          vec3 axis = normalize(vec3(-sin(tilt), cos(tilt), 0.0));\n          vec3 side = vec3(cos(tilt), sin(tilt), 0.0), fwd = vec3(0.0, 0.0, 1.0);\n          vec3 q = vec3(RR - 0.15, -0.2, 0.0) + axis * (aU - 0.5) * len + (side * cos(aV) + fwd * sin(aV)) * rad;\n          float a = a0 + uAng + smear; float c = cos(a), s = sin(a);\n          p = vec3(q.x * c - q.z * s, q.y, q.x * s + q.z * c); hue = aT / ${POCKETS}.0;\n        } else if (aK < 1.5) {               // rims\n          float r = aT < 0.5 ? RR + 0.55 : RR - 0.75; float a = aU + uAng * (aT < 0.5 ? 1.0 : 1.0) + smear;\n          p = vec3(cos(a) * r, (aT < 0.5 ? -0.62 : 0.22) + aV, sin(a) * r); hue = aU / 6.2831853;\n        } else {                             // hub\n          float a = aU + uAng + smear; float r = aV * (RR - 0.85);\n          p = vec3(cos(a) * r, -0.66, sin(a) * r); hue = 0.5 + aV * 0.3;\n        }\n        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;\n        float coc = clamp(abs(-mv.z - uFocus) / uFocus * 1.2, 0.0, 1.0);\n        gl_PointSize = min((aK < 0.5 ? 1.5 : aK < 1.5 ? 1.7 : 1.0) * (0.6 + aRand) * (1.0 + coc * 2.5) * uPR * (8.0 / -mv.z), 40.0);\n        vC = pal(hue + uSpeed * 0.05) * (aK < 0.5 ? 1.25 : aK < 1.5 ? 1.35 : 0.5);\n        vA = (aK < 1.5 ? 1.0 : 0.35) * (0.45 + 0.55 * aRand) * (0.75 + uSpeed * 0.4) / (1.0 + coc * coc * 6.0);\n      }`,
      fragmentShader: `uniform float uOpacity; varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if(d > 0.5) discard; float s = smoothstep(0.5, 0.0, d);\n      gl_FragColor = vec4(vC * (1.2 + s * 1.8), s * s * vA * uOpacity);\n      #include <colorspace_fragment>\n    }`
    }));
    rotor.frustumCulled = false;
    rotor.renderOrder = 3;
    rig.add(rotor);
    const sV = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }";
    const sF = refl => `uniform sampler2D uMap; uniform float uOpacity; varying vec2 vUv;\n    void main(){ vec2 uv = ${refl ? "vec2(vUv.x, 1.0 - vUv.y)" : "vUv"}; vec4 c = texture2D(uMap, uv);\n      float a = c.a * uOpacity ${refl ? "* 0.16 * smoothstep(0.55, 1.0, vUv.y)" : ""}; if(a < 0.02) discard;\n      gl_FragColor = vec4(c.rgb * 0.97, a);\n      #include <colorspace_fragment>\n    }`;
    const pU = {
      uMap: {
        value: null
      },
      uOpacity: {
        value: 0
      }
    };
    const prod = new THREE.Group;
    rig.add(prod);
    try {
      const img = await loadImg(HERO.images[0]);
      const tex = new THREE.Texture(img);
      tex.colorSpace = THREE.NoColorSpace;
      tex.anisotropy = 8;
      tex.needsUpdate = true;
      pU.uMap.value = tex;
      const h = 2.35, w = h * img.width / img.height, geo = new THREE.PlaneGeometry(w, h);
      const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({
        uniforms: pU,
        vertexShader: sV,
        fragmentShader: sF(false),
        transparent: true,
        depthWrite: true
      }));
      const r = new THREE.Mesh(geo, new THREE.ShaderMaterial({
        uniforms: pU,
        vertexShader: sV,
        fragmentShader: sF(true),
        transparent: true,
        depthWrite: false
      }));
      m.position.y = h / 2 - .66;
      r.position.y = -h / 2 - .68;
      m.renderOrder = 2;
      r.renderOrder = 1;
      prod.add(m, r);
    } catch {}
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    let bloom = null;
    if (tier.bloom) {
      bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .5, .35, .96);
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
    let running = true;
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      clock.getDelta();
    });
    let ang = 0, speed = 0, shown = 0;
    const ro = {
      rpm: $("#roRpm"),
      rcf: $("#roRcf"),
      bar: $("#roBar"),
      note: $("#roNote")
    };
    function frame() {
      if (!running) return;
      const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
      uTime.value = t;
      grade.uniforms.uTime.value = t;
      const mob = isMobile(), k = state.reduced || STILL ? 30 : 4;
      const target = STILL ? .85 : clamp(.06 + state.hero * 1.15, 0, 1);
      speed = damp(speed, target, state.reduced ? 30 : 2.2, dt);
      rU.uSpeed.value = speed;
      ang += (.25 + speed * 22) * dt * (state.reduced ? .15 : 1);
      rU.uAng.value = ang;
      const rpm = MAX_RPM * speed, rcf = MAX_RCF * speed * speed;
      ro.rpm.textContent = fmt(rpm).padStart(6, "0");
      ro.rcf.textContent = fmt(rcf).padStart(6, "0");
      ro.bar.style.transform = `scaleX(${speed})`;
      const full = speed > .97;
      if (full !== ro.full) {
        ro.full = full;
        ro.note.textContent = full ? `${HERO.model} · full speed` : state.hero > .02 ? "Accelerating" : "Scroll to spin up";
      }
      shown = damp(shown, 1, k * .6, dt);
      pU.uOpacity.value = shown * (1 - sstep(.85, 1.15, state.hero));
      rU.uOpacity.value = 1 - sstep(.9, 1.3, state.hero) * (mob ? 1 : .8);
      rig.position.x = damp(rig.position.x, mob ? 0 : 2.35, k, dt);
      rig.position.y = damp(rig.position.y, (mob ? 1.7 : -.05) + sstep(.8, 1.3, state.hero) * 1.6, k, dt);
      rig.scale.setScalar(damp(rig.scale.x, mob ? .48 : .8, k, dt));
      rig.rotation.x = damp(rig.rotation.x, .05 + state.mouse.ny * .05 + speed * .04, 3, dt);
      prod.rotation.y = damp(prod.rotation.y, state.mouse.nx * .12, 3, dt);
      camera.position.x = damp(camera.position.x, state.mouse.nx * .35, 3, dt);
      camera.position.y = damp(camera.position.y, 1.4 - state.mouse.ny * .15, 3, dt);
      camera.lookAt(mob ? 0 : 1.05, .05, 0);
      uFocus.value = camera.position.distanceTo(rig.position);
      if (bloom) bloom.strength = .45 + speed * .35;
      composer.render();
    }
    addEventListener("resize", () => {
      camera.aspect = innerWidth / innerHeight;
      camera.fov = isMobile() ? 50 : hfov(30);
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
      composer.setSize(innerWidth, innerHeight);
      grade.uniforms.uRes.value.set(innerWidth, innerHeight);
    });
    addEventListener("pagehide", () => {
      dg.dispose();
      g.dispose();
      renderer.dispose();
    });
    GL = {
      frame: frame
    };
    return GL;
  }
  const grid = $("#grid");
  const spec = (p, k) => (p.specs.find(([a]) => a.toLowerCase().startsWith(k)) || [])[1] || "";
  function cardHTML(p) {
    const checked = state.compare.includes(p.id) ? "checked" : "";
    const rows = [ [ "Maximum speed", spec(p, "maximum speed") ], [ "Maximum RCF", spec(p, "maximum rcf") ], [ "Maximum capacity", p.cap ] ].filter(r => r[1]);
    return `<article class="card" data-id="${p.id}" data-cursor>\n    <label class="cmp"><input type="checkbox" ${checked} data-compare="${p.id}" aria-label="Compare ${p.model}">Compare</label>\n    <div class="card-media" data-qv="${p.id}"><img src="${p.images[0]}" alt="${esc(p.name)} ${p.model}" loading="lazy" decoding="async"></div>\n    <div class="card-body">\n      <span class="mono">${p.model}</span>\n      <h3><button class="card-name" type="button" data-qv="${p.id}">${esc(p.name)}</button><small>${p.rotors.length > 1 ? p.rotors.length - 1 + " rotors" : ""}</small></h3>\n      <dl class="specs">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>\n      <div class="card-actions">\n        <button class="btn btn-light" type="button" data-quote data-product="${esc(p.name)} ${p.model}">Get quote</button>\n        <button class="btn btn-ghost" type="button" data-qv="${p.id}">Quick view</button>\n      </div>\n    </div></article>`;
  }
  grid.innerHTML = P.map(cardHTML).join("");
  const cards = $$(".card", grid);
  const match = p => p.rcf >= state.rcf && p.rpm >= state.rpm && p.tube >= state.tube;
  function apply(animate = true) {
    const list = P.filter(match);
    const by = {
      rcf: (a, b) => b.rcf - a.rcf,
      rpm: (a, b) => b.rpm - a.rpm || b.rcf - a.rcf,
      cap: (a, b) => b.tube - a.tube || b.rcf - a.rcf,
      model: (a, b) => a.model.localeCompare(b.model)
    }[state.sort];
    list.sort(by);
    const fs = animate && !state.reduced ? Flip.getState(cards) : null;
    const ids = new Set(list.map(p => p.id));
    cards.forEach(c => c.hidden = !ids.has(c.dataset.id));
    list.forEach(p => grid.appendChild(cards.find(c => c.dataset.id === p.id)));
    P.filter(p => !ids.has(p.id)).forEach(p => grid.appendChild(cards.find(c => c.dataset.id === p.id)));
    if (fs) Flip.from(fs, {
      duration: .75,
      ease: "afro",
      absolute: true,
      stagger: .02,
      onEnter: els => gsap.fromTo(els, {
        opacity: 0,
        scale: .94
      }, {
        opacity: 1,
        scale: 1,
        duration: .6
      }),
      onLeave: els => gsap.to(els, {
        opacity: 0,
        scale: .94,
        duration: .35
      })
    });
    const active = state.rcf || state.rpm || state.tube;
    $("#count").textContent = active ? `${list.length} of ${P.length} models match your settings` : `Showing all ${P.length} models`;
    $("#empty").hidden = list.length > 0;
    const parts = [ state.rcf && `${fmt(state.rcf)} × g`, state.rpm && `${fmt(state.rpm)} rpm`, state.tube && `${state.tube} ml tubes` ].filter(Boolean);
    $("#fdResult").innerHTML = active ? `<b>${list.length}</b> of ${P.length} models reach ${parts.join(" · ")}` : `<b>${P.length}</b> models · move a slider to narrow the range`;
    chart();
    ScrollTrigger.refresh();
  }
  $("#sort").addEventListener("change", e => {
    state.sort = e.target.value;
    apply();
  });
  const svg = $("#fdSvg"), W = 640, H = 400, PAD = {
    l: 64,
    r: 24,
    t: 24,
    b: 52
  };
  const xMin = 15e3, xMax = 32e3, yVals = [ 5, 10, 50, 100, 250, 750 ];
  const X = v => PAD.l + (v - xMin) / (xMax - xMin) * (W - PAD.l - PAD.r);
  const Y = v => {
    const a = Math.log10(4), b = Math.log10(1e3);
    return H - PAD.b - (Math.log10(v) - a) / (b - a) * (H - PAD.t - PAD.b);
  };
  function drawAxes() {
    let s = `<defs><linearGradient id="fdG" x1="0" x2="1"><stop offset="0" stop-color="#1e8fe0"/><stop offset=".5" stop-color="#7d4fd6"/><stop offset="1" stop-color="#ff3d4a"/></linearGradient>\n    <radialGradient id="fdGlow"><stop offset="0" stop-color="#7d4fd6" stop-opacity=".65"/><stop offset="1" stop-color="#7d4fd6" stop-opacity="0"/></radialGradient></defs>`;
    for (let v = 16e3; v <= 32e3; v += 4e3) s += `<line x1="${X(v)}" x2="${X(v)}" y1="${PAD.t}" y2="${H - PAD.b}" class="gl"/><text x="${X(v)}" y="${H - PAD.b + 22}" class="tk" text-anchor="middle">${v / 1e3}k</text>`;
    yVals.forEach(v => {
      s += `<line x1="${PAD.l}" x2="${W - PAD.r}" y1="${Y(v)}" y2="${Y(v)}" class="gl"/><text x="${PAD.l - 10}" y="${Y(v) + 4}" class="tk" text-anchor="end">${v} ml</text>`;
    });
    s += `<text x="${W - PAD.r}" y="${H - 8}" class="ax" text-anchor="end">Maximum force (× g)</text><text x="16" y="${PAD.t - 6}" class="ax">Largest tube</text>`;
    s += `<rect id="fdZone" x="${X(xMin)}" y="${PAD.t}" width="0" height="0" class="zone"/>`;
    s += `<g id="fdDots"></g>`;
    svg.innerHTML = s;
  }
  function chart() {
    const zx = X(Math.max(xMin, state.rcf)), zy = state.tube ? Y(state.tube) : H - PAD.b;
    const z = $("#fdZone");
    z.setAttribute("x", zx);
    z.setAttribute("y", PAD.t);
    z.setAttribute("width", Math.max(0, W - PAD.r - zx));
    z.setAttribute("height", Math.max(0, zy - PAD.t));
    const placed = [];
    $("#fdDots").innerHTML = P.slice().sort((a, b) => a.rcf - b.rcf).map(p => {
      const n = 1 + placed.filter(q => q.tube === p.tube && Math.abs(X(q.rcf) - X(p.rcf)) < 24).length;
      placed.push(p);
      const cx = X(p.rcf) + (n - 1) * 16, cy = Y(p.tube), on = match(p), left = n % 2 === 0 || cx > W - 90;
      return `<g class="dot ${on ? "on" : "off"}" data-qv="${p.id}" tabindex="0" role="button" aria-label="${p.model}: ${fmt(p.rcf)} × g, ${esc(p.cap)}">\n      <circle cx="${cx}" cy="${cy}" r="22" fill="url(#fdGlow)" class="halo"/><circle cx="${cx}" cy="${cy}" r="7" class="core"/>\n      <text x="${left ? cx - 12 : cx + 12}" y="${cy + (n > 1 ? 18 : -10)}" class="lb" text-anchor="${left ? "end" : "start"}">${p.model.replace("LT-", "")}</text></g>`;
    }).join("");
  }
  drawAxes();
  function sliderOut(id, v, unit) {
    $(id).textContent = v ? `${fmt(v)} ${unit}` : "Any";
  }
  $("#fdRcf").addEventListener("input", e => {
    state.rcf = +e.target.value;
    sliderOut("#fdRcfOut", state.rcf, "× g");
    apply();
  });
  $("#fdRpm").addEventListener("input", e => {
    state.rpm = +e.target.value;
    sliderOut("#fdRpmOut", state.rpm, "rpm");
    apply();
  });
  $("#fdTube").addEventListener("change", e => {
    state.tube = +e.target.value;
    apply();
  });
  function resetFinder() {
    state.rcf = state.rpm = state.tube = 0;
    $("#fdRcf").value = 0;
    $("#fdRpm").value = 0;
    $('#fdTube input[value="0"]').checked = true;
    sliderOut("#fdRcfOut", 0);
    sliderOut("#fdRpmOut", 0);
    apply();
  }
  $("#fdReset").addEventListener("click", resetFinder);
  $("#clearFinder").addEventListener("click", resetFinder);
  svg.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      const d = e.target.closest("[data-qv]");
      if (d) {
        e.preventDefault();
        openQV(d.dataset.qv);
      }
    }
  });
  $$("[data-view]").forEach(b => b.addEventListener("click", () => {
    if (b.getAttribute("aria-pressed") === "true") return;
    const fs = state.reduced ? null : Flip.getState(cards.filter(c => !c.hidden));
    $$("[data-view]").forEach(x => x.setAttribute("aria-pressed", x === b));
    grid.classList.toggle("list", b.dataset.view === "list");
    try {
      localStorage.setItem("afro-view", b.dataset.view);
    } catch {}
    fs && Flip.from(fs, {
      duration: .7,
      ease: "afro",
      stagger: .015
    });
    ScrollTrigger.refresh();
  }));
  try {
    if (localStorage.getItem("afro-view") === "list") {
      grid.classList.add("list");
      $$("[data-view]").forEach(x => x.setAttribute("aria-pressed", x.dataset.view === "list"));
    }
  } catch {}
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
      return `<img src="${p.images[0]}" alt="${p.model}" title="${p.model}">`;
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
  if (!coarse) cards.forEach(c => {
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
  const withRotors = P.filter(p => p.rotors.length > 1);
  $("#rtTabs").innerHTML = withRotors.map((p, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-rt="${p.id}">${p.model.replace("LT-", "")}<span>${p.rotors.length - 1}</span></button>`).join("");
  function showRotors(id, animate) {
    const p = P.find(x => x.id === id), [head, ...rows] = p.rotors;
    $$("#rtTabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.rt === id));
    $("#rtCount").textContent = rows.length;
    $("#rtTable").innerHTML = `<p class="mono rt-for">${p.model} · ${esc(p.cap)} max</p><div class="rt-scroll"><table><thead><tr>${head.map(h => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>\n    <div class="cta-row"><button class="btn btn-light btn-sm" type="button" data-quote data-product="${esc(p.name)} ${p.model} (rotor: )">Quote with a rotor</button><button class="btn btn-ghost btn-sm" type="button" data-qv="${p.id}">Full datasheet</button></div>`;
    const n = rows.length, cx = 150, cy = 150;
    let s = `<defs><linearGradient id="rtG" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#1e8fe0"/><stop offset=".5" stop-color="#7d4fd6"/><stop offset="1" stop-color="#ff3d4a"/></linearGradient></defs>\n    <circle cx="${cx}" cy="${cy}" r="128" class="r-out"/><circle cx="${cx}" cy="${cy}" r="96" class="r-mid"/><circle cx="${cx}" cy="${cy}" r="26" class="r-hub"/><g class="r-spin">`;
    for (let i = 0; i < Math.max(n, 1); i++) {
      const a = i / n * TAU - Math.PI / 2;
      s += `<circle cx="${cx + Math.cos(a) * 112}" cy="${cy + Math.sin(a) * 112}" r="${Math.max(5, 15 - n * .3)}" class="r-pk" style="--d:${i * 40}ms"/>`;
    }
    s += `</g>`;
    $("#rtSvg").innerHTML = s;
    if (animate && !state.reduced) {
      gsap.fromTo("#rtSvg .r-pk", {
        scale: 0,
        transformOrigin: "center"
      }, {
        scale: 1,
        stagger: .03,
        duration: .6,
        transformOrigin: "center"
      });
      gsap.fromTo("#rtTable tbody tr", {
        opacity: 0,
        x: 12
      }, {
        opacity: 1,
        x: 0,
        stagger: .025,
        duration: .5
      });
    }
  }
  $("#rtTabs").addEventListener("click", e => {
    const b = e.target.closest("[data-rt]");
    if (b) showRotors(b.dataset.rt, true);
  });
  if (withRotors.length) showRotors((withRotors.find(p => p.id === "lt-hc304") || withRotors[0]).id);
  const APPS = [ [ "Scientific research", "Separating cells, organelles and biomolecules.", /research/i ], [ "Clinical diagnostics", "Fast, clean preparation of patient samples.", /clinical|diagnos/i ], [ "Pharmaceutical development", "Formulation work and quality testing.", /pharma/i ], [ "Biotechnology", "Protein purification and cell culture studies.", /biotech|protein|cell culture/i ], [ "Industrial testing", "Routine separation in industrial labs.", /industr/i ], [ "Environmental analysis", "Preparing water and soil samples for analysis.", /environment/i ], [ "Hematology", "Blood sample separation for hematology work.", /hematolog/i ], [ "Molecular biology", "DNA and RNA preparation in micro-tubes.", /molecular|dna|rna|nucleic/i ] ];
  const appText = P.map(p => p.application).join(" ");
  $("#apList").innerHTML = APPS.map(([t, d, re]) => {
    const n = P.filter(p => re.test(p.application)).length;
    return n || re.test(appText) ? `<li><span class="mono">${n || "·"} ${n === 1 ? "model" : n ? "models" : ""}</span><h3>${t}</h3><p>${d}</p></li>` : "";
  }).join("");
  $("#omList").innerHTML = DATA.siblings.map(([n, c]) => `<button type="button" class="om" data-quote data-product="${esc(n)}" data-cursor><span>${esc(n)}</span><i class="mono">${c} ${c === 1 ? "model" : "models"}</i><b aria-hidden="true">→</b></button>`).join("");
  const qv = $("#qv"), qvImgs = $("#qvImgs");
  let qvList = [], qvI = 0, qvPhoto = 0, qvTab = "specs";
  function qvFill(p, dir = 0) {
    const imgs = p.images;
    $("#qvSub").textContent = DATA.name;
    $("#qvName").textContent = p.name;
    $("#qvModel").textContent = "Model " + p.model;
    $("#qvApp").textContent = p.application;
    $("#qvApp").hidden = !p.application;
    $("#qvFigs").innerHTML = p.specs.filter(([, v]) => v.length < 22).slice(0, 4).map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
    const tabs = [ [ "specs", `Specifications · ${p.specs.length}` ] ];
    if (p.features.length) tabs.push([ "features", `Features · ${p.features.length}` ]);
    if (p.rotors.length > 1) tabs.push([ "tables", `Rotors · ${p.rotors.length - 1}` ]);
    if (!tabs.some(t => t[0] === qvTab)) qvTab = "specs";
    $("#qvTabs").innerHTML = tabs.map(([id, t]) => `<button type="button" role="tab" data-tab="${id}" aria-selected="${id === qvTab}">${t}</button>`).join("");
    const panel = () => qvTab === "features" ? `<ol class="qv-feat">${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ol>` : qvTab === "tables" ? `<div class="qv-tbl"><table><thead><tr>${p.rotors[0].map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${p.rotors.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : `<dl class="qv-specs">${p.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
    $("#qvPanel").innerHTML = panel();
    qvFill.panel = panel;
    qvImgs.innerHTML = imgs.map((f, i) => `<img src="${f}" alt="${i ? "" : esc(p.name + " " + p.model)}" class="${i === 0 ? "on" : ""}" draggable="false">`).join("");
    qvPhoto = 0;
    $("#qvThumbs").innerHTML = imgs.length > 1 ? imgs.map((f, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-ph="${i}" aria-label="Photo ${i + 1}"><img src="${f}" alt=""></button>`).join("") : "";
    $("#qvThumbs").hidden = imgs.length < 2;
    $("#qvIdx").textContent = `${String(qvI + 1).padStart(2, "0")} / ${String(qvList.length).padStart(2, "0")}`;
    $("#qvCmp").checked = state.compare.includes(p.id);
    $("#qvCmp").dataset.id = p.id;
    $("#qvFull").hidden = true;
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
  function openQV(id) {
    qvList = cards.filter(c => !c.hidden).map(c => P.find(p => p.id === c.dataset.id));
    if (!qvList.some(p => p.id === id)) qvList = P.slice();
    qvI = Math.max(0, qvList.findIndex(p => p.id === id));
    qvFill(qvList[qvI]);
    lenis && lenis.stop();
    qv.showModal();
    document.documentElement.classList.add("qv-open");
    if (state.reduced) return;
    const src = cards.find(c => c.dataset.id === id)?.querySelector(".card-media img"), dst = $("#qvImgs img.on");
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
    }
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
  function reveal(sel, trig, opts = {}) {
    gsap.from(sel, Object.assign({
      y: 44,
      opacity: 0,
      stagger: .07,
      duration: CONFIG.dur.l,
      scrollTrigger: {
        trigger: trig,
        start: "top 85%"
      }
    }, opts));
  }
  function intro() {
    document.body.classList.add("ready");
    apply(false);
    if (state.reduced || STILL) return;
    gsap.fromTo(".sc-title span", {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".sc-copy .eyebrow", ".sc-lede", ".sc-copy .cta-row", ".sc-readout", ".sc-figs > div", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
    reveal([ ".fd-head > *", ".fd-controls > *" ], "#finder");
    gsap.from("#fdDots .dot", {
      opacity: 0,
      scale: 0,
      transformOrigin: "center",
      stagger: .06,
      duration: .8,
      scrollTrigger: {
        trigger: "#fdSvg",
        start: "top 80%"
      }
    });
    reveal(cards, grid, {
      y: 50,
      stagger: .04
    });
    reveal([ ".rt-head > *", "#rtTabs", ".rt-body" ], "#rotors");
    reveal(".ap-list li", ".ap-list", {
      stagger: .05
    });
    reveal(".guide-list details", ".guide-list");
    reveal(".om", ".om-list", {
      y: 20,
      stagger: .03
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