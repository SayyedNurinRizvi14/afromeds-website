(() => {
  const POSTS = window.AFRO_BLOG || [], DATA = window.ALLP;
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
  const AC = window.AFRO_CONTACT || {};
  const prod = id => DATA && DATA.products.find(p => p.id === id);
  const link = p => `blogdetails.html?p=${p.slug}`;
  const N = POSTS.length;
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    mouse: {
      nx: 0,
      ny: 0
    },
    hot: 0,
    hover: false,
    topic: "all"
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
  $("#blCount").textContent = N;
  const topics = [ ...new Set(POSTS.map(p => p.topic)) ];
  $("#blChips").innerHTML = `<button type="button" class="bl-chip on" data-t="all" data-cursor>All <span>${N}</span></button>` + topics.map(t => `<button type="button" class="bl-chip" data-t="${esc(t)}" data-cursor>${esc(t)} <span>${POSTS.filter(p => p.topic === t).length}</span></button>`).join("");
  const imgs = (p, n) => p.products.slice(0, n).map(prod).filter(Boolean).map(x => `<img src="${x.thumb || x.images[0]}" alt="" loading="lazy">`).join("");
  const f = POSTS[0];
  $("#blFeat").href = link(f);
  $("#blFeat").innerHTML = `<div><p class="mono">Featured · ${esc(f.topic)} · ${f.mins} min read</p><h2>${esc(f.title)}</h2><p>${esc(f.dek)}</p><p class="bl-go">Read the guide</p></div><div class="bl-imgs">${imgs(f, 3)}</div>`;
  $("#blFeat").dataset.i = 0;
  $("#blGrid").innerHTML = POSTS.slice(1).map((p, k) => `<a class="bl-card" href="${link(p)}" data-i="${k + 1}" data-t="${esc(p.topic)}" data-cursor><span class="bl-card-ph">${imgs(p, 2)}</span>\n  <span class="bl-card-tx"><span class="mono">${esc(p.topic)} · ${p.mins} min read</span><h3>${esc(p.title)}</h3><p>${esc(p.dek)}</p><span class="bl-go">Read</span></span></a>`).join("");
  const cards = [ $("#blFeat"), ...$$(".bl-card") ];
  const setHot = (i, from) => {
    state.hot = i;
    cards.forEach(c => c.classList.toggle("hot", +c.dataset.i === i && from === "rack"));
    $("#blCap").textContent = `${String(i + 1).padStart(2, "0")} · ${POSTS[i].title}`;
  };
  cards.forEach(c => {
    c.addEventListener("pointerenter", () => {
      state.hover = true;
      setHot(+c.dataset.i);
    });
    c.addEventListener("pointerleave", () => {
      state.hover = false;
    });
    c.addEventListener("focus", () => setHot(+c.dataset.i));
  });
  $("#blChips").addEventListener("click", e => {
    const b = e.target.closest(".bl-chip");
    if (!b) return;
    state.topic = b.dataset.t;
    $$(".bl-chip").forEach(x => x.classList.toggle("on", x === b));
    $$(".bl-card").forEach(c => c.classList.toggle("hide", state.topic !== "all" && c.dataset.t !== state.topic));
    $("#blFeat").style.display = state.topic !== "all" && f.topic !== state.topic ? "none" : "";
    const first = POSTS.findIndex(p => state.topic === "all" || p.topic === state.topic);
    if (first >= 0) setHot(first);
    ScrollTrigger.refresh();
    lenis && lenis.resize();
  });
  setHot(0);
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
    const fm = e.target, n = $("#formNote"), data = Object.fromEntries(new FormData(fm));
    if (!data.name || !(data.email || data.phone)) {
      n.textContent = "Add your name and an email or phone number.";
      return;
    }
    afroSend(data, n, fm);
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
  let GL = null;
  function slideTex(THREE, i) {
    const p = POSTS[i], W = 1200, H = 400, c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const x = c.getContext("2d");
    x.fillStyle = "rgba(190,215,240,.10)";
    x.fillRect(0, 0, W, H);
    x.fillStyle = "rgba(236,242,250,.93)";
    x.fillRect(16, 16, 470, H - 32);
    x.fillStyle = "#2a5fa8";
    x.font = '500 28px "Geist Mono", monospace';
    x.fillText(`${String(i + 1).padStart(2, "0")} · ${p.topic.toUpperCase()}`, 42, 70);
    x.fillStyle = "#0d1420";
    x.font = "500 38px Geist, sans-serif";
    const words = p.title.split(" "), lines = [];
    let line = "";
    for (const w of words) {
      const t = line ? line + " " + w : w;
      if (x.measureText(t).width > 410 && line) {
        lines.push(line);
        line = w;
      } else line = t;
    }
    lines.push(line);
    lines.slice(0, 5).forEach((l, k) => x.fillText(k === 4 && lines.length > 5 ? l + "…" : l, 42, 130 + k * 46));
    x.fillStyle = "#5a6a80";
    x.font = '500 22px "Geist Mono", monospace';
    x.fillText(`AFROMEDS · ${p.mins} MIN`, 42, H - 44);
    const col = new THREE.Color(p.color), r = 120, cx = 840, cy = H / 2;
    const g = x.createRadialGradient(cx, cy, 10, cx, cy, r);
    g.addColorStop(0, `rgba(${col.r * 255 | 0},${col.g * 255 | 0},${col.b * 255 | 0},.55)`);
    g.addColorStop(1, `rgba(${col.r * 255 | 0},${col.g * 255 | 0},${col.b * 255 | 0},.12)`);
    x.fillStyle = g;
    x.beginPath();
    x.ellipse(cx, cy, r * 1.3, r, 0, 0, Math.PI * 2);
    x.fill();
    let s = i * 977 + 13;
    const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let k = 0; k < 140; k++) {
      const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * r * .95, px = cx + Math.cos(a) * d * 1.3, py = cy + Math.sin(a) * d, rr = 3 + rnd() * 7;
      x.fillStyle = `rgba(${col.r * 200 | 0},${col.g * 220 | 0},255,${.35 + rnd() * .45})`;
      x.beginPath();
      x.arc(px, py, rr, 0, Math.PI * 2);
      x.fill();
      x.fillStyle = "rgba(20,40,90,.55)";
      x.beginPath();
      x.arc(px, py, rr * .35, 0, Math.PI * 2);
      x.fill();
    }
    x.strokeStyle = "rgba(255,255,255,.35)";
    x.lineWidth = 2;
    x.strokeRect(600, 40, 480, H - 80);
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
    await Promise.race([ Promise.all([ document.fonts.load("500 38px Geist"), document.fonts.load('500 28px "Geist Mono"') ]), new Promise(r => setTimeout(r, 2e3)) ]);
    const world = new THREE.Group, rack = new THREE.Group;
    scene.add(world);
    world.add(rack);
    rack.rotation.set(.32, -.62, 0);
    const SW = 3, SH = 1, GAP = .36;
    const plate = new THREE.PlaneGeometry(SW, SH), edgeG = new THREE.EdgesGeometry(new THREE.BoxGeometry(SW, SH, .03));
    const slides = POSTS.map((p, i) => {
      const g = new THREE.Group;
      rack.add(g);
      const m = new THREE.Mesh(plate, new THREE.MeshBasicMaterial({
        map: slideTex(THREE, i),
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide
      }));
      m.userData.i = i;
      g.add(m);
      const e = new THREE.LineSegments(edgeG, new THREE.LineBasicMaterial({
        color: 12574975,
        transparent: true,
        opacity: .5,
        depthWrite: false
      }));
      g.add(e);
      return {
        g: g,
        m: m,
        e: e,
        up: 0
      };
    });
    const tray = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(SW + .4, .28, N * GAP + .3)), new THREE.LineBasicMaterial({
      color: 10275327,
      transparent: true,
      opacity: .4
    }));
    tray.position.y = -SH / 2 - .02;
    rack.add(tray);
    {
      const p = [];
      for (let i = 0; i < N; i++) {
        const z = (i - (N - 1) / 2) * GAP;
        p.push(-SW / 2 - .2, .14, z, SW / 2 + .2, .14, z);
      }
      const g = new THREE.BufferGeometry;
      g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
      const sl = new THREE.LineSegments(g, new THREE.LineBasicMaterial({
        color: 10275327,
        transparent: true,
        opacity: .25
      }));
      sl.position.y = -SH / 2 - .02;
      rack.add(sl);
    }
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.6, 1.7, 3.2, 40, 1, true), new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      vertexShader: "varying vec2 vUv; varying vec3 vN, vV; void main(){ vUv = uv; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
      fragmentShader: "varying vec2 vUv; varying vec3 vN, vV; void main(){ float e = pow(abs(dot(vN, vV)), 2.); float a = vUv.y * vUv.y * e * .09; gl_FragColor = vec4(vec3(.6, .8, 1.) * a, a); }"
    }));
    beam.position.y = 2.2;
    rack.add(beam);
    const ray = new THREE.Raycaster, ndc = new THREE.Vector2, box = $("#blRack");
    const pick = e => {
      ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const h = ray.intersectObjects(slides.map(s => s.m), false);
      return h.length ? h[0].object.userData.i : -1;
    };
    box.addEventListener("pointermove", e => {
      const i = pick(e);
      state.hover = i >= 0;
      if (i >= 0 && i !== state.hot) setHot(i, "rack");
    });
    box.addEventListener("pointerleave", () => {
      state.hover = false;
      cards.forEach(c => c.classList.remove("hot"));
    });
    box.addEventListener("click", e => {
      const i = pick(e);
      location.href = link(POSTS[i >= 0 ? i : state.hot]);
    });
    const halfH = () => Math.tan(camera.fov * Math.PI / 360) * camera.position.z, halfW = () => halfH() * camera.aspect;
    const place = () => {
      const r = box.getBoundingClientRect(), W = innerWidth, H = innerHeight, wpp = halfH() * 2 / H;
      return {
        x: ((r.left + r.width / 2) / W * 2 - 1) * halfW(),
        y: (1 - (r.top + r.height / 2) / H * 2) * halfH() - .25,
        s: Math.min(r.width * .92 * wpp / 4.4, r.height * .8 * wpp / 3.4)
      };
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
      rack.rotation.y = -.62 + state.mouse.nx * .1 + (state.reduced ? 0 : Math.sin(t * .25) * .04);
      rack.rotation.x = .3 + state.mouse.ny * .05;
      const e = 1 - Math.exp(-7 * dt);
      slides.forEach((s, i) => {
        const on = i === state.hot ? 1 : 0;
        s.up = lerp(s.up, on, e);
        const z = (i - (N - 1) / 2) * GAP;
        s.g.position.set(s.up * .25, s.up * 1.25, z + s.up * .9);
        s.g.rotation.y = s.up * .55;
        s.g.rotation.x = -s.up * .08;
        s.m.material.opacity = .3 + .7 * s.up;
        s.e.material.opacity = .3 + .6 * s.up;
      });
      const h = slides[state.hot];
      beam.position.set(h.g.position.x, 2.6, h.g.position.z);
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
    if (state.hover || state.reduced || document.hidden || scrollY > innerHeight * .8) return;
    const vis = POSTS.map((p, i) => i).filter(i => state.topic === "all" || POSTS[i].topic === state.topic);
    const k = vis.indexOf(state.hot);
    setHot(vis[(k + 1) % vis.length]);
  }, 3200);
  function intro() {
    document.body.classList.add("ready");
    if (state.reduced || STILL) return;
    gsap.fromTo(".bl-title span", {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".bl-copy .eyebrow", ".bl-lede", ".bl-chips", ".bl-cap", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .06,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from([ ".bl-feat", ".bl-card" ], {
      y: 40,
      autoAlpha: 0,
      stagger: .06,
      duration: 1.1,
      immediateRender: false,
      scrollTrigger: {
        trigger: "#guides",
        start: "top 88%",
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