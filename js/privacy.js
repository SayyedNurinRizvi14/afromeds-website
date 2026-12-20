(() => {
  const CONFIG = {
    ease: "0.22,1,0.36,1",
    dur: {
      s: .6,
      m: .9,
      l: 1.4
    }
  };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [ ...r.querySelectorAll(s) ];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const isMobile = () => matchMedia("(max-width: 760px)").matches || innerWidth / innerHeight <= .8;
  const coarse = matchMedia("(pointer: coarse)").matches;
  const STILL = new URLSearchParams(location.search).has("still");
  const AC = window.AFRO_CONTACT || {};
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    mouse: {
      nx: 0,
      ny: 0
    },
    route: 1,
    pinned: false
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
  const goTo = el => {
    if (!el) return;
    const off = isMobile() ? -140 : -100;
    lenis ? lenis.scrollTo(el, {
      offset: off,
      duration: 1.4
    }) : window.scrollTo({
      top: el.getBoundingClientRect().top + scrollY + off,
      behavior: "smooth"
    });
  };
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#s-"], a[href="#policy"]');
    if (!a) return;
    e.preventDefault();
    goTo($(a.getAttribute("href")));
    history.replaceState(null, "", a.getAttribute("href"));
  });
  $("#pvPrint").addEventListener("click", () => {
    try {
      window.print();
    } catch {}
  });
  const secs = $$(".pv-sec"), toc = $$("#pvToc a"), read = $("#pvRead"), tocOl = $("#pvToc");
  let cur = "";
  function onScroll() {
    let k = "";
    secs.forEach(s => {
      if (s.getBoundingClientRect().top < innerHeight * .4) k = s.dataset.sec;
    });
    if (k !== cur) {
      cur = k;
      toc.forEach(a => a.classList.toggle("on", a.dataset.sec === k));
      const a = toc.find(x => x.dataset.sec === k);
      if (a && isMobile()) tocOl.scrollTo({
        left: a.parentElement.offsetLeft - 16,
        behavior: "smooth"
      });
    }
    const doc = $(".pv-doc").getBoundingClientRect();
    read.style.transform = `scaleX(${clamp((innerHeight * .4 - doc.top) / Math.max(1, doc.height - innerHeight * .4)).toFixed(4)})`;
  }
  addEventListener("scroll", onScroll, {
    passive: true
  });
  const cards = $$(".pv-card"), nodes = $$(".pv-node");
  const setRoute = (r, pin) => {
    state.route = r;
    if (pin !== undefined) state.pinned = pin;
    cards.forEach((c, i) => c.classList.toggle("on", i === r));
    GL && GL.route(r);
  };
  cards.forEach((c, i) => {
    c.addEventListener("pointerenter", () => setRoute(i, true));
    c.addEventListener("pointerleave", () => {
      state.pinned = false;
    });
    c.addEventListener("click", () => {
      setRoute(i, true);
      if (coarse) setTimeout(() => {
        state.pinned = false;
      }, 6e3);
    });
  });
  let cyc = 0;
  setInterval(() => {
    if (state.pinned || state.reduced || document.hidden) return;
    cyc = (state.route + 1) % 4;
    setRoute(cyc);
  }, 4200);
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
    a.href = `https://wa.me/${AC.whatsapp}`;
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
  let GL = null;
  function initGL() {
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
    renderer.setClearColor(526863, 1);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(innerWidth, innerHeight, false);
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 100), clock = new THREE.Clock;
    camera.position.set(0, 0, 12);
    const uPR = {
      value: renderer.getPixelRatio()
    };
    const world = new THREE.Group, map = new THREE.Group;
    scene.add(world);
    world.add(map);
    map.rotation.x = .7;
    const ICE = new THREE.Color(10275327), WA = new THREE.Color(6221984), WHITE = new THREE.Color(16777215);
    const P = [ new THREE.Vector3(-2.7, 0, 0), new THREE.Vector3(0, 0, 1.25), new THREE.Vector3(0, 0, -1.25), new THREE.Vector3(2.7, 0, 0), new THREE.Vector3(0, -.05, 0) ];
    const ringGeo = (r, dashed) => {
      const M = 96, p = [];
      for (let i = 0; i < M; i++) {
        if (dashed && i % 4 > 1) continue;
        const a = i / M * Math.PI * 2, b = (i + 1) / M * Math.PI * 2;
        p.push(Math.cos(a) * r, 0, Math.sin(a) * r, Math.cos(b) * r, 0, Math.sin(b) * r);
      }
      const g = new THREE.BufferGeometry;
      g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
      return g;
    };
    const rings = P.map((p, i) => {
      const m = new THREE.LineSegments(ringGeo(i === 4 ? .62 : .32, i === 4), new THREE.LineBasicMaterial({
        color: i === 1 ? WA : ICE,
        transparent: true,
        opacity: i === 4 ? .35 : .8,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      }));
      m.position.copy(p);
      map.add(m);
      return m;
    });
    {
      const g = new THREE.BufferGeometry;
      g.setAttribute("position", new THREE.Float32BufferAttribute([ -.3, 0, -.3, .3, 0, .3, -.3, 0, .3, .3, 0, -.3 ], 3));
      const x = new THREE.LineSegments(g, new THREE.LineBasicMaterial({
        color: 9344419,
        transparent: true,
        opacity: .5,
        depthWrite: false
      }));
      x.position.copy(P[4]);
      map.add(x);
      rings.push(x);
    }
    const cg = new THREE.BufferGeometry;
    cg.setAttribute("position", new THREE.Float32BufferAttribute(P.slice(0, 4).flatMap(v => [ v.x, v.y, v.z ]), 3));
    cg.setAttribute("aC", new THREE.Float32BufferAttribute([ ICE, WA, ICE, WHITE ].flatMap(c => [ c.r, c.g, c.b ]), 3));
    cg.setAttribute("aHot", new THREE.Float32BufferAttribute([ 0, 0, 0, 0 ], 1));
    const pointMat = vs => new THREE.ShaderMaterial({
      uniforms: {
        uPR: uPR
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: vs,
      fragmentShader: `varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; float core = smoothstep(.16, 0., d), g = pow(smoothstep(.5, 0., d), 2.); vec3 c = vC * g * 1.4 + vec3(1.) * core * .8; float a = (g + core) * vA; gl_FragColor = vec4(c * a, a);\n      #include <colorspace_fragment>\n    }`
    });
    const cores = new THREE.Points(cg, pointMat(`uniform float uPR; attribute vec3 aC; attribute float aHot; varying vec3 vC; varying float vA; void main(){ vC = aC; vA = .75 + aHot * .5; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = (34. + aHot * 26.) * uPR * (12. / -mv.z); }`));
    cores.frustumCulled = false;
    map.add(cores);
    const roads = [ [ P[0], new THREE.Vector3(-1.4, .5, 1.3), P[1], new THREE.Vector3(1.4, .5, 1.3), P[3] ], [ P[0], new THREE.Vector3(-1.4, .5, -1.3), P[2], new THREE.Vector3(1.4, .5, -1.3), P[3] ] ];
    const along = (r, u, out) => {
      const seg = u < .5 ? 0 : 1, t = seg ? (u - .5) * 2 : u * 2, a = r[seg * 2], c = r[seg * 2 + 1], b = r[seg * 2 + 2], s = 1 - t;
      return out.set(s * s * a.x + 2 * s * t * c.x + t * t * b.x, s * s * a.y + 2 * s * t * c.y + t * t * b.y, s * s * a.z + 2 * s * t * c.z + t * t * b.z);
    };
    const v = new THREE.Vector3;
    const roadLines = roads.map((r, k) => {
      const p = [];
      for (let i = 0; i <= 120; i++) {
        along(r, i / 120, v);
        p.push(v.x, v.y, v.z);
      }
      const g = new THREE.BufferGeometry;
      g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
      const l = new THREE.Line(g, new THREE.LineBasicMaterial({
        color: k === 0 ? WA : ICE,
        transparent: true,
        opacity: .28,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      }));
      map.add(l);
      return l;
    });
    const M = 64, fg = new THREE.BufferGeometry, fp = new Float32Array(M * 2 * 3), fc = new Float32Array(M * 2 * 3), fa = new Float32Array(M * 2), fu = new Float32Array(M * 2);
    for (let i = 0; i < M * 2; i++) {
      fu[i] = i % M / M + Math.random() * .01;
      const c = i < M ? WA : ICE;
      fc.set([ c.r, c.g, c.b ], i * 3);
    }
    fg.setAttribute("position", new THREE.BufferAttribute(fp, 3));
    fg.setAttribute("aC", new THREE.BufferAttribute(fc, 3));
    fg.setAttribute("aA", new THREE.BufferAttribute(fa, 1));
    const flow = new THREE.Points(fg, pointMat(`uniform float uPR; attribute vec3 aC; attribute float aA; varying vec3 vC; varying float vA; void main(){ vC = aC; vA = aA; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = (7. + aA * 9.) * uPR * (12. / -mv.z); }`));
    flow.frustumCulled = false;
    map.add(flow);
    const shield = new THREE.Mesh(new THREE.IcosahedronGeometry(.62, 3), new THREE.ShaderMaterial({
      uniforms: {
        uOp: {
          value: 0
        },
        uT: {
          value: 0
        }
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: "varying vec3 vN, vV; void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
      fragmentShader: `uniform float uOp, uT; varying vec3 vN, vV; void main(){ float fr = pow(1. - abs(dot(vN, vV)), 2.5); float a = fr * uOp * (.8 + .2 * sin(uT * 3.)); gl_FragColor = vec4(vec3(.6, .82, 1.) * a, a);\n      #include <colorspace_fragment>\n    }`
    }));
    shield.position.copy(P[0]);
    map.add(shield);
    let composer = null;
    const hi = !coarse && !/swiftshader|llvmpipe/i.test((() => {
      try {
        const gl = renderer.getContext(), d = gl.getExtension("WEBGL_debug_renderer_info");
        return d ? gl.getParameter(d.UNMASKED_RENDERER_WEBGL) : "";
      } catch {
        return "";
      }
    })());
    if (hi) {
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .7, .5, .1));
      if (OutputPass) composer.addPass(new OutputPass);
    }
    const halfH = () => Math.tan(camera.fov * Math.PI / 360) * camera.position.z, halfW = () => halfH() * camera.aspect;
    const box = $("#pvMap");
    const place = () => {
      const r = box.getBoundingClientRect(), W = innerWidth, H = innerHeight, wpp = halfH() * 2 / H;
      return {
        x: ((r.left + r.width / 2) / W * 2 - 1) * halfW(),
        y: (1 - (r.top + r.height / 2) / H * 2) * halfH(),
        s: Math.min(r.width * .92 * wpp / 6.6, r.height * .92 * wpp / 3.6)
      };
    };
    let cur = null, route = 1;
    const T = {
      speed: [ 1, 1 ],
      vis: [ 1, 1 ],
      dir: 1,
      hot: [ 0, 0, 0, 0, 0 ],
      shield: 0,
      server: 0
    };
    const K = {
      speed: [ .5, .5 ],
      vis: [ 1, 1 ],
      dir: 1,
      hot: [ 0, 0, 0, 0, 0 ],
      shield: 0,
      server: 0
    };
    const api = {
      route(r) {
        route = r;
        K.dir = r === 3 ? -1 : 1;
        K.speed = r === 1 ? [ 1.1, 1.1 ] : [ .45, .45 ];
        K.vis = r === 0 ? [ .35, .35 ] : [ 1, 1 ];
        K.hot = r === 0 ? [ 0, 0, 0, 0, 1 ] : r === 1 ? [ 0, 1, 1, 0, 0 ] : r === 2 ? [ 1, 0, 0, 0, 0 ] : [ 1, 0, 0, 1, 0 ];
        K.shield = r === 2 ? 1 : 0;
        K.server = r === 0 ? 1 : 0;
      }
    };
    api.route(1);
    const proj = p => {
      v.copy(p);
      map.localToWorld(v);
      v.project(camera);
      return [ (v.x * .5 + .5) * innerWidth, (-v.y * .5 + .5) * innerHeight ];
    };
    const LBL = [ P[0], P[1], P[2], P[3], P[4] ].map((p, i) => p.clone().add(i === 1 ? new THREE.Vector3(0, -.15, .6) : i === 2 ? new THREE.Vector3(0, .1, -.62) : i === 4 ? new THREE.Vector3(0, 0, -.05) : new THREE.Vector3(0, .1, i === 0 ? -.7 : -.7)));
    let t = 0;
    api.frame = () => {
      const dt = Math.min(.05, clock.getDelta());
      if (!state.reduced) t += dt;
      const tg = place();
      if (!cur) cur = {
        ...tg
      };
      const k = 1 - Math.exp(-8 * dt);
      for (const key in tg) cur[key] = lerp(cur[key], tg[key], k);
      world.position.set(cur.x, cur.y, 0);
      world.scale.setScalar(cur.s);
      map.rotation.y = state.reduced ? 0 : Math.sin(t * .2) * .12 + state.mouse.nx * .1;
      map.rotation.x = .7 + state.mouse.ny * .05;
      const e = 1 - Math.exp(-4 * dt);
      for (let i = 0; i < 2; i++) {
        T.speed[i] = lerp(T.speed[i], K.speed[i], e);
        T.vis[i] = lerp(T.vis[i], K.vis[i], e);
      }
      T.dir = lerp(T.dir, K.dir, e);
      for (let i = 0; i < 5; i++) T.hot[i] = lerp(T.hot[i], K.hot[i], e);
      T.shield = lerp(T.shield, K.shield, e);
      T.server = lerp(T.server, K.server, e);
      for (let i = 0; i < M * 2; i++) {
        const r = i < M ? 0 : 1;
        if (!state.reduced) fu[i] = ((fu[i] + dt * .12 * T.speed[r] * (T.dir >= 0 ? 1 : -1)) % 1 + 1) % 1;
        along(roads[r], fu[i], v);
        fp[i * 3] = v.x;
        fp[i * 3 + 1] = v.y + Math.sin(t * 3 + i) * .015;
        fp[i * 3 + 2] = v.z;
        const head = i % M % 8 === 0 ? 1 : .35;
        fa[i] = T.vis[r] * head * Math.sin(Math.PI * fu[i]) ** .3;
      }
      fg.attributes.position.needsUpdate = true;
      fg.attributes.aA.needsUpdate = true;
      const hot = cg.attributes.aHot.array;
      for (let i = 0; i < 4; i++) hot[i] = T.hot[i];
      cg.attributes.aHot.needsUpdate = true;
      rings.forEach((rg, i) => {
        const h = i < 5 ? T.hot[i] : T.server;
        rg.material.opacity = i >= 4 ? .3 + T.server * .6 : .45 + h * .5;
        rg.scale.setScalar(1 + h * .25 + (i < 4 ? Math.sin(t * 2 + i) * .03 : 0));
      });
      roadLines.forEach((l, r) => l.material.opacity = .14 + .2 * T.vis[r]);
      shield.material.uniforms.uOp.value = T.shield * .9;
      shield.material.uniforms.uT.value = t;
      shield.scale.setScalar(.9 + T.shield * .2);
      const inView = box.getBoundingClientRect().bottom > 90;
      nodes.forEach((n, i) => {
        const [x, y] = proj(LBL[i]);
        n.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
        n.classList.toggle("on", inView && !!GL);
        n.classList.toggle("hot", (i < 5 ? T.hot[i] : 0) > .5);
      });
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
  nodes.forEach(n => document.body.appendChild(n));
  function intro() {
    document.body.classList.add("ready");
    if (state.reduced || STILL) return;
    gsap.fromTo(".pv-title span", {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".pv-copy .eyebrow", ".pv-lede", ".pv-copy .cta-row", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .06,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from(".pv-card", {
      y: 40,
      autoAlpha: 0,
      stagger: .08,
      duration: 1.1,
      delay: .8,
      immediateRender: false
    });
    $$(".pv-sec").forEach(s => gsap.from(s, {
      y: 30,
      autoAlpha: 0,
      duration: 1,
      immediateRender: false,
      scrollTrigger: {
        trigger: s,
        start: "top 90%",
        once: true
      }
    }));
  }
  (async () => {
    try {
      GL = initGL();
      gsap.ticker.add(GL.frame);
      setRoute(1);
    } catch (e) {
      console.warn("WebGL unavailable → static fallback", e);
      document.documentElement.classList.add("no-webgl");
    }
    await Promise.race([ document.fonts.ready, new Promise(r => setTimeout(r, 2e3)) ]);
    onScroll();
    intro();
    ScrollTrigger.refresh();
    if (location.hash.startsWith("#s-")) setTimeout(() => goTo($(location.hash)), 900);
  })();
})();