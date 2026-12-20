(() => {
  const CONFIG = {
    ease: "0.22,1,0.36,1",
    dur: {
      s: .6,
      m: .9,
      l: 1.4
    },
    quoteEndpoint: "",
    orderEndpoint: "",
    contact: window.AFRO_CONTACT,
    tiers: {
      high: {
        dust: 1800,
        bloom: true
      },
      medium: {
        dust: 1200,
        bloom: true
      },
      low: {
        dust: 600,
        bloom: false
      }
    }
  };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [ ...r.querySelectorAll(s) ];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const isMobile = () => matchMedia("(max-width: 860px)").matches || innerWidth / innerHeight <= .8;
  const hfov = d => {
    const a = innerWidth / innerHeight;
    return a >= 1.6 ? d : 2 * Math.atan(Math.tan(d * Math.PI / 360) * 1.6 / a) * 180 / Math.PI;
  };
  const coarse = matchMedia("(pointer: coarse)").matches;
  const STILL = new URLSearchParams(location.search).has("still");
  const esc = t => String(t).replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  }[c]));
  const AC = window.AFRO_CONTACT, DATA = window.ALLP;
  const COLS = [ "#1e8fe0", "#4f6fe0", "#7d4fd6", "#a54bc0", "#d2448c", "#ff3d4a" ];
  const colorOf = id => COLS[Math.abs([ ...id ].reduce((a, c) => a * 31 + c.charCodeAt(0), 7)) % COLS.length];
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    mouse: {
      nx: 0,
      ny: 0
    },
    step: 0,
    ready: false,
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
  const P = id => DATA && DATA.products.find(p => p.id === id);
  const read = k => {
    try {
      return JSON.parse(localStorage.getItem(k) || sessionStorage.getItem(k) || "null");
    } catch {
      return null;
    }
  };
  const cart = (read("afro-cart") || []).filter(x => P(x.id));
  const units = cart.reduce((a, x) => a + x.qty, 0);
  const d8 = new Date, REF = `AFM-${String(d8.getFullYear()).slice(2)}${String(d8.getMonth() + 1).padStart(2, "0")}${String(d8.getDate()).padStart(2, "0")}-${String(Math.floor(1e3 + Math.random() * 9e3))}`;
  $("#coItems").innerHTML = cart.length ? cart.map(x => {
    const p = P(x.id);
    return `<li><span class="co-ph" style="--c:${colorOf(x.id)}"><img src="${esc(p.thumb)}" alt=""></span><span><b>${esc(p.name)}</b><small>${esc(p.model)} · ${esc(x.power)}</small></span><span class="q">×${x.qty}</span></li>`;
  }).join("") : `<li class="co-empty">Your list is empty. <a class="si-link" href="addtocart.html">Add instruments</a> first.</li>`;
  $("#coUnits").textContent = units;
  const prof = Object.assign({}, read("afro-signup") || {}, read("afro-profile") || {});
  const F = n => $("#co-" + n);
  if (prof.name) F("name").value = prof.name;
  if (prof.facility) F("facility").value = prof.facility;
  if (prof.email) F("email").value = prof.email;
  if (prof.phone) F("phone").value = prof.phone.replace(/^\+91(\d{5})(\d{5})$/, "+91 $1 $2");
  if (prof.city) F("city").value = prof.city;
  if (prof.address) F("line1").value = prof.address.split("\n")[0];
  const REQ = [ [ "name", "facility", "phone", "email" ], [ "line1", "city", "pin" ], [] ];
  const okField = n => {
    const v = F(n).value.trim();
    if (n === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (n === "phone") return v.replace(/\D/g, "").length >= 10;
    if (n === "pin") return F("country").value === "India" ? /^[1-9]\d{5}$/.test(v.replace(/\s/g, "")) : v.length >= 3;
    if (n === "gst") return !v || /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/i.test(v);
    return v.length >= 2;
  };
  const stepOk = k => REQ[k].every(okField) && (k !== 2 || okField("gst"));
  const steps = $$(".co-step"), pills = $$(".co-steps li");
  function refresh() {
    const done = [ 0, 1 ].map(stepOk);
    state.ready = done[0] && done[1] && okField("gst") && cart.length > 0;
    steps.forEach((s, k) => s.classList.toggle("done", k < 2 && done[k]));
    pills.forEach((p, k) => {
      p.classList.toggle("done", k < 2 && done[k]);
      p.classList.toggle("on", k === state.step);
    });
    $("#coState").textContent = `Step ${state.step + 1} of 3`;
    $("#coInst").textContent = F("install").checked ? "Included" : "Not needed";
    $("#coCase").textContent = state.ready ? "Ready to seal" : "Case open";
    GL && GL.status(state.ready ? 1 : (done[0] ? .45 : 0) + (done[1] ? .3 : 0));
    label();
  }
  steps.forEach((s, k) => s.addEventListener("focusin", () => {
    state.step = k;
    steps.forEach((x, j) => x.classList.toggle("on", j === k));
    refresh();
  }));
  $("#coForm").addEventListener("input", e => {
    if (e.target.closest(".si-in")) e.target.closest(".si-in").classList.remove("bad");
    refresh();
    GL && GL.tick();
  });
  $("#coForm").addEventListener("change", refresh);
  F("state").addEventListener("change", () => {
    if (F("state").value) F("country").value = "India";
    refresh();
  });
  F("pin").addEventListener("input", () => {
    if (F("country").value === "India") F("pin").value = F("pin").value.replace(/\D/g, "").slice(0, 6);
  });
  F("gst").addEventListener("input", () => {
    F("gst").value = F("gst").value.toUpperCase();
  });
  const lc = document.createElement("canvas");
  lc.width = 1024;
  lc.height = 640;
  const lx = lc.getContext("2d");
  let labelDirty = true;
  function label() {
    const g = lx, W = lc.width, H = lc.height, v = n => F(n) && F(n).value.trim() || "";
    g.fillStyle = "#f4f2ee";
    g.fillRect(0, 0, W, H);
    g.fillStyle = "#0b0d14";
    g.fillRect(0, 0, W, 92);
    const gr = g.createLinearGradient(0, 0, W, 0);
    gr.addColorStop(0, "#1e8fe0");
    gr.addColorStop(.5, "#7d4fd6");
    gr.addColorStop(1, "#ff3d4a");
    g.fillStyle = gr;
    g.fillRect(0, 92, W, 8);
    g.fillStyle = "#fff";
    g.font = "600 46px Unbounded, Geist, system-ui, sans-serif";
    g.textBaseline = "middle";
    g.fillText("afromeds", 34, 48);
    g.font = '500 24px "Geist Mono", ui-monospace, monospace';
    g.textAlign = "right";
    g.fillText("MEDICAL EQUIPMENT · FRAGILE", W - 34, 48);
    g.textAlign = "left";
    g.fillStyle = "#6b7080";
    g.font = '500 22px "Geist Mono", ui-monospace, monospace';
    g.fillText("DELIVER TO", 34, 140);
    const lines = [ [ v("name") || "Your name", 44, 600 ], [ v("facility") || "Hospital, clinic or lab", 34, 500 ], [ v("line1") || "Building and street", 30, 400 ], [ v("line2"), 30, 400 ], [ [ v("city"), v("state") ].filter(Boolean).join(", ") + (v("pin") ? " – " + v("pin") : "") || "City, state – PIN", 32, 500 ], [ F("country").value + (v("phone") ? "   ·   " + v("phone") : ""), 26, 400 ] ].filter(l => l[0]);
    let y = 186;
    lines.forEach(([t, s, w], i) => {
      const empty = /^(Your name|Hospital, clinic or lab|Building and street|City, state – PIN)$/.test(t);
      g.fillStyle = empty ? "#b4b6bd" : "#0b0d14";
      g.font = `${w} ${s}px Geist, system-ui, sans-serif`;
      let tt = t;
      while (g.measureText(tt).width > 660 && tt.length > 4) tt = tt.slice(0, -2);
      if (tt !== t) tt += "…";
      g.fillText(tt, 34, y);
      y += s * 1.32;
    });
    g.fillStyle = "#0b0d14";
    g.font = '600 26px "Geist Mono", ui-monospace, monospace';
    g.fillText(REF, 730, 150);
    g.font = '500 20px "Geist Mono", ui-monospace, monospace';
    g.fillStyle = "#6b7080";
    g.fillText(`${units} UNIT${units === 1 ? "" : "S"} · ${cart.length} ITEM${cart.length === 1 ? "" : "S"}`, 730, 186);
    g.fillText(F("install").checked ? "INSTALL + TRAIN" : "DELIVERY ONLY", 730, 216);
    let x = 730, seed = [ ...REF ].reduce((a, c) => a * 33 + c.charCodeAt(0), 5);
    g.fillStyle = "#0b0d14";
    while (x < W - 34) {
      seed = seed * 1103515245 + 12345 & 2147483647;
      const w = 2 + seed % 5;
      if (seed >> 4 & 1) g.fillRect(x, 250, w, 200);
      x += w + 2;
    }
    g.font = '500 20px "Geist Mono", ui-monospace, monospace';
    g.fillStyle = "#0b0d14";
    g.fillText(REF.replace(/-/g, " "), 740, 476);
    g.strokeStyle = "#0b0d14";
    g.lineWidth = 3;
    g.setLineDash([ 10, 8 ]);
    g.strokeRect(20, 520, W - 40, 96);
    g.setLineDash([]);
    g.font = '500 22px "Geist Mono", ui-monospace, monospace';
    g.fillStyle = "#0b0d14";
    g.fillText(state.ready ? "✓ PACKED · AWAITING SEAL" : "PACKING…", 40, 568);
    g.textAlign = "right";
    g.fillText("THIS WAY UP  ↑↑", W - 40, 568);
    g.textAlign = "left";
    labelDirty = true;
  }
  const note = $("#coNote"), go = $("#coGo"), goTx = $("#coGoTx");
  function deny(n, msg) {
    note.textContent = msg;
    note.className = "form-note mono si-note err";
    const el = n === "terms" ? $("#coTermsL") : F(n).closest(".si-in");
    el.classList.add("bad");
    const inp = n === "terms" ? F("terms") : F(n);
    inp.focus({
      preventScroll: true
    });
    const top = inp.getBoundingClientRect().top + scrollY - 160;
    lenis ? lenis.scrollTo(top, {
      duration: .8
    }) : scrollTo({
      top: top,
      behavior: "smooth"
    });
    GL && GL.shake();
  }
  $("#coForm").addEventListener("submit", async e => {
    e.preventDefault();
    if (state.busy) return;
    if (!cart.length) {
      note.textContent = "Your list is empty. Add instruments first.";
      note.className = "form-note mono si-note err";
      return;
    }
    const msgs = {
      name: "Add your full name.",
      facility: "Add your hospital, clinic or lab.",
      phone: "Add a mobile number we can call about delivery.",
      email: "Add a valid email for the quotation.",
      line1: "Add the building and street.",
      city: "Add the city.",
      pin: F("country").value === "India" ? "A PIN code has 6 digits." : "Add the postal code."
    };
    for (const n of REQ[0].concat(REQ[1])) if (!okField(n)) return deny(n, msgs[n]);
    if (!okField("gst")) return deny("gst", "A GSTIN has 15 characters, like 27ABCDE1234F1Z5. Leave it empty if you do not have one.");
    if (!F("terms").checked) return deny("terms", "Please accept the terms to send the order request.");
    const fd = Object.fromEntries(new FormData($("#coForm")));
    const order = {
      ref: REF,
      at: Date.now(),
      items: cart.map(x => ({
        id: x.id,
        name: P(x.id).name,
        model: P(x.id).model,
        qty: x.qty,
        power: x.power
      })),
      units: units,
      contact: {
        name: fd.name,
        facility: fd.facility,
        phone: fd.phone,
        email: fd.email,
        role: fd.role || ""
      },
      delivery: {
        line1: fd.line1,
        line2: fd.line2 || "",
        city: fd.city,
        state: fd.state || "",
        pin: fd.pin,
        country: fd.country,
        install: !!fd.install,
        noDock: !!fd.dock
      },
      billing: {
        gst: fd.gst || "",
        po: fd.po || "",
        pay: fd.pay,
        notes: fd.notes || ""
      }
    };
    state.busy = true;
    go.classList.add("busy");
    goTx.textContent = "Sealing the case…";
    try {
      if (CONFIG.orderEndpoint) {
        const r = await fetch(CONFIG.orderEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(order)
        });
        if (!r.ok) throw new Error("We could not send the order just now. Try again, or send it on WhatsApp.");
      }
    } catch (err) {
      state.busy = false;
      go.classList.remove("busy");
      goTx.textContent = "Place order request";
      note.textContent = err.message;
      note.className = "form-note mono si-note err";
      return;
    }
    try {
      localStorage.setItem("afro-last-order", JSON.stringify(order));
      const all = read("afro-orders") || [];
      all.unshift(order);
      localStorage.setItem("afro-orders", JSON.stringify(all.slice(0, 20)));
      localStorage.removeItem("afro-cart");
    } catch {}
    note.textContent = `Order request ${REF} packed.`;
    note.className = "form-note mono si-note ok";
    const leave = () => {
      $("#siFlash").classList.add("on");
      setTimeout(() => {
        location.href = `thankyou.html?ref=${encodeURIComponent(REF)}`;
      }, 500);
    };
    if (GL && !state.reduced && !STILL) {
      if (isMobile()) lenis ? lenis.scrollTo(0, {
        duration: .8
      }) : scrollTo(0, 0);
      GL.seal(leave);
    } else leave();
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
    const world = new THREE.Group;
    scene.add(world);
    const rig = new THREE.Group;
    world.add(rig);
    const caseG = new THREE.Group;
    rig.add(caseG);
    const shellV = `varying vec3 vWN, vWP, vLP; void main(){ vLP = position; vec4 w = modelMatrix * vec4(position, 1.); vWP = w.xyz; vWN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
    const shellF = `uniform float uFade, uTime, uSeal; varying vec3 vWN, vWP, vLP; void main(){ vec3 n = normalize(vWN), v = normalize(cameraPosition - vWP), L = normalize(vec3(.7, 1.6, 1.3));\n    float dif = max(dot(n, L), 0.), nh = max(dot(n, normalize(L + v)), 0.), fr = pow(1. - max(dot(n, v), 0.), 3.);\n    float grain = .9 + .1 * fract(sin(dot(floor(vLP.xy * 120.), vec2(12.9, 78.2))) * 43758.5);\n    vec3 acc = mix(vec3(.12,.56,.88), vec3(1.,.24,.29), .5 + .5 * sin(vLP.x * .9 + uTime * .3)); acc = mix(acc, vec3(.49,.31,.84), .35); acc = mix(acc, vec3(.37,.89,.71), uSeal);\n    vec3 col = vec3(.075,.08,.095) * grain * (.35 + dif) + vec3(.8,.85,.95) * (pow(nh, 30.) * .5 + pow(nh, 6.) * .06) + acc * fr * .8;\n    gl_FragColor = vec4(col * uFade, uFade); }`;
    const uSeal = {
      value: 0
    };
    const shell = new THREE.ShaderMaterial({
      uniforms: {
        uFade: uFade,
        uTime: uTime,
        uSeal: uSeal
      },
      vertexShader: shellV,
      fragmentShader: shellF,
      transparent: true
    });
    const W = 4.2, D = 2.8, H = 1.5, T = .14;
    const box = (w, h, d, m, x, y, z, parent) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d, 1, 1, 1), m);
      b.position.set(x, y, z);
      parent.add(b);
      return b;
    };
    box(W, T, D, shell, 0, -H / 2, 0, caseG);
    box(W, H, T, shell, 0, 0, -D / 2, caseG);
    box(W, H, T, shell, 0, 0, D / 2, caseG);
    box(T, H, D, shell, -W / 2, 0, 0, caseG);
    box(T, H, D, shell, W / 2, 0, 0, caseG);
    box(W + .12, .18, D + .12, shell, 0, H / 2 - .02, 0, caseG);
    [ -1.2, 1.2 ].forEach(x => box(.5, .12, D + .2, shell, x, -H / 2 - .02, 0, caseG));
    const foam = new THREE.ShaderMaterial({
      uniforms: {
        uFade: uFade
      },
      transparent: true,
      vertexShader: shellV,
      fragmentShader: `uniform float uFade; varying vec3 vWN, vWP, vLP; void main(){ float bump = .8 + .2 * sin(vLP.x * 40.) * sin(vLP.z * 40.); vec3 c = vec3(.03,.032,.04) * bump * (.5 + .5 * max(normalize(vWN).y, 0.)); gl_FragColor = vec4(c * uFade, uFade); }`
    });
    box(W - T * 2, .5, D - T * 2, foam, 0, -H / 2 + .3, 0, caseG);
    const items = cart.slice(0, 6), n = Math.max(1, items.length), cols = n <= 3 ? n : 3, rows = Math.ceil(n / 3);
    const glow = [];
    items.forEach((x, i) => {
      const cw = (W - .7) / cols, cd = (D - .6) / rows, cx = -((cols - 1) * cw) / 2 + i % cols * cw, cz = -((rows - 1) * cd) / 2 + Math.floor(i / cols) * cd;
      const col = new THREE.Color(colorOf(x.id)), u = {
        uFade: uFade,
        uC: {
          value: col
        },
        uTime: uTime
      };
      const m = new THREE.Mesh(new THREE.BoxGeometry(cw * .7, .55 + Math.min(x.qty, 4) * .08, cd * .7), new THREE.ShaderMaterial({
        uniforms: u,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
        fragmentShader: `uniform float uFade, uTime; uniform vec3 uC; varying vec3 vN, vV; void main(){ float fr = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.); vec3 c = uC * (fr * 1.4 + .25 + .08 * sin(uTime * 2.)); gl_FragColor = vec4(c * uFade, (fr * .7 + .2) * uFade); }`
      }));
      m.position.set(cx, -H / 2 + .55 + Math.min(x.qty, 4) * .04, cz);
      caseG.add(m);
      glow.push(m);
    });
    const ltex = new THREE.CanvasTexture(lc);
    ltex.colorSpace = THREE.NoColorSpace;
    ltex.anisotropy = 4;
    const labelM = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.625), new THREE.ShaderMaterial({
      uniforms: {
        uMap: {
          value: ltex
        },
        uFade: uFade,
        uPrint: {
          value: 0
        }
      },
      transparent: true,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform sampler2D uMap; uniform float uFade, uPrint; varying vec2 vUv; void main(){ vec3 c = texture2D(uMap, vUv).rgb * .92; float edge = smoothstep(0., .01, vUv.x) * smoothstep(1., .99, vUv.x) * smoothstep(0., .015, vUv.y) * smoothstep(1., .985, vUv.y);\n      float scan = smoothstep(.02, 0., abs(vUv.y - (1. - fract(uPrint)))) * step(.001, uPrint) * step(uPrint, .999); c += vec3(.3,.6,1.) * scan; gl_FragColor = vec4(c * uFade * edge, uFade); }`
    }));
    labelM.position.set(-.1, 0, D / 2 + T / 2 + .005);
    caseG.add(labelM);
    const lidPivot = new THREE.Group;
    lidPivot.position.set(0, H / 2 + .07, -D / 2 - .02);
    caseG.add(lidPivot);
    const lid = new THREE.Group;
    lidPivot.add(lid);
    lid.position.z = D / 2 + .02;
    box(W + .12, .36, D + .12, shell, 0, .18, 0, lid);
    [ -1.2, 0, 1.2 ].forEach(x => box(.42, .08, D - .2, shell, x, .4, 0, lid));
    const handle = box(1.2, .12, .22, shell, 0, .5, 0, lid);
    const latches = [ -1.45, 1.45 ].map(x => {
      const g = new THREE.Group;
      g.position.set(x, H / 2 - .12, D / 2 + T / 2 + .06);
      caseG.add(g);
      box(.34, .42, .08, shell, 0, -.12, 0, g);
      return g;
    });
    const sealM = new THREE.MeshBasicMaterial({
      color: 6284213,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const seal = new THREE.Mesh(new THREE.BoxGeometry(W + .2, .06, .04), sealM);
    seal.position.set(0, H / 2 + .05, D / 2 + .11);
    seal.scale.x = .001;
    caseG.add(seal);
    const benchM = new THREE.ShaderMaterial({
      uniforms: {
        uFade: uFade,
        uTime: uTime
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform float uFade, uTime; varying vec2 vUv; void main(){ vec2 q = vUv - .5; float g = smoothstep(.5, 0., length(q * vec2(1., 1.5))); g *= g; float grid = (step(.985, fract(vUv.x * 40.)) + step(.985, fract(vUv.y * 40.))) * .25;\n      vec3 c = mix(vec3(.12,.56,.88), vec3(.49,.31,.84), .5 + .5 * sin(uTime * .3)) * (g * .8 + grid * g); gl_FragColor = vec4(c * uFade, g * uFade); }`
    });
    const bench = new THREE.Mesh(new THREE.PlaneGeometry(12, 9), benchM);
    bench.rotation.x = -Math.PI / 2;
    bench.position.y = -H / 2 - .1;
    rig.add(bench);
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
      bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .6, .6, .2);
      composer.addPass(bloom);
      if (OutputPass) composer.addPass(new OutputPass);
    }
    const halfH = () => Math.tan(camera.fov * Math.PI / 360) * CAMZ, halfW = () => halfH() * camera.aspect;
    const place = () => {
      const Hh = innerHeight, Wd = innerWidth, r = $("#coStage").getBoundingClientRect(), upp = 2 * halfH() / Hh;
      const s = clamp(Math.min(r.width / 6.6, r.height / 6.4) * upp, .15, 1.2);
      return {
        x: ((r.left + r.width / 2) / Wd * 2 - 1) * halfW(),
        y: (1 - (r.top + r.height * .56) / Hh * 2) * halfH(),
        s: s
      };
    };
    let cur = null, open = 1, openT = 1, shake = 0, tickT = 0, fly = {
      y: 0,
      x: 0,
      s: 1
    }, sealing = false, latchA = 0;
    const api = {
      status(p) {
        if (!sealing) openT = 1 - p * .55;
      },
      tick() {
        tickT = 1;
      },
      shake() {
        shake = 1;
      },
      seal(cb) {
        sealing = true;
        const tl = gsap.timeline({
          onComplete: cb
        });
        tl.to({
          v: openT
        }, {
          v: 0,
          duration: .7,
          ease: "power3.in",
          onUpdate() {
            openT = this.targets()[0].v;
          }
        }).to({
          v: 0
        }, {
          v: 1,
          duration: .35,
          ease: "back.out(3)",
          onUpdate() {
            latchA = this.targets()[0].v;
          }
        }).to(seal.scale, {
          x: 1,
          duration: .5,
          ease: "power2.inOut"
        }, "<.1").to(sealM, {
          opacity: .9,
          duration: .3
        }, "<").to(uSeal, {
          value: 1,
          duration: .6
        }, "<").to(fly, {
          y: 2.2,
          duration: .7,
          ease: "power2.out"
        }).to(fly, {
          x: 8,
          y: 3.5,
          s: .6,
          duration: .8,
          ease: "power3.in"
        });
        if (bloom) tl.to(bloom, {
          strength: 1.6,
          duration: .8
        }, "<");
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
      const mx = coarse ? Math.sin(t * .3) * .3 : state.mouse.nx, my = coarse ? Math.cos(t * .23) * .2 : state.mouse.ny;
      rig.rotation.x = .42 + my * .05;
      rig.rotation.y = -.5 + mx * .22;
      open = sealing ? openT : lerp(open, openT, 1 - Math.exp(-4 * dt));
      lidPivot.rotation.x = -open * 1.9;
      latches.forEach(l => {
        l.rotation.x = -latchA * .5;
      });
      shake = Math.max(0, shake - dt * 2);
      caseG.position.x = Math.sin(t * 50) * .05 * shake + fly.x;
      caseG.position.y = fly.y;
      caseG.scale.setScalar(fly.s);
      tickT = Math.max(0, tickT - dt * 2);
      glow.forEach((g, i) => {
        g.material.uniforms.uC.value;
        g.scale.y = 1 + tickT * .05 * Math.sin(i + t * 10);
      });
      if (labelDirty) {
        ltex.needsUpdate = true;
        labelDirty = false;
        labelM.material.uniforms.uPrint.value = .001;
      }
      const pu = labelM.material.uniforms.uPrint;
      if (pu.value > 0 && pu.value < 1) pu.value = Math.min(1, pu.value + dt * 2.2);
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
    gsap.from([ ".si-eyebrow", ".si-lede", ".co-steps li", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from(".co-step", {
      y: 40,
      opacity: 0,
      stagger: .1,
      duration: 1.1,
      delay: .7
    });
    gsap.from(".co-sum", {
      y: 40,
      opacity: 0,
      duration: 1.2,
      delay: .9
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
    refresh();
    intro();
    ScrollTrigger.refresh();
  })();
})();