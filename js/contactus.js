(() => {
  const DATA = window.ALLP;
  const CONFIG = {
    ease: "0.22,1,0.36,1",
    dur: {
      s: .6,
      m: .9,
      l: 1.4
    },
    quoteEndpoint: "",
    contact: window.AFRO_CONTACT,
    tiers: {
      high: {
        dust: 2400,
        disc: 5e3,
        bloom: true
      },
      medium: {
        dust: 1500,
        disc: 3200,
        bloom: true
      },
      low: {
        dust: 800,
        disc: 1800,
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
  const isMobile = () => matchMedia("(max-width: 760px)").matches || innerWidth / innerHeight <= .8;
  const hfov = d => {
    const a = innerWidth / innerHeight;
    return a >= 1.6 ? d : 2 * Math.atan(Math.tan(d * Math.PI / 360) * 1.6 / a) * 180 / Math.PI;
  };
  const coarse = matchMedia("(pointer: coarse)").matches;
  const TAU = Math.PI * 2;
  const STILL = new URLSearchParams(location.search).has("still");
  const esc = t => String(t).replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  }[c]));
  const AC = window.AFRO_CONTACT;
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    mouse: {
      nx: 0,
      ny: 0
    },
    ch: -1,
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
  const clock = $("#cuClock");
  const tick = () => {
    try {
      clock.textContent = "India · " + new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(new Date) + " IST";
    } catch {
      clock.textContent = "India · IST";
    }
  };
  tick();
  setInterval(tick, 2e4);
  const CARDS = $$(".cu-card");
  const setCh = i => {
    if (i === state.ch) return;
    state.ch = i;
    CARDS.forEach((c, k) => c.classList.toggle("on", k === i));
    GL && GL.channel(i);
  };
  CARDS.forEach((c, i) => {
    c.addEventListener("pointerenter", () => setCh(i));
    c.addEventListener("focusin", () => setCh(i));
    c.addEventListener("pointerleave", () => {
      if (!coarse) setCh(-1);
    });
  });
  $$("[data-copy]").forEach(b => b.addEventListener("click", async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      ok = true;
    } catch {
      try {
        const t = document.createElement("textarea");
        t.value = b.dataset.copy;
        document.body.appendChild(t);
        t.select();
        ok = document.execCommand("copy");
        t.remove();
      } catch {}
    }
    b.textContent = ok ? "Copied" : "Copy failed";
    b.classList.toggle("done", ok);
    setTimeout(() => {
      b.textContent = "Copy";
      b.classList.remove("done");
    }, 1600);
  }));
  const sel = $("#c-product");
  if (DATA) sel.innerHTML = '<option value="">Choose equipment</option>' + DATA.categories.map(c => `<optgroup label="${esc(c.name)}">${DATA.products.filter(p => p.cat === c.id).map(p => `<option value="${esc(p.name + " " + p.model)}">${esc(p.name)} · ${esc(p.model)}</option>`).join("")}</optgroup>`).join("") + "<option>Other / not listed</option>";
  const pre = new URLSearchParams(location.search).get("product");
  if (pre) {
    const o = [ ...sel.options ].find(o => o.value.toLowerCase().includes(pre.toLowerCase()));
    if (o) sel.value = o.value; else $("#c-msg").value = `About: ${pre}\n`;
  }
  const form = $("#cuForm"), note = $("#cuNote");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const via = e.submitter && e.submitter.dataset.via || "wa", d = Object.fromEntries(new FormData(form));
    $$(".field", form).forEach(f => f.classList.remove("bad"));
    if (!d.name.trim()) {
      $("#c-name").parentElement.classList.add("bad");
      note.textContent = "Add your name.";
      $("#c-name").focus();
      return;
    }
    if (!d.phone.trim() && !/^\S+@\S+\.\S+$/.test(d.email)) {
      $("#c-phone").parentElement.classList.add("bad");
      note.textContent = "Add a phone number or an email address, so we can reply.";
      $("#c-phone").focus();
      return;
    }
    const title = `${d.topic || "Request"} — afromeds.com`;
    delete d.topic;
    if (via === "wa") {
      afroSend(d, note, null, title);
      GL && GL.send(0);
      return;
    }
    const L = {
      product: "Product",
      name: "Name",
      facility: "Hospital / lab",
      email: "Email",
      phone: "Phone",
      city: "City",
      quantity: "Quantity",
      voltage: "Voltage",
      frequency: "Frequency",
      message: "Message"
    };
    const body = [ title, "" ].concat(Object.keys(d).filter(k => String(d[k]).trim()).map(k => `${L[k] || k}: ${String(d[k]).trim()}`)).join("\n");
    location.href = `mailto:${AC.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
    note.textContent = "Your email app is opening with the request written out. Press send there.";
    GL && GL.send(2);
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
  addEventListener("scroll", () => {
    const h = $("#hero");
    state.p = clamp(scrollY / Math.max(1, h.offsetHeight * .8));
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
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    const tier = CONFIG.tiers[pickTier(renderer.getContext())];
    renderer.setClearColor(460812, 1);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(innerWidth, innerHeight, false);
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(isMobile() ? 46 : hfov(32), innerWidth / innerHeight, .1, 100), clk = new THREE.Clock;
    camera.position.set(0, 0, 12);
    const R = Math.random, uTime = {
      value: 0
    }, uPR = {
      value: renderer.getPixelRatio()
    };
    const CH = [ new THREE.Color(2478950), new THREE.Color(2002912), new THREE.Color(10847730) ], BASE = new THREE.Color(8212438);
    const uWave = {
      value: BASE.clone()
    }, uFade = {
      value: 1
    };
    const world = new THREE.Group;
    scene.add(world);
    const tiltG = new THREE.Group;
    tiltG.rotation.x = .42;
    world.add(tiltG);
    const DN = tier.disc, dp = new Float32Array(DN * 3);
    for (let i = 0; i < DN; i++) {
      const r = Math.sqrt(R()) * 4.4, a = R() * TAU;
      dp.set([ Math.cos(a) * r, 0, Math.sin(a) * r ], i * 3);
    }
    const dg = new THREE.BufferGeometry;
    dg.setAttribute("position", new THREE.BufferAttribute(dp, 3));
    const wU = {
      uTime: uTime,
      uPR: uPR,
      uWave: uWave,
      uFade: uFade,
      uBurst: {
        value: 0
      }
    };
    tiltG.add(Object.assign(new THREE.Points(dg, new THREE.ShaderMaterial({
      uniforms: wU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uPR, uBurst; varying float vW, vR; void main(){ vec3 p = position; float r = length(p.xz); vR = r;\n      float w = 0.; for (int k = 0; k < 3; k++) { float ph = fract(uTime * .22 + float(k) / 3.); w += smoothstep(.22, 0., abs(r - ph * 4.6)) * (1. - ph); }\n      w += uBurst * smoothstep(.5, 0., abs(r - (1. - uBurst) * 4.6)) * 1.5;\n      vW = w; p.y += w * .16; vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = (1.2 + w * 2.2) * uPR * (10. / -mv.z); }`,
      fragmentShader: `uniform vec3 uWave; uniform float uFade; varying float vW, vR; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; float s = smoothstep(.5, 0., d);\n      float edge = 1. - smoothstep(3.4, 4.4, vR); vec3 c = mix(vec3(.25,.3,.5), uWave * 1.6, clamp(vW, 0., 1.)); float a = s * (.2 + vW * 1.25) * edge * uFade;\n      gl_FragColor = vec4(c * a, a);\n      #include <colorspace_fragment>\n    }`
    })), {
      frustumCulled: false
    }));
    const glassV = `varying vec3 vN, vV, vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = position; vN = normalize(normalMatrix * normal); vec4 mv = viewMatrix * w; vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
    const cU = {
      uTime: uTime,
      uWave: uWave,
      uFade: uFade,
      uBurst: wU.uBurst
    };
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(.62, 5), new THREE.ShaderMaterial({
      uniforms: cU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: glassV,
      fragmentShader: `uniform float uTime, uFade, uBurst; uniform vec3 uWave; varying vec3 vN, vV, vP;\n      void main(){ float fr = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.4); float t = vP.y * .8 + .5 + uTime * .05;\n        vec3 g = mix(mix(vec3(.12,.56,.88), vec3(.49,.31,.84), fract(t)), uWave, .45);\n        float heart = .25 + .12 * sin(uTime * 2.2) + uBurst * .8; vec3 c = g * (fr * 1.9 + heart);\n        gl_FragColor = vec4(c * uFade, (fr * .8 + heart * .5) * uFade);\n        #include <colorspace_fragment>\n      }`
    }));
    world.add(core);
    const hg = new THREE.BufferGeometry;
    hg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(3), 3));
    world.add(Object.assign(new THREE.Points(hg, new THREE.ShaderMaterial({
      uniforms: {
        uPR: uPR,
        uWave: uWave,
        uFade: uFade,
        uTime: uTime
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uPR, uTime; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = (230. + sin(uTime * 2.2) * 14.) * uPR * (10. / -mv.z); }`,
      fragmentShader: `uniform vec3 uWave; uniform float uFade; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; float g = pow(smoothstep(.5, 0., d), 3.); gl_FragColor = vec4(uWave * g * .9 * uFade, g * .6 * uFade);\n      #include <colorspace_fragment>\n    }`
    })), {
      frustumCulled: false
    }));
    const RINGS = [], RG = new THREE.BufferGeometry;
    {
      const M = 200, p = new Float32Array(M * 3);
      for (let i = 0; i < M; i++) {
        const t = i / M * TAU;
        p.set([ Math.cos(t), 0, Math.sin(t) ], i * 3);
      }
      RG.setAttribute("position", new THREE.BufferAttribute(p, 3));
    }
    for (let i = 0; i < 4; i++) {
      const m = new THREE.LineLoop(RG, new THREE.LineBasicMaterial({
        color: BASE.clone(),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      tiltG.add(m);
      RINGS.push({
        m: m,
        o: i / 4
      });
    }
    const sats = [];
    const beamV = `attribute float aT; varying float vT; void main(){ vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
    const beamF = `uniform float uTime, uOn, uFade, uK; uniform vec3 uC; varying float vT; void main(){ float p = fract(vT - uTime * (.35 + uOn * .5) + uK * .33);\n    float pulse = smoothstep(.12, 0., abs(p - .5)); float a = (.16 + uOn * .3 + pulse * (.5 + uOn * .6)) * uFade; gl_FragColor = vec4(uC * a * 1.6, a);\n    #include <colorspace_fragment>\n  }`;
    [ [ 2.9, .35, .2, 0 ], [ 3.4, -.25, -.35, TAU / 3 ], [ 3.9, .15, .55, TAU * 2 / 3 ] ].forEach(([r, tx, tz, a0], k) => {
      const orbit = new THREE.Group;
      orbit.rotation.set(tx + .42, 0, tz);
      world.add(orbit);
      const M = 240, op = new Float32Array(M * 3);
      for (let i = 0; i < M; i++) {
        const t = i / M * TAU;
        op.set([ Math.cos(t) * r, 0, Math.sin(t) * r ], i * 3);
      }
      const og = new THREE.BufferGeometry;
      og.setAttribute("position", new THREE.BufferAttribute(op, 3));
      const oMat = new THREE.LineBasicMaterial({
        color: CH[k],
        transparent: true,
        opacity: .14,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      orbit.add(new THREE.LineLoop(og, oMat));
      const sg = new THREE.BufferGeometry;
      sg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(3), 3));
      const sU = {
        uPR: uPR,
        uC: {
          value: CH[k]
        },
        uOn: {
          value: 0
        },
        uFade: uFade,
        uTime: uTime
      };
      const sat = new THREE.Points(sg, new THREE.ShaderMaterial({
        uniforms: sU,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `uniform float uPR, uOn, uTime; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = (54. + uOn * 50. + sin(uTime * 3.) * 4.) * uPR * (10. / -mv.z); }`,
        fragmentShader: `uniform vec3 uC; uniform float uOn, uFade, uTime; void main(){ vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard;\n        float core = smoothstep(.13, 0., d), glow = pow(smoothstep(.5, 0., d), 2.), ring = uOn * smoothstep(.025, 0., abs(d - .38 - .04 * sin(uTime * 4.)));\n        vec3 c = uC * glow * 1.5 + vec3(1.) * core + uC * ring * 1.5; float a = (glow * .9 + core + ring) * uFade; gl_FragColor = vec4(c * a, a);\n        #include <colorspace_fragment>\n      }`
      }));
      sat.frustumCulled = false;
      world.add(sat);
      const B = 40, bp = new Float32Array(B * 3), bt = new Float32Array(B);
      for (let i = 0; i < B; i++) bt[i] = i / (B - 1);
      const bg = new THREE.BufferGeometry;
      bg.setAttribute("position", new THREE.BufferAttribute(bp, 3));
      bg.setAttribute("aT", new THREE.BufferAttribute(bt, 1));
      const bU = {
        uTime: uTime,
        uOn: sU.uOn,
        uFade: uFade,
        uK: {
          value: k
        },
        uC: {
          value: CH[k]
        }
      };
      const beam = new THREE.Line(bg, new THREE.ShaderMaterial({
        uniforms: bU,
        vertexShader: beamV,
        fragmentShader: beamF,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      }));
      beam.frustumCulled = false;
      world.add(beam);
      sats.push({
        orbit: orbit,
        r: r,
        a: a0,
        speed: .12 - k * .025,
        sat: sat,
        sU: sU,
        beam: beam,
        bp: bp,
        oMat: oMat,
        on: 0
      });
    });
    const AN = tier.dust, ap = new Float32Array(AN * 3), ar = new Float32Array(AN);
    for (let i = 0; i < AN; i++) {
      ap.set([ (R() - .5) * 30, (R() - .5) * 18, -14 + R() * 18 ], i * 3);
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
      vertexShader: `uniform float uTime, uPR; attribute float aR; varying float vR; void main(){ vec3 p = position; p.y += sin(uTime * .2 + aR * 40.) * .25; p.x += cos(uTime * .15 + aR * 30.) * .25;\n      vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; vR = aR; gl_PointSize = (1. + aR * 2.2) * uPR * (8. / -mv.z); }`,
      fragmentShader: `varying float vR; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; float s = smoothstep(.5, 0., d);\n      vec3 c = vR < .4 ? vec3(.12,.4,.8) : vR < .7 ? vec3(.35,.22,.7) : vec3(.75,.2,.3); gl_FragColor = vec4(c * s * .5, s * .5);\n      #include <colorspace_fragment>\n    }`
    })), {
      frustumCulled: false
    }));
    let composer = null;
    if (tier.bloom) {
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .9, .55, .1));
      if (OutputPass) composer.addPass(new OutputPass);
    }
    const halfW = () => Math.tan(camera.fov * Math.PI / 360) * camera.position.z * camera.aspect, halfH = () => Math.tan(camera.fov * Math.PI / 360) * camera.position.z;
    const place = p => {
      const W = innerWidth, H = innerHeight, sp = $(".cu-orb-space").getBoundingClientRect();
      const cx = (sp.left + sp.width / 2) / W, cy = (sp.top + scrollY * 0 + sp.height / 2) / H;
      const s = isMobile() ? clamp(Math.min(sp.width / 520, sp.height / 360), .45, .95) : clamp(Math.min(sp.width / 640, sp.height / 430), .55, 1.05);
      return {
        x: (cx * 2 - 1) * halfW(),
        y: (1 - cy * 2) * halfH(),
        s: s,
        fade: lerp(1, .2, sstep(.35, 1, p))
      };
    };
    let cur = null, burst = 0;
    const tmp = new THREE.Vector3, corePos = new THREE.Vector3;
    const api = {
      channel(i) {
        uWave.value.copy(i >= 0 ? CH[i] : BASE);
        sats.forEach((s, k) => s.target = k === i ? 1 : 0);
      },
      send(i) {
        burst = 1;
        api.channel(i);
        setTimeout(() => api.channel(state.ch), 1600);
      }
    };
    api.frame = () => {
      const dt = Math.min(.05, clk.getDelta());
      uTime.value += dt;
      const t = uTime.value;
      const tg = place(state.p);
      if (!cur) cur = {
        ...tg
      };
      const k = 1 - Math.exp(-7 * dt);
      for (const key in tg) cur[key] = lerp(cur[key], tg[key], k);
      world.position.set(cur.x + state.mouse.nx * .12, cur.y - state.mouse.ny * .08, 0);
      world.scale.setScalar(cur.s);
      uFade.value = cur.fade;
      burst = Math.max(0, burst - dt * .8);
      wU.uBurst.value = burst;
      world.updateMatrixWorld();
      core.getWorldPosition(corePos);
      sats.forEach(s => {
        s.on = lerp(s.on, s.target || 0, 1 - Math.exp(-6 * dt));
        s.sU.uOn.value = s.on;
        s.oMat.opacity = (.12 + s.on * .35) * cur.fade;
        if (!state.reduced) s.a += dt * s.speed * (1 - s.on * .85);
        tmp.set(Math.cos(s.a) * s.r, 0, Math.sin(s.a) * s.r);
        s.orbit.localToWorld(tmp);
        world.worldToLocal(tmp);
        s.sat.position.copy(tmp);
        const mid = tmp.clone().multiplyScalar(.5);
        mid.y += .55;
        for (let i = 0; i < 40; i++) {
          const u = i / 39, a = 1 - u;
          const x = a * a * 0 + 2 * a * u * mid.x + u * u * tmp.x, y = a * a * 0 + 2 * a * u * mid.y + u * u * tmp.y, z = a * a * 0 + 2 * a * u * mid.z + u * u * tmp.z;
          s.bp[i * 3] = x;
          s.bp[i * 3 + 1] = y;
          s.bp[i * 3 + 2] = z;
        }
        s.beam.geometry.attributes.position.needsUpdate = true;
      });
      core.rotation.y = t * .2;
      tiltG.rotation.y = t * .03;
      RINGS.forEach(r => {
        const ph = (t * .16 + r.o) % 1, sc = .7 + ph * 4;
        r.m.scale.setScalar(sc);
        r.m.material.color.copy(uWave.value);
        r.m.material.opacity = Math.sin(ph * Math.PI) * (1 - ph) * .9 * cur.fade;
      });
      camera.position.x = lerp(camera.position.x, state.mouse.nx * .35, .04);
      camera.position.y = lerp(camera.position.y, -state.mouse.ny * .25, .04);
      camera.lookAt(camera.position.x * .5, camera.position.y * .5, 0);
      if (composer) composer.render(); else renderer.render(scene, camera);
    };
    addEventListener("resize", () => {
      camera.aspect = innerWidth / innerHeight;
      camera.fov = isMobile() ? 46 : hfov(32);
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
      composer && composer.setSize(innerWidth, innerHeight);
    });
    return api;
  }
  function intro() {
    document.body.classList.add("ready");
    if (state.reduced || STILL) return;
    gsap.fromTo(".cu-title span", {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".cu-copy .eyebrow", ".cu-lede", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from(".cu-card", {
      y: 50,
      autoAlpha: 0,
      stagger: .1,
      duration: 1.3,
      delay: .7,
      immediateRender: false
    });
    gsap.from(".cu-steps li", {
      y: 30,
      autoAlpha: 0,
      stagger: .08,
      duration: 1,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".cu-steps",
        start: "top 88%",
        once: true
      }
    });
    gsap.from(".cu-form", {
      y: 60,
      autoAlpha: 0,
      duration: 1.3,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".cu-form",
        start: "top 92%",
        once: true
      }
    });
    gsap.from(".cu-q", {
      y: 40,
      autoAlpha: 0,
      stagger: .07,
      duration: 1.1,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".cu-faq-grid",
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
    }
    await Promise.race([ document.fonts.ready, new Promise(r => setTimeout(r, 2e3)) ]);
    intro();
    ScrollTrigger.refresh();
    if (location.hash === "#request") setTimeout(() => {
      const el = $("#request");
      lenis ? lenis.scrollTo(el, {
        offset: -90
      }) : el.scrollIntoView();
    }, 900);
  })();
})();