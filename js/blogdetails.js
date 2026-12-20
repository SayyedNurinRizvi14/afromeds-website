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
  const AC = window.AFRO_CONTACT || {};
  const prod = id => DATA && DATA.products.find(p => p.id === id);
  const slug = new URLSearchParams(location.search).get("p");
  const IDX = Math.max(0, POSTS.findIndex(p => p.slug === slug)), POST = POSTS[IDX];
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    mouse: {
      nx: 0,
      ny: 0
    },
    p: 0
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
    const off = isMobile() ? -80 : -100;
    lenis ? lenis.scrollTo(el, {
      offset: off,
      duration: 1.4
    }) : window.scrollTo({
      top: el.getBoundingClientRect().top + scrollY + off,
      behavior: "smooth"
    });
  };
  document.title = `${POST.title} — Afromeds`;
  const md = $('meta[name="description"]');
  if (md) md.setAttribute("content", POST.dek);
  $("#bdTopic").textContent = POST.topic;
  $("#bdTitle").textContent = POST.title;
  $("#bdDek").textContent = POST.dek;
  $("#bdMins").textContent = `${POST.mins} min read`;
  $("#bdArt").innerHTML = POST.body + `<p class="bd-note">Figures in this guide come from the manufacturers’ datasheets for the instruments named. For your own work, follow your protocol and the instrument’s manual, and ask us if anything is unclear.</p>`;
  const heads = $$("#bdArt h2");
  heads.forEach((h, i) => {
    h.id = "h" + (i + 1);
  });
  $("#bdToc").innerHTML = heads.map(h => `<li><a href="#${h.id}" data-cursor>${esc(h.textContent)}</a></li>`).join("");
  const tocA = $$("#bdToc a");
  document.addEventListener("click", e => {
    const a = e.target.closest('#bdToc a, a[href="#read"]');
    if (!a) return;
    e.preventDefault();
    goTo($(a.getAttribute("href")));
  });
  $("#bdProds").innerHTML = POST.products.map(prod).filter(Boolean).map(p => `<article class="bd-p"><span class="bd-p-ph"><img src="${p.thumb || p.images[0]}" alt="${esc(p.name)}" loading="lazy"></span>\n  <span class="bd-p-tx"><span class="mono">${esc(p.subName)} · ${esc(p.model)}</span><b>${esc(p.name)}</b>\n  <span class="bd-p-act"><a class="btn btn-light btn-sm qv-book" href="singlecatalog.html?p=${p.id}&book=1" data-book-id="${p.id}" data-cursor>Catalogue book</a><button class="btn btn-ghost btn-sm" type="button" data-quote data-product="${esc(p.name)} ${esc(p.model)}" data-cursor>Get quote</button></span></span></article>`).join("");
  const prev = POSTS[(IDX - 1 + POSTS.length) % POSTS.length], next = POSTS[(IDX + 1) % POSTS.length];
  const href = p => `blogdetails.html?p=${p.slug}`;
  $("#bdPn").innerHTML = `<a href="${href(prev)}" data-cursor><span class="mono">← Previous guide</span><b>${esc(prev.title)}</b></a><a class="nx" href="${href(next)}" data-cursor><span class="mono">Next guide →</span><b>${esc(next.title)}</b></a>`;
  const rel = POSTS.filter(p => p !== POST).sort((a, b) => (b.topic === POST.topic) - (a.topic === POST.topic)).slice(0, 3);
  $("#bdRel").innerHTML = rel.map(p => `<a class="bd-rc" href="${href(p)}" data-cursor><span class="mono">${esc(p.topic)} · ${p.mins} min</span><b>${esc(p.title)}</b><p>${esc(p.dek)}</p></a>`).join("");
  $("#bdAsk").dataset.product = `Advice: ${POST.title}`;
  const url = location.href.split("#")[0];
  $("#shWa").href = `https://wa.me/?text=${encodeURIComponent(POST.title + " — " + url)}`;
  $("#shMail").href = `mailto:?subject=${encodeURIComponent(POST.title)}&body=${encodeURIComponent(POST.dek + "\n\n" + url)}`;
  const copy = async b => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(url);
      ok = true;
    } catch {
      try {
        const t = document.createElement("textarea");
        t.value = url;
        document.body.appendChild(t);
        t.select();
        ok = document.execCommand("copy");
        t.remove();
      } catch {}
    }
    const o = b.textContent;
    b.textContent = ok ? "Link copied" : "Copy failed";
    b.classList.toggle("done", ok);
    setTimeout(() => {
      b.textContent = o;
      b.classList.remove("done");
    }, 1800);
  };
  $("#shCopy").addEventListener("click", e => copy(e.currentTarget));
  $("#bdShare").addEventListener("click", async e => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: POST.title,
          text: POST.dek,
          url: url
        });
        return;
      } catch {}
    }
    copy(e.currentTarget);
  });
  const hero = $("#hero"), read = $("#bdRead"), art = $("#bdArt"), mag = $("#bdMag"), MAGS = [ 4, 10, 40, 100 ];
  let curH = "";
  function onScroll() {
    state.p = clamp((scrollY - hero.offsetTop) / Math.max(1, hero.offsetHeight - innerHeight * (isMobile() ? .2 : 1)));
    if (!isMobile()) {
      const o = 1 - sstep(.42, .7, state.p);
      $(".bd-copy").style.opacity = o.toFixed(3);
      $(".bd-copy").style.pointerEvents = o < .2 ? "none" : "";
    }
    const m = MAGS[Math.min(3, Math.floor(sstep(.05, .95, state.p) * 3.999))];
    if (mag.textContent !== m + "×") mag.textContent = m + "×";
    let k = "";
    heads.forEach(h => {
      if (h.getBoundingClientRect().top < innerHeight * .35) k = h.id;
    });
    if (k !== curH) {
      curH = k;
      tocA.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + k));
    }
    const r = art.getBoundingClientRect();
    read.style.transform = `scaleX(${clamp((innerHeight * .35 - r.top) / Math.max(1, r.height - innerHeight * .35)).toFixed(4)})`;
  }
  addEventListener("scroll", onScroll, {
    passive: true
  });
  const dlg = $("#quote");
  function openQuote(product) {
    $("#q-msg").value = product ? `About: ${product}\n` : "";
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
    a.href = `https://wa.me/${AC.whatsapp}?text=${encodeURIComponent(`Hello Afromeds, a question about your guide “${POST.title}”: `)}`;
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
  function slideTex(THREE) {
    const p = POST, W = 1200, H = 400, c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const x = c.getContext("2d");
    x.fillStyle = "rgba(190,215,240,.12)";
    x.fillRect(0, 0, W, H);
    x.fillStyle = "rgba(236,242,250,.93)";
    x.fillRect(16, 16, 470, H - 32);
    x.fillStyle = "#2a5fa8";
    x.font = '500 28px "Geist Mono", monospace';
    x.fillText(`${String(IDX + 1).padStart(2, "0")} · ${p.topic.toUpperCase()}`, 42, 70);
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
    lines.slice(0, 5).forEach((l, k) => x.fillText(l, 42, 130 + k * 46));
    x.fillStyle = "#5a6a80";
    x.font = '500 22px "Geist Mono", monospace';
    x.fillText(`AFROMEDS · ${p.mins} MIN`, 42, H - 44);
    x.strokeStyle = "rgba(255,255,255,.35)";
    x.lineWidth = 2;
    x.strokeRect(600, 40, 480, H - 80);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.NoColorSpace;
    t.anisotropy = 8;
    return t;
  }
  let GL = null;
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
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(32, innerWidth / innerHeight, .01, 100), clock = new THREE.Clock;
    await Promise.race([ Promise.all([ document.fonts.load("500 38px Geist"), document.fonts.load('500 28px "Geist Mono"') ]), new Promise(r => setTimeout(r, 2e3)) ]);
    const uT = {
      value: 0
    }, uFade = {
      value: 1
    }, col = new THREE.Color(POST.color);
    const SX = .6, SY = .112, S = new THREE.Vector3(SX, SY, 0);
    const world = new THREE.Group;
    scene.add(world);
    const metal = b => new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        uT: uT,
        uFade: uFade,
        uB: {
          value: b
        },
        uOp: {
          value: 1
        }
      },
      vertexShader: "varying vec3 vN, vV, vP; void main(){ vP = position; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
      fragmentShader: `uniform float uT, uFade, uB, uOp; varying vec3 vN, vV, vP; void main(){ float ndv = max(dot(normalize(vN), normalize(vV)), 0.); float fr = pow(1. - ndv, 3.);\n      float spec = pow(max(0., normalize(vN).x * .5 + normalize(vN).y * .85), 16.) * .7; float brush = .5 + .5 * sin(vP.y * 220.);\n      vec3 c = vec3(.1, .12, .15) * uB * (.7 + .15 * brush) + vec3(.8, .9, 1.) * spec * .6 + vec3(.4, .65, 1.) * fr * .22; gl_FragColor = vec4(c * uFade, uOp * uFade);\n      #include <colorspace_fragment>\n    }`
    });
    const stage = new THREE.Mesh(new THREE.BoxGeometry(4.2, .2, 2.8), metal(1));
    stage.position.y = 0;
    world.add(stage);
    const aperture = new THREE.Mesh(new THREE.CircleGeometry(.42, 64), new THREE.MeshBasicMaterial({
      color: 7317736,
      transparent: true,
      opacity: .5
    }));
    aperture.rotation.x = -Math.PI / 2;
    aperture.position.set(SX, .101, 0);
    world.add(aperture);
    const clips = [ -1, 1 ].map(s => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(.9, .04, .16), metal(1.3));
      m.position.set(-.9, .14, s * .62);
      world.add(m);
      return m;
    });
    const slide = new THREE.Mesh(new THREE.PlaneGeometry(3, 1), new THREE.MeshBasicMaterial({
      map: slideTex(THREE),
      transparent: true,
      depthWrite: false
    }));
    slide.rotation.x = -Math.PI / 2;
    slide.position.y = .108;
    world.add(slide);
    const CN = coarse ? 900 : 1800, cp = new Float32Array(CN * 3), cr = new Float32Array(CN);
    let s = IDX * 131 + 7;
    const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < CN; i++) {
      const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * .46;
      cp.set([ SX + Math.cos(a) * d * 1.25, SY + rnd() * .002, Math.sin(a) * d ], i * 3);
      cr[i] = rnd();
    }
    const cg = new THREE.BufferGeometry;
    cg.setAttribute("position", new THREE.BufferAttribute(cp, 3));
    cg.setAttribute("aR", new THREE.BufferAttribute(cr, 1));
    const cellU = {
      uT: uT,
      uFade: uFade,
      uPR: {
        value: renderer.getPixelRatio()
      },
      uC: {
        value: col
      },
      uZoom: {
        value: 0
      }
    };
    const cells = new THREE.Points(cg, new THREE.ShaderMaterial({
      uniforms: cellU,
      transparent: true,
      depthWrite: false,
      vertexShader: `uniform float uT, uPR, uZoom; attribute float aR; varying float vR; void main(){ vR = aR; vec3 p = position; p.x += sin(uT * .3 + aR * 40.) * .002 * uZoom; p.z += cos(uT * .25 + aR * 30.) * .002 * uZoom;\n      vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = min((.012 + aR * .014) * uPR * 900. / -mv.z, 260.); }`,
      fragmentShader: `uniform vec3 uC; uniform float uFade; varying float vR; void main(){ vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard;\n      float body = smoothstep(.5, .42, d), wall = smoothstep(.06, 0., abs(d - .44)), nuc = smoothstep(.2, .14, length(q - vec2(.06 * (vR - .5), .04)));\n      vec3 c = mix(uC * .55, uC, .5 + .5 * vR) * body * .55 + vec3(.85, .93, 1.) * wall * .55 + vec3(.12, .2, .45) * nuc;\n      float a = (body * .5 + wall * .5 + nuc * .6) * uFade; gl_FragColor = vec4(c, a);\n      #include <colorspace_fragment>\n    }`
    }));
    world.add(cells);
    const obj = new THREE.Group;
    obj.position.set(SX, 1.25, 0);
    world.add(obj);
    const objM = metal(1.2), parts = [];
    [ [ .34, .3, .5, .35 ], [ .3, .22, .45, -.12 ], [ .22, .16, .18, -.42 ] ].forEach(([r1, r2, h, y]) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, 64), objM);
      m.position.y = y;
      obj.add(m);
      parts.push(m);
    });
    const band = new THREE.Mesh(new THREE.CylinderGeometry(.305, .305, .05, 64, 1, true), new THREE.MeshBasicMaterial({
      color: 6271743,
      transparent: true
    }));
    band.position.y = .05;
    obj.add(band);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(.12, 48), new THREE.MeshBasicMaterial({
      color: 10275327,
      transparent: true,
      opacity: .8
    }));
    lens.rotation.x = Math.PI / 2;
    lens.position.y = -.52;
    obj.add(lens);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.42, .2, 1.2, 48, 1, true), new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uFade: uFade
      },
      vertexShader: "varying vec2 vUv; varying vec3 vN, vV; void main(){ vUv = uv; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
      fragmentShader: "uniform float uFade; varying vec2 vUv; varying vec3 vN, vV; void main(){ float e = pow(abs(dot(vN, vV)), 2.); float a = (1. - vUv.y) * e * .25 * uFade; gl_FragColor = vec4(vec3(.65, .82, 1.) * a, a); }"
    }));
    beam.position.set(SX, .7, 0);
    world.add(beam);
    const box = $("#bdScope");
    let cur = null, t = 0;
    const camA = new THREE.Vector3, tgtA = new THREE.Vector3;
    const api = {};
    api.frame = () => {
      const dt = Math.min(.05, clock.getDelta());
      if (!state.reduced) t += dt;
      uT.value = t;
      const mob = isMobile(), r = box.getBoundingClientRect(), z = mob ? 0 : sstep(0, 1, state.p);
      const off = mob ? 0 : clamp((r.left + r.width / 2) / innerWidth * 2 - 1, -1, 1) * (1 - sstep(.35, .85, state.p));
      camera.setViewOffset(innerWidth, innerHeight, -off * innerWidth / 2, mob ? -((r.top + r.height / 2) / innerHeight - .5) * innerHeight * (1 - z) : 0, innerWidth, innerHeight);
      const far = mob ? new THREE.Vector3(SX + 2.2, 3.4, 5.8) : new THREE.Vector3(SX + 2.6 + state.mouse.nx * .3, 2.4 - state.mouse.ny * .2, 4.6), near = new THREE.Vector3(SX + .001, SY + .16, .02);
      const zz = z * z * (3 - 2 * z);
      camA.lerpVectors(far, near, zz);
      tgtA.lerpVectors(new THREE.Vector3(SX - .3, .45, 0), S, Math.min(1, zz * 1.4));
      if (!cur) cur = {
        p: camA.clone(),
        t: tgtA.clone()
      };
      cur.p.lerp(camA, .14);
      cur.t.lerp(tgtA, .14);
      camera.position.copy(cur.p);
      camera.lookAt(cur.t);
      obj.position.y = 1.25 + sstep(.3, .8, state.p) * 3;
      objM.uniforms.uOp.value = 1 - sstep(.4, .7, state.p);
      cellU.uZoom.value = sstep(.4, 1, state.p);
      const past = clamp((scrollY - hero.offsetTop - hero.offsetHeight + innerHeight) / innerHeight);
      uFade.value = 1 - past * .93;
      slide.material.opacity = uFade.value;
      aperture.material.opacity = .5 * uFade.value;
      band.material.opacity = uFade.value * (1 - sstep(.4, .7, state.p));
      lens.material.opacity = .8 * band.material.opacity;
      renderer.render(scene, camera);
    };
    addEventListener("resize", () => {
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
    });
    return api;
  }
  function intro() {
    document.body.classList.add("ready");
    if (state.reduced || STILL) return;
    gsap.from([ ".bd-crumb", ".bd-title", ".bd-dek", ".bd-meta", ".bd-copy .cta-row", ".bd-mag", ".nav > *" ], {
      opacity: 0,
      y: 22,
      stagger: .07,
      duration: CONFIG.dur.l,
      delay: .35
    });
    gsap.from([ ".bd-p", ".bd-rc" ], {
      y: 40,
      autoAlpha: 0,
      stagger: .06,
      duration: 1.1,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".bd-prods",
        start: "top 85%",
        once: true
      }
    });
  }
  (async () => {
    onScroll();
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
  })();
})();