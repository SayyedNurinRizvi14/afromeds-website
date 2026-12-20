(() => {
  const CONFIG = {
    ease: "0.22,1,0.36,1",
    dur: {
      s: .6,
      m: .9,
      l: 1.4
    },
    quoteEndpoint: "",
    signupEndpoint: "",
    contact: window.AFRO_CONTACT,
    next: "enteroftp.html",
    tiers: {
      high: {
        dust: 2200,
        bloom: true
      },
      medium: {
        dust: 1400,
        bloom: true
      },
      low: {
        dust: 700,
        bloom: false
      }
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
  const isMobile = () => matchMedia("(max-width: 860px)").matches || innerWidth / innerHeight <= .8;
  const hfov = d => {
    const a = innerWidth / innerHeight;
    return a >= 1.6 ? d : 2 * Math.atan(Math.tan(d * Math.PI / 360) * 1.6 / a) * 180 / Math.PI;
  };
  const coarse = matchMedia("(pointer: coarse)").matches;
  const TAU = Math.PI * 2;
  const STILL = new URLSearchParams(location.search).has("still");
  const AC = window.AFRO_CONTACT;
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    mouse: {
      nx: 0,
      ny: 0
    },
    q: 0,
    enter: 0,
    leave: 0,
    chap: 0,
    busy: false,
    fill: [ 0, 0, 0, 0, 0 ]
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
  addEventListener("pageshow", e => {
    if (e.persisted) location.reload();
  });
  const form = $("#suForm"), note = $("#suNote"), go = $("#suGo"), goTx = $("#suGoTx");
  const F = {
    name: $("#su-name"),
    type: $("#su-type"),
    org: $("#su-org"),
    cc: $("#su-cc"),
    ph: $("#su-ph"),
    em: $("#su-em"),
    city: $("#su-city"),
    pw: $("#su-pw"),
    terms: $("#su-terms")
  };
  const digits = v => v.replace(/\D/g, "");
  const ok = {
    name: () => F.name.value.trim().replace(/\s+/g, " ").length >= 3 && /[a-zÀ-ɏऀ-ॿ]/i.test(F.name.value),
    type: () => !!F.type.value,
    org: () => F.org.value.trim().length >= 2,
    ph: () => {
      const d = digits(F.ph.value);
      return F.cc.value === "91" ? /^[6-9]\d{9}$/.test(d) : d.length >= 6 && d.length <= 14;
    },
    em: () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(F.em.value.trim())
  };
  function strength(v) {
    if (!v) return 0;
    let s = v.length >= 8 ? 1 : 0;
    if (/[a-z]/i.test(v) && /\d/.test(v)) s++;
    if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s++;
    if (/[^A-Za-z0-9]/.test(v) || v.length >= 12) s++;
    return v.length < 8 ? 1 : Math.max(1, s);
  }
  const METER_TX = [ "Use 8 or more characters with letters and numbers.", "Too short. Use 8 or more characters.", "Fair. Add numbers and letters together.", "Good. A capital letter or a symbol makes it strong.", "Strong password." ];
  const say = (t, k = "") => {
    note.textContent = t;
    note.className = "form-note mono si-note" + (k ? " " + k : "");
  };
  F.ph.addEventListener("input", () => {
    const d = digits(F.ph.value).slice(0, F.cc.value === "91" ? 10 : 14);
    F.ph.value = F.cc.value === "91" && d.length > 5 ? d.slice(0, 5) + " " + d.slice(5) : d;
  });
  F.cc.addEventListener("change", () => {
    F.ph.dispatchEvent(new Event("input"));
    F.ph.placeholder = F.cc.value === "91" ? "98765 43210" : "Number without the country code";
    refresh();
  });
  $("#suEye").addEventListener("click", e => {
    const b = e.currentTarget, show = F.pw.type === "password";
    F.pw.type = show ? "text" : "password";
    b.textContent = show ? "Hide" : "Show";
    b.setAttribute("aria-pressed", show);
    b.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });
  function levels() {
    const s = strength(F.pw.value);
    return [ ok.name() ? 1 : 0, (ok.type() ? .5 : 0) + (ok.org() ? .5 : 0), ok.ph() ? 1 : 0, ok.em() ? 1 : 0, s >= 3 ? 1 : s / 4 ];
  }
  function refresh() {
    const L = levels(), s = strength(F.pw.value);
    F.name.parentElement.classList.toggle("good", ok.name());
    F.org.parentElement.classList.toggle("good", ok.org());
    F.type.parentElement.classList.toggle("good", ok.type());
    F.ph.parentElement.classList.toggle("good", ok.ph());
    F.em.parentElement.classList.toggle("good", ok.em());
    $(".su-meter").dataset.s = s;
    $("#suMeterTx").textContent = METER_TX[s];
    const done = L.filter(v => v >= 1).length;
    $$(".su-seals li").forEach((li, k) => li.classList.toggle("on", L[k] >= 1));
    $("#suState").textContent = `${done} of 5 ready`;
    $("#suTubes").textContent = `${done} / 5 filled`;
    state.fill = L;
    GL && GL.fill(L);
  }
  const fields = [ F.name, F.type, F.org, F.ph, F.em, F.city, F.pw ];
  fields.forEach(i => {
    i.addEventListener("input", () => {
      i.parentElement.classList.remove("bad");
      refresh();
      if (i.dataset.step) GL && GL.stir(+i.dataset.step);
      if (note.classList.contains("err")) say("");
    });
    i.addEventListener("change", refresh);
    i.addEventListener("focus", () => GL && GL.focus(i.dataset.step ? +i.dataset.step : -1));
    i.addEventListener("blur", () => GL && GL.focus(-1));
  });
  F.terms.addEventListener("change", () => F.terms.closest("label").classList.remove("bad"));
  function deny(input, msg) {
    say(msg, "err");
    (input.type === "checkbox" ? input.closest("label") : input.parentElement).classList.add("bad");
    input.focus({
      preventScroll: false
    });
    form.classList.remove("shake");
    void form.offsetWidth;
    form.classList.add("shake");
    GL && GL.deny(input.dataset.step ? +input.dataset.step : -1);
  }
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (state.busy) return;
    if (!ok.name()) return deny(F.name, "Add your full name.");
    if (!ok.type()) return deny(F.type, "Choose the kind of facility you buy for.");
    if (!ok.org()) return deny(F.org, "Add the name of your hospital, clinic or lab.");
    if (!digits(F.ph.value)) return deny(F.ph, "Add your mobile number. We send a code to it.");
    if (!ok.ph()) return deny(F.ph, F.cc.value === "91" ? "An Indian mobile number has 10 digits and starts with 6, 7, 8 or 9." : "Check the number. Leave out the country code.");
    if (!ok.em()) return deny(F.em, "Add a work email, for your quotations and invoices.");
    if (strength(F.pw.value) < 2) return deny(F.pw, "Make the password 8 or more characters, with letters and numbers.");
    if (!F.terms.checked) return deny(F.terms, "Please accept the terms and privacy policy to continue.");
    const to = "+" + F.cc.value + digits(F.ph.value);
    const d = {
      name: F.name.value.trim(),
      facilityType: F.type.value,
      facility: F.org.value.trim(),
      phone: to,
      email: F.em.value.trim(),
      city: F.city.value.trim(),
      updates: $("#su-news").checked
    };
    state.busy = true;
    go.classList.add("busy");
    goTx.textContent = "Creating your account…";
    say("");
    try {
      if (CONFIG.signupEndpoint) {
        const r = await fetch(CONFIG.signupEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...d,
            password: F.pw.value
          }),
          credentials: "include"
        });
        if (!r.ok) throw new Error(r.status === 409 ? "An account with this number or email already exists. Sign in instead." : "We could not create the account just now. Try again, or WhatsApp us.");
      } else {
        await new Promise(r => setTimeout(r, state.reduced ? 200 : 700));
        try {
          sessionStorage.setItem("afro-signup", JSON.stringify(d));
        } catch {}
      }
    } catch (err) {
      state.busy = false;
      go.classList.remove("busy");
      goTx.textContent = "Create account";
      return deny(F.em, err.message);
    }
    goTx.textContent = "Account created";
    say(`Account created. A code is on its way to ${"+" + F.cc.value + " " + F.ph.value}.`, "ok");
    pass(`${CONFIG.next}?to=${encodeURIComponent(to)}&from=signup`);
  });
  function pass(href) {
    const flash = $("#siFlash"), r = $("#suStage").getBoundingClientRect();
    flash.style.setProperty("--fx", (r.left + r.width / 2) / innerWidth * 100 + "%");
    flash.style.setProperty("--fy", clamp((r.top + r.height / 2) / innerHeight, .1, .9) * 100 + "%");
    const leave = () => {
      flash.classList.add("on");
      setTimeout(() => {
        location.href = href;
      }, 520);
    };
    if (GL && !state.reduced && !STILL) {
      if (scrollY > 40) lenis ? lenis.scrollTo(0, {
        duration: .8
      }) : scrollTo(0, 0);
      GL.spin(leave);
    } else leave();
  }
  $("#suBack").addEventListener("click", e => {
    e.preventDefault();
    const f = () => F.name.focus({
      preventScroll: true
    });
    lenis ? lenis.scrollTo(0, {
      duration: 1.6,
      onComplete: f
    }) : (scrollTo({
      top: 0,
      behavior: "smooth"
    }), setTimeout(f, 700));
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
    a.href = `https://wa.me/${AC.whatsapp}?text=${encodeURIComponent("Hello Afromeds, I would like an account for our facility.")}`;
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
  const CHAPS = $$(".si-chap"), prog = $("#siProg");
  ScrollTrigger.create({
    trigger: "#inside",
    start: "top top",
    end: "bottom bottom",
    onUpdate: s => {
      state.q = s.progress;
      prog.style.transform = `scaleX(${s.progress})`;
      const c = s.progress < .36 ? 0 : s.progress < .7 ? 1 : 2;
      if (c !== state.chap) {
        state.chap = c;
        CHAPS.forEach((el, k) => el.classList.toggle("on", k === c));
      }
    }
  });
  const measure = () => {
    const ins = $("#inside").getBoundingClientRect(), H = innerHeight;
    state.enter = clamp((H - ins.top) / H);
    state.leave = clamp((H - ins.bottom) / H);
  };
  addEventListener("scroll", measure, {
    passive: true
  });
  addEventListener("resize", measure);
  measure();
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
  function initGL() {
    const THREE = window.AFRO3.THREE;
    THREE.ColorManagement.enabled = false;
    const {EffectComposer: EffectComposer, RenderPass: RenderPass, UnrealBloomPass: UnrealBloomPass, OutputPass: OutputPass} = window.AFRO3;
    const canvas = $("#gl");
    canvas.style.touchAction = "pan-y";
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        powerPreference: "high-performance"
      });
    } catch (e) {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: false
      });
    }
    const tier = CONFIG.tiers[pickTier(renderer.getContext())];
    renderer.setClearColor(460812, 1);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(innerWidth, innerHeight, false);
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(isMobile() ? 42 : hfov(30), innerWidth / innerHeight, .1, 120), clk = new THREE.Clock;
    const CAMZ = 12;
    camera.position.set(0, 0, CAMZ);
    const R = Math.random, uTime = {
      value: 0
    }, uPR = {
      value: renderer.getPixelRatio()
    }, uFade = {
      value: 1
    };
    const uKey = {
      value: new THREE.Vector3(.6, 1.4, 2)
    }, uCam = {
      value: camera.position
    };
    const COLS = [ 2002912, 5205984, 8212438, 11682970, 16727370 ].map(c => new THREE.Color(c));
    const world = new THREE.Group;
    scene.add(world);
    const rig = new THREE.Group;
    world.add(rig);
    const metalV = `varying vec3 vWN, vWP, vLP; void main(){ vLP = position; vec4 w = modelMatrix * vec4(position, 1.); vWP = w.xyz; vWN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
    const metalF = `uniform vec3 uKey, uCam, uTint; uniform float uFade, uTime, uGlow, uRadial, uTicks;\n    varying vec3 vWN, vWP, vLP;\n    vec3 pal(float t){ t = fract(t); vec3 b = vec3(.12,.56,.88), p = vec3(.49,.31,.84), r = vec3(1.,.24,.29); return t < .5 ? mix(b, p, t * 2.) : mix(p, r, (t - .5) * 2.); }\n    void main(){ vec3 n = normalize(vWN), v = normalize(uCam - vWP), L = normalize(uKey);\n      float coord = mix(vLP.x * 1.7, length(vLP.xz) * 4., uRadial), ang = atan(vLP.z, vLP.x);\n      float grain = .8 + .2 * fract(sin(floor(coord * 70.) * 91.7) * 43758.5);\n      float top = smoothstep(.6, .9, n.y);\n      float tick = uTicks * top * smoothstep(.46, .49, abs(fract(ang / 6.28318 * 96.) - .5));\n      float dif = max(dot(n, L), 0.); vec3 h = normalize(L + v); float nh = max(dot(n, h), 0.);\n      float sp = pow(nh, 60.) * grain * 1.6 + pow(nh, 8.) * .1, fr = pow(1. - max(dot(n, v), 0.), 3.);\n      vec3 accent = mix(pal(vLP.x * .12 + ang * .16 + uTime * .02), uTint, step(.01, length(uTint)));\n      vec3 col = vec3(.05, .055, .072) * grain * (.3 + dif * 1.1) + vec3(.86, .9, 1.) * sp + accent * fr * (.5 + uGlow * 1.6) + accent * tick * (.3 + uGlow);\n      gl_FragColor = vec4(col * uFade, uFade); }`;
    const metal = (u = {}) => new THREE.ShaderMaterial({
      vertexShader: metalV,
      fragmentShader: metalF,
      transparent: true,
      uniforms: {
        uKey: uKey,
        uCam: uCam,
        uFade: uFade,
        uTime: uTime,
        uTint: {
          value: new THREE.Color(0, 0, 0)
        },
        uGlow: {
          value: 0
        },
        uRadial: {
          value: 0
        },
        uTicks: {
          value: 0
        },
        ...u
      }
    });
    const rackU = {
      uFade: {
        value: 1
      }
    };
    const rackMat = metal({
      uFade: rackU.uFade
    });
    const rack = new THREE.Group;
    rig.add(rack);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(5.4, .34, 1.1, 1, 1, 1), rackMat);
    bar.position.y = -.55;
    rack.add(bar);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(5.6, .12, 1.3), rackMat);
    foot.position.y = -1.42;
    rack.add(foot);
    [ -2.55, 2.55 ].forEach(x => {
      const p = new THREE.Mesh(new THREE.BoxGeometry(.14, .9, .9), rackMat);
      p.position.set(x, -.98, 0);
      rack.add(p);
    });
    const rotorU = {
      uFade: {
        value: 0
      }
    };
    const rotor = new THREE.Group;
    rig.add(rotor);
    rotor.position.y = -1.1;
    const disc = (() => {
      const s = new THREE.Shape;
      s.absarc(0, 0, 2.5, 0, TAU, false);
      const h = new THREE.Path;
      h.absarc(0, 0, .42, 0, TAU, true);
      s.holes.push(h);
      for (let i = 0; i < 6; i++) {
        const a = i / 6 * TAU, w = new THREE.Path;
        w.absarc(Math.cos(a) * 1.75, Math.sin(a) * 1.75, .33, 0, TAU, true);
        s.holes.push(w);
      }
      const g = new THREE.ExtrudeGeometry(s, {
        depth: .5,
        bevelEnabled: true,
        bevelThickness: .06,
        bevelSize: .05,
        bevelSegments: 3,
        curveSegments: 96
      });
      g.rotateX(-Math.PI / 2);
      g.translate(0, -.25, 0);
      return g;
    })();
    const rotorMat = metal({
      uFade: rotorU.uFade,
      uRadial: {
        value: 1
      },
      uTicks: {
        value: 1
      }
    });
    const rotorMesh = new THREE.Mesh(disc, rotorMat);
    rotor.add(rotorMesh);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(.36, .42, .8, 48), metal({
      uFade: rotorU.uFade,
      uRadial: {
        value: 1
      }
    }));
    hub.position.y = .2;
    rotor.add(hub);
    const streakMat = new THREE.ShaderMaterial({
      uniforms: {
        uS: {
          value: 0
        },
        uFade: rotorU.uFade,
        uTime: uTime
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform float uS, uFade, uTime; varying vec2 vUv; void main(){ float a = vUv.x, r = vUv.y;\n      vec3 b = vec3(.12,.56,.88), p = vec3(.49,.31,.84), rd = vec3(1.,.24,.29); float w = .5 + .5 * sin((a + uTime * uS * .5) * 6.28318 * 3.);\n      vec3 c = w < .5 ? mix(b, p, w * 2.) : mix(p, rd, (w - .5) * 2.); float band = pow(sin(r * 3.14159), 3.);\n      gl_FragColor = vec4(c * band * uS * 1.5 * uFade, band * uS * uFade); }`
    });
    const streakG = new THREE.RingGeometry(1.2, 2.7, 160, 1);
    streakG.rotateX(-Math.PI / 2);
    {
      const uv = streakG.attributes.uv, pos = streakG.attributes.position;
      for (let i = 0; i < uv.count; i++) {
        const x = pos.getX(i), z = pos.getZ(i);
        uv.setXY(i, Math.atan2(z, x) / TAU + .5, (Math.hypot(x, z) - 1.2) / 1.5);
      }
    }
    const streak = new THREE.Mesh(streakG, streakMat);
    streak.position.y = .9;
    rotor.add(streak);
    const TUBE_H = 2.5, TR = .26;
    const prof = [];
    for (let i = 0; i <= 10; i++) {
      const a = i / 10 * Math.PI / 2;
      prof.push(new THREE.Vector2(Math.sin(a) * TR, -TUBE_H / 2 + TR - Math.cos(a) * TR));
    }
    prof.push(new THREE.Vector2(TR, TUBE_H / 2));
    prof.push(new THREE.Vector2(TR + .03, TUBE_H / 2 + .03));
    const glassG = new THREE.LatheGeometry(prof, 48);
    const liqProf = prof.slice(0, 11).map(p => new THREE.Vector2(p.x * .86, p.y * .995 + .012));
    liqProf.push(new THREE.Vector2(TR * .86, TUBE_H / 2 - .1));
    liqProf.unshift(new THREE.Vector2(0, liqProf[0].y));
    const liqG = new THREE.LatheGeometry(liqProf, 40);
    const topG = new THREE.CircleGeometry(TR * .86, 40);
    topG.rotateX(-Math.PI / 2);
    const capG = new THREE.CylinderGeometry(TR + .07, TR + .07, .36, 40);
    const glassMat = new THREE.ShaderMaterial({
      uniforms: {
        uFade: uFade,
        uCam: uCam,
        uTime: uTime
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      vertexShader: `varying vec3 vN, vV, vP; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform float uFade; varying vec3 vN, vV, vP; void main(){ float fr = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.2);\n      float strip = smoothstep(.06, 0., abs(atan(vP.z, vP.x) - .9)) * .5 + smoothstep(.05, 0., abs(atan(vP.z, vP.x) + 2.3)) * .25;\n      vec3 c = vec3(.75, .85, 1.) * (fr * .55 + strip * .7 + .02); gl_FragColor = vec4(c * uFade, (fr * .5 + strip * .5) * uFade); }`
    });
    const liqV = `uniform float uTime, uLevel, uStir; varying vec3 vN, vV, vP; void main(){ vP = position; vec3 p = position;\n    float top = -${(TUBE_H / 2).toFixed(2)} + .06 + uLevel * ${(TUBE_H - .5).toFixed(2)};\n    if (p.y > top) p.y = top + sin(p.x * 18. + uTime * 4.) * .012 * uStir + sin(p.z * 15. + uTime * 3.) * .01 * uStir;\n    vec4 w = modelMatrix * vec4(p, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`;
    const liqF = `uniform vec3 uC; uniform float uFade, uLevel, uGlow, uTime; varying vec3 vN, vV, vP; void main(){ if (uLevel < .01) discard;\n    float fr = pow(1. - abs(dot(normalize(vN), normalize(vV))), 1.6); float h = clamp((vP.y + ${(TUBE_H / 2).toFixed(2)}) / ${(TUBE_H - .4).toFixed(2)}, 0., 1.);\n    float bub = smoothstep(.97, 1., fract(sin(floor(vP.y * 30. - uTime * 2.) * 12.9 + floor(atan(vP.z, vP.x) * 6.)) * 43758.5)) * .5;\n    vec3 c = uC * (.35 + h * .5 + fr * 1.1 + uGlow * .6) + vec3(1.) * (fr * .15 + bub * .2);\n    gl_FragColor = vec4(c * uFade, .92 * uFade); }`;
    const tubes = [];
    for (let i = 0; i < 5; i++) {
      const g = new THREE.Group;
      rig.add(g);
      const lU = {
        uC: {
          value: COLS[i]
        },
        uFade: uFade,
        uLevel: {
          value: 0
        },
        uGlow: {
          value: 0
        },
        uTime: uTime,
        uStir: {
          value: 0
        }
      };
      const liq = new THREE.Mesh(liqG, new THREE.ShaderMaterial({
        uniforms: lU,
        vertexShader: liqV,
        fragmentShader: liqF,
        transparent: true
      }));
      g.add(liq);
      const glass = new THREE.Mesh(glassG, glassMat);
      glass.renderOrder = 2;
      g.add(glass);
      const capMat = metal({
        uTint: {
          value: COLS[i]
        },
        uGlow: {
          value: .4
        }
      });
      const cap = new THREE.Mesh(capG, capMat);
      cap.position.y = TUBE_H / 2 + 1.6;
      g.add(cap);
      cap.visible = false;
      tubes.push({
        g: g,
        lU: lU,
        cap: cap,
        capMat: capMat,
        level: 0,
        target: 0,
        capped: false,
        stir: 0,
        glow: 0
      });
    }
    const rackPos = i => new THREE.Vector3((i - 2) * 1, .15, 0);
    const rotorPos = i => {
      const a = i / 6 * TAU;
      return new THREE.Vector3(Math.cos(a) * 1.75, -1.1 + .55, -Math.sin(a) * 1.75);
    };
    const AX = new THREE.Vector3;
    const SN = 240, sp0 = new Float32Array(SN * 3), sv = new Float32Array(SN * 3), sb = new Float32Array(SN).fill(-99), sc = new Float32Array(SN * 3);
    const sg = new THREE.BufferGeometry;
    sg.setAttribute("position", new THREE.BufferAttribute(sp0, 3));
    sg.setAttribute("aV", new THREE.BufferAttribute(sv, 3));
    sg.setAttribute("aB", new THREE.BufferAttribute(sb, 1));
    sg.setAttribute("aC", new THREE.BufferAttribute(sc, 3));
    rig.add(Object.assign(new THREE.Points(sg, new THREE.ShaderMaterial({
      uniforms: {
        uTime: uTime,
        uPR: uPR,
        uFade: uFade
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uPR; attribute vec3 aV, aC; attribute float aB; varying float vA; varying vec3 vC; void main(){ float age = uTime - aB; vA = age < 0. || age > 1. ? 0. : 1. - age; vC = aC;\n      vec3 p = position + aV * age - vec3(0., 1.2 * age * age, 0.); vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = vA * 3. * uPR * (10. / -mv.z); }`,
      fragmentShader: `uniform float uFade; varying float vA; varying vec3 vC; void main(){ float d = length(gl_PointCoord - .5); if (d > .5 || vA <= 0.) discard; float s = smoothstep(.5, 0., d);\n      vec3 c = mix(vC, vec3(1.), vA * vA) * s * vA * 1.6; gl_FragColor = vec4(c * uFade, s * vA * uFade); }`
    })), {
      frustumCulled: false
    }));
    let sparkI = 0;
    const sparks = (p, col, n = 50) => {
      for (let i = 0; i < n; i++) {
        const j = sparkI++ % SN, a = R() * TAU, v = .5 + R() * 1.5;
        sp0.set([ p.x, p.y, p.z ], j * 3);
        sv.set([ Math.cos(a) * v, R() * 1.6 + .4, Math.sin(a) * v ], j * 3);
        sc.set([ col.r, col.g, col.b ], j * 3);
        sb[j] = uTime.value;
      }
      [ "position", "aV", "aB", "aC" ].forEach(k => sg.attributes[k].needsUpdate = true);
    };
    const poolMat = new THREE.ShaderMaterial({
      uniforms: {
        uFade: uFade,
        uI: {
          value: .7
        },
        uTime: uTime
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform float uFade, uI, uTime; varying vec2 vUv; void main(){ vec2 q = vUv - .5; float d = length(q * vec2(1., 1.)); float g = smoothstep(.5, 0., d); g *= g;\n      float a = atan(q.y, q.x) + uTime * .1; float w = .5 + .5 * sin(a); vec3 c = mix(vec3(.12,.56,.88), vec3(1.,.24,.29), w); c = mix(c, vec3(.49,.31,.84), .4);\n      gl_FragColor = vec4(c * g * uI * uFade, g * uFade); }`
    });
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), poolMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = -1.5;
    rig.add(pool);
    const AN = tier.dust, ap = new Float32Array(AN * 3), ar = new Float32Array(AN);
    for (let i = 0; i < AN; i++) {
      ap.set([ (R() - .5) * 32, (R() - .5) * 20, -16 + R() * 20 ], i * 3);
      ar[i] = R();
    }
    const ag = new THREE.BufferGeometry;
    ag.setAttribute("position", new THREE.BufferAttribute(ap, 3));
    ag.setAttribute("aR", new THREE.BufferAttribute(ar, 1));
    scene.add(Object.assign(new THREE.Points(ag, new THREE.ShaderMaterial({
      uniforms: {
        uTime: uTime,
        uPR: uPR
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uPR; attribute float aR; varying float vR; void main(){ vec3 p = position; p.y += sin(uTime * .2 + aR * 40.) * .3 + uTime * .05 * (aR - .4); p.y = mod(p.y + 10., 20.) - 10.; p.x += cos(uTime * .15 + aR * 30.) * .25;\n      vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; vR = aR; gl_PointSize = (1. + aR * 2.4) * uPR * (8. / -mv.z); }`,
      fragmentShader: `varying float vR; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; float s = smoothstep(.5, 0., d);\n      vec3 c = vR < .4 ? vec3(.12,.4,.8) : vR < .7 ? vec3(.35,.22,.7) : vec3(.75,.2,.3); gl_FragColor = vec4(c * s * .5, s * .5);\n      #include <colorspace_fragment>\n    }`
    })), {
      frustumCulled: false
    }));
    let composer = null, bloom = null;
    if (tier.bloom) {
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .8, .6, .14);
      composer.addPass(bloom);
      if (OutputPass) composer.addPass(new OutputPass);
    }
    const halfH = () => Math.tan(camera.fov * Math.PI / 360) * CAMZ, halfW = () => halfH() * camera.aspect;
    const box = el => {
      const r = el.getBoundingClientRect();
      return {
        cx: r.left + r.width / 2,
        cy: r.top + r.height / 2,
        w: r.width,
        h: r.height
      };
    };
    const place = () => {
      const W = innerWidth, H = innerHeight, a = box($("#suStage")), b = box($("#suStage2")), t = sstep(0, 1, state.enter);
      const cx = lerp(a.cx, b.cx, t), cy = lerp(a.cy, b.cy, t), w = lerp(a.w, b.w, t), h = lerp(a.h, b.h, t), upp = 2 * halfH() / H;
      const s = clamp(Math.min(w / 6.4, h / (isMobile() ? 4.4 : 5.6)) * upp, .25, 1.3);
      return {
        x: (cx / W * 2 - 1) * halfW(),
        y: (1 - cy / H * 2) * halfH(),
        s: s,
        fade: 1 - sstep(0, .7, state.leave) * .8
      };
    };
    let cur = null, spin = 0, spinning = false, rotA = 0, focusI = -1, deny = 0, denyI = -1, mixR = 0;
    const cam = {
      z: CAMZ
    };
    const api = {
      fill(L) {
        L.forEach((v, i) => {
          const t = tubes[i];
          t.target = v;
          const full = v >= 1;
          if (full && !t.capped) {
            t.capped = true;
            t.cap.visible = true;
            t.cap.position.y = TUBE_H / 2 + 1.6;
            gsap.to(t.cap.position, {
              y: TUBE_H / 2 + .14,
              duration: state.reduced ? .01 : .75,
              delay: .35,
              ease: "bounce.out",
              onComplete: () => {
                const p = new THREE.Vector3(0, TUBE_H / 2 + .2, 0);
                t.g.localToWorld(p);
                rig.worldToLocal(p);
                sparks(p, COLS[i]);
                t.glow = 1;
              }
            });
          } else if (!full && t.capped) {
            t.capped = false;
            gsap.to(t.cap.position, {
              y: TUBE_H / 2 + 1.6,
              duration: .45,
              ease: "power2.in",
              onComplete: () => {
                if (!t.capped) t.cap.visible = false;
              }
            });
          }
        });
      },
      stir(i) {
        if (tubes[i]) tubes[i].stir = 1;
      },
      focus(i) {
        focusI = i;
      },
      deny(i) {
        deny = 1;
        denyI = i;
      },
      spin(cb) {
        spinning = true;
        const tl = gsap.timeline({
          onComplete: cb
        });
        tl.to(api, {
          _m: 1,
          duration: 1.1,
          ease: "power3.inOut"
        }, 0).to(spinState, {
          v: 1,
          duration: 1.6,
          ease: "power2.in"
        }, .7).to(cam, {
          z: 7.5,
          duration: 1.8,
          ease: "power2.in"
        }, .6);
        if (bloom) tl.to(bloom, {
          strength: 2.2,
          duration: 1.2,
          ease: "power2.in"
        }, 1.1);
        tl.to({}, {
          duration: .1
        });
      },
      _m: 0
    };
    const spinState = {
      v: 0
    };
    api.frame = () => {
      const dt = Math.min(.05, clk.getDelta());
      uTime.value += dt;
      const t = uTime.value;
      const tg = place();
      if (!cur) cur = {
        ...tg
      };
      const k = 1 - Math.exp(-6 * dt);
      for (const key in tg) cur[key] = lerp(cur[key], tg[key], k);
      world.position.set(cur.x, cur.y, 0);
      world.scale.setScalar(cur.s);
      uFade.value = cur.fade;
      const want = Math.max(state.reduced ? state.enter > .5 ? 1 : 0 : sstep(.1, .9, state.enter), api._m);
      mixR = lerp(mixR, want, spinning ? 1 : 1 - Math.exp(-5 * dt));
      const m = mixR, em = m * m * (3 - 2 * m);
      rackU.uFade.value = (1 - sstep(.2, .7, m)) * cur.fade;
      rotorU.uFade.value = sstep(.25, .75, m) * cur.fade;
      rack.visible = rackU.uFade.value > .01;
      rotor.visible = rotorU.uFade.value > .01;
      const mx = coarse ? Math.sin(t * .3) * .3 : state.mouse.nx, my = coarse ? Math.cos(t * .23) * .2 : state.mouse.ny;
      rig.rotation.x = lerp(.08 + my * .05, .78, em);
      rig.rotation.y = lerp(mx * .22, mx * .1, em);
      rig.position.y = lerp(0, .6, em);
      const sp = spinState.v;
      rotA += dt * (sp * sp * 26 + (spinning ? 0 : .12));
      const chapA = state.chap * TAU / 3 * em;
      rotor.rotation.y = rotA + chapA;
      streakMat.uniforms.uS.value = sp;
      tubes.forEach((tb, i) => {
        tb.level = lerp(tb.level, tb.target, 1 - Math.exp(-3 * dt));
        tb.lU.uLevel.value = tb.level;
        tb.stir = Math.max(0, tb.stir - dt * 1.5);
        tb.lU.uStir.value = .3 + tb.stir * 2;
        const f = focusI === i ? 1 : 0;
        tb.glow = lerp(tb.glow, f, 1 - Math.exp(-4 * dt));
        tb.lU.uGlow.value = tb.glow;
        tb.capMat.uniforms.uGlow.value = .4 + tb.glow;
        const a = rackPos(i), b = rotorPos(i).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotA + chapA);
        const lift = Math.sin(em * Math.PI) * 1.4;
        tb.g.position.set(lerp(a.x, b.x, em), lerp(a.y, b.y, em) + lift + (focusI === i ? .12 : 0) * (1 - em) + Math.sin(t * 1.2 + i) * .03 * (1 - em), lerp(a.z, b.z, em));
        const ang = Math.atan2(b.z, b.x);
        tb.g.quaternion.setFromAxisAngle(AX.set(-Math.sin(ang), 0, Math.cos(ang)), .55 * em);
        tb.g.scale.setScalar(1 - em * .3);
        if (deny > 0 && (denyI === i || denyI < 0)) tb.g.position.x += Math.sin(t * 60) * .04 * deny;
      });
      deny = Math.max(0, deny - dt * 1.6);
      poolMat.uniforms.uI.value = .55 + state.fill.reduce((a, b) => a + b, 0) * .08 + sp * 1.5;
      uKey.value.set(lerp(uKey.value.x, mx * 3 + .6, .06), lerp(uKey.value.y, 1.6 - my * 2, .06), 2);
      camera.position.x = lerp(camera.position.x, mx * .3, .04);
      camera.position.y = lerp(camera.position.y, -my * .2, .04);
      camera.position.z = cam.z;
      const c = spinning ? world.position : new THREE.Vector3(camera.position.x * .5, camera.position.y * .5, 0);
      camera.lookAt(c.x, c.y, 0);
      if (composer) composer.render(); else renderer.render(scene, camera);
    };
    addEventListener("resize", () => {
      camera.aspect = innerWidth / innerHeight;
      camera.fov = isMobile() ? 42 : hfov(30);
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
      composer && composer.setSize(innerWidth, innerHeight);
    });
    return api;
  }
  function intro() {
    document.body.classList.add("ready");
    if (state.reduced || STILL) return;
    gsap.fromTo([ ".si-t1", ".si-t2" ], {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 50
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".si-eyebrow", ".si-lede", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from(".su-seals li", {
      opacity: 0,
      y: 20,
      stagger: .06,
      duration: 1.1,
      delay: .6
    });
    gsap.from(".su-card", {
      y: 50,
      autoAlpha: 0,
      duration: 1.3,
      delay: .7,
      immediateRender: false
    });
    gsap.from(".si-band .help-card", {
      y: 50,
      autoAlpha: 0,
      duration: 1.2,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".si-band",
        start: "top 90%",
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
      GL = null;
    }
    refresh();
    await Promise.race([ document.fonts.ready, new Promise(r => setTimeout(r, 2e3)) ]);
    intro();
    ScrollTrigger.refresh();
    measure();
  })();
})();