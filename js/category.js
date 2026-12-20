(() => {
  const DATA = window.CATEGORY;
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
        halo: 3e4,
        dpr: 2,
        bloom: true,
        streak: 0
      },
      medium: {
        dust: 3e3,
        halo: 16e3,
        dpr: 2,
        bloom: true,
        streak: 0
      },
      low: {
        dust: 1500,
        halo: 9e3,
        dpr: 2,
        bloom: false,
        streak: 0
      }
    }
  };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [ ...r.querySelectorAll(s) ];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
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
  const subName = id => (DATA.subs.find(s => s.id === id) || {}).name || id;
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    filter: "all",
    q: "",
    sort: "featured",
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
    state.compare = JSON.parse(localStorage.getItem("afro-compare") || "[]").filter(id => DATA.products.some(p => p.id === id));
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
    canvas.style.touchAction = "pan-y";
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    const tierName = pickTier(renderer.getContext()), tier = CONFIG.tiers[tierName];
    THREE.ColorManagement.enabled = false;
    renderer.setClearColor(460812, 1);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(innerWidth, innerHeight, false);
    renderer.toneMapping = THREE.NoToneMapping;
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(isMobile() ? 52 : hfov(32), innerWidth / innerHeight, .1, 100), clock = new THREE.Clock;
    fitView(camera, ".ct-copy");
    camera.position.set(0, 1.5, 8.6);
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
    const table = new THREE.Group;
    scene.add(table);
    const RAD = 3.2;
    const N = tier.halo, hg = new THREE.BufferGeometry, hA = new Float32Array(N), hR = new Float32Array(N), hRand = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      hA[i] = R() * TAU;
      hRand[i] = R();
      hR[i] = R() < .55 ? RAD + (R() - .5) * .18 : Math.sqrt(R()) * RAD * .96;
    }
    hg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    hg.setAttribute("aA", new THREE.BufferAttribute(hA, 1));
    hg.setAttribute("aR", new THREE.BufferAttribute(hR, 1));
    hg.setAttribute("aRand", new THREE.BufferAttribute(hRand, 1));
    const hU = {
      uTime: uTime,
      uPR: uPR,
      uRot: {
        value: 0
      },
      uOpacity: {
        value: 1
      },
      uFocus: uFocus
    };
    const halo = new THREE.Points(hg, new THREE.ShaderMaterial({
      uniforms: hU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uPR, uRot, uFocus; attribute float aA, aR, aRand; varying vec3 vC; varying float vA;\n      vec3 pal(float t){ vec3 b=vec3(0.0,0.178,0.497), p=vec3(0.107,0.03,0.351), r=vec3(0.863,0.027,0.041); t=fract(t); return t<0.5?mix(b,p,t*2.0):mix(p,r,(t-0.5)*2.0); }\n      void main(){ bool rim = aR > ${(RAD * .9).toFixed(2)}; float a = aA + uRot * (rim ? 1.0 : 0.4) + (rim ? 0.0 : uTime * 0.02);\n        vec3 p = vec3(cos(a) * aR, -0.62 + (rim ? sin(a * 5.0 + uTime) * 0.015 : 0.0), sin(a) * aR);\n        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;\n        float coc = clamp(abs(-mv.z - uFocus) / uFocus * 1.3, 0.0, 1.0);\n        gl_PointSize = min((rim ? 1.7 : 1.1) * (0.6 + aRand) * (1.0 + coc * 3.0) * uPR * (7.0 / -mv.z), 40.0);\n        vC = pal(aA / 6.2831) * (rim ? 1.3 : 0.45); vA = (rim ? 1.0 : 0.35) * (0.4 + 0.6 * aRand) / (1.0 + coc * coc * 8.0); }`,
      fragmentShader: `uniform float uOpacity; varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if(d > 0.5) discard; float s = smoothstep(0.5, 0.0, d);\n      gl_FragColor = vec4(vC * (1.3 + s * 2.0), s * s * vA * uOpacity);\n      #include <colorspace_fragment>\n    }`
    }));
    halo.frustumCulled = false;
    table.add(halo);
    const sV = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }";
    const sF = refl => `uniform sampler2D uMap; uniform float uOpacity, uBright; varying vec2 vUv;\n    void main(){ vec2 uv = ${refl ? "vec2(vUv.x, 1.0 - vUv.y)" : "vUv"}; vec4 c = texture2D(uMap, uv);\n      float a = c.a * uOpacity ${refl ? "* 0.18 * smoothstep(0.55, 1.0, vUv.y)" : ""}; if(a < 0.01) discard;\n      gl_FragColor = vec4(c.rgb * uBright, a);\n      #include <colorspace_fragment>\n    }`;
    const items = await Promise.all(DATA.products.map((p, i) => loadImg(p.file).then(img => {
      const tex = new THREE.Texture(img);
      tex.colorSpace = THREE.NoColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      const asp = img.width / img.height, h = asp > 1.25 ? 1 / asp * 1.25 : 1, w = h * asp;
      const u = {
        uMap: {
          value: tex
        },
        uOpacity: {
          value: 1
        },
        uBright: {
          value: 1
        }
      };
      const g = new THREE.Group, geo = new THREE.PlaneGeometry(w, h);
      const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({
        uniforms: u,
        vertexShader: sV,
        fragmentShader: sF(false),
        transparent: true,
        depthWrite: false
      }));
      const r = new THREE.Mesh(geo, new THREE.ShaderMaterial({
        uniforms: u,
        vertexShader: sV,
        fragmentShader: sF(true),
        transparent: true,
        depthWrite: false
      }));
      m.position.y = h / 2 - .6;
      r.position.y = -h / 2 - .64;
      g.add(m, r);
      g.userData = {
        i: i,
        u: u,
        m: m,
        h: h,
        p: p,
        hover: 0
      };
      table.add(g);
      return g;
    }).catch(() => null))).then(a => a.filter(Boolean));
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
          value: .9
        },
        uGrain: {
          value: .035
        },
        uStreak: {
          value: 1.1
        },
        uPulse: {
          value: 0
        }
      },
      vertexShader: sV,
      fragmentShader: gf
    });
    composer.addPass(grade);
    let rot = 0, vel = .12, drag = null, hovered = null;
    const ray = new THREE.Raycaster, ndc = new THREE.Vector2;
    canvas.addEventListener("pointerdown", e => {
      drag = {
        x: e.clientX,
        t: performance.now(),
        moved: 0
      };
    });
    addEventListener("pointermove", e => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      drag.x = e.clientX;
      drag.moved += Math.abs(dx);
      rot += dx * .006;
      vel = dx * .35;
    });
    addEventListener("pointerup", e => {
      if (drag && drag.moved < 6 && hovered) pick(hovered.userData.p);
      drag = null;
    });
    let lastScroll = scrollY;
    addEventListener("scroll", () => {
      const d = scrollY - lastScroll;
      lastScroll = scrollY;
      if (state.hero < 1) rot += d * .0016;
    }, {
      passive: true
    });
    let running = true;
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      clock.getDelta();
    });
    const label = {
      sub: $("#orbitSub"),
      name: $("#orbitName")
    };
    let lastFront = -1;
    const v = new THREE.Vector3;
    function frame() {
      if (!running) return;
      const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
      uTime.value = t;
      const k = state.reduced || STILL ? 20 : 4;
      if (!drag) {
        vel = damp(vel, state.reduced ? 0 : .12, 1.5, dt);
        rot += vel * dt;
      }
      hU.uRot.value = rot;
      const mob = isMobile();
      table.position.x = damp(table.position.x, mob ? 0 : 2.75, k, dt);
      table.position.y = damp(table.position.y, (mob ? 1.05 : -.15) + state.hero * 1.2, k, dt);
      table.scale.setScalar(damp(table.scale.x, mob ? .66 : .6, k, dt));
      table.rotation.x = damp(table.rotation.x, state.mouse.ny * .05, 3, dt);
      const fade = 1 - state.hero;
      hU.uOpacity.value = fade * .9 + .1;
      hovered = null;
      if (!coarse && state.hero < .6) {
        ndc.set(state.mouse.nx, -state.mouse.ny);
        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(items.map(g => g.userData.m), false).sort((a, b) => a.distance - b.distance)[0];
        if (hit) hovered = hit.object.parent;
      }
      canvas.style.cursor = hovered ? "pointer" : drag ? "grabbing" : "grab";
      let front = null, fz = -1e9;
      items.forEach((g, n) => {
        const ud = g.userData, a = n / items.length * TAU + rot;
        g.position.set(Math.sin(a) * RAD, Math.sin(t * .8 + n) * .03, Math.cos(a) * RAD);
        g.quaternion.copy(camera.quaternion);
        const depth = Math.cos(a);
        ud.hover = damp(ud.hover, g === hovered ? 1 : 0, 6, dt);
        g.scale.setScalar(.72 + .38 * (depth * .5 + .5) + ud.hover * .12);
        ud.u.uOpacity.value = (.22 + .78 * Math.pow(depth * .5 + .5, 1.6)) * fade;
        ud.u.uBright.value = .78 + .22 * (depth * .5 + .5) + ud.hover * .06;
        g.renderOrder = Math.round((depth + 1) * 100);
        if (depth > fz) {
          fz = depth;
          front = g;
        }
      });
      const show = hovered || front;
      if (show && show.userData.i !== lastFront) {
        lastFront = show.userData.i;
        const p = show.userData.p;
        label.sub.textContent = subName(p.sub);
        label.name.textContent = p.name + (p.variant ? ` · ${p.variant}` : "");
      }
      camera.position.x = damp(camera.position.x, state.mouse.nx * .3, 3, dt);
      camera.position.y = damp(camera.position.y, 1.5 - state.mouse.ny * .15, 3, dt);
      camera.lookAt(mob ? 0 : 1.15, -.2 + state.hero * .6, 0);
      uFocus.value = camera.position.distanceTo(table.position) * (mob ? 1 : .95);
      grade.uniforms.uTime.value = t;
      composer.render();
    }
    addEventListener("resize", () => {
      camera.aspect = innerWidth / innerHeight;
      camera.fov = isMobile() ? 52 : hfov(32);
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
      composer.setSize(innerWidth, innerHeight);
      grade.uniforms.uRes.value.set(innerWidth, innerHeight);
    });
    addEventListener("pagehide", () => {
      dg.dispose();
      hg.dispose();
      renderer.dispose();
    });
    GL = {
      frame: frame,
      pulse: () => !state.reduced && gsap.fromTo(grade.uniforms.uPulse, {
        value: .45
      }, {
        value: 0,
        duration: .8
      })
    };
    return GL;
  }
  const grid = $("#grid");
  function cardHTML(p) {
    const checked = state.compare.includes(p.id) ? "checked" : "";
    return `<article class="card" data-id="${p.id}" data-sub="${p.sub}" data-cursor>\n    <label class="cmp"><input type="checkbox" ${checked} data-compare="${p.id}" aria-label="Compare ${p.name}">Compare</label>\n    <div class="card-media" data-qv="${p.id}"><img src="${p.file}" alt="${p.name}${p.variant ? ", " + p.variant : ""}" loading="lazy" decoding="async"></div>\n    <div class="card-body">\n      <span class="mono">${subName(p.sub)}</span>\n      <h3><button class="card-name" type="button" data-qv="${p.id}">${p.name}</button>${p.variant ? `<small>${p.variant}</small>` : ""}</h3>\n      <dl class="specs">${p.specs.slice(0, 3).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>\n      <div class="card-actions">\n        <button class="btn btn-light" type="button" data-quote data-product="${p.name}${p.variant ? " (" + p.variant + ")" : ""}">Get quote</button>\n        <button class="btn btn-ghost" type="button" data-qv="${p.id}">Quick view</button>\n      </div>\n    </div></article>`;
  }
  grid.innerHTML = DATA.products.map(cardHTML).join("");
  const cards = $$(".card", grid);
  const counts = Object.fromEntries(DATA.subs.map(s => [ s.id, DATA.products.filter(p => p.sub === s.id).length ]));
  $("#filters").innerHTML = [ `<button class="chip" role="tab" data-f="all" aria-selected="true">All<span>${DATA.products.length}</span></button>` ].concat(DATA.subs.map(s => `<button class="chip" role="tab" data-f="${s.id}" aria-selected="false">${s.name}<span>${counts[s.id]}</span></button>`)).join("");
  $("#ranges").innerHTML = DATA.subs.map((s, i) => {
    const p = DATA.products.find(x => x.sub === s.id);
    return `<button class="range" type="button" data-f="${s.id}" aria-pressed="false" data-cursor><div><span class="mono">${String(i + 1).padStart(2, "0")} · ${counts[s.id]} models</span><h3>${s.name}</h3></div><img src="${p.file}" alt="" loading="lazy"></button>`;
  }).join("");
  $("#figProducts").textContent = DATA.products.length;
  $("#figRanges").textContent = DATA.subs.length;
  function apply(animate = true) {
    const q = state.q.trim().toLowerCase();
    const list = DATA.products.filter(p => (state.filter === "all" || p.sub === state.filter) && (!q || (p.name + " " + p.variant + " " + subName(p.sub) + " " + p.specs.flat().join(" ")).toLowerCase().includes(q)));
    if (state.sort === "az") list.sort((a, b) => a.name.localeCompare(b.name)); else if (state.sort === "za") list.sort((a, b) => b.name.localeCompare(a.name)); else list.sort((a, b) => a.order - b.order);
    const fs = animate && !state.reduced ? Flip.getState(cards) : null;
    const ids = new Set(list.map(p => p.id));
    cards.forEach(c => c.hidden = !ids.has(c.dataset.id));
    list.forEach(p => grid.appendChild(cards.find(c => c.dataset.id === p.id)));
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
    $("#count").textContent = `Showing ${list.length} of ${DATA.products.length}` + (state.filter !== "all" ? ` · ${subName(state.filter)}` : "");
    $("#empty").hidden = list.length > 0;
    $$(".chip").forEach(b => b.setAttribute("aria-selected", b.dataset.f === state.filter));
    $$(".range").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === state.filter));
    ScrollTrigger.refresh();
  }
  function setFilter(f, scroll) {
    state.filter = f;
    apply();
    GL && GL.pulse();
    if (scroll) lenis ? lenis.scrollTo("#catalogue", {
      offset: -90
    }) : $("#catalogue").scrollIntoView({
      behavior: "smooth"
    });
  }
  $("#filters").addEventListener("click", e => {
    const b = e.target.closest(".chip");
    if (b) setFilter(b.dataset.f);
  });
  $("#ranges").addEventListener("click", e => {
    const b = e.target.closest(".range");
    if (b) setFilter(state.filter === b.dataset.f ? "all" : b.dataset.f, true);
  });
  {
    const q0 = new URLSearchParams(location.search).get("q");
    if (q0 && !CONFIG.tiers[q0]) {
      state.q = q0;
      $("#q").value = q0;
    }
  }
  let qt;
  $("#q").addEventListener("input", e => {
    clearTimeout(qt);
    qt = setTimeout(() => {
      state.q = e.target.value;
      apply();
    }, 160);
  });
  $("#sort").addEventListener("change", e => {
    state.sort = e.target.value;
    apply();
  });
  $("#clearSearch").addEventListener("click", () => {
    $("#q").value = "";
    state.q = "";
    apply();
  });
  function pick(p) {
    state.q = "";
    $("#q").value = "";
    setFilter("all");
    const c = cards.find(x => x.dataset.id === p.id);
    setTimeout(() => {
      lenis ? lenis.scrollTo(c, {
        offset: -150
      }) : c.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
      gsap.fromTo(c, {
        boxShadow: "0 0 0 1px rgba(255,255,255,.9), 0 0 60px -10px rgba(125,79,214,.9)"
      }, {
        boxShadow: "0 0 0 0px rgba(255,255,255,0), 0 0 0 0 rgba(0,0,0,0)",
        duration: 2.4,
        delay: .9
      });
    }, 80);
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
      const p = DATA.products.find(x => x.id === id);
      return `<img src="${p.file}" alt="${p.name}" title="${p.name}">`;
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
  const DET = window.LAB_DETAILS || {};
  const qv = $("#qv"), qvImgs = $("#qvImgs");
  let qvList = [], qvI = 0, qvPhoto = 0, qvTab = "specs";
  const visibleList = () => cards.filter(c => !c.hidden).map(c => DATA.products.find(p => p.id === c.dataset.id));
  const esc = t => String(t).replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  }[c]));
  function qvFill(p, dir = 0) {
    const d = DET[p.id] || {}, specs = d.specs || p.specs, imgs = d.images && d.images.length ? d.images : [ p.file ];
    $("#qvSub").textContent = subName(p.sub);
    $("#qvName").textContent = p.name;
    $("#qvModel").textContent = d.model ? "Model " + d.model : "";
    const app = (d.application || "").split(/(?<=\.)\s/)[0];
    $("#qvApp").textContent = app;
    $("#qvApp").hidden = !app;
    $("#qvFigs").innerHTML = specs.filter(([, v]) => v.length < 22).slice(0, 4).map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
    const tabs = [ [ "specs", `Specifications · ${specs.length}` ] ];
    if (d.features && d.features.length) tabs.push([ "features", `Features · ${d.features.length}` ]);
    if (d.tables && d.tables.length) tabs.push([ "tables", "Rotors & options" ]);
    if (!tabs.some(t => t[0] === qvTab)) qvTab = "specs";
    $("#qvTabs").innerHTML = tabs.map(([id, t]) => `<button type="button" role="tab" data-tab="${id}" aria-selected="${id === qvTab}">${t}</button>`).join("");
    const panel = () => qvTab === "features" ? `<ol class="qv-feat">${d.features.map(f => `<li>${esc(f)}</li>`).join("")}</ol>` : qvTab === "tables" ? d.tables.map(t => `<div class="qv-tbl"><table><thead><tr>${t[0].map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${t.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`).join("") : `<dl class="qv-specs">${specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
    $("#qvPanel").innerHTML = panel();
    qvFill.panel = panel;
    qvImgs.innerHTML = imgs.map((f, i) => `<img src="${f}" alt="${i ? "" : esc(p.name)}" class="${i === 0 ? "on" : ""}" draggable="false">`).join("");
    qvPhoto = 0;
    $("#qvThumbs").innerHTML = imgs.length > 1 ? imgs.map((f, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-ph="${i}" aria-label="Photo ${i + 1}"><img src="${f}" alt=""></button>`).join("") : "";
    $("#qvIdx").textContent = `${String(qvI + 1).padStart(2, "0")} / ${String(qvList.length).padStart(2, "0")}`;
    $("#qvCmp").checked = state.compare.includes(p.id);
    $("#qvCmp").dataset.id = p.id;
    $("#qvFull").hidden = p.href === "#" || !p.href;
    $("#qvFull").href = p.href || "#";
    $("#qvFull").textContent = /subcategory/.test(p.href || "") ? "All high-speed models" : "Full product page";
    $("#qvQuote").dataset.product = p.name;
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
    qvList = visibleList();
    qvI = Math.max(0, qvList.findIndex(p => p.id === id));
    const p = qvList[qvI] || DATA.products.find(x => x.id === id);
    qvFill(p);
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
      if (b.width) gsap.fromTo(dst, {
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
    if (localStorage.getItem("afro-view") === "list") $('[data-view="list"]').click();
  } catch {}
  {
    const tr = $("#mqTrack");
    const words = DATA.subs.map(s => s.name).concat([ "Request a quote" ]);
    const one = words.map(w => `<span><i></i>${w}</span>`).join("");
    tr.innerHTML = one + one + one;
    let x = 0, v = 1, last = scrollY;
    gsap.ticker.add(() => {
      const d = scrollY - last;
      last = scrollY;
      v += ((1 + Math.min(20, Math.abs(d)) * .5) * (d < 0 ? -1 : 1) - v) * .08;
      if (state.reduced) return;
      x -= v;
      const w = tr.scrollWidth / 3;
      if (x < -w) x += w;
      if (x > 0) x -= w;
      tr.style.transform = `translate3d(${x}px,0,0)`;
    });
  }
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
  document.addEventListener("pointerover", e => cur.classList.toggle("hover", !!e.target.closest("a,button,[data-cursor],label")));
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
  ScrollTrigger.create({
    trigger: "#hero",
    start: "top top",
    end: "bottom top",
    onUpdate: s => state.hero = s.progress
  });
  function intro() {
    document.body.classList.add("ready");
    apply(false);
    if (state.reduced) return;
    gsap.fromTo(".ct-title span", {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".ct-copy .eyebrow", ".ct-lede", ".ct-figs > div", ".ct-copy .cta-row", ".orbit-ui", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from(".range", {
      y: 40,
      opacity: 0,
      stagger: .07,
      duration: CONFIG.dur.l,
      scrollTrigger: {
        trigger: "#ranges",
        start: "top 90%"
      }
    });
    gsap.from(cards, {
      y: 50,
      opacity: 0,
      stagger: .04,
      duration: CONFIG.dur.l,
      scrollTrigger: {
        trigger: grid,
        start: "top 88%"
      }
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