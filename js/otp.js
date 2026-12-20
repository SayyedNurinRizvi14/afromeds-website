(() => {
  const CONFIG = {
    ease: "0.22,1,0.36,1",
    dur: {
      s: .6,
      m: .9,
      l: 1.4
    },
    quoteEndpoint: "",
    verifyEndpoint: "",
    resendEndpoint: "",
    resendAfter: 30,
    contact: window.AFRO_CONTACT,
    next: {
      signup: "myaccount.html?welcome=1",
      signin: "myaccount.html",
      reset: "forgotpassword.html?step=new"
    },
    tiers: {
      high: {
        dust: 2e3,
        bloom: true
      },
      medium: {
        dust: 1300,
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
    p: 0,
    busy: false,
    left: CONFIG.resendAfter,
    total: CONFIG.resendAfter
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
  const qs = new URLSearchParams(location.search);
  let to = qs.get("to") || "", from = [ "signup", "reset" ].includes(qs.get("from")) ? qs.get("from") : "signin";
  if (!to) {
    try {
      const s = JSON.parse(sessionStorage.getItem("afro-signup") || sessionStorage.getItem("afro-signin") || "{}");
      to = s.phone || s.to || "";
    } catch {}
  }
  const pretty = n => {
    const m = /^\+91(\d{5})(\d{5})$/.exec(n);
    return m ? `+91 ${m[1]} ${m[2]}` : n.replace(/^(\+\d{1,3})(\d+)$/, "$1 $2");
  };
  if (/^\+\d{7,16}$/.test(to)) $("#otTo").textContent = pretty(to); else to = "";
  $("#otFrom").textContent = {
    signup: "Last step · confirm your number",
    reset: "Reset your password · step 2 of 3",
    signin: "Signing in"
  }[from];
  $("#otChange").href = {
    signup: "signup.html",
    reset: "forgotpassword.html",
    signin: "signin.html"
  }[from];
  $("#otWa").href = `https://wa.me/${AC.whatsapp}?text=${encodeURIComponent(`Hello Afromeds, my sign-in code has not arrived${to ? " on " + pretty(to) : ""}.`)}`;
  const boxes = $$(".ot-d"), wrap = $("#otBoxes"), note = $("#otNote"), go = $("#otGo"), goTx = $("#otGoTx");
  const say = (t, k = "") => {
    note.textContent = t;
    note.className = "form-note mono si-note ot-note" + (k ? " " + k : "");
  };
  const code = () => boxes.map(b => b.value).join("");
  function paint() {
    boxes.forEach(b => b.classList.toggle("full", !!b.value));
    const n = code().length;
    $("#otState").textContent = n === 6 ? "Ready to verify" : `${n} of 6 digits`;
    wrap.classList.remove("bad");
  }
  function put(start, str) {
    const d = str.replace(/\D/g, "").slice(0, 6 - start);
    [ ...d ].forEach((c, k) => {
      boxes[start + k].value = c;
      GL && GL.drop(start + k, +c);
    });
    paint();
    const next = Math.min(start + d.length, 5);
    boxes[code().length === 6 ? 5 : next].focus();
    if (code().length === 6) submit();
  }
  boxes.forEach((b, i) => {
    b.addEventListener("focus", () => {
      b.select();
      GL && GL.aim(i);
    });
    b.addEventListener("input", () => {
      const v = b.value.replace(/\D/g, "");
      b.value = "";
      if (!v) {
        paint();
        GL && GL.clear(i);
        return;
      }
      put(i, v);
    });
    b.addEventListener("keydown", e => {
      if (e.key === "Backspace") {
        e.preventDefault();
        if (b.value) {
          b.value = "";
          GL && GL.clear(i);
        } else if (i > 0) {
          boxes[i - 1].value = "";
          GL && GL.clear(i - 1);
          boxes[i - 1].focus();
        }
        paint();
        if (note.classList.contains("err")) say("");
      } else if (e.key === "ArrowLeft" && i > 0) {
        e.preventDefault();
        boxes[i - 1].focus();
      } else if (e.key === "ArrowRight" && i < 5) {
        e.preventDefault();
        boxes[i + 1].focus();
      } else if (e.key === "Enter") {
        e.preventDefault();
        submit();
      }
    });
    b.addEventListener("paste", e => {
      e.preventDefault();
      put(i, (e.clipboardData || window.clipboardData).getData("text"));
    });
  });
  if ("OTPCredential" in window) {
    const ac = new AbortController;
    navigator.credentials.get({
      otp: {
        transport: [ "sms" ]
      },
      signal: ac.signal
    }).then(o => {
      if (o && o.code) put(0, o.code);
    }).catch(() => {});
  }
  function deny(msg) {
    say(msg, "err");
    wrap.classList.add("bad");
    wrap.classList.remove("shake");
    void wrap.offsetWidth;
    wrap.classList.add("shake");
    GL && GL.deny();
  }
  $("#otForm").addEventListener("submit", e => {
    e.preventDefault();
    submit();
  });
  async function submit() {
    if (state.busy) return;
    const c = code();
    if (c.length < 6) {
      boxes[c.length].focus();
      return deny(`Enter all 6 digits. ${6 - c.length} to go.`);
    }
    state.busy = true;
    go.classList.add("busy");
    goTx.textContent = "Checking the code…";
    say("");
    try {
      if (CONFIG.verifyEndpoint) {
        const r = await fetch(CONFIG.verifyEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            to: to,
            code: c,
            from: from
          }),
          credentials: "include"
        });
        if (!r.ok) throw new Error(r.status === 410 ? "This code has expired. Ask for a new one below." : "That code is not right. Check the SMS and try again.");
      } else await new Promise(r => setTimeout(r, state.reduced ? 200 : 800));
    } catch (err) {
      state.busy = false;
      go.classList.remove("busy");
      goTx.textContent = "Verify and continue";
      boxes.forEach(b => b.value = "");
      GL && GL.clearAll();
      paint();
      boxes[0].focus();
      return deny(err.message);
    }
    clearInterval(timer);
    wrap.classList.add("good");
    goTx.textContent = "Verified";
    $("#otState").textContent = "Number confirmed";
    say({
      signup: "Number confirmed. Your account is ready.",
      reset: "Number confirmed. Now choose a new password.",
      signin: "Number confirmed. Signing you in…"
    }[from], "ok");
    try {
      sessionStorage.setItem("afro-session", JSON.stringify({
        phone: to,
        at: Date.now()
      }));
    } catch {}
    const href = CONFIG.next[from] + (from === "reset" && to ? "&to=" + encodeURIComponent(to) : "");
    const flash = $("#siFlash");
    flash.style.setProperty("--fx", "50%");
    flash.style.setProperty("--fy", "50%");
    const leave = () => {
      flash.classList.add("on");
      setTimeout(() => {
        location.href = href;
      }, 520);
    };
    if (GL && !state.reduced && !STILL) GL.success(leave); else setTimeout(leave, 500);
  }
  let timer = null;
  function startTimer(sec) {
    state.left = state.total = sec;
    $("#otAgain").hidden = true;
    $("#otTimer").hidden = false;
    clearInterval(timer);
    const tick = () => {
      $("#otTimerTx").textContent = `You can ask for a new code in ${state.left} s`;
      $("#otRing").style.setProperty("--p", state.left / state.total * 100 + "%");
      if (state.left <= 0) {
        clearInterval(timer);
        $("#otTimer").hidden = true;
        $("#otAgain").hidden = false;
      }
      state.left--;
    };
    tick();
    timer = setInterval(tick, 1e3);
  }
  startTimer(CONFIG.resendAfter);
  $("#otSms").addEventListener("click", async () => {
    try {
      if (CONFIG.resendEndpoint) await fetch(CONFIG.resendEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          to: to
        }),
        credentials: "include"
      });
    } catch {}
    boxes.forEach(b => b.value = "");
    GL && GL.clearAll();
    paint();
    say(`A new code is on its way${to ? " to " + pretty(to) : ""}.`, "ok");
    startTimer(60);
    boxes[0].focus();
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
    a.href = $("#otWa").href;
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
    state.p = clamp(scrollY / Math.max(1, $("#hero").offsetHeight * .9));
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
    };
    const uKey = {
      value: new THREE.Vector3(.6, 2, 1.5)
    }, uCam = {
      value: camera.position
    };
    const COLS = [ 2002912, 4160226, 6379740, 9063632, 12731802, 16727370 ].map(c => new THREE.Color(c)), OK = new THREE.Color(6284213), BAD = new THREE.Color(16727370);
    const world = new THREE.Group;
    scene.add(world);
    const rig = new THREE.Group;
    world.add(rig);
    const W = [ [ -1.5, -.75 ], [ 0, -.75 ], [ 1.5, -.75 ], [ -1.5, .75 ], [ 0, .75 ], [ 1.5, .75 ] ];
    const WR = .58;
    const glassV = `varying vec3 vN, vV, vP; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`;
    const glassF = `uniform float uFade, uA; uniform vec3 uTint; varying vec3 vN, vV, vP; void main(){ float fr = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.4);\n    float top = smoothstep(.7, .95, normalize(vN).y); vec3 c = mix(vec3(.7, .82, 1.), uTint, .35) * (fr * .7 + top * .05 + .015);\n    gl_FragColor = vec4(c * uFade * uA, (fr * .6 + .03) * uFade * uA); }`;
    const glass = (a = 1) => new THREE.ShaderMaterial({
      uniforms: {
        uFade: uFade,
        uA: {
          value: a
        },
        uTint: {
          value: new THREE.Color(8212438)
        }
      },
      vertexShader: glassV,
      fragmentShader: glassF,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    const rr = (w, h, r) => {
      const s = new THREE.Shape, x = -w / 2, y = -h / 2;
      s.moveTo(x + r, y);
      s.lineTo(x + w - r, y);
      s.quadraticCurveTo(x + w, y, x + w, y + r);
      s.lineTo(x + w, y + h - r);
      s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      s.lineTo(x + r, y + h);
      s.quadraticCurveTo(x, y + h, x, y + h - r);
      s.lineTo(x, y + r);
      s.quadraticCurveTo(x, y, x + r, y);
      return s;
    };
    const plateS = rr(5.2, 3.5, .32);
    W.forEach(([x, z]) => {
      const h = new THREE.Path;
      h.absarc(x, -z, WR + .03, 0, TAU, true);
      plateS.holes.push(h);
    });
    const plateG = new THREE.ExtrudeGeometry(plateS, {
      depth: .5,
      bevelEnabled: true,
      bevelThickness: .04,
      bevelSize: .04,
      bevelSegments: 2,
      curveSegments: 48
    });
    plateG.rotateX(-Math.PI / 2);
    plateG.translate(0, -.25, 0);
    rig.add(new THREE.Mesh(plateG, glass(1)));
    const metalV = `varying vec3 vWN, vWP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vWP = w.xyz; vWN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
    const metalF = `uniform vec3 uKey, uCam; uniform float uFade, uTime; varying vec3 vWN, vWP; void main(){ vec3 n = normalize(vWN), v = normalize(uCam - vWP), L = normalize(uKey);\n    float dif = max(dot(n, L), 0.); float nh = max(dot(n, normalize(L + v)), 0.); float fr = pow(1. - max(dot(n, v), 0.), 3.);\n    float g = .85 + .15 * fract(sin(floor(vWP.x * 60.) * 91.7) * 43758.5); float w = .5 + .5 * sin(atan(vWP.z, vWP.x) + uTime * .2);\n    vec3 acc = mix(vec3(.12,.56,.88), vec3(1.,.24,.29), w); acc = mix(acc, vec3(.49,.31,.84), .35);\n    vec3 col = vec3(.05,.055,.072) * g * (.3 + dif) + vec3(.86,.9,1.) * (pow(nh, 60.) * 1.4 + pow(nh, 8.) * .08) + acc * fr * .7;\n    gl_FragColor = vec4(col * uFade, uFade); }`;
    const tray = new THREE.Mesh((() => {
      const g = new THREE.ExtrudeGeometry(rr(5.7, 4, .4), {
        depth: .22,
        bevelEnabled: true,
        bevelThickness: .04,
        bevelSize: .05,
        bevelSegments: 2,
        curveSegments: 24
      });
      g.rotateX(-Math.PI / 2);
      g.translate(0, -.5, 0);
      return g;
    })(), new THREE.ShaderMaterial({
      uniforms: {
        uKey: uKey,
        uCam: uCam,
        uFade: uFade,
        uTime: uTime
      },
      vertexShader: metalV,
      fragmentShader: metalF,
      transparent: true
    }));
    rig.add(tray);
    const cupG = new THREE.CylinderGeometry(WR, WR * .96, .62, 48, 1, true);
    const liqG = new THREE.CylinderGeometry(WR * .93, WR * .9, 1, 48);
    liqG.translate(0, .5, 0);
    const liqF = `uniform vec3 uC; uniform float uFade, uGlow, uTime; varying vec3 vN, vV, vP; void main(){ float fr = pow(1. - abs(dot(normalize(vN), normalize(vV))), 1.5);\n    float top = smoothstep(.8, .98, normalize(vN).y); float rip = top * (.5 + .5 * sin(length(vP.xz) * 30. - uTime * 6.)) * .25;\n    vec3 c = uC * (.45 + fr * 1.1 + top * .5 + uGlow * 1.2) + vec3(1.) * (rip + fr * .1);\n    gl_FragColor = vec4(c * uFade, .9 * uFade); }`;
    const glyphTex = d => {
      const c = document.createElement("canvas");
      c.width = c.height = 128;
      const x = c.getContext("2d");
      x.font = '300 104px Unbounded, "Geist", system-ui, sans-serif';
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.fillStyle = "#fff";
      x.fillText(String(d), 64, 70);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.NoColorSpace;
      return t;
    };
    const GLYPHS = [], glyph = d => GLYPHS[d] || (GLYPHS[d] = glyphTex(d));
    const glyphF = `uniform sampler2D uMap; uniform vec3 uC; uniform float uO, uFade; varying vec2 vUv; void main(){ float a = texture2D(uMap, vUv).a; vec3 c = mix(uC, vec3(1.), .55) * a * 1.4; gl_FragColor = vec4(c * uO * uFade, a * uO * uFade); }`;
    const wells = W.map(([x, z], i) => {
      const g = new THREE.Group;
      g.position.set(x, 0, z);
      rig.add(g);
      const cup = new THREE.Mesh(cupG, glass(.9));
      cup.position.y = -.02;
      g.add(cup);
      const lU = {
        uC: {
          value: COLS[i].clone()
        },
        uFade: uFade,
        uGlow: {
          value: 0
        },
        uTime: uTime
      };
      const liq = new THREE.Mesh(liqG, new THREE.ShaderMaterial({
        uniforms: lU,
        vertexShader: glassV,
        fragmentShader: liqF,
        transparent: true
      }));
      liq.position.y = -.3;
      liq.scale.y = .001;
      g.add(liq);
      const gU = {
        uMap: {
          value: null
        },
        uC: {
          value: COLS[i]
        },
        uO: {
          value: 0
        },
        uFade: uFade
      };
      const glyph = new THREE.Mesh(new THREE.PlaneGeometry(.9, .9), new THREE.ShaderMaterial({
        uniforms: gU,
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
        fragmentShader: glyphF,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      }));
      glyph.position.y = 1.1;
      g.add(glyph);
      const ripM = new THREE.MeshBasicMaterial({
        color: COLS[i],
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const rip = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 48), ripM);
      rip.rotation.x = -Math.PI / 2;
      rip.position.y = .1;
      g.add(rip);
      return {
        g: g,
        liq: liq,
        lU: lU,
        glyph: glyph,
        gU: gU,
        rip: rip,
        ripM: ripM,
        lvl: 0,
        target: 0,
        rT: -9,
        aim: 0
      };
    });
    const pip = new THREE.Group;
    rig.add(pip);
    const pipMat = new THREE.ShaderMaterial({
      uniforms: {
        uKey: uKey,
        uCam: uCam,
        uFade: uFade,
        uTime: uTime
      },
      vertexShader: metalV,
      fragmentShader: metalF,
      transparent: true
    });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, 1.6, 32), pipMat);
    body.position.y = 1.9;
    pip.add(body);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(.2, .16, .2, 32), pipMat);
    collar.position.y = 1.05;
    pip.add(collar);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(.11, 1, 32, 1, true), glass(1.3));
    tip.rotation.x = Math.PI;
    tip.position.y = .45;
    pip.add(tip);
    const dropU = {
      uC: {
        value: COLS[0].clone()
      },
      uFade: uFade,
      uGlow: {
        value: .6
      },
      uTime: uTime
    };
    const drop = new THREE.Mesh(new THREE.SphereGeometry(.09, 20, 16), new THREE.ShaderMaterial({
      uniforms: dropU,
      vertexShader: glassV,
      fragmentShader: liqF,
      transparent: true
    }));
    drop.visible = false;
    rig.add(drop);
    const pipAt = new THREE.Vector3(W[0][0], 0, W[0][1]), pipCur = pipAt.clone();
    let dip = 0;
    const ringG = (() => {
      const pts = [];
      const s = rr(6.3, 4.6, .7).getSpacedPoints(240);
      s.forEach(p => pts.push(new THREE.Vector3(p.x, -.38, -p.y)));
      const g = (new THREE.BufferGeometry).setFromPoints(pts);
      const a = new Float32Array(pts.length);
      for (let i = 0; i < pts.length; i++) a[i] = i / (pts.length - 1);
      g.setAttribute("aT", new THREE.BufferAttribute(a, 1));
      return g;
    })();
    const ringU = {
      uP: {
        value: 1
      },
      uFade: uFade,
      uTime: uTime,
      uC: {
        value: new THREE.Color(10847730)
      }
    };
    rig.add(new THREE.Line(ringG, new THREE.ShaderMaterial({
      uniforms: ringU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `attribute float aT; varying float vT; void main(){ vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform float uP, uFade, uTime; uniform vec3 uC; varying float vT; void main(){ float on = step(vT, uP); float head = smoothstep(.03, 0., abs(vT - uP)) * step(.001, uP);\n      vec3 c = uC * (on * .9 + .12) + vec3(1.) * head * 1.5; gl_FragColor = vec4(c * uFade, (on * .8 + .12 + head) * uFade); }`
    })));
    const poolMat = new THREE.ShaderMaterial({
      uniforms: {
        uFade: uFade,
        uI: {
          value: .6
        },
        uTime: uTime,
        uOk: {
          value: 0
        }
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform float uFade, uI, uTime, uOk; varying vec2 vUv; void main(){ vec2 q = vUv - .5; float g = smoothstep(.5, 0., length(q * vec2(.8, 1.15))); g *= g;\n      float w = .5 + .5 * sin(atan(q.y, q.x) + uTime * .15); vec3 c = mix(mix(vec3(.12,.56,.88), vec3(1.,.24,.29), w), vec3(.49,.31,.84), .4); c = mix(c, vec3(.37,.89,.71), uOk);\n      gl_FragColor = vec4(c * g * uI * uFade, g * uFade); }`
    });
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(11, 9), poolMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = -.66;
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
    const place = () => {
      const H = innerHeight, Wd = innerWidth, r = $("#otStage").getBoundingClientRect(), upp = 2 * halfH() / H;
      const s = clamp(Math.min(r.width / 6.6, r.height / 4.2) * upp, .25, 1.25);
      return {
        x: ((r.left + r.width / 2) / Wd * 2 - 1) * halfW(),
        y: (1 - (r.top + r.height * .55) / H * 2) * halfH(),
        s: s,
        fade: 1 - sstep(.3, 1, state.p) * .7
      };
    };
    let cur = null, deny = 0, ok = 0, turn = {
      v: 0
    }, aimI = 0;
    const api = {
      aim(i) {
        aimI = i;
        pipAt.set(W[i][0], 0, W[i][1]);
      },
      drop(i, d) {
        const w = wells[i];
        aimI = i;
        pipAt.set(W[i][0], 0, W[i][1]);
        const fall = () => {
          w.target = 1;
          w.gU.uMap.value = glyph(d);
          gsap.fromTo(w.gU.uO, {
            value: 0
          }, {
            value: 1,
            duration: .5
          });
          gsap.fromTo(w.glyph.position, {
            y: .5
          }, {
            y: 1.1,
            duration: .8,
            ease: "back.out(2)"
          });
          w.rT = uTime.value;
          w.lU.uGlow.value = 1;
        };
        if (state.reduced) return fall();
        dip = 1;
        dropU.uC.value.copy(COLS[i]);
        drop.visible = true;
        drop.position.set(W[i][0], .9, W[i][1]);
        gsap.fromTo(drop.position, {
          y: .9
        }, {
          y: .05,
          duration: .32,
          ease: "power2.in",
          delay: .12,
          onComplete: () => {
            drop.visible = false;
            fall();
          }
        });
      },
      clear(i) {
        const w = wells[i];
        w.target = 0;
        gsap.to(w.gU.uO, {
          value: 0,
          duration: .3
        });
      },
      clearAll() {
        wells.forEach((w, i) => api.clear(i));
      },
      deny() {
        deny = 1;
      },
      success(cb) {
        const tl = gsap.timeline({
          onComplete: cb
        });
        wells.forEach((w, i) => tl.to(w.lU.uGlow, {
          value: 2.2,
          duration: .25
        }, i * .1).add(() => {
          w.lU.uC.value.lerp(OK, .6);
        }, i * .1 + .1));
        tl.to(poolMat.uniforms.uOk, {
          value: 1,
          duration: .6
        }, .2).to(poolMat.uniforms.uI, {
          value: 2.2,
          duration: 1
        }, .4).to(turn, {
          v: 1,
          duration: 1.4,
          ease: "power3.inOut"
        }, .6);
        if (bloom) tl.to(bloom, {
          strength: 2,
          duration: 1,
          ease: "power2.in"
        }, .9);
        tl.to({}, {
          duration: .1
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
      rig.rotation.x = .62 + my * .06 + state.p * .4;
      rig.rotation.y = mx * .18 + turn.v * TAU + Math.sin(t * .2) * .03;
      deny = Math.max(0, deny - dt * 1.4);
      rig.position.x = Math.sin(t * 55) * .06 * deny;
      wells.forEach((w, i) => {
        w.lvl = lerp(w.lvl, w.target, 1 - Math.exp(-4 * dt));
        w.liq.scale.y = Math.max(.001, w.lvl * .5);
        if (!state.busy) w.lU.uGlow.value = lerp(w.lU.uGlow.value, aimI === i ? .35 : 0, 1 - Math.exp(-3 * dt));
        if (deny > 0) w.lU.uC.value.copy(COLS[i]).lerp(BAD, deny * .8); else if (!state.busy) w.lU.uC.value.lerp(COLS[i], .1);
        const age = t - w.rT;
        w.rip.scale.setScalar(.6 + age * 1.6);
        w.ripM.opacity = age < .9 ? (1 - age / .9) * .9 : 0;
        w.glyph.quaternion.copy(camera.quaternion);
        w.glyph.quaternion.premultiply(rig.getWorldQuaternion(new THREE.Quaternion).invert());
      });
      pipCur.lerp(pipAt, 1 - Math.exp(-7 * dt));
      dip = Math.max(0, dip - dt * 2.4);
      pip.position.set(pipCur.x, .6 - Math.sin(dip * Math.PI) * .35 + Math.sin(t * 1.4) * .04 + (state.busy ? 2 : 0) * 0, pipCur.z);
      pip.visible = !state.busy || turn.v < .05;
      ringU.uP.value = lerp(ringU.uP.value, clamp(state.left / state.total), .08);
      ringU.uC.value.set(state.left <= 0 ? 6284213 : 10847730);
      uKey.value.set(lerp(uKey.value.x, mx * 3, .06), 2, lerp(uKey.value.z, 1.5 + my, .06));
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
    gsap.from([ ".si-eyebrow", ".ot-lede", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from(".ot-d", {
      opacity: 0,
      y: 30,
      stagger: .06,
      duration: 1,
      delay: .8
    });
    gsap.from([ ".ot-go", ".ot-resend" ], {
      opacity: 0,
      y: 20,
      stagger: .08,
      duration: 1,
      delay: 1.1
    });
    gsap.from(".ot-card", {
      y: 50,
      autoAlpha: 0,
      stagger: .1,
      duration: 1.1,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".ot-cards",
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
    await Promise.race([ document.fonts.ready, new Promise(r => setTimeout(r, 2e3)) ]);
    intro();
    ScrollTrigger.refresh();
    if (!coarse) setTimeout(() => {
      if (scrollY < 40) boxes[0].focus({
        preventScroll: true
      });
    }, state.reduced ? 100 : 1500);
  })();
})();