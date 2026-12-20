(() => {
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
        pts: 5e3,
        dust: 1800,
        bloom: true
      },
      medium: {
        pts: 3600,
        dust: 1200,
        bloom: true
      },
      low: {
        pts: 2400,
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
  const read = k => {
    try {
      return JSON.parse(localStorage.getItem(k) || "null");
    } catch {
      return null;
    }
  };
  const qref = new URLSearchParams(location.search).get("ref");
  let order = read("afro-last-order");
  if (order && qref && order.ref !== qref) order = (read("afro-orders") || []).find(o => o.ref === qref) || order;
  const ref = order && order.ref || (qref && /^AFM-\d{6}-\d{4}$/.test(qref) ? qref : "");
  const P = id => DATA && DATA.products.find(p => p.id === id);
  $("#tyRef").textContent = ref || "Afromeds";
  $("#tyRef2").textContent = ref || "Order request";
  $("#tyDetails").href = ref ? `orderdetails.html?ref=${encodeURIComponent(ref)}` : "orderdetails.html";
  if (order && order.contact && order.contact.name) {
    const f = order.contact.name.replace(/^(dr|mr|mrs|ms|prof)\.?\s+/i, "").split(/\s+/)[0];
    $("#tyName").textContent = f + ".";
  }
  const when = order ? new Date(order.at).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }) : "";
  if (order) {
    $("#tyItems").innerHTML = order.items.map(x => {
      const p = P(x.id);
      return `<li><span class="ty-ph">${p ? `<img src="${esc(p.thumb)}" alt="">` : ""}</span><span><b>${esc(x.name)}</b><small>${esc(x.model)} · ${esc(x.power)}</small></span><span class="q">×${x.qty}</span></li>`;
    }).join("");
    const d = order.delivery, c = order.contact, b = order.billing;
    const rows = [ [ "Placed", when ], [ "Deliver to", [ c.facility, d.line1, d.line2, d.city + (d.state ? ", " + d.state : "") + " " + d.pin, d.country ].filter(Boolean).join(", ") ], [ "Contact", `${c.name} · ${c.phone}` ], [ "Email", c.email ], [ "Installation", d.install ? "Install and train staff" : "Delivery only" ], [ "Payment", b.pay ] ].concat(b.gst ? [ [ "GSTIN", b.gst ] ] : []).concat(b.po ? [ [ "PO number", b.po ] ] : []);
    $("#tyDl").innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
  } else {
    $("#tyItems").innerHTML = `<li><span></span><span><b>We have your request.</b><small>The full summary is on the device you ordered from.</small></span><span></span></li>`;
    $("#tyDl").innerHTML = "";
  }
  const msg = order ? [ `Hello Afromeds, I placed order request ${order.ref} on the website.`, "", ...order.items.map((x, i) => `${i + 1}. ${x.name} (${x.model}) × ${x.qty} · ${x.power}`), "", `Name: ${order.contact.name}`, `Facility: ${order.contact.facility}`, `Phone: ${order.contact.phone}`, `Email: ${order.contact.email}`, `Deliver to: ${[ order.delivery.line1, order.delivery.line2, order.delivery.city, order.delivery.state, order.delivery.pin, order.delivery.country ].filter(Boolean).join(", ")}`, `Installation: ${order.delivery.install ? "yes" : "no"}${order.delivery.noDock ? " · no lift or dock at site" : ""}`, `Payment: ${order.billing.pay}` ].concat(order.billing.gst ? [ `GSTIN: ${order.billing.gst}` ] : []).concat(order.billing.po ? [ `PO: ${order.billing.po}` ] : []).concat(order.billing.notes ? [ `Notes: ${order.billing.notes}` ] : []).join("\n") : `Hello Afromeds, I placed an order request${ref ? " " + ref : ""} on the website.`;
  $("#tyWa").href = `https://wa.me/${AC.whatsapp}?text=${encodeURIComponent(msg)}`;
  $("#tyCopy").addEventListener("click", async e => {
    const b = e.currentTarget;
    let ok = false;
    try {
      await navigator.clipboard.writeText(ref || msg);
      ok = true;
    } catch {}
    b.textContent = ok ? "Copied" : "Copy failed";
    setTimeout(() => {
      b.textContent = "Copy reference";
    }, 1600);
  });
  $("#tyPrint").addEventListener("click", () => print());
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
    a.href = $("#tyWa").href;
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
    const world = new THREE.Group;
    scene.add(world);
    const mob = isMobile();
    const PTS = mob ? [ [ -5, 3.4, -2 ], [ -2.6, 2.2, 0 ], [ -1, 3, .6 ], [ 0, 2.4, 0 ], [ 0, 1.4, 0 ] ].map(p => new THREE.Vector3(p[0], p[1] - .6, p[2])) : [ [ -9, 5.4, -3 ], [ -5.5, 3.8, -1 ], [ -2.4, 4.6, .6 ], [ .6, 3.6, 0 ], [ 2.4, 4.4, .4 ], [ 3.6, 3.4, 0 ], [ 3.7, 1.6, 0 ] ].map(p => new THREE.Vector3(...p));
    const curve = new THREE.CatmullRomCurve3(PTS, false, "catmullrom", .5);
    const END = curve.getPoint(1), TR = mob ? .16 : .2;
    const tubeU = {
      uFade: uFade,
      uTime: uTime,
      uFlow: {
        value: 1
      }
    };
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 400, TR, 24, false), new THREE.ShaderMaterial({
      uniforms: tubeU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      vertexShader: `varying vec3 vN, vV; varying vec2 vUv; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform float uFade, uTime, uFlow; varying vec3 vN, vV; varying vec2 vUv; void main(){ float fr = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.2);\n      float s = vUv.x; vec3 c = s < .5 ? mix(vec3(.12,.56,.88), vec3(.49,.31,.84), s * 2.) : mix(vec3(.49,.31,.84), vec3(1.,.24,.29), (s - .5) * 2.);\n      float pulse = smoothstep(.03, 0., abs(fract(s * 3. - uTime * .35) - .5)) * uFlow; float spec = smoothstep(.85, 1., sin(vUv.y * 6.28318) * .5 + .5) * .25;\n      float a = fr * .55 + spec + pulse * .5 + .03; vec3 col = mix(vec3(.7,.8,1.), c, .55) * (fr * .8 + spec) + c * pulse * 1.3;\n      gl_FragColor = vec4(col * uFade, a * uFade); }`
    }));
    world.add(tube);
    const clampG = new THREE.TorusGeometry(TR * 1.35, TR * .2, 10, 32), clampM = new THREE.MeshBasicMaterial({
      color: 9344419,
      transparent: true,
      opacity: .55
    });
    for (let i = 1; i < 8; i++) {
      const t = i / 9.5, m = new THREE.Mesh(clampG, clampM);
      m.position.copy(curve.getPoint(t));
      m.lookAt(curve.getPoint(t + .001));
      world.add(m);
    }
    const capsule = new THREE.Group;
    world.add(capsule);
    const capU = {
      uFade: uFade,
      uTime: uTime,
      uI: {
        value: 1
      }
    };
    const capM = new THREE.ShaderMaterial({
      uniforms: capU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `varying vec3 vN, vV, vP; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform float uFade, uTime, uI; varying vec3 vN, vV, vP; void main(){ float fr = pow(1. - abs(dot(normalize(vN), normalize(vV))), 1.6); float band = smoothstep(.04, 0., abs(vP.y)) ;\n      vec3 c = mix(vec3(.4,.75,1.), vec3(.7,.5,1.), vP.y * 2. + .5) * (fr * 1.6 + .35) * uI + vec3(1.) * band * uI; gl_FragColor = vec4(c * uFade, (fr + .3) * uFade); }`
    });
    const CapG = THREE.CapsuleGeometry ? new THREE.CapsuleGeometry(TR * .78, TR * 2.6, 8, 20) : new THREE.CylinderGeometry(TR * .78, TR * .78, TR * 4, 20);
    const pod = new THREE.Mesh(CapG, capM);
    capsule.add(pod);
    const stU = {
      uFade: uFade,
      uTime: uTime,
      uOn: {
        value: 0
      }
    };
    const station = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), new THREE.ShaderMaterial({
      uniforms: stU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform float uFade, uTime, uOn; varying vec2 vUv; void main(){ float d = length(vUv - .5) * 2.; float ring = smoothstep(.025, 0., abs(d - .82)) + smoothstep(.012, 0., abs(d - .9)) * .5;\n      float ticks = smoothstep(.45, .5, abs(fract(atan(vUv.y - .5, vUv.x - .5) / 6.28318 * 60. + uTime * .1) - .5)) * smoothstep(.06, 0., abs(d - .96));\n      float glow = smoothstep(.85, 0., d) * .12 * uOn; vec3 c = mix(vec3(.5,.45,1.), vec3(.37,.89,.71), uOn) * (ring * (.5 + uOn) + ticks * .5) + vec3(.37,.89,.71) * glow;\n      gl_FragColor = vec4(c * uFade, (ring + ticks * .5 + glow) * uFade); }`
    }));
    world.add(station);
    const N = tier.pts, S = mob ? 1.1 : 1.45, start = new Float32Array(N * 3), goal = new Float32Array(N * 3), ar = new Float32Array(N);
    const A = new THREE.Vector2(-.62, .02), B = new THREE.Vector2(-.18, -.46), C = new THREE.Vector2(.7, .52);
    for (let i = 0; i < N; i++) {
      const r = R();
      let x, y;
      if (r < .32) {
        const t = R();
        x = lerp(A.x, B.x, t);
        y = lerp(A.y, B.y, t);
      } else if (r < .85) {
        const t = R();
        x = lerp(B.x, C.x, t);
        y = lerp(B.y, C.y, t);
      } else {
        const a = R() * Math.PI * 2, rr = .98 + (R() - .5) * .04;
        x = Math.cos(a) * rr;
        y = Math.sin(a) * rr;
      }
      const j = r < .85 ? .055 : .02;
      goal.set([ x * S + (R() - .5) * j * S, y * S + (R() - .5) * j * S, (R() - .5) * .08 ], i * 3);
      ar[i] = R();
    }
    const tg = new THREE.BufferGeometry;
    tg.setAttribute("position", new THREE.BufferAttribute(start, 3));
    tg.setAttribute("aG", new THREE.BufferAttribute(goal, 3));
    tg.setAttribute("aR", new THREE.BufferAttribute(ar, 1));
    const tU = {
      uTime: uTime,
      uPR: uPR,
      uFade: uFade,
      uK: {
        value: 0
      }
    };
    const tick = new THREE.Points(tg, new THREE.ShaderMaterial({
      uniforms: tU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uPR, uK; attribute vec3 aG; attribute float aR; varying float vA, vR; void main(){ float k = clamp((uK - aR * .4) / .6, 0., 1.); float e = 1. - pow(1. - k, 3.);\n      vec3 burst = vec3(cos(aR * 91.) , sin(aR * 57.), cos(aR * 23.)) * 2.2 * sin(k * 3.14159);\n      vec3 p = mix(vec3(0.), aG, e) + burst * (1. - e * .2); p += vec3(sin(uTime * 1.5 + aR * 40.), cos(uTime * 1.2 + aR * 30.), 0.) * .015 * e;\n      vA = step(.001, uK); vR = aR; vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = (2.2 + aR * 2.) * uPR * (10. / -mv.z) * vA; }`,
      fragmentShader: `uniform float uFade, uTime; varying float vA, vR; void main(){ float d = length(gl_PointCoord - .5); if (d > .5 || vA < .5) discard; float s = smoothstep(.5, 0., d);\n      vec3 c = mix(vec3(.37,.89,.71), vec3(1.), smoothstep(.85, 1., vR)) * (.9 + .25 * sin(uTime * 2. + vR * 20.)); gl_FragColor = vec4(c * s * uFade, s * uFade); }`
    }));
    tick.frustumCulled = false;
    world.add(tick);
    const AN = tier.dust, ap = new Float32Array(AN * 3), ar2 = new Float32Array(AN);
    for (let i = 0; i < AN; i++) {
      ap.set([ (R() - .5) * 32, (R() - .5) * 20, -16 + R() * 20 ], i * 3);
      ar2[i] = R();
    }
    const ag = new THREE.BufferGeometry;
    ag.setAttribute("position", new THREE.BufferAttribute(ap, 3));
    ag.setAttribute("aR", new THREE.BufferAttribute(ar2, 1));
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
    let composer = null;
    if (tier.bloom) {
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .9, .6, .12));
      if (OutputPass) composer.addPass(new OutputPass);
    }
    const halfH = () => Math.tan(camera.fov * Math.PI / 360) * CAMZ, halfW = () => halfH() * camera.aspect;
    const place = () => {
      const H = innerHeight, Wd = innerWidth, r = $("#tyStage").getBoundingClientRect(), upp = 2 * halfH() / H;
      const s = mob ? clamp(r.width / 7 * upp, .3, 1.2) : clamp(Math.min(r.width / 20, r.height / 11) * upp, .3, 1.3);
      return {
        x: ((r.left + r.width / 2) / Wd * 2 - 1) * halfW(),
        y: (1 - (r.top + r.height / 2) / H * 2) * halfH(),
        s: s
      };
    };
    const run = {
      u: state.reduced || STILL ? 1 : 0
    }, tmp = new THREE.Vector3;
    if (state.reduced || STILL) {
      tU.uK.value = 1;
      stU.uOn.value = 1;
      capU.uI.value = 0;
    } else gsap.timeline({
      delay: .9
    }).to(run, {
      u: 1,
      duration: 2.6,
      ease: "power2.inOut"
    }).to(capU.uI, {
      value: 2.5,
      duration: .25
    }).to(capU.uI, {
      value: 0,
      duration: .5
    }).to(tU.uK, {
      value: 1,
      duration: 2.2,
      ease: "power2.out"
    }, "<").to(stU.uOn, {
      value: 1,
      duration: 1
    }, "<.3");
    let cur = null;
    const api = {};
    api.frame = () => {
      const dt = Math.min(.05, clk.getDelta());
      uTime.value += dt;
      const t = uTime.value;
      const tgt = place();
      if (!cur) cur = {
        ...tgt
      };
      const k = 1 - Math.exp(-6 * dt);
      for (const key in tgt) cur[key] = lerp(cur[key], tgt[key], k);
      world.position.set(cur.x, cur.y, 0);
      world.scale.setScalar(cur.s);
      uFade.value = 1 - clamp(state.p * 1.2) * .75;
      const mx = coarse ? Math.sin(t * .3) * .3 : state.mouse.nx, my = coarse ? Math.cos(t * .23) * .2 : state.mouse.ny;
      world.rotation.y = mx * .08;
      world.rotation.x = my * .05;
      const u = clamp(run.u, 0, 1);
      curve.getPoint(u, capsule.position);
      curve.getTangent(Math.min(u, .999), tmp);
      capsule.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tmp.normalize());
      capsule.visible = capU.uI.value > .01;
      station.position.copy(END).add(new THREE.Vector3(0, -S * 1.02, -.05));
      tick.position.copy(station.position);
      station.position.z -= .1;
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
    gsap.from([ ".ty-eye", ".ty-lede", ".ty-cta > *", ".ty-tip", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .06,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from(".ty-sum", {
      y: 60,
      autoAlpha: 0,
      duration: 1.2,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".ty-body",
        start: "top 88%",
        once: true
      }
    });
    gsap.from(".ty-steps li", {
      y: 40,
      autoAlpha: 0,
      stagger: .1,
      duration: 1.1,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".ty-steps",
        start: "top 88%",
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
  })();
})();