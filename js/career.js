(() => {
  const JOBS = [];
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
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    mouse: {
      nx: 0,
      ny: 0
    },
    f: 0,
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
  const goTo = el => {
    if (!el) return;
    lenis ? lenis.scrollTo(el, {
      offset: -90,
      duration: 1.5
    }) : window.scrollTo({
      top: el.getBoundingClientRect().top + scrollY - 90,
      behavior: "smooth"
    });
  };
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href="#apply"], a[href="#openings"]');
    if (!a) return;
    e.preventDefault();
    goTo($(a.getAttribute("href")));
  });
  const hero = $("#hero"), chs = $$(".cr-ch"), dots = $$(".cr-dot"), NT = chs.length;
  const yFor = i => hero.offsetTop + (i + .5) / NT * (hero.offsetHeight - innerHeight);
  function onScroll() {
    const p = clamp((scrollY - hero.offsetTop) / Math.max(1, hero.offsetHeight - innerHeight));
    state.f = p * NT;
    const c = Math.min(NT - 1, Math.floor(state.f));
    if (c !== state.ch) {
      state.ch = c;
      chs.forEach((el, i) => el.classList.toggle("on", i === c));
      dots.forEach((d, i) => d.classList.toggle("on", i === c));
      $("#a-role").selectedIndex = c;
    }
  }
  addEventListener("scroll", onScroll, {
    passive: true
  });
  dots.forEach((d, i) => d.addEventListener("click", () => {
    const y = yFor(i);
    lenis ? lenis.scrollTo(y, {
      duration: 1.6
    }) : window.scrollTo({
      top: y,
      behavior: "smooth"
    });
  }));
  $("#crJobs").innerHTML = JOBS.length ? JOBS.map(j => `<article class="cr-job"><p class="mono">${esc(j.team)}${j.place ? " · " + esc(j.place) : ""}${j.type ? " · " + esc(j.type) : ""}</p><h3>${esc(j.title)}</h3>${j.about ? `<p>${esc(j.about)}</p>` : ""}\n    <a class="btn btn-light btn-sm" href="#apply" data-job="${esc(j.title)}" data-cursor>Apply</a></article>`).join("") : `<div class="cr-none"><i aria-hidden="true">＋</i><div><b>No openings listed right now</b><p>We still read every application. Send yours below and we will contact you when a role in your team opens.</p></div><a class="btn btn-light btn-sm" href="#apply" data-cursor>Send an open application</a></div>`;
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-job]");
    if (!a) return;
    $("#a-msg").value = `Applying for: ${a.dataset.job}\n`;
  });
  const form = $("#crForm"), note = $("#crNote");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const via = e.submitter && e.submitter.dataset.via || "wa", d = Object.fromEntries(new FormData(form));
    $$(".field", form).forEach(f => f.classList.remove("bad"));
    if (!d.name.trim()) {
      $("#a-name").parentElement.classList.add("bad");
      note.textContent = "Add your name.";
      $("#a-name").focus();
      return;
    }
    if (!d.phone.trim() && !/^\S+@\S+\.\S+$/.test(d.email)) {
      $("#a-phone").parentElement.classList.add("bad");
      note.textContent = "Add a phone number or an email address, so we can reply.";
      $("#a-phone").focus();
      return;
    }
    const title = "Job application — afromeds.com", L = {
      name: "Name",
      phone: "Phone",
      email: "Email",
      city: "City",
      team: "Team",
      experience: "Experience",
      qualification: "Qualification",
      message: "Message"
    };
    const body = [ title, "" ].concat(Object.keys(d).filter(k => String(d[k]).trim()).map(k => `${L[k] || k}: ${String(d[k]).trim()}`)).concat([ "", "(CV attached)" ]).join("\n");
    if (via === "wa") {
      window.open(`https://wa.me/${AC.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
      note.innerHTML = `WhatsApp is opening with your application. Attach your CV there, then press send. <a href="mailto:${AC.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}">Send by email instead</a>`;
    } else {
      location.href = `mailto:${AC.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
      note.textContent = "Your email app is opening with your application. Attach your CV, then press send.";
    }
    GL && GL.pulse();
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
    const uT = {
      value: 0
    }, Q = Math.PI * 2 / NT;
    const world = new THREE.Group, tilt = new THREE.Group, rotor = new THREE.Group;
    scene.add(world);
    world.add(tilt);
    tilt.add(rotor);
    tilt.rotation.x = .62;
    const metal = base => new THREE.ShaderMaterial({
      uniforms: {
        uT: uT,
        uBase: {
          value: base
        },
        uSpin: {
          value: 0
        }
      },
      vertexShader: "varying vec3 vN, vV, vP; void main(){ vP = position; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
      fragmentShader: `uniform float uT, uBase, uSpin; varying vec3 vN, vV, vP;\n      void main(){ float r = length(vP.xz); float rings = .5 + .5 * sin(r * 160.); float ndv = max(dot(normalize(vN), normalize(vV)), 0.);\n        float spec = pow(max(0., normalize(vN).x * .6 + normalize(vN).y * .8), 18.) * .9;\n        float sweep = pow(.5 + .5 * cos(atan(vP.z, vP.x) * 2. - uT * .5), 30.) * .35 * step(.5, normalize(vN).y);\n        float fr = pow(1. - ndv, 3.);\n        vec3 c = vec3(.26, .29, .34) * uBase * (.55 + .25 * rings) + vec3(.8, .9, 1.) * (spec * .7 + sweep) + vec3(.4, .65, 1.) * fr * .55;\n        c += vec3(.5, .75, 1.) * uSpin * .12 * rings;\n        gl_FragColor = vec4(c, 1.);\n        #include <colorspace_fragment>\n      }`
    });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.05, .62, 128, 1), metal(1));
    rotor.add(body);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.75, .25, 128, 1), metal(1.1));
    top.position.y = .43;
    rotor.add(top);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(.32, .38, .42, 48), metal(1.25));
    hub.position.y = .7;
    rotor.add(hub);
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .16, 32), metal(.7));
    knob.position.y = .98;
    rotor.add(knob);
    const LIQ = [ 6271743, 10275327, 8376831, 12901887 ];
    const glass = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uOn: {
          value: 0
        }
      },
      vertexShader: "varying vec3 vN, vV; void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
      fragmentShader: "varying vec3 vN, vV; void main(){ float fr = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.2); float a = .08 + fr * .7; gl_FragColor = vec4(vec3(.8, .9, 1.) * a * 1.4, a); }"
    });
    const tubes = LIQ.map((col, i) => {
      const slot = new THREE.Group, a = i * Q;
      slot.position.set(Math.sin(a) * 1.38, .42, Math.cos(a) * 1.38);
      slot.rotation.y = a;
      rotor.add(slot);
      const lean = new THREE.Group;
      lean.rotation.x = -.55;
      slot.add(lean);
      const hole = new THREE.Mesh(new THREE.CircleGeometry(.27, 40), new THREE.MeshBasicMaterial({
        color: 329224
      }));
      hole.rotation.x = -Math.PI / 2;
      hole.position.y = .02;
      slot.add(hole);
      const lift = new THREE.Group;
      lean.add(lift);
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, 1.5, 40, 1, true), glass.clone());
      tube.position.y = .3;
      lift.add(tube);
      const bottom = new THREE.Mesh(new THREE.SphereGeometry(.2, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glass.clone());
      bottom.position.y = -.45;
      lift.add(bottom);
      const liqMat = new THREE.ShaderMaterial({
        transparent: true,
        uniforms: {
          uC: {
            value: new THREE.Color(col)
          },
          uOn: {
            value: 0
          },
          uT: uT
        },
        vertexShader: "varying vec3 vN, vV; varying float vY; void main(){ vY = position.y; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
        fragmentShader: `uniform vec3 uC; uniform float uOn, uT; varying vec3 vN, vV; varying float vY; void main(){ float fr = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.);\n        float glow = .25 + uOn * 1.1 + .08 * sin(uT * 2. + vY * 6.); vec3 c = uC * glow + uC * fr * .8; gl_FragColor = vec4(c, .85);\n        #include <colorspace_fragment>\n      }`
      });
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .9, 32), liqMat);
      liq.position.y = 0;
      lift.add(liq);
      const liqB = new THREE.Mesh(new THREE.SphereGeometry(.17, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), liqMat);
      liqB.position.y = -.45;
      lift.add(liqB);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(.23, .23, .14, 32), metal(.9));
      cap.position.y = 1.1;
      lift.add(cap);
      return {
        lift: lift,
        liqMat: liqMat,
        glass: [ tube.material, bottom.material ],
        on: 0
      };
    });
    const SN = 220, sp = new Float32Array(SN * 3), sa = new Float32Array(SN);
    for (let i = 0; i < SN; i++) {
      const a = Math.random() * Math.PI * 2, r = 1.9 + Math.random() * .7;
      sp.set([ Math.cos(a) * r, -.2 + Math.random() * .9, Math.sin(a) * r ], i * 3);
      sa[i] = Math.random();
    }
    const sg = new THREE.BufferGeometry;
    sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    sg.setAttribute("aR", new THREE.BufferAttribute(sa, 1));
    const streakU = {
      uV: {
        value: 0
      },
      uPR: {
        value: renderer.getPixelRatio()
      }
    };
    const streaks = new THREE.Points(sg, new THREE.ShaderMaterial({
      uniforms: streakU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: "uniform float uV, uPR; attribute float aR; varying float vA; void main(){ vA = uV * (.3 + aR * .7); vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = (2. + aR * 3.) * uPR * (12. / -mv.z); }",
      fragmentShader: "varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; float a = smoothstep(.5, 0., d) * vA; gl_FragColor = vec4(vec3(.6, .82, 1.) * a, a); }"
    }));
    tilt.add(streaks);
    const bowl = new THREE.Mesh(new THREE.RingGeometry(2.2, 2.26, 160), new THREE.MeshBasicMaterial({
      color: 10275327,
      transparent: true,
      opacity: .45,
      side: THREE.DoubleSide
    }));
    bowl.rotation.x = -Math.PI / 2;
    bowl.position.y = -.35;
    tilt.add(bowl);
    const bowl2 = new THREE.Mesh(new THREE.RingGeometry(2.45, 2.47, 160), new THREE.MeshBasicMaterial({
      color: 10275327,
      transparent: true,
      opacity: .18,
      side: THREE.DoubleSide
    }));
    bowl2.rotation.x = -Math.PI / 2;
    bowl2.position.y = -.35;
    tilt.add(bowl2);
    let composer = null;
    const gpu = (() => {
      try {
        const gl = renderer.getContext(), d = gl.getExtension("WEBGL_debug_renderer_info");
        return d ? gl.getParameter(d.UNMASKED_RENDERER_WEBGL) : "";
      } catch {
        return "";
      }
    })();
    if (!coarse && !/swiftshader|llvmpipe/i.test(gpu)) {
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .5, .5, .3));
      if (OutputPass) composer.addPass(new OutputPass);
    }
    const halfH = () => Math.tan(camera.fov * Math.PI / 360) * camera.position.z, halfW = () => halfH() * camera.aspect;
    const box = $("#crRotor");
    const place = () => {
      const r = box.getBoundingClientRect(), W = innerWidth, H = innerHeight, wpp = halfH() * 2 / H;
      return {
        x: ((r.left + r.width / 2) / W * 2 - 1) * halfW(),
        y: (1 - (r.top + r.height / 2) / H * 2) * halfH() - .2,
        s: Math.min(r.width * .9 * wpp / 5.4, r.height * .9 * wpp / 4.4)
      };
    };
    let cur = null, ang = 0, pulse = 0, t = 0;
    const api = {
      pulse() {
        pulse = 1;
      }
    };
    api.frame = () => {
      const dt = Math.min(.05, clock.getDelta());
      if (!state.reduced) t += dt;
      uT.value = t;
      const tg = place();
      if (!cur) cur = {
        ...tg
      };
      const k = 1 - Math.exp(-8 * dt);
      for (const key in tg) cur[key] = lerp(cur[key], tg[key], k);
      world.position.set(cur.x, cur.y, 0);
      world.scale.setScalar(cur.s);
      const f = clamp(state.f, 0, NT - .001), c = Math.floor(f), fr = f - c, go = c < NT - 1 ? sstep(.6, .97, fr) : 0;
      const target = -(c * Q + go * (Q + Math.PI * 2)) + (state.reduced ? 0 : Math.sin(t * .35) * .03);
      const prev = ang;
      ang = lerp(ang, target, 1 - Math.exp(-7 * dt));
      const vel = Math.abs(ang - prev) / Math.max(dt, .001);
      rotor.rotation.y = ang;
      streakU.uV.value = lerp(streakU.uV.value, clamp(vel / 6), .2);
      streaks.rotation.y = ang * 1.1;
      body.material.uniforms.uSpin.value = top.material.uniforms.uSpin.value = clamp(vel / 6);
      const front = (Math.round(-ang / Q) % NT + NT) % NT, settled = vel < .6;
      pulse = Math.max(0, pulse - dt);
      tubes.forEach((tb, i) => {
        tb.on = lerp(tb.on, i === front && settled ? 1 : 0, 1 - Math.exp(-6 * dt));
        tb.lift.position.y = tb.on * .75 + (i === front ? pulse * .2 : 0);
        tb.liqMat.uniforms.uOn.value = tb.on * 1.3 + pulse * .5;
      });
      tilt.rotation.x = .62 + state.mouse.ny * .05;
      tilt.rotation.z = state.mouse.nx * -.04;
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
  function intro() {
    document.body.classList.add("ready");
    if (state.reduced || STILL) return;
    gsap.fromTo(".cr-title span", {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".cr-copy .eyebrow", ".cr-chs", ".cr-copy .cta-row", ".cr-rail", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .06,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from(".cr-val", {
      y: 40,
      autoAlpha: 0,
      stagger: .08,
      duration: 1.1,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".cr-val-list",
        start: "top 88%",
        once: true
      }
    });
    gsap.from(".cr-form", {
      y: 60,
      autoAlpha: 0,
      duration: 1.2,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".cr-form",
        start: "top 92%",
        once: true
      }
    });
  }
  (async () => {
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
    if (location.hash === "#apply" || location.hash === "#openings") setTimeout(() => goTo($(location.hash)), 900);
  })();
})();