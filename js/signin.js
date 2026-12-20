(() => {
  const CONFIG = {
    ease: "0.22,1,0.36,1",
    dur: {
      s: .6,
      m: .9,
      l: 1.4
    },
    quoteEndpoint: "",
    authEndpoint: "",
    contact: window.AFRO_CONTACT,
    next: {
      otp: "enteroftp.html",
      pw: "myaccount.html"
    },
    tiers: {
      high: {
        dust: 2200,
        floor: 3200,
        bloom: true
      },
      medium: {
        dust: 1400,
        floor: 2200,
        bloom: true
      },
      low: {
        dust: 700,
        floor: 1200,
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
    locks: 0,
    mode: "otp",
    busy: false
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
  const form = $("#siForm"), note = $("#siNote"), go = $("#siGo"), goTx = $("#siGoTx"), hero = $("#hero");
  const ph = $("#si-ph"), cc = $("#si-cc"), em = $("#si-em"), pw = $("#si-pw");
  const tabs = $$(".si-tab"), panes = {
    otp: $("#paneOtp"),
    pw: $("#panePw")
  };
  const digits = v => v.replace(/\D/g, "");
  const phoneOk = () => {
    const d = digits(ph.value);
    return cc.value === "91" ? /^[6-9]\d{9}$/.test(d) : d.length >= 6 && d.length <= 14;
  };
  const emailOk = () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim());
  const pwOk = () => pw.value.length >= 6;
  const say = (t, k = "") => {
    note.textContent = t;
    note.className = "form-note mono si-note" + (k ? " " + k : "");
  };
  function setMode(m, focus) {
    state.mode = m;
    tabs.forEach(t => {
      const on = t.dataset.mode === m;
      t.classList.toggle("on", on);
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
    });
    $(".si-tabs").classList.toggle("pw", m === "pw");
    panes.otp.hidden = m !== "otp";
    panes.pw.hidden = m !== "pw";
    goTx.textContent = m === "otp" ? "Send code" : "Sign in";
    say("");
    refresh();
    if (focus) (m === "otp" ? ph : em).focus({
      preventScroll: true
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => setMode(t.dataset.mode, true));
    t.addEventListener("keydown", e => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const n = tabs[(i + 1) % 2];
      setMode(n.dataset.mode);
      n.focus();
    });
  });
  if (new URLSearchParams(location.search).get("m") === "email") setMode("pw");
  if (new URLSearchParams(location.search).get("reset") === "1") say("Password changed. Sign in with your new password.", "ok");
  ph.addEventListener("input", () => {
    const d = digits(ph.value).slice(0, cc.value === "91" ? 10 : 14);
    ph.value = cc.value === "91" && d.length > 5 ? d.slice(0, 5) + " " + d.slice(5) : d;
  });
  cc.addEventListener("change", () => {
    ph.dispatchEvent(new Event("input"));
    ph.placeholder = cc.value === "91" ? "98765 43210" : "Number without the country code";
    refresh();
  });
  $("#siEye").addEventListener("click", e => {
    const b = e.currentTarget, show = pw.type === "password";
    pw.type = show ? "text" : "password";
    b.textContent = show ? "Hide" : "Show";
    b.setAttribute("aria-pressed", show);
    b.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });
  function count() {
    return state.mode === "otp" ? phoneOk() ? 1 : 0 : (emailOk() ? 1 : 0) + (emailOk() && pwOk() ? 1 : 0);
  }
  const STATE_TX = [ "Door locked", "Identity confirmed", "Ready to open", "Door open" ];
  function setLocks(n) {
    if (n === state.locks) return;
    const up = n > state.locks;
    state.locks = n;
    $$(".si-seals li").forEach((li, k) => li.classList.toggle("on", k < n));
    hero.classList.remove("lk0", "lk1", "lk2", "lk3");
    hero.classList.add("lk" + n);
    $("#siRings").textContent = `${n} / 3 locked`;
    $("#siState").textContent = STATE_TX[n];
    GL && GL.lock(n, up);
  }
  function refresh() {
    ph.parentElement.classList.toggle("good", phoneOk());
    em.parentElement.classList.toggle("good", emailOk());
    [ ph, em, pw ].forEach(i => i.parentElement.classList.remove("bad"));
    if (!state.busy) setLocks(count());
  }
  [ ph, em, pw ].forEach(i => {
    i.addEventListener("input", () => {
      refresh();
      GL && GL.key();
      if (note.classList.contains("err")) say("");
    });
    i.addEventListener("focus", () => GL && GL.scan(1));
    i.addEventListener("blur", () => GL && GL.scan(0));
  });
  function deny(input, msg) {
    say(msg, "err");
    input.parentElement.classList.add("bad");
    input.focus({
      preventScroll: true
    });
    form.classList.remove("shake");
    void form.offsetWidth;
    form.classList.add("shake");
    GL && GL.deny();
  }
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (state.busy) return;
    let href, payload;
    if (state.mode === "otp") {
      if (!digits(ph.value)) return deny(ph, "Enter your mobile number.");
      if (!phoneOk()) return deny(ph, cc.value === "91" ? "An Indian mobile number has 10 digits and starts with 6, 7, 8 or 9." : "Check the number. Leave out the country code.");
      const to = "+" + cc.value + digits(ph.value);
      payload = {
        method: "otp",
        phone: to
      };
      href = `${CONFIG.next.otp}?to=${encodeURIComponent(to)}&from=signin`;
    } else {
      if (!emailOk()) return deny(em, "Enter the email address you registered with.");
      if (!pwOk()) return deny(pw, "Your password has at least 6 characters.");
      payload = {
        method: "password",
        email: em.value.trim(),
        password: pw.value,
        remember: $("#si-rem").checked
      };
      href = CONFIG.next.pw;
    }
    state.busy = true;
    go.classList.add("busy");
    setLocks(2);
    goTx.textContent = state.mode === "otp" ? "Sending your code…" : "Checking…";
    say("");
    try {
      if (CONFIG.authEndpoint) {
        const r = await fetch(CONFIG.authEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload),
          credentials: "include"
        });
        if (!r.ok) throw new Error(r.status === 401 ? "That email and password do not match." : "We could not sign you in just now. Try again, or WhatsApp us.");
      } else {
        await new Promise(r => setTimeout(r, state.reduced ? 200 : 900));
        try {
          sessionStorage.setItem("afro-signin", JSON.stringify({
            to: payload.phone || payload.email,
            at: Date.now()
          }));
        } catch {}
      }
    } catch (err) {
      state.busy = false;
      go.classList.remove("busy");
      goTx.textContent = state.mode === "otp" ? "Send code" : "Sign in";
      setLocks(count());
      return deny(state.mode === "otp" ? ph : pw, err.message || "Something went wrong. Try again.");
    }
    setLocks(3);
    goTx.textContent = "Door open";
    say(state.mode === "otp" ? `Code sent to ${"+" + cc.value + " " + ph.value}. Taking you through…` : "Signed in. Taking you through…", "ok");
    pass(href);
  });
  function pass(href) {
    const flash = $("#siFlash"), r = $("#siDoor").getBoundingClientRect();
    flash.style.setProperty("--fx", (r.left + r.width / 2) / innerWidth * 100 + "%");
    flash.style.setProperty("--fy", (r.top + r.height / 2) / innerHeight * 100 + "%");
    const leave = () => {
      flash.classList.add("on");
      setTimeout(() => {
        location.href = href;
      }, 520);
    };
    if (GL && !state.reduced && !STILL) GL.open(leave); else leave();
  }
  $("#siHelp").href = `https://wa.me/${AC.whatsapp}?text=${encodeURIComponent("Hello Afromeds, I need help signing in to my account.")}`;
  $("#siBack").addEventListener("click", e => {
    e.preventDefault();
    const f = () => (state.mode === "otp" ? ph : em).focus({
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
      if (state.reduced || el.classList.contains("si-go")) return;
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
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(isMobile() ? 44 : hfov(30), innerWidth / innerHeight, .1, 120), clk = new THREE.Clock;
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
      value: new THREE.Vector3(.6, 1.2, 2)
    }, uCam = {
      value: camera.position
    }, uDeny = {
      value: 0
    }, uOpen = {
      value: 0
    };
    const LOCK = new THREE.Color(6284213);
    const world = new THREE.Group;
    scene.add(world);
    const door = new THREE.Group;
    world.add(door);
    const metalV = `varying vec3 vWN, vWP, vLP; void main(){ vLP = position; vec4 w = modelMatrix * vec4(position, 1.); vWP = w.xyz; vWN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
    const metalF = `uniform vec3 uKey, uCam, uLockCol; uniform float uTime, uFade, uGlow, uDeny, uLock, uTicks, uDark, uHue;\n    varying vec3 vWN, vWP, vLP;\n    vec3 pal(float t){ t = fract(t); vec3 b = vec3(.12,.56,.88), p = vec3(.49,.31,.84), r = vec3(1.,.24,.29); return t < .5 ? mix(b, p, t * 2.) : mix(p, r, (t - .5) * 2.); }\n    void main(){\n      vec3 n = normalize(vWN), v = normalize(uCam - vWP), L = normalize(uKey);\n      float ang = atan(vLP.y, vLP.x), r = length(vLP.xy), face = smoothstep(.6, .9, abs(n.z));\n      float grain = .78 + .22 * fract(sin(floor(r * 260.) * 91.7) * 43758.5);\n      float has = step(.5, uTicks);\n      float tick = has * face * smoothstep(.455, .49, abs(fract(ang / 6.28318 * uTicks) - .5)) * smoothstep(.0, .02, fract(r * 3.1) - .55);\n      float major = has * face * smoothstep(.488, .498, abs(fract(ang / 6.28318 * uTicks / 5.) - .5));\n      vec3 base = vec3(.05, .055, .072) * grain * (1. - uDark * .5);\n      float dif = max(dot(n, L), 0.);\n      vec3 h = normalize(L + v); float nh = max(dot(n, h), 0.);\n      float sp = pow(nh, 70.) * grain * 1.8 + pow(nh, 9.) * .1;\n      float fr = pow(1. - max(dot(n, v), 0.), 3.);\n      vec3 accent = mix(pal(ang / 6.28318 + uHue + uTime * .025), uLockCol, uLock);\n      vec3 col = base * (.3 + dif * 1.1) + vec3(.86, .9, 1.) * sp * (1. - uDark * .6)\n        + accent * fr * (.55 + uGlow * 1.8)\n        + accent * (tick * .22 + major * .55) * (.35 + uGlow + uLock * .6)\n        + accent * (1. - face) * (.1 + uGlow * .5 + uLock * .25);\n      col = mix(col, vec3(1., .16, .22) * (.35 + fr + tick * .4), uDeny * .55);\n      gl_FragColor = vec4(col * uFade, uFade);\n    }`;
    const metal = (extra = {}) => new THREE.ShaderMaterial({
      vertexShader: metalV,
      fragmentShader: metalF,
      transparent: true,
      uniforms: {
        uKey: uKey,
        uCam: uCam,
        uTime: uTime,
        uFade: uFade,
        uDeny: uDeny,
        uLockCol: {
          value: LOCK
        },
        uGlow: {
          value: 0
        },
        uLock: {
          value: 0
        },
        uTicks: {
          value: 120
        },
        uDark: {
          value: 0
        },
        uHue: {
          value: 0
        },
        ...extra
      }
    });
    const annulus = (r0, r1, depth, seg = 160) => {
      const s = new THREE.Shape;
      s.absarc(0, 0, r1, 0, TAU, false);
      const h = new THREE.Path;
      h.absarc(0, 0, r0, 0, TAU, true);
      s.holes.push(h);
      const g = new THREE.ExtrudeGeometry(s, {
        depth: depth,
        bevelEnabled: true,
        bevelThickness: .03,
        bevelSize: .022,
        bevelSegments: 2,
        curveSegments: seg
      });
      g.translate(0, 0, -depth / 2);
      return g;
    };
    const frameMat = metal({
      uTicks: {
        value: 64
      },
      uHue: {
        value: .5
      }
    });
    const frame = new THREE.Mesh(annulus(2.2, 2.66, .34), frameMat);
    door.add(frame);
    const BOLTS = 16, boltMat = metal({
      uTicks: {
        value: 1
      }
    }), bolts = new THREE.InstancedMesh(new THREE.BoxGeometry(.16, .26, .2), boltMat, BOLTS);
    door.add(bolts);
    const bm = new THREE.Object3D;
    const placeBolts = out => {
      for (let i = 0; i < BOLTS; i++) {
        const a = i / BOLTS * TAU + TAU / 32, r = 2.62 + out * .2;
        bm.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
        bm.rotation.set(0, 0, a - Math.PI / 2);
        bm.updateMatrix();
        bolts.setMatrixAt(i, bm.matrix);
      }
      bolts.instanceMatrix.needsUpdate = true;
    };
    placeBolts(0);
    const idxMat = new THREE.MeshBasicMaterial({
      color: 16777215,
      transparent: true
    });
    const idx = new THREE.Mesh(new THREE.ConeGeometry(.09, .2, 3), idxMat);
    idx.rotation.z = Math.PI;
    idx.position.set(0, 2.12, .2);
    door.add(idx);
    const RD = [ [ 1.72, 2.14, .26, 120, -0 ], [ 1.28, 1.68, .3, 96, .33 ], [ .86, 1.24, .34, 72, .66 ] ];
    const rings = RD.map(([r0, r1, d, ticks, hue], k) => {
      const mat = metal({
        uTicks: {
          value: ticks
        },
        uHue: {
          value: hue
        }
      });
      const mesh = new THREE.Mesh(annulus(r0, r1, d), mat);
      door.add(mesh);
      const mk = new THREE.Mesh(new THREE.BoxGeometry(.07, r1 - r0 - .08, d + .06), new THREE.MeshBasicMaterial({
        color: 9344419,
        transparent: true
      }));
      mk.position.set(0, (r0 + r1) / 2, 0);
      mesh.add(mk);
      return {
        mesh: mesh,
        mat: mat,
        mk: mk,
        r: (r0 + r1) / 2,
        ang: (k + 1) * 1.9 + R() * .6,
        dir: k % 2 ? -1 : 1,
        speed: .16 - k * .03,
        locked: false,
        glow: 0,
        z: 0
      };
    });
    const iris = new THREE.Group;
    door.add(iris);
    const blades = [], BL = 8, bladeMat = metal({
      uTicks: {
        value: 0
      },
      uDark: {
        value: .4
      },
      uHue: {
        value: .2
      }
    });
    for (let i = 0; i < BL; i++) {
      const a0 = i / BL * TAU + .012, a1 = (i + 1) / BL * TAU - .012, s = new THREE.Shape;
      s.moveTo(Math.cos(a0) * .05, Math.sin(a0) * .05);
      s.absarc(0, 0, .82, a0, a1, false);
      s.lineTo(Math.cos(a1) * .05, Math.sin(a1) * .05);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: .1,
        bevelEnabled: true,
        bevelThickness: .015,
        bevelSize: .012,
        bevelSegments: 1,
        curveSegments: 24
      });
      g.translate(0, 0, -.05);
      const m = new THREE.Mesh(g, bladeMat);
      iris.add(m);
      blades.push({
        m: m,
        mid: (a0 + a1) / 2
      });
    }
    const sprite = (size, z, frag, extra = {}) => {
      const u = {
        uPR: uPR,
        uFade: uFade,
        uTime: uTime,
        ...extra
      };
      const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.ShaderMaterial({
        uniforms: u,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
        fragmentShader: "varying vec2 vUv;\n" + frag.split("gl_PointCoord").join("vUv")
      }));
      m.position.z = z;
      m.renderOrder = -1;
      door.add(m);
      return u;
    };
    const coreU = sprite(2.4, -.12, `uniform float uFade, uTime, uI; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard;\n      float g = pow(smoothstep(.5, 0., d), 2.2); vec3 c = mix(vec3(.49,.31,.84), vec3(1.), smoothstep(.2, 0., d)) * g * uI;\n      gl_FragColor = vec4(c * uFade, g * uFade);\n      #include <colorspace_fragment>\n    }`, {
      uI: {
        value: .5
      }
    });
    const haloU = sprite(8.6, -.42, `uniform float uFade, uTime, uI, uLock; uniform vec3 uLockCol; void main(){ vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard;\n      float a = atan(q.y, q.x) / 6.28318 + .5 + uTime * .04; vec3 b = vec3(.12,.56,.88), p = vec3(.49,.31,.84), r = vec3(1.,.24,.29);\n      float w = .5 + .5 * sin(a * 6.28318); vec3 pc = w < .5 ? mix(b, p, w * 2.) : mix(p, r, (w - .5) * 2.); pc = mix(pc, uLockCol, uLock * .7);\n      float g = smoothstep(.5, .12, d) * (.55 + .45 * smoothstep(.2, .45, d)); vec3 c = pc * g * uI;\n      gl_FragColor = vec4(c * uFade, g * uFade);\n      #include <colorspace_fragment>\n    }`, {
      uI: {
        value: .9
      },
      uLock: {
        value: 0
      },
      uLockCol: {
        value: LOCK
      }
    });
    const scanMat = new THREE.ShaderMaterial({
      uniforms: {
        uO: {
          value: 0
        },
        uFade: uFade
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform float uO, uFade; varying vec2 vU; void main(){ float x = smoothstep(0., .25, vU.x) * smoothstep(1., .75, vU.x); float y = pow(1. - abs(vU.y - .5) * 2., 3.);\n      vec3 c = mix(vec3(.37,.75,1.), vec3(1.), y) * x * y * uO; gl_FragColor = vec4(c * uFade, x * y * uO * uFade);\n      #include <colorspace_fragment>\n    }`
    });
    const scan = new THREE.Mesh(new THREE.PlaneGeometry(6, .12), scanMat);
    scan.position.z = .32;
    door.add(scan);
    const SN = 260, sp0 = new Float32Array(SN * 3), sv = new Float32Array(SN * 3), sb = new Float32Array(SN).fill(-99);
    const sg = new THREE.BufferGeometry;
    sg.setAttribute("position", new THREE.BufferAttribute(sp0, 3));
    sg.setAttribute("aV", new THREE.BufferAttribute(sv, 3));
    sg.setAttribute("aB", new THREE.BufferAttribute(sb, 1));
    door.add(Object.assign(new THREE.Points(sg, new THREE.ShaderMaterial({
      uniforms: {
        uTime: uTime,
        uPR: uPR,
        uFade: uFade,
        uLockCol: {
          value: LOCK
        }
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uPR; attribute vec3 aV; attribute float aB; varying float vA; void main(){ float age = uTime - aB; vA = age < 0. || age > 1.1 ? 0. : 1. - age / 1.1;\n      vec3 p = position + aV * age - vec3(0., .9 * age * age, 0.); vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = vA * 3.2 * uPR * (10. / -mv.z); }`,
      fragmentShader: `uniform vec3 uLockCol; uniform float uFade; varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5 || vA <= 0.) discard; float s = smoothstep(.5, 0., d);\n      vec3 c = mix(uLockCol, vec3(1.), vA * vA) * s * vA * 1.6; gl_FragColor = vec4(c * uFade, s * vA * uFade);\n      #include <colorspace_fragment>\n    }`
    })), {
      frustumCulled: false
    }));
    let sparkI = 0;
    const sparks = (x, y, z, n = 60) => {
      for (let i = 0; i < n; i++) {
        const j = sparkI++ % SN, a = R() * TAU, v = .6 + R() * 1.8;
        sp0.set([ x, y, z ], j * 3);
        sv.set([ Math.cos(a) * v, Math.sin(a) * v * .7 + .8, (R() - .3) * 1.4 ], j * 3);
        sb[j] = uTime.value;
      }
      sg.attributes.position.needsUpdate = sg.attributes.aV.needsUpdate = sg.attributes.aB.needsUpdate = true;
    };
    const FN = tier.floor, fp = new Float32Array(FN * 3);
    for (let i = 0; i < FN; i++) fp.set([ (R() - .5) * 16, -3.25, (R() - .7) * 8 ], i * 3);
    const fg = new THREE.BufferGeometry;
    fg.setAttribute("position", new THREE.BufferAttribute(fp, 3));
    const floorU = {
      uPR: uPR,
      uFade: uFade,
      uI: haloU.uI,
      uLock: haloU.uLock,
      uLockCol: {
        value: LOCK
      },
      uTime: uTime
    };
    world.add(Object.assign(new THREE.Points(fg, new THREE.ShaderMaterial({
      uniforms: floorU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uPR, uTime; varying float vG; void main(){ vec3 p = position; float d = length(p.xz * vec2(.45, 1.1)); vG = exp(-d * d * .35);\n      p.y += sin(uTime * .6 + p.x * 1.3 + p.z) * .015; vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = (1. + vG * 1.8) * uPR * (9. / -mv.z); }`,
      fragmentShader: `uniform float uFade, uI, uLock; uniform vec3 uLockCol; varying float vG; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; float s = smoothstep(.5, 0., d);\n      vec3 c = mix(vec3(.22,.26,.42), mix(vec3(.55,.4,.95), uLockCol, uLock * .7) * 1.4, vG) * s * (.25 + vG * uI * 1.4); gl_FragColor = vec4(c * uFade, s * (.2 + vG * .8) * uFade);\n      #include <colorspace_fragment>\n    }`
    })), {
      frustumCulled: false
    }));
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
      bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .85, .6, .12);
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
      const W = innerWidth, H = innerHeight, a = box($("#siDoor")), b = box($("#siDoor2")), t = sstep(0, 1, state.enter);
      const cx = lerp(a.cx, b.cx, t), cy = lerp(a.cy, b.cy, t), w = lerp(a.w, b.w, t), h = lerp(a.h, b.h, t), upp = 2 * halfH() / H;
      const s = clamp(Math.min(w, h * (isMobile() ? 1 : .92)) * upp / 6.2, .28, 1.35);
      return {
        x: (cx / W * 2 - 1) * halfW(),
        y: (1 - cy / H * 2) * halfH() + (isMobile() ? 0 : .1 * s),
        s: s,
        fade: 1 - sstep(0, .7, state.leave) * .8
      };
    };
    let cur = null, opening = false, kick = 0, scanOn = 0, scanT = 0, core = .5, locksN = 0;
    const api = {
      lock(n, up) {
        locksN = n;
        rings.forEach((r, k) => {
          const want = k < Math.min(n, 3);
          if (want && !r.locked) {
            r.locked = true;
            const target = Math.round(r.ang / TAU) * TAU + (state.reduced ? 0 : 0);
            gsap.to(r, {
              ang: target,
              duration: state.reduced ? .01 : 1.05,
              ease: "back.out(2.2)",
              onComplete: () => {
                if (opening) return;
                kick = 1;
                r.z = -.12;
                const wp = new THREE.Vector3(0, r.r, .2);
                sparks(wp.x, wp.y, wp.z, 70);
              }
            });
            gsap.to(r.mat.uniforms.uLock, {
              value: 1,
              duration: .8,
              delay: .7
            });
          } else if (!want && r.locked && !opening) {
            r.locked = false;
            gsap.to(r.mat.uniforms.uLock, {
              value: 0,
              duration: .5
            });
          }
        });
        gsap.to(haloU.uLock, {
          value: n >= 3 ? 1 : n / 3 * .5,
          duration: 1
        });
        gsap.to(frameMat.uniforms.uLock, {
          value: n >= 3 ? 1 : 0,
          duration: 1
        });
      },
      key() {
        core = Math.min(core + .22, 1.6);
      },
      scan(on) {
        scanOn = on ? 1 : 0;
      },
      deny() {
        gsap.fromTo(uDeny, {
          value: 1
        }, {
          value: 0,
          duration: .9,
          ease: "power2.out"
        });
        gsap.fromTo(door.position, {
          x: .18
        }, {
          x: 0,
          duration: .6,
          ease: "elastic.out(1.2,.3)"
        });
      },
      open(cb) {
        opening = true;
        scanOn = 0;
        const tl = gsap.timeline({
          onComplete: cb
        });
        rings.forEach((r, k) => tl.to(r, {
          ang: r.ang + (k % 2 ? -1 : 1) * (2.4 + k * .8),
          duration: 1.5,
          ease: "power3.inOut"
        }, 0));
        tl.to(uOpen, {
          value: 1,
          duration: 1.1,
          ease: "power3.inOut"
        }, .25).to(coreU.uI, {
          value: 5,
          duration: 1.2,
          ease: "power2.in"
        }, .3).to(haloU.uI, {
          value: 1.6,
          duration: 1.2
        }, .3).to(cam, {
          z: 2.4,
          duration: 1.45,
          ease: "power3.in"
        }, .55);
        if (bloom) tl.to(bloom, {
          strength: 2.4,
          duration: 1.2,
          ease: "power2.in"
        }, .5);
        tl.to({}, {
          duration: .05
        });
      }
    };
    const cam = {
      z: CAMZ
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
      const e = state.reduced ? state.enter > .5 ? 1 : 0 : sstep(.15, .95, state.enter);
      const mx = coarse ? Math.sin(t * .3) * .3 : state.mouse.nx, my = coarse ? Math.cos(t * .23) * .2 : state.mouse.ny;
      door.rotation.y = lerp(mx * .16, -.78 + mx * .08, e);
      door.rotation.x = lerp(my * .1, .2 + my * .05, e);
      frame.position.z = bolts.position.z = idx.position.z * 0 - e * .5;
      idx.position.z = .2 - e * .5;
      kick = Math.max(0, kick - dt * 2.5);
      door.scale.setScalar(1 + kick * .015);
      rings.forEach((r, i) => {
        if (!r.locked && !opening && !state.reduced) r.ang += dt * r.speed * r.dir;
        r.z = lerp(r.z, 0, 1 - Math.exp(-5 * dt));
        r.mesh.rotation.z = r.ang;
        r.mesh.position.z = r.z + e * (.55 + i * .62);
        const on = e > .3 && state.chap === i ? 1 : 0;
        r.glow = lerp(r.glow, on, 1 - Math.exp(-5 * dt));
        r.mat.uniforms.uGlow.value = r.glow;
        r.mk.material.color.copy(r.mat.uniforms.uLock.value > .5 ? LOCK : new THREE.Color(9344419)).multiplyScalar(1 + r.mat.uniforms.uLock.value * 1.5 + r.glow);
      });
      placeBolts(lerp(bolts.userData.o || 0, locksN / 3 * (1 - uOpen.value), .12));
      bolts.userData.o = lerp(bolts.userData.o || 0, locksN / 3 * (1 - uOpen.value), .12);
      iris.position.z = e * 2.6;
      blades.forEach(b => {
        const o = uOpen.value;
        b.m.position.set(Math.cos(b.mid) * o * .95, Math.sin(b.mid) * o * .95, o * .2);
        b.m.rotation.z = o * .9;
        b.m.scale.setScalar(1 - o * .35);
      });
      iris.rotation.z = t * .05 + uOpen.value * 1.2;
      iris.visible = uOpen.value < .8;
      scan.visible = !opening;
      core = lerp(core, .5 + locksN * .12, 1 - Math.exp(-1.6 * dt));
      if (!opening) coreU.uI.value = core + Math.sin(t * 2.1) * .06;
      if (!opening) haloU.uI.value = lerp(haloU.uI.value, .85 + locksN * .12 + (e > .3 ? .2 : 0), .05);
      idxMat.color.set(locksN >= 3 ? 6284213 : 16777215);
      scanT = lerp(scanT, scanOn * (1 - e), 1 - Math.exp(-5 * dt));
      scanMat.uniforms.uO.value = scanT * .9;
      scan.position.y = Math.sin(t * 1.3) * 2.3;
      uKey.value.set(lerp(uKey.value.x, mx * 3 + .6, .06), lerp(uKey.value.y, 1.4 - my * 2.2, .06), 2);
      if (!opening) {
        camera.position.x = lerp(camera.position.x, mx * .3, .04);
        camera.position.y = lerp(camera.position.y, -my * .2, .04);
        camera.position.z = CAMZ;
        camera.lookAt(camera.position.x * .5, camera.position.y * .5, 0);
      } else {
        const c = world.position;
        camera.position.x = lerp(camera.position.x, c.x, .08);
        camera.position.y = lerp(camera.position.y, c.y, .08);
        camera.position.z = cam.z;
        camera.lookAt(c.x, c.y, -2);
      }
      if (composer) composer.render(); else renderer.render(scene, camera);
    };
    addEventListener("resize", () => {
      camera.aspect = innerWidth / innerHeight;
      camera.fov = isMobile() ? 44 : hfov(30);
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
    gsap.from(".si-seals li", {
      opacity: 0,
      y: 20,
      stagger: .08,
      duration: 1.1,
      delay: .6
    });
    gsap.from(".si-card", {
      y: 50,
      autoAlpha: 0,
      duration: 1.3,
      delay: .7,
      immediateRender: false
    });
    gsap.from(".si-safe", {
      opacity: 0,
      duration: 1.2,
      delay: 1.1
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
    if (!coarse && !location.hash) setTimeout(() => {
      if (scrollY < 40) (state.mode === "otp" ? ph : em).focus({
        preventScroll: true
      });
    }, state.reduced ? 100 : 1600);
  })();
})();