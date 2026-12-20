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
    enter: 0,
    focus: 0,
    now: 0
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
  const P = id => DATA && DATA.products.find(p => p.id === id);
  const qs = new URLSearchParams(location.search), qref = qs.get("ref");
  const fmt = d => new Date(d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
  const ago = n => {
    const d = new Date;
    d.setDate(d.getDate() - n);
    return d;
  };
  const STAGES = [ [ "Request received", "Your request is with the team. We check the model, voltage and accessories, and call if anything needs confirming." ], [ "Quotation sent", "A written quotation with price, what is included, warranty and lead time, by email and WhatsApp." ], [ "Order confirmed", "You accept the quotation. We issue the proforma invoice and reserve the instruments." ], [ "Dispatched", "Packed in shock-proof cases and on the road, with a tracking number and the driver’s contact." ], [ "Delivered", "Unloaded at your site and checked against the order with your team, box by box." ], [ "Installed & trained", "Our engineer installs, tests and calibrates on site, then trains the people who will use it." ] ];
  let O, demo = false;
  const local = (read("afro-orders") || []).concat(read("afro-last-order") ? [ read("afro-last-order") ] : []);
  const mine = qref ? local.find(o => o.ref === qref) : qs.get("id") ? null : local[0];
  if (mine) {
    O = {
      ref: mine.ref,
      kind: "Order request",
      now: 0,
      items: mine.items,
      placed: mine.at,
      contact: mine.contact,
      delivery: mine.delivery,
      billing: mine.billing,
      when: [ fmt(mine.at), "Within 1 working day", "When you accept the quotation", "Lead time on the quotation", "After dispatch", "On delivery day or the next" ]
    };
  } else {
    demo = true;
    const hc = P("lt-hc101") || DATA && DATA.products[0];
    O = {
      ref: qs.get("id") || "OD-2610-0087",
      kind: "Order",
      now: 3,
      items: hc ? [ {
        id: hc.id,
        name: hc.name,
        model: hc.model,
        qty: 1,
        power: "230 V · 50 Hz"
      } ] : [],
      placed: ago(14),
      contact: {
        name: "Dr. Priya Sharma",
        facility: "City Hospital",
        phone: "+91 98765 43210",
        email: "priya@cityhospital.in"
      },
      delivery: {
        line1: "Plot 14, Linking Road",
        city: "Mumbai",
        state: "Maharashtra",
        pin: "400052",
        country: "India",
        install: true
      },
      billing: {
        pay: "Bank transfer (NEFT / RTGS)"
      },
      when: [ fmt(ago(14)), fmt(ago(13)), fmt(ago(11)), fmt(ago(6)) + " · in transit", "Expected in 2–3 days", "Engineer booked on arrival" ]
    };
  }
  state.now = O.now;
  $("#odDemo").hidden = !demo;
  $("#odKind").textContent = O.kind;
  $("#odRef").textContent = O.ref;
  $("#odT1").textContent = O.kind;
  $("#odStatus").textContent = STAGES[O.now][0];
  $("#odLede").textContent = O.now === 0 ? "We have your request. The next stop on the route is your written quotation." : `Your order is ${STAGES[O.now][0].toLowerCase()}. ${O.now < 5 ? "Next: " + STAGES[O.now + 1][0].toLowerCase() + "." : ""}`;
  const units = O.items.reduce((a, x) => a + x.qty, 0);
  $("#odFacts").innerHTML = [ [ "Placed", fmt(O.placed) ], [ "Instruments", `${O.items.length} · ${units} unit${units === 1 ? "" : "s"}` ], [ "Next", O.now < 5 ? STAGES[O.now + 1][0] : "Complete" ] ].map(([k, v]) => `<li><span class="mono">${k}</span><b>${esc(v)}</b></li>`).join("");
  $("#odStops").innerHTML = STAGES.map(([t, d], i) => `<li class="od-stop ${i < O.now ? "done" : i === O.now ? "now" : ""}" data-i="${i}"><i aria-hidden="true"></i><div class="od-card">\n  <span class="mono">Stop 0${i + 1} · ${i < O.now ? "Done" : i === O.now ? "Now" : "Next"}</span><h3>${t}</h3><p class="od-when">${esc(O.when[i])}</p><p>${d}</p></div></li>`).join("");
  $("#odItems").innerHTML = O.items.map(x => {
    const p = P(x.id);
    return `<li><span class="ty-ph">${p ? `<img src="${esc(p.thumb)}" alt="">` : ""}</span><span><b>${esc(x.name)}</b><small>${esc(x.model)} · ${esc(x.power)}</small></span><span class="q">×${x.qty}</span></li>`;
  }).join("");
  const d = O.delivery, c = O.contact;
  $("#odDel").innerHTML = [ [ "To", [ c.facility, d.line1, d.line2, `${d.city}${d.state ? ", " + d.state : ""} ${d.pin}`, d.country ].filter(Boolean).join(", ") ], [ "Contact", `${c.name} · ${c.phone}` ], [ "Installation", d.install ? "Install and train staff" : "Delivery only" ], [ "Payment", O.billing && O.billing.pay || "—" ] ].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
  const DOCS = [ [ "QT", "Quotation", "Price, inclusions, warranty, lead time", 1 ], [ "PI", "Proforma invoice", "For payment or purchase approval", 2 ], [ "INV", "Tax invoice", "Issued at dispatch", 3 ], [ "WAR", "Warranty card", "Issued at installation", 5 ] ];
  $("#odDocs").innerHTML = DOCS.map(([ic, n, s, at]) => `<li><span class="ic">${ic}</span><span><b>${n}</b><small>${s}</small></span><span class="st ${O.now >= at ? "ok" : ""}">${O.now >= at ? "Ready" : "Pending"}</span></li>`).join("") + O.items.map(x => `<li><span class="ic">PDF</span><span><b>Datasheet · ${esc(x.model)}</b><small><a class="si-link" href="singlecatalog.html?p=${x.id}">Open the catalogue book</a></small></span><span class="st ok">Ready</span></li>`).join("");
  const wa = `https://wa.me/${AC.whatsapp}?text=${encodeURIComponent(`Hello Afromeds, about ${O.kind.toLowerCase()} ${O.ref}.`)}`;
  $("#odWa").href = $("#odWa2").href = wa;
  $("#odPrint").addEventListener("click", () => print());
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
    a.href = wa;
    a.target = "_blank";
    a.rel = "noopener";
  });
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href="#track"]');
    if (!a) return;
    e.preventDefault();
    const el = $("#odStops");
    lenis ? lenis.scrollTo(el, {
      offset: -80,
      duration: 1.6
    }) : el.scrollIntoView({
      behavior: "smooth"
    });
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
  const stops = $$(".od-stop");
  function measure() {
    const H = innerHeight, mid = H * .5, tr = $("#odStops").getBoundingClientRect();
    state.enter = clamp((H * .9 - tr.top) / (H * .9));
    const leave = clamp((H - $(".od-grid").getBoundingClientRect().top) / H);
    state.leave = leave;
    const cs = stops.map(s => {
      const r = s.getBoundingClientRect();
      return r.top + r.height / 2;
    });
    let f = 0;
    if (mid <= cs[0]) f = 0; else if (mid >= cs[cs.length - 1]) f = cs.length - 1; else for (let i = 0; i < cs.length - 1; i++) if (mid >= cs[i] && mid < cs[i + 1]) {
      f = i + (mid - cs[i]) / (cs[i + 1] - cs[i]);
      break;
    }
    state.focus = f;
    stops.forEach((s, i) => s.classList.toggle("in", Math.abs(f - i) < .5));
  }
  addEventListener("scroll", measure, {
    passive: true
  });
  addEventListener("resize", measure);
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
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(isMobile() ? 50 : hfov(38), innerWidth / innerHeight, .1, 200), clk = new THREE.Clock;
    scene.fog = new THREE.FogExp2(460812, .03);
    const R = Math.random, uTime = {
      value: 0
    }, uPR = {
      value: renderer.getPixelRatio()
    }, uFade = {
      value: 1
    };
    const NOW = state.now;
    const curve = new THREE.CatmullRomCurve3([ [ -15, 0, 5 ], [ -10, .3, 1 ], [ -6, 0, 5 ], [ -1.5, .4, 2.5 ], [ 2, 0, -2 ], [ 6.5, .3, -.5 ], [ 10, 0, -5 ], [ 15, .4, -3 ] ].map(p => new THREE.Vector3(...p)), false, "catmullrom", .5);
    const TS = [ 0, 1, 2, 3, 4, 5 ].map(i => .08 + i * .168);
    const NS = 600, W = 1.1, pos = new Float32Array(NS * 2 * 3), uv = new Float32Array(NS * 2 * 2), idx = [], up = new THREE.Vector3(0, 1, 0), tg = new THREE.Vector3, sd = new THREE.Vector3, p = new THREE.Vector3;
    for (let i = 0; i < NS; i++) {
      const u = i / (NS - 1);
      curve.getPoint(u, p);
      curve.getTangent(u, tg);
      sd.crossVectors(tg, up).normalize().multiplyScalar(W);
      pos.set([ p.x - sd.x, p.y, p.z - sd.z, p.x + sd.x, p.y, p.z + sd.z ], i * 6);
      uv.set([ u, 0, u, 1 ], i * 4);
      if (i < NS - 1) {
        const a = i * 2;
        idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }
    const rg = new THREE.BufferGeometry;
    rg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    rg.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    rg.setIndex(idx);
    const roadU = {
      uFade: uFade,
      uTime: uTime,
      uProg: {
        value: TS[NOW]
      }
    };
    scene.add(new THREE.Mesh(rg, new THREE.ShaderMaterial({
      uniforms: roadU,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform float uFade, uTime, uProg; varying vec2 vUv; void main(){ float u = vUv.x, v = vUv.y; float done = step(u, uProg);\n      vec3 b = vec3(.12,.56,.88), p = vec3(.49,.31,.84), r = vec3(1.,.24,.29); vec3 g = u < .5 ? mix(b, p, u * 2.) : mix(p, r, (u - .5) * 2.);\n      float edge = smoothstep(.06, 0., v) + smoothstep(.94, 1., v); float dash = step(.5, fract(u * 120. - uTime * (done > .5 ? 1.2 : .2))) * smoothstep(.04, 0., abs(v - .5));\n      float body = .05 + .06 * done; vec3 c = g * (edge * (.35 + done * .9) + dash * (.25 + done * .9) + body) ;\n      gl_FragColor = vec4(c * uFade, (edge * .6 + dash * .5 + body) * uFade); }`
    })));
    const pyl = TS.map((t, i) => {
      const g = new THREE.Group;
      curve.getPoint(t, g.position);
      scene.add(g);
      const st = i < NOW ? 2 : i === NOW ? 1 : 0, col = (new THREE.Color).setHSL(.58 - i * .1 + (i > 3 ? 1 : 0) * 0, .75, .55);
      const brand = [ 2002912, 5205984, 8212438, 10832832, 13780108, 16727370 ][i];
      col.set(brand);
      const u = {
        uFade: uFade,
        uTime: uTime,
        uC: {
          value: col
        },
        uS: {
          value: st
        }
      };
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(.09, .16, 3.2, 20, 1, true), new THREE.ShaderMaterial({
        uniforms: u,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
        fragmentShader: `uniform float uFade, uTime, uS; uniform vec3 uC; varying vec2 vUv; void main(){ float up = vUv.y; float on = uS > .5 ? 1. : .12; float pulse = uS > .5 && uS < 1.5 ? .6 + .4 * sin(uTime * 4.) : 1.;\n        vec3 c = mix(uC, vec3(1.), uS > .5 && uS < 1.5 ? .4 : 0.) * (1. - up * .7) * on * pulse * 1.4; gl_FragColor = vec4(c * uFade, (1. - up) * on * uFade); }`
      }));
      beam.position.y = 1.6;
      g.add(beam);
      const ringM = new THREE.MeshBasicMaterial({
        color: st ? brand : 3817568,
        transparent: true,
        opacity: st ? .9 : .5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const ring = new THREE.Mesh(new THREE.RingGeometry(.55, .62, 48), ringM);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = .02;
      g.add(ring);
      const wave = new THREE.Mesh(new THREE.RingGeometry(.6, .66, 48), new THREE.MeshBasicMaterial({
        color: 13219583,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      }));
      wave.rotation.x = -Math.PI / 2;
      wave.position.y = .03;
      g.add(wave);
      const bead = new THREE.Mesh(new THREE.SphereGeometry(.16, 20, 16), new THREE.MeshBasicMaterial({
        color: st ? st === 1 ? 16777215 : brand : 2764880
      }));
      bead.position.y = 3.25;
      g.add(bead);
      return {
        g: g,
        u: u,
        wave: wave,
        st: st
      };
    });
    const CN = 40, cp = new Float32Array(CN * 3), ca = new Float32Array(CN);
    for (let i = 0; i < CN; i++) ca[i] = i / CN;
    const cg = new THREE.BufferGeometry;
    cg.setAttribute("position", new THREE.BufferAttribute(cp, 3));
    cg.setAttribute("aA", new THREE.BufferAttribute(ca, 1));
    scene.add(Object.assign(new THREE.Points(cg, new THREE.ShaderMaterial({
      uniforms: {
        uPR: uPR,
        uFade: uFade
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uPR; attribute float aA; varying float vA; void main(){ vA = aA; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = (2. + (1. - aA) * 14.) * uPR * (10. / -mv.z); }`,
      fragmentShader: `uniform float uFade; varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; float s = pow(smoothstep(.5, 0., d), 2.); vec3 c = mix(vec3(1.), vec3(.6,.5,1.), vA) * s * (1. - vA);\n      gl_FragColor = vec4(c * uFade, s * (1. - vA) * uFade); }`
    })), {
      frustumCulled: false
    }));
    const GN = 5e3, gp = new Float32Array(GN * 3);
    for (let i = 0; i < GN; i++) gp.set([ (R() - .5) * 44, -.05, (R() - .5) * 30 ], i * 3);
    const gg = new THREE.BufferGeometry;
    gg.setAttribute("position", new THREE.BufferAttribute(gp, 3));
    scene.add(Object.assign(new THREE.Points(gg, new THREE.ShaderMaterial({
      uniforms: {
        uPR: uPR,
        uFade: uFade
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uPR; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = 1.4 * uPR * (12. / -mv.z); }`,
      fragmentShader: `uniform float uFade; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(vec3(.25,.3,.55) * .5 * uFade, .5 * uFade); }`
    })), {
      frustumCulled: false
    }));
    const AN = tier.dust, ap = new Float32Array(AN * 3), ar = new Float32Array(AN);
    for (let i = 0; i < AN; i++) {
      ap.set([ (R() - .5) * 44, R() * 12, (R() - .5) * 30 ], i * 3);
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
      vertexShader: `uniform float uTime, uPR; attribute float aR; varying float vR; void main(){ vec3 p = position; p.y += sin(uTime * .2 + aR * 40.) * .3; p.x += cos(uTime * .15 + aR * 30.) * .25;\n      vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; vR = aR; gl_PointSize = (1. + aR * 2.4) * uPR * (8. / -mv.z); }`,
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
    const offset = () => {
      const m = isMobile();
      if (m) camera.clearViewOffset(); else camera.setViewOffset(innerWidth, innerHeight, -innerWidth * .2, 0, innerWidth, innerHeight);
    };
    offset();
    const camPos = new THREE.Vector3, look = new THREE.Vector3, tgtP = new THREE.Vector3, tgtL = new THREE.Vector3, tmp = new THREE.Vector3;
    let first = true, cometT = 0;
    const api = {};
    api.frame = () => {
      const dt = Math.min(.05, clk.getDelta());
      uTime.value += dt;
      const t = uTime.value;
      const mx = coarse ? Math.sin(t * .3) * .3 : state.mouse.nx, my = coarse ? Math.cos(t * .23) * .2 : state.mouse.ny;
      const e = state.reduced ? state.enter > .5 ? 1 : 0 : sstep(0, 1, state.enter), f = clamp(state.focus, 0, 5), ft = lerp(TS[Math.floor(f)], TS[Math.min(5, Math.floor(f) + 1)], f - Math.floor(f));
      curve.getPoint(ft, tmp);
      const mob = isMobile();
      const over = mob ? new THREE.Vector3(0, 22, 20) : new THREE.Vector3(-1, 15, 17), overL = new THREE.Vector3(mob ? 0 : 1, 0, 0);
      curve.getTangent(ft, tgtL);
      const back = tgtL.clone().multiplyScalar(-6.2);
      const near = tmp.clone().add(back).add(new THREE.Vector3(mob ? 0 : -1.6, 4.4, 5.6));
      tgtP.lerpVectors(over, near, e);
      tgtL.lerpVectors(overL, tmp.clone().add(new THREE.Vector3(0, 1.2, 0)), e);
      tgtP.x += mx * .6;
      tgtP.y += -my * .4;
      if (first) {
        camPos.copy(tgtP);
        look.copy(tgtL);
        first = false;
      }
      const k = 1 - Math.exp(-3.2 * dt);
      camPos.lerp(tgtP, k);
      look.lerp(tgtL, k);
      camera.position.copy(camPos);
      camera.lookAt(look);
      uFade.value = 1 - clamp(state.leave * 1.3) * .75;
      cometT = (cometT + dt * .22) % 1.25;
      const head = Math.min(cometT, 1) * TS[NOW] + .001;
      for (let i = 0; i < CN; i++) {
        const u = clamp(head - i * .004, 0, 1);
        curve.getPoint(u, tmp);
        cp.set([ tmp.x, tmp.y + .35, tmp.z ], i * 3);
      }
      cg.attributes.position.needsUpdate = true;
      pyl.forEach((pp, i) => {
        if (pp.st === 1) {
          const w = t * .7 % 1;
          pp.wave.scale.setScalar(1 + w * 2.4);
          pp.wave.material.opacity = (1 - w) * .8;
        }
      });
      if (composer) composer.render(); else renderer.render(scene, camera);
    };
    addEventListener("resize", () => {
      camera.aspect = innerWidth / innerHeight;
      camera.fov = isMobile() ? 50 : hfov(38);
      offset();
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
    gsap.from([ ".od-crumb", ".si-eyebrow", ".si-lede", ".od-demo", ".od-facts li", ".od-cta > *", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from(".od-box", {
      y: 50,
      autoAlpha: 0,
      stagger: .08,
      duration: 1.1,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".od-grid",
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
    measure();
  })();
})();