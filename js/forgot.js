(() => {
  const CONFIG = {
    ease: "0.22,1,0.36,1",
    dur: {
      s: .6,
      m: .9,
      l: 1.4
    },
    quoteEndpoint: "",
    resetEndpoint: "",
    saveEndpoint: "",
    contact: window.AFRO_CONTACT,
    tiers: {
      high: {
        grid: 2600,
        bloom: true
      },
      medium: {
        grid: 1700,
        bloom: true
      },
      low: {
        grid: 900,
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
  const STILL = new URLSearchParams(location.search).has("still");
  const AC = window.AFRO_CONTACT;
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    mouse: {
      nx: 0,
      ny: 0
    },
    p: 0,
    busy: false,
    mode: "otp",
    vitals: {
      amp: .05,
      bpm: 0,
      bad: 0
    }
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
  const hero = $("#hero"), bpmEl = $("#fpBpm"), rhythm = $("#fpRhythm");
  function vitals(amp, bpm, label) {
    state.vitals.amp = amp;
    state.vitals.bpm = bpm;
    hero.classList.toggle("alive", bpm > 0);
    rhythm.textContent = label || (bpm > 0 ? "Sinus rhythm" : "No signal");
  }
  let shownBpm = -1;
  setInterval(() => {
    const b = Math.round(state.vitals.bpm + (state.vitals.bpm ? Math.sin(Date.now() / 900) * 1.4 : 0));
    if (b !== shownBpm) {
      shownBpm = b;
      bpmEl.textContent = b > 0 ? b : "--";
    }
  }, 500);
  const steps = $$(".fp-steps li");
  const setStep = k => steps.forEach((li, i) => {
    li.classList.toggle("done", i < k);
    li.classList.toggle("on", i === k);
  });
  const find = $("#fpFind"), note = $("#fpNote"), go = $("#fpGo"), goTx = $("#fpGoTx");
  const ph = $("#fp-ph"), cc = $("#fp-cc"), em = $("#fp-em"), tabs = $$(".si-tab");
  const digits = v => v.replace(/\D/g, "");
  const phoneOk = () => {
    const d = digits(ph.value);
    return cc.value === "91" ? /^[6-9]\d{9}$/.test(d) : d.length >= 6 && d.length <= 14;
  };
  const emailOk = () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim());
  const say = (el, t, k = "") => {
    el.textContent = t;
    el.className = "form-note mono si-note" + (k ? " " + k : "");
  };
  const pretty = n => {
    const m = /^\+91(\d{5})(\d{5})$/.exec(n);
    return m ? `+91 ${m[1]} ${m[2]}` : n.replace(/^(\+\d{1,3})(\d+)$/, "$1 $2");
  };
  function setMode(m, focus) {
    state.mode = m;
    tabs.forEach(t => {
      const on = t.dataset.mode === m;
      t.classList.toggle("on", on);
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
    });
    $(".si-tabs").classList.toggle("pw", m === "em");
    $("#paneOtp").hidden = m !== "otp";
    $("#panePw").hidden = m !== "em";
    goTx.textContent = m === "otp" ? "Send the code" : "Email me a reset link";
    say(note, "");
    live();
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
  ph.addEventListener("input", () => {
    const d = digits(ph.value).slice(0, cc.value === "91" ? 10 : 14);
    ph.value = cc.value === "91" && d.length > 5 ? d.slice(0, 5) + " " + d.slice(5) : d;
  });
  cc.addEventListener("change", () => {
    ph.dispatchEvent(new Event("input"));
    live();
  });
  function live() {
    const okNow = state.mode === "otp" ? phoneOk() : emailOk();
    ph.parentElement.classList.toggle("good", phoneOk());
    em.parentElement.classList.toggle("good", emailOk());
    if (!state.busy && $("#fpNew").hidden) vitals(okNow ? 1 : .05, okNow ? 64 : 0);
  }
  [ ph, em ].forEach(i => {
    i.addEventListener("input", () => {
      i.parentElement.classList.remove("bad");
      live();
      GL && GL.blip();
      if (note.classList.contains("err")) say(note, "");
    });
  });
  function deny(form, el, input, msg) {
    say(el, msg, "err");
    input.parentElement.classList.add("bad");
    input.focus({
      preventScroll: true
    });
    form.classList.remove("shake");
    void form.offsetWidth;
    form.classList.add("shake");
    GL && GL.arrhythmia();
  }
  find.addEventListener("submit", async e => {
    e.preventDefault();
    if (state.busy) return;
    let to;
    if (state.mode === "otp") {
      if (!digits(ph.value)) return deny(find, note, ph, "Enter the mobile number on your account.");
      if (!phoneOk()) return deny(find, note, ph, cc.value === "91" ? "An Indian mobile number has 10 digits and starts with 6, 7, 8 or 9." : "Check the number. Leave out the country code.");
      to = "+" + cc.value + digits(ph.value);
    } else {
      if (!emailOk()) return deny(find, note, em, "Enter the email address on your account.");
      to = em.value.trim();
    }
    state.busy = true;
    go.classList.add("busy");
    goTx.textContent = state.mode === "otp" ? "Sending the code…" : "Sending the link…";
    try {
      if (CONFIG.resetEndpoint) {
        const r = await fetch(CONFIG.resetEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            to: to,
            via: state.mode
          }),
          credentials: "include"
        });
        if (!r.ok && r.status !== 404) throw new Error("We could not send it just now. Try again, or WhatsApp us.");
      } else await new Promise(r => setTimeout(r, state.reduced ? 200 : 800));
    } catch (err) {
      state.busy = false;
      go.classList.remove("busy");
      setMode(state.mode);
      return deny(find, note, state.mode === "otp" ? ph : em, err.message);
    }
    if (state.mode === "otp") {
      say(note, `If ${pretty(to)} is on an account, a code is on its way.`, "ok");
      vitals(1.15, 78);
      setTimeout(() => leave(`enteroftp.html?to=${encodeURIComponent(to)}&from=reset`), state.reduced ? 300 : 1100);
    } else {
      state.busy = false;
      go.classList.remove("busy");
      setMode("em");
      find.hidden = true;
      $("#fpSent").hidden = false;
      $("#fpSentTo").textContent = to;
      $("#fpSent").focus({
        preventScroll: true
      });
      setStep(1);
      $("#fpState").textContent = "Link sent";
      vitals(1, 66);
    }
  });
  $("#fpAgain").addEventListener("click", () => {
    $("#fpSent").hidden = true;
    find.hidden = false;
    setStep(0);
    $("#fpState").textContent = "Step 1 of 3";
    em.select();
    em.focus();
    live();
  });
  function leave(href, burst) {
    const flash = $("#siFlash"), r = $("#fpStage").getBoundingClientRect();
    flash.style.setProperty("--fx", "50%");
    flash.style.setProperty("--fy", clamp((r.top + r.height / 2) / innerHeight, .1, .9) * 100 + "%");
    const go = () => {
      flash.classList.add("on");
      setTimeout(() => {
        location.href = href;
      }, 520);
    };
    if (GL && burst && !state.reduced && !STILL) GL.surge(go); else go();
  }
  const qs = new URLSearchParams(location.search), nf = $("#fpNew"), note2 = $("#fpNote2"), pw = $("#fp-pw"), pw2 = $("#fp-pw2");
  function strength(v) {
    if (!v) return 0;
    let s = v.length >= 8 ? 1 : 0;
    if (/[a-z]/i.test(v) && /\d/.test(v)) s++;
    if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s++;
    if (/[^A-Za-z0-9]/.test(v) || v.length >= 12) s++;
    return v.length < 8 ? 1 : Math.max(1, s);
  }
  const METER = [ "Use 8 or more characters with letters and numbers.", "Too short. Use 8 or more characters.", "Fair. Add numbers and letters together.", "Good. A capital letter or a symbol makes it strong.", "Strong password." ];
  if (qs.get("step") === "new") {
    let to = qs.get("to") || "";
    if (!/^\+\d{7,16}$|^[^\s@]+@[^\s@]+$/.test(to)) to = "";
    find.hidden = true;
    nf.hidden = false;
    setStep(2);
    $("#fpState").textContent = "Step 3 of 3";
    $("#fpT1").textContent = "Set a new";
    $("#fpT2").textContent = "password.";
    $("#fpLede").textContent = "Your number is confirmed. Choose a password you have not used on another website.";
    if (to) {
      $("#fpFor").textContent = to.startsWith("+") ? pretty(to) : to;
      $("#fp-user").value = to;
    }
    vitals(1, 60);
    const check = () => {
      const s = strength(pw.value);
      $("#fpMeter").dataset.s = s;
      $("#fpMeterTx").textContent = METER[s];
      pw2.parentElement.classList.toggle("good", !!pw2.value && pw2.value === pw.value);
      vitals(1, 60 + s * 6, s >= 3 ? "Strong rhythm" : s ? "Sinus rhythm" : undefined);
    };
    [ pw, pw2 ].forEach(i => i.addEventListener("input", () => {
      i.parentElement.classList.remove("bad");
      check();
      GL && GL.blip();
      if (note2.classList.contains("err")) say(note2, "");
    }));
    $("#fpEye").addEventListener("click", e => {
      const b = e.currentTarget, show = pw.type === "password";
      pw.type = pw2.type = show ? "text" : "password";
      b.textContent = show ? "Hide" : "Show";
      b.setAttribute("aria-pressed", show);
      b.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
    nf.addEventListener("submit", async e => {
      e.preventDefault();
      if (state.busy) return;
      if (strength(pw.value) < 2) return deny(nf, note2, pw, "Make it 8 or more characters, with letters and numbers.");
      if (pw2.value !== pw.value) return deny(nf, note2, pw2, "The two passwords do not match.");
      state.busy = true;
      $("#fpSave").classList.add("busy");
      $("#fpSaveTx").textContent = "Saving…";
      try {
        if (CONFIG.saveEndpoint) {
          const r = await fetch(CONFIG.saveEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              to: to,
              password: pw.value,
              signOutOthers: $("#fp-out").checked
            }),
            credentials: "include"
          });
          if (!r.ok) throw new Error(r.status === 410 ? "This reset has expired. Start again from step 1." : "We could not save it just now. Try again.");
        } else await new Promise(r => setTimeout(r, state.reduced ? 200 : 700));
      } catch (err) {
        state.busy = false;
        $("#fpSave").classList.remove("busy");
        $("#fpSaveTx").textContent = "Save new password";
        return deny(nf, note2, pw, err.message);
      }
      $("#fpSaveTx").textContent = "Password saved";
      say(note2, "Saved. Taking you to sign in…", "ok");
      steps.forEach(li => {
        li.classList.add("done");
        li.classList.remove("on");
      });
      leave("signin.html?reset=1&m=email", true);
    });
  }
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
    a.href = `https://wa.me/${AC.whatsapp}?text=${encodeURIComponent("Hello Afromeds, I need help resetting my account password.")}`;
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
  addEventListener("scroll", () => {
    state.p = clamp(scrollY / Math.max(1, hero.offsetHeight * .9));
  }, {
    passive: true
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
    }, uBad = {
      value: 0
    };
    const world = new THREE.Group;
    scene.add(world);
    const rig = new THREE.Group;
    world.add(rig);
    const SPAN = isMobile() ? 9 : 18, N = isMobile() ? 360 : 700, X0 = -SPAN / 2, DX = SPAN / (N - 1), GAP = Math.round(N * .035);
    const g = (x, m, s) => Math.exp(-((x - m) / s) * ((x - m) / s));
    const ecg = f => .11 * g(f, .17, .028) - .13 * g(f, .355, .009) + 1 * g(f, .375, .011) - .27 * g(f, .4, .011) + .24 * g(f, .62, .05);
    const ys = new Float32Array(N), pos = new Float32Array(N * 2 * 3), aA = new Float32Array(N * 2), aS = new Float32Array(N * 2), aU = new Float32Array(N * 2);
    for (let i = 0; i < N; i++) {
      aS[i * 2] = -1;
      aS[i * 2 + 1] = 1;
      aU[i * 2] = aU[i * 2 + 1] = i / (N - 1);
    }
    const idx = [];
    for (let i = 0; i < N - 1; i++) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    const rg = new THREE.BufferGeometry;
    rg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    rg.setAttribute("aA", new THREE.BufferAttribute(aA, 1));
    rg.setAttribute("aS", new THREE.BufferAttribute(aS, 1));
    rg.setAttribute("aU", new THREE.BufferAttribute(aU, 1));
    rg.setIndex(idx);
    const traceMat = new THREE.ShaderMaterial({
      uniforms: {
        uFade: uFade,
        uBad: uBad,
        uTime: uTime,
        uCore: {
          value: 1
        }
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      vertexShader: `attribute float aA, aS, aU; varying float vA, vS, vU; void main(){ vA = aA; vS = aS; vU = aU; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform float uFade, uBad, uCore; varying float vA, vS, vU; void main(){ float e = 1. - abs(vS); float core = smoothstep(.55, 1., e), glow = pow(e, 1.6);\n      vec3 b = vec3(.12,.56,.88), p = vec3(.49,.31,.84), r = vec3(1.,.24,.29); vec3 c = vU < .5 ? mix(b, p, vU * 2.) : mix(p, r, (vU - .5) * 2.);\n      c = mix(c, vec3(1., .2, .26), uBad); vec3 col = c * glow * 1.3 + vec3(1.) * core * .9 * uCore; float a = (glow * .8 + core) * vA * uFade;\n      gl_FragColor = vec4(col * a, a); }`
    });
    const trace = new THREE.Mesh(rg, traceMat);
    trace.frustumCulled = false;
    rig.add(trace);
    const refl = new THREE.Mesh(rg, traceMat.clone());
    refl.material.uniforms = {
      uFade: {
        value: .14
      },
      uBad: uBad,
      uTime: uTime,
      uCore: {
        value: 0
      }
    };
    refl.scale.y = -.45;
    refl.position.y = -2.25;
    refl.frustumCulled = false;
    rig.add(refl);
    const headU = {
      uFade: uFade,
      uBad: uBad
    };
    const head = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), new THREE.ShaderMaterial({
      uniforms: headU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform float uFade, uBad; varying vec2 vUv; void main(){ float d = length(vUv - .5); float g = pow(smoothstep(.5, 0., d), 3.); float c = smoothstep(.06, 0., d);\n      vec3 col = mix(vec3(.65,.55,1.), vec3(1.,.3,.35), uBad) * g * 1.4 + vec3(1.) * c; gl_FragColor = vec4(col * uFade, (g + c) * uFade); }`
    }));
    rig.add(head);
    const GN = tier.grid, gp = new Float32Array(GN * 3);
    for (let i = 0; i < GN; i++) gp.set([ (R() - .5) * 26, (R() - .5) * 8, -1 - R() * 9 ], i * 3);
    const gg = new THREE.BufferGeometry;
    gg.setAttribute("position", new THREE.BufferAttribute(gp, 3));
    rig.add(Object.assign(new THREE.Points(gg, new THREE.ShaderMaterial({
      uniforms: {
        uPR: uPR,
        uFade: uFade,
        uTime: uTime
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uPR, uTime; varying float vD; void main(){ vec3 p = position; p.y += sin(uTime * .3 + p.x) * .05; vec4 mv = modelViewMatrix * vec4(p, 1.); vD = -mv.z; gl_Position = projectionMatrix * mv; gl_PointSize = 1.6 * uPR * (10. / vD); }`,
      fragmentShader: `uniform float uFade; varying float vD; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; float s = smoothstep(.5, 0., d); float f = clamp(1.4 - vD / 16., .15, 1.);\n      vec3 c = vec3(.3, .35, .6) * s * f * .55; gl_FragColor = vec4(c * uFade, s * f * .5 * uFade); }`
    })), {
      frustumCulled: false
    }));
    [ 0, 1.4, -1.4 ].forEach((y, k) => {
      const lg = (new THREE.BufferGeometry).setFromPoints([ new THREE.Vector3(X0, y, -.02), new THREE.Vector3(-X0, y, -.02) ]);
      rig.add(new THREE.Line(lg, new THREE.LineBasicMaterial({
        color: k ? 2764880 : 3818096,
        transparent: true,
        opacity: k ? .35 : .55,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })));
    });
    let composer = null, bloom = null;
    if (tier.bloom) {
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .9, .55, .1);
      composer.addPass(bloom);
      if (OutputPass) composer.addPass(new OutputPass);
    }
    const halfH = () => Math.tan(camera.fov * Math.PI / 360) * CAMZ, halfW = () => halfH() * camera.aspect;
    const place = () => {
      const H = innerHeight, Wd = innerWidth, r = $("#fpStage").getBoundingClientRect(), upp = 2 * halfH() / H;
      const s = clamp(Math.min(r.width / SPAN, r.height / 2.1) * upp, .15, 1.8);
      return {
        x: ((r.left + r.width / 2) / Wd * 2 - 1) * halfW(),
        y: (1 - (r.top + r.height / 2) / H * 2) * halfH(),
        s: s,
        fade: 1 - sstep(.3, 1, state.p) * .7
      };
    };
    let cur = null, headF = 0, phase = 0, amp = .05, bpm = 0, blips = [], wild = 0, surge = 0;
    const api = {
      blip() {
        blips.push(.25 + R() * .25);
      },
      arrhythmia() {
        wild = 1;
        gsap.fromTo(uBad, {
          value: 1
        }, {
          value: 0,
          duration: 1.6,
          ease: "power2.in"
        });
      },
      surge(cb) {
        surge = 1;
        state.vitals.bpm = 132;
        state.vitals.amp = 1.5;
        rhythm.textContent = "Restored";
        const tl = gsap.timeline({
          onComplete: cb
        });
        if (bloom) tl.to(bloom, {
          strength: 2.2,
          duration: 1.3,
          ease: "power2.in"
        }, .2); else tl.to({}, {
          duration: 1.3
        });
      }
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
      const mx = coarse ? Math.sin(t * .3) * .3 : state.mouse.nx, my = coarse ? Math.cos(t * .23) * .2 : state.mouse.ny;
      rig.rotation.y = mx * .12 - .06;
      rig.rotation.x = -my * .05 + .04;
      amp = lerp(amp, state.vitals.amp, 1 - Math.exp(-2.5 * dt));
      bpm = lerp(bpm, state.vitals.bpm, 1 - Math.exp(-2 * dt));
      wild = Math.max(0, wild - dt * .7);
      const sweep = state.reduced ? 0 : N / 3.6 * dt;
      const from = Math.floor(headF);
      headF = (headF + sweep) % N;
      let to = Math.floor(headF);
      if (to < from) to += N;
      for (let j = from + 1; j <= to; j++) {
        const i = j % N, dtS = 3.6 / N;
        phase += dtS * Math.max(bpm, 0) / 60 + dtS * wild * (2 + R() * 4);
        let y = amp * 1.6 * ecg(phase % 1) * (bpm > 0 ? 1 : 0) + (R() - .5) * (.025 + wild * .5) + Math.sin(t * 1.3 + i * .05) * .015;
        if (blips.length && R() < .25) y += blips.shift() * (bpm > 0 ? .4 : 1);
        ys[i] = y;
      }
      const hI = Math.floor(headF);
      for (let i = 0; i < N; i++) {
        const ahead = (i - hI + N) % N, age = (hI - i + N) % N / N;
        const a = ahead > 0 && ahead < GAP ? 0 : 1 - age * .55;
        const x = X0 + i * DX, y = ys[i];
        const yl = ys[Math.max(0, i - 1)], yr = ys[Math.min(N - 1, i + 1)], dy = yr - yl, dxx = 2 * DX, L = Math.hypot(dxx, dy) || 1, w = .055 + surge * .03;
        const nx = -dy / L * w, ny = dxx / L * w;
        pos.set([ x - nx, y - ny, 0, x + nx, y + ny, 0 ], i * 6);
        aA[i * 2] = aA[i * 2 + 1] = a;
      }
      rg.attributes.position.needsUpdate = true;
      rg.attributes.aA.needsUpdate = true;
      head.position.set(X0 + hI * DX, ys[hI], .05);
      head.scale.setScalar(1 + Math.max(0, ys[hI]) * .6 + surge * .5);
      camera.position.x = lerp(camera.position.x, mx * .3, .04);
      camera.position.y = lerp(camera.position.y, -my * .2, .04);
      camera.lookAt(camera.position.x * .5, camera.position.y * .5, 0);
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
    gsap.from([ ".si-eyebrow", ".si-lede", ".nav > *", ".fp-steps li" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from(".fp-side", {
      y: 50,
      autoAlpha: 0,
      duration: 1.3,
      delay: .7,
      immediateRender: false
    });
    gsap.from(".fp-cards .ot-card", {
      y: 50,
      autoAlpha: 0,
      stagger: .1,
      duration: 1.1,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".fp-cards",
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
    if (qs.get("m") === "email") setMode("em");
    await Promise.race([ document.fonts.ready, new Promise(r => setTimeout(r, 2e3)) ]);
    intro();
    ScrollTrigger.refresh();
    if (!coarse) setTimeout(() => {
      if (scrollY < 40) (nf.hidden ? state.mode === "otp" ? ph : em : pw).focus({
        preventScroll: true
      });
    }, state.reduced ? 100 : 1600);
  })();
})();