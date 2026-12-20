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
  const PAGES = window.SM_PAGES || [];
  const HERE = "sitemap.html";
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    mouse: {
      nx: 0,
      ny: 0
    },
    hot: -1,
    match: null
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
  const hrefOf = a => (a.getAttribute("href") || "").split(/[?#]/)[0];
  const links = $$(".sm-link");
  const pageIndex = h => PAGES.findIndex(p => p.h === h || p.h === "index.html" && /^(home|index)\.html$/.test(h));
  links.forEach(a => {
    const i = pageIndex(hrefOf(a));
    a.dataset.i = i;
    if (PAGES[i] && PAGES[i].h === HERE) a.setAttribute("aria-current", "page");
  });
  const setHot = i => {
    state.hot = i;
    links.forEach(a => a.classList.toggle("hot", +a.dataset.i === i));
    $$(".sm-dist").forEach(d => d.classList.toggle("on", i >= 0 && PAGES[i] && d.dataset.dist === PAGES[i].d));
  };
  links.forEach(a => {
    a.addEventListener("pointerenter", () => setHot(+a.dataset.i));
    a.addEventListener("focus", () => setHot(+a.dataset.i));
    a.addEventListener("pointerleave", () => setHot(-1));
  });
  const input = $("#smInput"), hits = $("#smHits"), prodLinks = $$(".sm-prod");
  const norm = s => s.toLowerCase().replace(/[−–—]/g, "-");
  function find() {
    const q = norm(input.value.trim());
    let n = 0;
    const set = new Set;
    links.forEach(a => {
      const ok = !q || norm(a.textContent).includes(q);
      a.parentElement.classList.toggle("sm-hide", !ok);
      if (ok) {
        n++;
        set.add(+a.dataset.i);
      }
    });
    $$(".sm-dist").forEach(d => d.classList.toggle("sm-hide", !!q && !$$("li:not(.sm-hide)", d).length));
    let np = 0;
    prodLinks.forEach(a => {
      const ok = !q || norm(a.textContent).includes(q);
      a.parentElement.classList.toggle("sm-hide", !ok);
      if (ok) np++;
    });
    $$(".sm-cat").forEach(c => c.classList.toggle("sm-hide", !!q && !$$("li:not(.sm-hide)", c).length));
    hits.textContent = q ? `${n} pages · ${np} instruments` : "";
    state.match = q ? set : null;
    ScrollTrigger.refresh();
    lenis && lenis.resize();
  }
  let ft = 0;
  input.addEventListener("input", () => {
    clearTimeout(ft);
    ft = setTimeout(find, 90);
  });
  $("#smFind").addEventListener("submit", e => {
    e.preventDefault();
    find();
    const a = $(".sm-link:not(.sm-hide *)") || links.find(l => !l.parentElement.classList.contains("sm-hide")) || prodLinks.find(l => !l.parentElement.classList.contains("sm-hide"));
    if (a) a.click();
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
  const WINGS = {
    start: {
      name: "Start here",
      ox: -3.7,
      oz: .55,
      c: 3
    },
    products: {
      name: "Products",
      ox: .5,
      oz: .55,
      c: 4
    },
    catalogues: {
      name: "Catalogues & gallery",
      ox: -3.7,
      oz: -1.75,
      c: 3
    },
    help: {
      name: "Help, guides & legal",
      ox: .5,
      oz: -1.75,
      c: 4
    }
  };
  const RW = 1.04, RD = .72, GX = 1.14, GZ = .84, SPINE = -.6, LOBBY = {
    x: -.1,
    z: SPINE
  };
  const plan = (() => {
    const cnt = {};
    return PAGES.map(p => {
      const w = WINGS[p.d], j = cnt[p.d] = (cnt[p.d] || 0) + 1, k = j - 1;
      const x = w.ox + k % w.c * GX + RW / 2, z = w.oz + Math.floor(k / w.c) * (w.oz > 0 ? GZ : -GZ) + (w.oz > 0 ? RD / 2 : -RD / 2);
      return {
        x: x,
        z: z,
        door: z > 0 ? z - RD / 2 : z + RD / 2
      };
    });
  })();
  const tags = [];
  let GL = null;
  function labelTex(THREE, i) {
    const p = PAGES[i], c = document.createElement("canvas");
    c.width = 416;
    c.height = 288;
    const x = c.getContext("2d");
    x.fillStyle = "rgba(156,201,255,.95)";
    x.font = '500 34px "Geist Mono", monospace';
    x.fillText(String(i + 1).padStart(2, "0"), 28, 62);
    if (p.h === HERE) {
      x.fillStyle = "#5fb2ff";
      x.beginPath();
      x.arc(388, 44, 9, 0, Math.PI * 2);
      x.fill();
    }
    x.fillStyle = "#ffffff";
    x.font = "500 60px Geist, sans-serif";
    const words = p.t.split(" ");
    const lines = [];
    let line = "";
    for (const w of words) {
      const t = line ? line + " " + w : w;
      if (x.measureText(t).width > 366 && line) {
        lines.push(line);
        line = w;
      } else line = t;
    }
    lines.push(line);
    if (lines.length > 2) {
      x.font = "500 46px Geist, sans-serif";
    }
    const lh = lines.length > 2 ? 52 : 66;
    let y = 288 - 34 - (lines.length - 1) * lh;
    lines.forEach(l => {
      x.fillText(l, 28, y);
      y += lh;
    });
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.NoColorSpace;
    t.anisotropy = 8;
    return t;
  }
  async function initGL() {
    const THREE = window.AFRO3.THREE;
    THREE.ColorManagement.enabled = false;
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
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(28, innerWidth / innerHeight, .1, 100), clock = new THREE.Clock;
    camera.position.set(0, 0, 14);
    await Promise.race([ Promise.all([ document.fonts.load("500 60px Geist"), document.fonts.load('500 26px "Geist Mono"') ]), new Promise(r => setTimeout(r, 2e3)) ]);
    const world = new THREE.Group, floor = new THREE.Group;
    scene.add(world);
    world.add(floor);
    floor.rotation.x = .95;
    floor.position.x = -.55;
    const ICE = 10275327;
    {
      const p = [];
      for (let x = -4.4; x <= 5.01; x += .4) p.push(x, 0, -3.2, x, 0, 2.6);
      for (let z = -3.2; z <= 2.61; z += .4) p.push(-4.4, 0, z, 5, 0, z);
      const g = new THREE.BufferGeometry;
      g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
      floor.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({
        color: ICE,
        transparent: true,
        opacity: .05,
        depthWrite: false
      })));
    }
    {
      const g = new THREE.BufferGeometry;
      g.setAttribute("position", new THREE.Float32BufferAttribute([ -4, 0, SPINE - .2, 5, 0, SPINE - .2, -4, 0, SPINE + .2, 5, 0, SPINE + .2 ], 3));
      floor.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({
        color: ICE,
        transparent: true,
        opacity: .22,
        depthWrite: false
      })));
    }
    const lobbyG = new THREE.BufferGeometry;
    lobbyG.setAttribute("position", new THREE.Float32BufferAttribute([ LOBBY.x, .02, LOBBY.z ], 3));
    const dotMat = new THREE.ShaderMaterial({
      uniforms: {
        uPR: {
          value: renderer.getPixelRatio()
        },
        uS: {
          value: 40
        },
        uC: {
          value: new THREE.Color(16777215)
        }
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: "uniform float uPR, uS; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = uS * uPR * (14. / -mv.z); }",
      fragmentShader: "uniform vec3 uC; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; float g = pow(smoothstep(.5, 0., d), 2.), c = smoothstep(.14, 0., d); float a = g * .8 + c; gl_FragColor = vec4(uC * a, a); }"
    });
    floor.add(new THREE.Points(lobbyG, dotMat));
    const box = new THREE.BoxGeometry(RW, .1, RD), edges = new THREE.EdgesGeometry(box), top = new THREE.PlaneGeometry(RW * .96, RD * .96);
    const rooms = plan.map((r, i) => {
      const g = new THREE.Group;
      g.position.set(r.x, .05, r.z);
      floor.add(g);
      const body = new THREE.Mesh(box, new THREE.MeshBasicMaterial({
        color: 1185830,
        transparent: true,
        opacity: .92
      }));
      g.add(body);
      body.userData.i = i;
      const edge = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({
        color: ICE,
        transparent: true,
        opacity: .45,
        depthWrite: false
      }));
      g.add(edge);
      const lab = new THREE.Mesh(top, new THREE.MeshBasicMaterial({
        map: labelTex(THREE, i),
        transparent: true,
        depthWrite: false
      }));
      lab.rotation.x = -Math.PI / 2;
      lab.position.y = .056;
      g.add(lab);
      return {
        g: g,
        body: body,
        edge: edge,
        lab: lab,
        lift: 0,
        on: 1
      };
    });
    const here = PAGES.findIndex(p => p.h === HERE);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1.6, 16, 1, true), new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uT: {
          value: 0
        }
      },
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: "uniform float uT; varying vec2 vUv; void main(){ float a = (1. - vUv.y) * (.55 + .25 * sin(uT * 3. - vUv.y * 9.)); gl_FragColor = vec4(vec3(.45, .75, 1.) * a, a); }"
    }));
    if (here >= 0) {
      beam.position.set(plan[here].x, .85, plan[here].z);
      floor.add(beam);
    }
    const RN = 90, rg = new THREE.BufferGeometry, rp = new Float32Array(RN * 3), ra = new Float32Array(RN);
    rg.setAttribute("position", new THREE.BufferAttribute(rp, 3));
    rg.setAttribute("aA", new THREE.BufferAttribute(ra, 1));
    const route = new THREE.Points(rg, new THREE.ShaderMaterial({
      uniforms: {
        uPR: dotMat.uniforms.uPR
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: "uniform float uPR; attribute float aA; varying float vA; void main(){ vA = aA; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = (5. + aA * 7.) * uPR * (14. / -mv.z); }",
      fragmentShader: "varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; float g = smoothstep(.5, 0., d); float a = g * vA; gl_FragColor = vec4(vec3(.55, .82, 1.) * a, a); }"
    }));
    route.frustumCulled = false;
    floor.add(route);
    const path = r => {
      const a = [ LOBBY.x, LOBBY.z ], b = [ r.x, SPINE ], c = [ r.x, r.door ], L1 = Math.abs(b[0] - a[0]), L2 = Math.abs(c[1] - b[1]), L = L1 + L2;
      return u => {
        const d = u * L;
        return d < L1 ? [ lerp(a[0], b[0], d / L1), SPINE ] : [ r.x, lerp(SPINE, c[1], (d - L1) / Math.max(1e-4, L2)) ];
      };
    };
    let routeFn = null, routeOf = -2, routeT = 0, routeA = 0;
    Object.entries(WINGS).forEach(([k, w]) => {
      const t = document.createElement("span");
      t.className = "sm-tag w";
      t.textContent = w.name;
      document.body.appendChild(t);
      const n = PAGES.filter(p => p.d === k).length, rows = Math.ceil(n / w.c), cols = Math.min(n, w.c);
      const z = w.oz > 0 ? w.oz + (rows - 1) * GZ + RD + .28 : w.oz - (rows - 1) * GZ - RD - .28;
      tags.push({
        el: t,
        p: new THREE.Vector3(w.ox + ((cols - 1) * GX + RW) / 2, 0, z)
      });
    });
    const tip = document.createElement("span");
    tip.className = "sm-tag";
    document.body.appendChild(tip);
    const ray = new THREE.Raycaster, ndc = new THREE.Vector2, planEl = $("#smPlan");
    const pick = e => {
      ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const h = ray.intersectObjects(rooms.map(r => r.body), false);
      return h.length ? h[0].object.userData.i : -1;
    };
    planEl.addEventListener("pointermove", e => {
      const i = pick(e);
      if (i !== state.hot) setHot(i);
      planEl.style.cursor = i >= 0 ? "pointer" : "";
    });
    planEl.addEventListener("pointerleave", () => setHot(-1));
    planEl.addEventListener("click", e => {
      const i = pick(e);
      if (i < 0) return;
      const a = links.find(l => +l.dataset.i === i);
      if (a) a.click();
    });
    const halfH = () => Math.tan(camera.fov * Math.PI / 360) * camera.position.z, halfW = () => halfH() * camera.aspect;
    const place = () => {
      const r = planEl.getBoundingClientRect(), W = innerWidth, H = innerHeight, wpp = halfH() * 2 / H;
      return {
        x: ((r.left + r.width / 2) / W * 2 - 1) * halfW(),
        y: (1 - (r.top + r.height / 2) / H * 2) * halfH(),
        s: Math.min(r.width * 1.02 * wpp / 9.6, r.height * .95 * wpp / 4.4)
      };
    };
    const v = new THREE.Vector3, proj = p => {
      v.copy(p);
      floor.localToWorld(v);
      v.project(camera);
      return [ (v.x * .5 + .5) * innerWidth, (-v.y * .5 + .5) * innerHeight, v.z ];
    };
    let cur = null, t = 0;
    const api = {};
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
      floor.rotation.y = state.reduced ? 0 : Math.sin(t * .15) * .04 + state.mouse.nx * .06;
      floor.rotation.x = .95 + state.mouse.ny * .04;
      const e = 1 - Math.exp(-8 * dt), hot = state.hot;
      rooms.forEach((r, i) => {
        r.lift = lerp(r.lift, i === hot ? 1 : 0, e);
        r.on = lerp(r.on, !state.match || state.match.has(i) ? 1 : .18, e);
        r.g.position.y = .05 + r.lift * .22;
        r.edge.material.opacity = (.35 + r.lift * .6) * r.on;
        r.lab.material.opacity = .4 + .6 * r.on;
        r.body.material.color.setRGB(.05 + r.lift * .1, .07 + r.lift * .16, .12 + r.lift * .24);
        r.body.material.opacity = .7 + .28 * r.on;
      });
      if (hot !== routeOf) {
        routeOf = hot;
        routeT = 0;
        routeFn = hot >= 0 ? path(plan[hot]) : null;
      }
      routeA = lerp(routeA, routeFn ? 1 : 0, 1 - Math.exp(-6 * dt));
      routeT = Math.min(1, routeT + dt * 1.4);
      for (let i = 0; i < RN; i++) {
        const u = i / (RN - 1);
        if (routeFn) {
          const [x, z] = routeFn(u);
          rp.set([ x, .03, z ], i * 3);
        }
        const flow = (u * 6 - t * 1.6) % 1, head = state.reduced ? 1 : .35 + .65 * Math.pow(1 - (flow + 1) % 1, 3);
        ra[i] = routeA * head * (u <= routeT ? 1 : 0);
      }
      rg.attributes.position.needsUpdate = true;
      rg.attributes.aA.needsUpdate = true;
      dotMat.uniforms.uS.value = 34 + Math.sin(t * 2.5) * 6;
      beam.material.uniforms.uT.value = t;
      const inView = planEl.getBoundingClientRect().bottom > 80;
      tags.forEach(g => {
        const [x, y] = proj(g.p);
        g.el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
        g.el.classList.toggle("on", inView);
      });
      if (hot >= 0) {
        const r = rooms[hot], [x, y] = proj(new THREE.Vector3(r.g.position.x, r.g.position.y + .1, r.g.position.z));
        tip.textContent = PAGES[hot].t;
        tip.style.transform = `translate(${x}px,${y}px) translate(-50%,-150%)`;
        tip.classList.toggle("on", inView);
      } else tip.classList.remove("on");
      camera.position.x = lerp(camera.position.x, state.mouse.nx * .2, .04);
      camera.position.y = lerp(camera.position.y, -state.mouse.ny * .15, .04);
      camera.lookAt(camera.position.x * .5, camera.position.y * .5, 0);
      renderer.render(scene, camera);
    };
    addEventListener("resize", () => {
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
    });
    return api;
  }
  let tour = 0;
  setInterval(() => {
    if (state.reduced || document.hidden || scrollY > innerHeight * .7) return;
    if (links.some(a => a.matches(":hover")) || $("#smPlan").matches(":hover") || document.activeElement === input) return;
    tour = (tour + 1) % PAGES.length;
    setHot(tour);
  }, 2600);
  function intro() {
    document.body.classList.add("ready");
    if (state.reduced || STILL) return;
    gsap.fromTo(".sm-title span", {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".sm-copy .eyebrow", ".sm-lede", ".sm-find", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .06,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from(".sm-dist", {
      y: 40,
      autoAlpha: 0,
      stagger: .08,
      duration: 1.1,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".sm-dir",
        start: "top 90%",
        once: true
      }
    });
    gsap.from(".sm-cat", {
      y: 30,
      autoAlpha: 0,
      stagger: .06,
      duration: 1,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".sm-cats",
        start: "top 90%",
        once: true
      }
    });
  }
  (async () => {
    try {
      GL = await Promise.race([ initGL(), new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 12e3)) ]);
      gsap.ticker.add(GL.frame);
    } catch (e) {
      console.warn("WebGL unavailable → static fallback", e);
      document.documentElement.classList.add("no-webgl");
    }
    await Promise.race([ document.fonts.ready, new Promise(r => setTimeout(r, 2e3)) ]);
    intro();
    ScrollTrigger.refresh();
  })();
})();