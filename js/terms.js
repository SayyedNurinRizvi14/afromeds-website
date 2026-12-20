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
    hot: 0,
    hover: -1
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
    const a = e.target.closest('a[href^="#s-"], a[href="#terms"]');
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
  const stackEl = $("#tcStack"), titles = stackEl.dataset.sheets.split("|"), NS = titles.length, hint = $("#tcHint");
  let GL = null;
  async function sheetTex(THREE, i) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 700;
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, 700);
    g.addColorStop(0, "#171d2c");
    g.addColorStop(1, "#0b0e15");
    x.fillStyle = g;
    x.beginPath();
    x.roundRect(4, 4, 504, 692, 26);
    x.fill();
    x.strokeStyle = "rgba(156,201,255,.55)";
    x.lineWidth = 2;
    x.stroke();
    const hl = x.createLinearGradient(40, 0, 472, 0);
    hl.addColorStop(0, "rgba(156,201,255,0)");
    hl.addColorStop(.5, "rgba(156,201,255,.9)");
    hl.addColorStop(1, "rgba(156,201,255,0)");
    x.fillStyle = hl;
    x.fillRect(40, 4, 432, 2);
    x.fillStyle = "#9cc9ff";
    x.font = '500 22px "Geist Mono", monospace';
    x.fillText(`${String(i + 1).padStart(2, "0")} / ${NS}`, 40, 70);
    x.fillStyle = "#8e95a3";
    x.textAlign = "right";
    x.fillText("TERMS", 472, 70);
    x.textAlign = "left";
    x.fillStyle = "#ffffff";
    x.font = "300 44px Unbounded, sans-serif";
    const words = titles[i].toUpperCase().split(" ");
    let line = "", y = 150;
    for (const w of words) {
      const t = line ? line + " " + w : w;
      if (x.measureText(t).width > 430 && line) {
        x.fillText(line, 40, y);
        line = w;
        y += 52;
      } else line = t;
    }
    x.fillText(line, 40, y);
    let ly = Math.max(y + 70, 290);
    x.fillStyle = "rgba(200,215,240,.16)";
    for (let k = 0; k < 9 && ly < 610; k++, ly += 34) {
      const w = k % 4 === 3 ? 230 : 380 + (i * 37 + k * 53) % 50;
      x.beginPath();
      x.roundRect(40, ly, w, 9, 4.5);
      x.fill();
    }
    x.fillStyle = "#5fb2ff";
    x.beginPath();
    x.arc(48, 652, 6, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = "#8e95a3";
    x.font = '500 18px "Geist Mono", monospace';
    x.fillText("AFROMEDS", 66, 658);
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
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 100), clock = new THREE.Clock;
    camera.position.set(0, 0, 12);
    await Promise.race([ Promise.all([ document.fonts.load("300 44px Unbounded"), document.fonts.load('500 22px "Geist Mono"') ]), new Promise(r => setTimeout(r, 2e3)) ]);
    const world = new THREE.Group, fan = new THREE.Group;
    scene.add(world);
    world.add(fan);
    const W = 1.3, H = W * 700 / 512, R = 6.2, STEP = .082;
    const geo = new THREE.PlaneGeometry(W, H);
    const sheets = [];
    for (let i = 0; i < NS; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
        map: await sheetTex(THREE, i),
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide
      }));
      m.renderOrder = i;
      m.userData = {
        i: i,
        lift: 0
      };
      fan.add(m);
      sheets.push(m);
    }
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uOp: {
          value: .8
        }
      },
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: "uniform float uOp; varying vec2 vUv; void main(){ float d = length(vUv - .5) * 2.; float a = pow(max(0., 1. - d), 2.) * .35 * uOp; gl_FragColor = vec4(vec3(.45, .7, 1.) * a, a); }"
    }));
    glow.renderOrder = -1;
    fan.add(glow);
    const halfH = () => Math.tan(camera.fov * Math.PI / 360) * camera.position.z, halfW = () => halfH() * camera.aspect;
    const place = () => {
      const r = stackEl.getBoundingClientRect(), Wd = innerWidth, Ht = innerHeight, wpp = halfH() * 2 / Ht;
      return {
        x: ((r.left + r.width / 2) / Wd * 2 - 1) * halfW(),
        y: (1 - (r.top + r.height / 2) / Ht * 2) * halfH(),
        s: Math.min(r.width * .92 * wpp / 7.2, r.height * .86 * wpp / 3.4)
      };
    };
    const ray = new THREE.Raycaster, ndc = new THREE.Vector2;
    const pick = e => {
      ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const h = ray.intersectObjects(sheets, false);
      return h.length ? h.sort((a, b) => b.object.renderOrder - a.object.renderOrder)[0].object.userData.i : -1;
    };
    stackEl.addEventListener("pointermove", e => {
      const i = pick(e);
      state.hover = i;
      if (i >= 0) state.hot = i;
      stackEl.style.cursor = i >= 0 ? "pointer" : "";
    });
    stackEl.addEventListener("pointerleave", () => {
      state.hover = -1;
    });
    stackEl.addEventListener("click", e => {
      const i = pick(e);
      if (i < 0) return;
      state.hot = i;
      const k = secs[i] && secs[i].dataset.sec;
      if (k) {
        goTo($("#s-" + k));
        history.replaceState(null, "", "#s-" + k);
      }
    });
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
      fan.rotation.y = state.mouse.nx * .18 + (state.reduced ? 0 : Math.sin(t * .3) * .05);
      fan.rotation.x = -.1 + state.mouse.ny * .06;
      const e = 1 - Math.exp(-7 * dt);
      sheets.forEach((m, i) => {
        const u = m.userData;
        u.lift = lerp(u.lift, i === state.hot ? 1 : 0, e);
        const a = (i - (NS - 1) / 2) * STEP * (1 - u.lift * .6);
        m.position.set(Math.sin(a) * R, Math.cos(a) * R - R - .3 + u.lift * .62, i * .02 + u.lift * .5);
        m.rotation.set(0, 0, -a * (1 - u.lift * .7));
        m.scale.setScalar(1 + u.lift * .1);
        m.renderOrder = i === state.hot ? 99 : i;
        m.material.opacity = .94 + .06 * u.lift;
        m.material.color.setScalar(.62 + .38 * u.lift);
      });
      const h = sheets[state.hot];
      glow.position.set(h.position.x, h.position.y - .2, h.position.z - .05);
      camera.position.x = lerp(camera.position.x, state.mouse.nx * .25, .04);
      camera.position.y = lerp(camera.position.y, -state.mouse.ny * .18, .04);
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
  setInterval(() => {
    if (state.hover >= 0 || state.reduced || document.hidden) return;
    if (scrollY < innerHeight * .6) state.hot = (state.hot + 1) % NS;
  }, 2400);
  addEventListener("scroll", () => {
    if (scrollY > innerHeight * .6) {
      const k = secs.findIndex(s => s.dataset.sec === cur);
      if (k >= 0) state.hot = k;
    }
  }, {
    passive: true
  });
  function intro() {
    document.body.classList.add("ready");
    hint.classList.add("on");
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
    gsap.from(".tc-step", {
      y: 40,
      autoAlpha: 0,
      stagger: .08,
      duration: 1.1,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".tc-steps",
        start: "top 88%",
        once: true
      }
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
      GL = await Promise.race([ initGL(), new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 12e3)) ]);
      gsap.ticker.add(GL.frame);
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