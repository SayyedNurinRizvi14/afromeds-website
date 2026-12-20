(() => {
  const DATA = window.ALLP;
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
  const esc = t => String(t).replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  }[c]));
  const pad = n => String(n).padStart(2, "0");
  const AC = window.AFRO_CONTACT || {};
  const CATS = DATA.categories, P = CATS.flatMap(c => DATA.products.filter(p => p.cat === c.id)), N = P.length;
  const catName = id => (CATS.find(c => c.id === id) || {}).name || "";
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    mouse: {
      nx: 0,
      ny: 0
    },
    f: 0,
    i: -1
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
  const show = $("#show"), hud = $("#glHud"), bar = $("#glBar");
  const yFor = i => show.offsetTop + i / (N - 1) * (show.offsetHeight - innerHeight);
  function setCurrent(i) {
    if (i === state.i) return;
    state.i = i;
    const p = P[i];
    $("#glN").textContent = pad(i + 1);
    $("#glSec").textContent = `${catName(p.cat)} · ${p.subName}`;
    $("#glName").textContent = p.name;
    $("#glModel").textContent = `Model ${p.model} · ${p.images.length} photo${p.images.length > 1 ? "s" : ""}`;
    $("#glBook").href = `singlecatalog.html?p=${p.id}&book=1`;
    hud.classList.remove("swap");
    void hud.offsetWidth;
    hud.classList.add("swap");
    $$("#glChips .gl-chip").forEach(c => c.classList.toggle("on", c.dataset.cat === p.cat));
  }
  function onScroll() {
    const p = clamp((scrollY - show.offsetTop) / Math.max(1, show.offsetHeight - innerHeight));
    state.f = p * (N - 1);
    setCurrent(Math.round(state.f));
    bar.style.transform = `scaleX(${p.toFixed(4)})`;
  }
  addEventListener("scroll", onScroll, {
    passive: true
  });
  addEventListener("resize", onScroll);
  $("#glChips").addEventListener("click", e => {
    const c = e.target.closest(".gl-chip");
    if (!c) return;
    const k = c.dataset.cat === "all" ? 0 : P.findIndex(p => p.cat === c.dataset.cat);
    scrollToY(yFor(Math.max(0, k)));
  });
  $("#glView").addEventListener("click", () => openLb(state.i, 0));
  addEventListener("keydown", e => {
    if (lb.open || document.querySelector("dialog[open]")) return;
    const r = show.getBoundingClientRect();
    if (r.top > 10 || r.bottom < innerHeight) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToY(yFor(Math.min(N - 1, state.i + 1)));
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToY(yFor(Math.max(0, state.i - 1)));
    }
  });
  const grid = $("#glGrid");
  grid.innerHTML = P.map((p, i) => p.images.map((src, k) => `<figure class="gl-ph" data-i="${i}" data-k="${k}" data-cat="${p.cat}" tabindex="0" role="button" aria-label="${esc(p.name)}, photo ${k + 1}" data-cursor>\n  <img src="${src}" alt="${k ? "" : esc(p.name)}" loading="lazy"><figcaption><span>${esc(p.name)}</span><span class="mono">${esc(p.model)}</span></figcaption></figure>`).join("")).join("");
  grid.addEventListener("click", e => {
    const f = e.target.closest(".gl-ph");
    if (f) openLb(+f.dataset.i, +f.dataset.k);
  });
  grid.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const f = e.target.closest(".gl-ph");
    if (f) {
      e.preventDefault();
      openLb(+f.dataset.i, +f.dataset.k);
    }
  });
  $("#glChips2").addEventListener("click", e => {
    const c = e.target.closest(".gl-chip");
    if (!c) return;
    const k = c.dataset.cat;
    $$("#glChips2 .gl-chip").forEach(x => x.classList.toggle("on", x === c));
    $$(".gl-ph", grid).forEach(f => f.classList.toggle("hide", k !== "all" && f.dataset.cat !== k));
    if (!state.reduced) gsap.fromTo($$(".gl-ph:not(.hide)", grid).slice(0, 24), {
      y: 24,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      stagger: .02,
      duration: .6
    });
    ScrollTrigger.refresh();
    lenis && lenis.resize();
  });
  const lb = $("#glLb");
  let lbI = 0, lbK = 0;
  function lbShow(k, dir = 0) {
    const p = P[lbI];
    lbK = (k + p.images.length) % p.images.length;
    const img = $("#lbImg");
    img.src = p.images[lbK];
    img.alt = p.name;
    $$("#lbThumbs button").forEach((b, j) => b.setAttribute("aria-selected", j === lbK));
    $("#lbCount").textContent = `Photo ${lbK + 1} of ${p.images.length}`;
    if (dir && !state.reduced) gsap.fromTo(img, {
      x: 40 * dir,
      opacity: 0
    }, {
      x: 0,
      opacity: 1,
      duration: .5
    });
  }
  function openLb(i, k = 0) {
    lbI = i;
    const p = P[i];
    $("#lbSec").textContent = `${catName(p.cat)} · ${p.subName}`;
    $("#lbName").textContent = p.name;
    $("#lbModel").textContent = `Model ${p.model}`;
    $("#lbApp").textContent = String(p.application || "").split(/(?<=\.)\s/)[0];
    $("#lbSpecs").innerHTML = p.specs.filter(([, v]) => String(v).length < 40).slice(0, 5).map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("");
    $("#lbBook").href = `singlecatalog.html?p=${p.id}&book=1`;
    $("#lbThumbs").innerHTML = p.images.length > 1 ? p.images.map((s, j) => `<button type="button" role="tab" data-k="${j}" aria-label="Photo ${j + 1}"><img src="${s}" alt=""></button>`).join("") : "";
    $("#lbThumbs").hidden = p.images.length < 2;
    $("#lbPrev").hidden = $("#lbNext").hidden = p.images.length < 2;
    lbShow(k);
    lenis && lenis.stop();
    if (!lb.open) lb.showModal();
    document.documentElement.classList.add("qv-open");
    if (!state.reduced) gsap.fromTo(".lb-in", {
      y: 30,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: .6
    });
  }
  const closeLb = () => {
    lb.close();
  };
  lb.addEventListener("close", () => {
    document.documentElement.classList.remove("qv-open");
    lenis && lenis.start();
  });
  $("#lbClose").addEventListener("click", closeLb);
  lb.addEventListener("click", e => {
    if (e.target === lb) closeLb();
  });
  $("#lbPrev").addEventListener("click", () => lbShow(lbK - 1, -1));
  $("#lbNext").addEventListener("click", () => lbShow(lbK + 1, 1));
  $("#lbThumbs").addEventListener("click", e => {
    const b = e.target.closest("[data-k]");
    if (b) lbShow(+b.dataset.k, +b.dataset.k > lbK ? 1 : -1);
  });
  lb.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") lbShow(lbK + 1, 1);
    if (e.key === "ArrowLeft") lbShow(lbK - 1, -1);
  });
  {
    let sx = 0;
    const st = $(".lb-stage");
    st.addEventListener("touchstart", e => {
      sx = e.touches[0].clientX;
    }, {
      passive: true
    });
    st.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) lbShow(lbK + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    }, {
      passive: true
    });
  }
  $("#lbQuote").addEventListener("click", () => {
    const p = P[lbI];
    closeLb();
    setTimeout(() => openQuote(`${p.name} ${p.model}`), 80);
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
    a.href = `https://wa.me/${AC.whatsapp}?text=${encodeURIComponent("Hello Afromeds, I saw this in your gallery: ")}`;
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
  const imgSrc = s => location.protocol === "file:" && window.__IMG && window.__IMG[s] || s;
  function initGL() {
    const THREE = window.AFRO3.THREE;
    THREE.ColorManagement.enabled = false;
    const canvas = $("#gl");
    canvas.style.touchAction = "pan-y";
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setClearColor(461069, 1);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(innerWidth, innerHeight, false);
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(isMobile() ? 52 : 40, innerWidth / innerHeight, .1, 80), clock = new THREE.Clock;
    scene.fog = new THREE.Fog(461069, 8, 22);
    const S = 2.7, H = 1.75, loader = new THREE.TextureLoader;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(N * S + 30, 30), new THREE.ShaderMaterial({
      uniforms: {
        uF: {
          value: 0
        },
        uS: {
          value: S
        }
      },
      transparent: true,
      depthWrite: false,
      vertexShader: "varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
      fragmentShader: `uniform float uF, uS; varying vec3 vW;\n      void main(){ vec2 g = abs(fract(vW.xz * 1.25) - .5); float line = smoothstep(.49, .5, max(g.x, g.y)) * .05;\n        float cx = (round(vW.x / uS)) * uS; float spot = exp(-((vW.x - cx) * (vW.x - cx) * 1.6 + vW.z * vW.z * 3.)) * .22;\n        float near = exp(-pow((vW.x - uF * uS) * .5, 2.)); spot *= .35 + .65 * near;\n        float fade = exp(-abs(vW.z) * .12);\n        vec3 c = vec3(.5, .72, 1.) * (line + spot) * fade; gl_FragColor = vec4(c, (line + spot * 1.2) * fade + .0);\n        #include <colorspace_fragment>\n      }`
    }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(N * S / 2, 0, 0);
    scene.add(floor);
    const photoMat = tex => new THREE.ShaderMaterial({
      uniforms: {
        uMap: {
          value: tex
        },
        uLit: {
          value: .5
        },
        uRefl: {
          value: 0
        }
      },
      transparent: true,
      depthWrite: false,
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: `uniform sampler2D uMap; uniform float uLit, uRefl; varying vec2 vUv;\n      void main(){ vec2 uv = uRefl > .5 ? vec2(vUv.x, 1. - vUv.y) : vUv; vec4 t = texture2D(uMap, uv);\n        float a = t.a; if (uRefl > .5) a *= smoothstep(.55, 1., vUv.y) * .22;\n        vec3 c = t.rgb * mix(.22, 1., uLit); c = mix(c, c * vec3(.88, .95, 1.06), .2);\n        gl_FragColor = vec4(c, a);\n        #include <colorspace_fragment>\n      }`
    });
    const panelGeo = new THREE.PlaneGeometry(1.5, .5), panelMat = () => new THREE.MeshBasicMaterial({
      color: 12573951,
      transparent: true,
      opacity: .3,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const coneGeo = new THREE.CylinderGeometry(.5, 1.25, 3.1, 40, 1, true);
    const coneMat = () => new THREE.ShaderMaterial({
      uniforms: {
        uLit: {
          value: 0
        }
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      vertexShader: "varying vec2 vUv; varying vec3 vN, vV; void main(){ vUv = uv; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
      fragmentShader: "uniform float uLit; varying vec2 vUv; varying vec3 vN, vV; void main(){ float e = pow(abs(dot(vN, vV)), 2.); float a = vUv.y * vUv.y * e * .085 * uLit; gl_FragColor = vec4(vec3(.6, .8, 1.) * a, a); }"
    });
    const items = P.map((p, i) => {
      const g = new THREE.Group;
      g.position.set(i * S, 0, 0);
      scene.add(g);
      const tex = loader.load(imgSrc(p.thumb || p.images[0]), t => {
        const a = t.image.width / t.image.height;
        let w = H * a, h = H;
        if (w > 2.1) {
          w = 2.1;
          h = w / a;
        }
        ph.scale.set(w, h, 1);
        rf.scale.set(w, h, 1);
        ph.position.y = h / 2;
        rf.position.y = -h / 2;
      });
      tex.colorSpace = THREE.NoColorSpace;
      tex.anisotropy = 8;
      const geo = new THREE.PlaneGeometry(1, 1), mat = photoMat(tex), rmat = photoMat(tex);
      rmat.uniforms.uRefl.value = 1;
      const ph = new THREE.Mesh(geo, mat);
      ph.position.y = H / 2;
      ph.scale.set(H, H, 1);
      ph.userData.i = i;
      g.add(ph);
      const rf = new THREE.Mesh(geo, rmat);
      rf.position.y = -H / 2;
      rf.scale.set(H, H, 1);
      g.add(rf);
      const panel = new THREE.Mesh(panelGeo, panelMat());
      panel.rotation.x = Math.PI / 2;
      panel.position.y = 3.15;
      g.add(panel);
      const cone = new THREE.Mesh(coneGeo, coneMat());
      cone.position.y = 1.55;
      g.add(cone);
      return {
        g: g,
        ph: ph,
        mat: mat,
        panel: panel,
        cone: cone,
        lit: 0
      };
    });
    const divMat = new THREE.MeshBasicMaterial({
      color: 6271743,
      transparent: true,
      opacity: .22,
      depthWrite: false
    });
    P.forEach((p, i) => {
      if (i && P[i - 1].cat === p.cat) return;
      const x = i * S - S / 2;
      const d = new THREE.Mesh(new THREE.PlaneGeometry(.02, 3.4), divMat);
      d.position.set(x, 1.6, -1.4);
      d.scale.y = .9;
      scene.add(d);
      const c = document.createElement("canvas");
      c.width = 1024;
      c.height = 128;
      const t = c.getContext("2d");
      t.fillStyle = "rgba(156,201,255,.9)";
      t.font = '500 64px "Geist Mono", monospace';
      t.fillText(catName(p.cat).toUpperCase(), 8, 86);
      const tx = new THREE.CanvasTexture(c);
      tx.colorSpace = THREE.NoColorSpace;
      const lab = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .3), new THREE.MeshBasicMaterial({
        map: tx,
        transparent: true,
        depthWrite: false,
        opacity: .8
      }));
      lab.rotation.x = -Math.PI / 2;
      lab.position.set(x + 1.32, .005, 1.05);
      scene.add(lab);
    });
    const DN = coarse ? 900 : 2200, dp = new Float32Array(DN * 3);
    for (let i = 0; i < DN; i++) dp.set([ Math.random() * (N * S + 6) - 3, Math.random() * 3.2, (Math.random() - .5) * 6 ], i * 3);
    const dg = new THREE.BufferGeometry;
    dg.setAttribute("position", new THREE.BufferAttribute(dp, 3));
    const dust = new THREE.Points(dg, new THREE.PointsMaterial({
      color: 10275327,
      size: .012,
      transparent: true,
      opacity: .55,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    }));
    scene.add(dust);
    const ray = new THREE.Raycaster, ndc = new THREE.Vector2;
    addEventListener("click", e => {
      if (!show.contains(e.target) || e.target.closest("button, a, .gl-hud, .gl-chips")) return;
      const r = show.getBoundingClientRect();
      if (r.top > 5 || r.bottom < innerHeight - 5) return;
      ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const h = ray.intersectObjects(items.map(it => it.ph), false);
      if (h.length) openLb(h[0].object.userData.i, 0);
    });
    let cx = 0, t = 0;
    const api = {};
    api.frame = () => {
      const dt = Math.min(.05, clock.getDelta());
      if (!state.reduced) t += dt;
      cx = lerp(cx, state.f, 1 - Math.exp(-6 * dt));
      const fx = cx * S, mob = isMobile();
      const off = mob ? 0 : -.55;
      camera.position.set(fx - (mob ? .6 : 1.6) + off + state.mouse.nx * .25, (mob ? 1.4 : 1.4) - state.mouse.ny * .12, mob ? 7.4 : 7.2);
      camera.lookAt(fx + (mob ? .15 : .55) + off, mob ? .95 : .85, 0);
      floor.material.uniforms.uF.value = cx;
      items.forEach((it, i) => {
        const near = Math.max(0, 1 - Math.abs(i - cx));
        it.lit = lerp(it.lit, near, 1 - Math.exp(-8 * dt));
        it.mat.uniforms.uLit.value = .14 + .86 * it.lit;
        it.panel.material.opacity = .12 + .55 * it.lit;
        it.cone.material.uniforms.uLit.value = it.lit;
        it.ph.rotation.y = (i - cx) * -.06;
      });
      if (!state.reduced) dust.position.y = Math.sin(t * .2) * .05;
      renderer.render(scene, camera);
    };
    addEventListener("resize", () => {
      camera.aspect = innerWidth / innerHeight;
      camera.fov = isMobile() ? 52 : 40;
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
    });
    return api;
  }
  function intro() {
    document.body.classList.add("ready");
    if (state.reduced || STILL) return;
    gsap.fromTo(".gl-title span", {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".gl-copy .eyebrow", ".gl-lede", ".gl-hud", "#glChips", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .06,
      duration: CONFIG.dur.l,
      delay: .5
    });
  }
  (async () => {
    onScroll();
    try {
      GL = initGL();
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