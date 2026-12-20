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
        dust: 2600,
        shell: 2400,
        bloom: true
      },
      medium: {
        dust: 1600,
        shell: 1600,
        bloom: true
      },
      low: {
        dust: 900,
        shell: 1e3,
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
  const pad = n => String(n).padStart(2, "0");
  const AC = window.AFRO_CONTACT;
  const waLink = text => `https://wa.me/${AC.whatsapp}?text=${encodeURIComponent(text)}`;
  const ITEMS = $$(".fq-item"), GROUPS = $$(".fq-group"), RAIL = $$("#fqRail a");
  const TOPICS = GROUPS.map(g => g.dataset.topic);
  const TOPIC_NAME = Object.fromEntries(GROUPS.map(g => [ g.dataset.topic, $("h2", g).textContent ]));
  const TCOL = {
    quote: 2002912,
    power: 8212438,
    delivery: 6271743,
    service: 11562239,
    choose: 16727370,
    cold: 6740479,
    site: 16738938
  };
  const N = ITEMS.length;
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    mouse: {
      nx: 0,
      ny: 0
    },
    hot: -2,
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
  const scrollToEl = (el, off = -110) => {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, {
      offset: off,
      duration: 1.4
    }); else window.scrollTo({
      top: el.getBoundingClientRect().top + scrollY + off,
      behavior: "smooth"
    });
  };
  const hud = $("#fqHud"), hudN = $("#fqHudN"), hudQ = $("#fqHudQ"), hudT = $("#fqHudT");
  function setHot(i, from) {
    if (i === state.hot) return;
    state.hot = i;
    GL && GL.focus(i);
    ITEMS.forEach((it, k) => it.classList.toggle("hot", k === i));
    if (i < 0) {
      hudN.textContent = pad(visibleCount());
      hudQ.textContent = "Answers, one point each";
      hudT.textContent = coarse ? "Tap a question" : "Move over a question";
      return;
    }
    const it = ITEMS[i];
    hudN.textContent = pad(i + 1);
    hudQ.textContent = $(".fq-q", it).textContent;
    hudT.textContent = TOPIC_NAME[it.dataset.topic];
    hud.classList.remove("flash");
    void hud.offsetWidth;
    hud.classList.add("flash");
  }
  function openItem(it, on, quick) {
    const a = $(".fq-a", it);
    if (on === it.open && !quick) return;
    gsap.killTweensOf(a);
    if (on) {
      it.open = true;
      if (quick || state.reduced) {
        a.style.height = "";
        return;
      }
      gsap.fromTo(a, {
        height: 0
      }, {
        height: "auto",
        duration: .8,
        clearProps: "height",
        onComplete: refresh
      });
      gsap.fromTo($$(".fq-a-in > *", it), {
        y: 14,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        stagger: .05,
        duration: .7,
        delay: .08
      });
      GL && GL.pulse();
    } else {
      if (quick || state.reduced) {
        it.open = false;
        return;
      }
      gsap.to(a, {
        height: 0,
        duration: .55,
        onComplete: () => {
          it.open = false;
          a.style.height = "";
          refresh();
        }
      });
    }
  }
  const refresh = () => {
    ScrollTrigger.refresh();
    lenis && lenis.resize();
  };
  ITEMS.forEach((it, i) => {
    const sum = $("summary", it);
    sum.addEventListener("click", e => {
      e.preventDefault();
      const on = !it.open;
      openItem(it, on);
      setHot(i);
      if (on) history.replaceState(null, "", "#" + it.id);
    });
    it.addEventListener("pointerenter", () => {
      if (!coarse) setHot(i);
    });
    sum.addEventListener("focus", () => setHot(i));
  });
  $("#fqList").addEventListener("pointerleave", () => {
    if (!coarse && !ITEMS.some(it => it.open && it.classList.contains("hot"))) setHot(-1);
  });
  function goTo(id, open = true) {
    const it = document.getElementById(id);
    if (!it || !it.classList.contains("fq-item")) return false;
    if (it.classList.contains("hide")) clearSearch();
    if (open) openItem(it, true, true);
    setHot(ITEMS.indexOf(it));
    setTimeout(() => scrollToEl(it, isMobile() ? -140 : -110), 60);
    return true;
  }
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#q-"], a[href^="#t-"]');
    if (!a) return;
    e.preventDefault();
    const id = a.getAttribute("href").slice(1);
    if (id.startsWith("q-")) {
      goTo(id);
      history.replaceState(null, "", "#" + id);
    } else scrollToEl(document.getElementById(id), isMobile() ? -130 : -100);
  });
  $$("[data-copy-link]").forEach(b => b.addEventListener("click", async () => {
    const url = location.href.split("#")[0] + "#" + b.dataset.copyLink;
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
    b.textContent = ok ? "Link copied" : "Copy failed";
    b.classList.toggle("done", ok);
    setTimeout(() => {
      b.textContent = "Copy link";
      b.classList.remove("done");
    }, 1800);
  }));
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-ask]");
    if (!a) return;
    e.preventDefault();
    window.open(waLink(`Hello Afromeds, a question from your FAQ:\n“${a.dataset.ask}”\n\n`), "_blank", "noopener");
  });
  $("#fqAsk").addEventListener("submit", e => {
    e.preventDefault();
    const t = $("#fqAskIn").value.trim();
    window.open(waLink(t ? `Hello Afromeds, my question:\n${t}` : "Hello Afromeds, I have a question: "), "_blank", "noopener");
  });
  const norm = s => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[−–—]/g, "-").replace(/[₂]/g, "2").replace(/[^a-z0-9 .\-°×]/g, " ");
  const SYN = {
    price: "quote cost",
    cost: "price quote",
    guarantee: "warranty",
    shipping: "delivery",
    ship: "delivery",
    power: "voltage",
    volt: "voltage",
    fridge: "refrigerator",
    freezer: "freezer -86",
    install: "installation",
    repair: "service fault",
    pdf: "catalogue datasheet",
    catalog: "catalogue"
  };
  const TXT = ITEMS.map(it => norm(it.textContent));
  const QHTML = ITEMS.map(it => $(".fq-q", it).innerHTML);
  const visibleCount = () => ITEMS.filter(it => !it.classList.contains("hide")).length;
  const input = $("#fqInput"), hits = $("#fqHits");
  function runSearch() {
    const raw = input.value.trim(), terms = norm(raw).split(/\s+/).filter(t => t.length > 1);
    const on = [];
    ITEMS.forEach((it, i) => {
      const ok = !terms.length || terms.every(t => TXT[i].includes(t) || (SYN[t] || "").split(" ").some(s => s && TXT[i].includes(s)));
      it.classList.toggle("hide", !ok);
      if (ok) on.push(i);
      const q = $(".fq-q", it);
      if (!terms.length) q.innerHTML = QHTML[i]; else {
        let h = QHTML[i];
        terms.forEach(t => {
          const re = new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&")})`, "ig");
          h = h.replace(re, "<mark>$1</mark>");
        });
        q.innerHTML = h;
      }
    });
    GROUPS.forEach(g => g.classList.toggle("none", !$$(".fq-item:not(.hide)", g).length));
    RAIL.forEach(a => a.classList.toggle("none", !!terms.length && !$$(`.fq-group[data-topic="${a.dataset.topic}"] .fq-item:not(.hide)`).length));
    $("#fqEmpty").hidden = on.length > 0;
    $("#fqAskEmpty").href = waLink(`Hello Afromeds, I could not find this in your FAQ:\n“${raw}”\n\n`);
    $("#fqAskEmpty").target = "_blank";
    $("#fqAskEmpty").rel = "noopener";
    hits.textContent = terms.length ? `${on.length} found` : "";
    $("#fqCount").textContent = terms.length ? on.length : N;
    if (state.hot < 0) hudN.textContent = pad(on.length);
    GL && GL.filter(terms.length ? new Set(on) : null);
    refresh();
  }
  const clearSearch = () => {
    input.value = "";
    runSearch();
  };
  let st = 0;
  input.addEventListener("input", () => {
    clearTimeout(st);
    st = setTimeout(runSearch, 90);
  });
  $("#fqSearch").addEventListener("submit", e => {
    e.preventDefault();
    runSearch();
    input.blur();
    scrollToEl($("#answers"), isMobile() ? -120 : -90);
  });
  const railOl = $("#fqRail");
  let curT = "";
  function onScroll() {
    const hero = $("#hero");
    state.p = clamp(scrollY / Math.max(1, hero.offsetHeight * .85));
    let t = "";
    GROUPS.forEach(g => {
      if (!g.classList.contains("none") && g.getBoundingClientRect().top < innerHeight * .42) t = g.dataset.topic;
    });
    if (t !== curT) {
      curT = t;
      RAIL.forEach(a => a.classList.toggle("on", a.dataset.topic === t));
      const a = RAIL.find(x => x.dataset.topic === t);
      if (a && isMobile()) {
        const li = a.parentElement;
        railOl.scrollTo({
          left: li.offsetLeft - 16,
          behavior: "smooth"
        });
      }
    }
  }
  addEventListener("scroll", onScroll, {
    passive: true
  });
  const dlg = $("#quote");
  function openQuote(product) {
    $("#q-msg").value = product ? `Question about: ${product}\n` : "";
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
    const f = e.target, note = $("#formNote"), data = Object.fromEntries(new FormData(f));
    if (!data.name || !(data.email || data.phone)) {
      note.textContent = "Add your name and an email or phone number.";
      return;
    }
    afroSend(data, note, f);
  });
  $$("[data-whatsapp]").forEach(a => {
    a.href = waLink("Hello Afromeds, ");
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
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(isMobile() ? 46 : hfov(32), innerWidth / innerHeight, .1, 100), clock = new THREE.Clock;
    camera.position.set(0, 0, 12);
    const R = Math.random, uTime = {
      value: 0
    }, uPR = {
      value: renderer.getPixelRatio()
    };
    const RAD = 2.6, col = h => new THREE.Color(h);
    const world = new THREE.Group;
    scene.add(world);
    const orb = new THREE.Group;
    world.add(orb);
    const pos = [], nodeDir = [];
    const np = new Float32Array(N * 3), nc = new Float32Array(N * 3), ni = new Float32Array(N), non = new Float32Array(N).fill(1);
    const ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i + .5) / N * 2, r = Math.sqrt(1 - y * y), th = ga * i * 1;
      const v = new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r);
      nodeDir.push(v.clone());
      v.multiplyScalar(RAD);
      pos.push(v);
      np.set([ v.x, v.y, v.z ], i * 3);
      const c = col(TCOL[ITEMS[i].dataset.topic] || 16777215);
      nc.set([ c.r, c.g, c.b ], i * 3);
      ni[i] = i;
    }
    const ng = new THREE.BufferGeometry;
    ng.setAttribute("position", new THREE.BufferAttribute(np, 3));
    ng.setAttribute("aCol", new THREE.BufferAttribute(nc, 3));
    ng.setAttribute("aIdx", new THREE.BufferAttribute(ni, 1));
    ng.setAttribute("aOn", new THREE.BufferAttribute(non, 1));
    const nU = {
      uTime: uTime,
      uPR: uPR,
      uHot: {
        value: -1
      },
      uHotAmt: {
        value: 0
      },
      uPulse: {
        value: 0
      },
      uFade: {
        value: 1
      },
      uFilt: {
        value: 0
      }
    };
    orb.add(Object.assign(new THREE.Points(ng, new THREE.ShaderMaterial({
      uniforms: nU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uPR, uHot, uHotAmt, uPulse, uFilt; attribute vec3 aCol; attribute float aIdx, aOn; varying vec3 vC; varying float vHot, vOn, vFace;\n      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;\n        vHot = (abs(aIdx - uHot) < .5 ? 1.0 : 0.0) * uHotAmt; vOn = aOn; vC = aCol;\n        vec3 n = normalize((modelViewMatrix * vec4(position, 0.0)).xyz); vFace = clamp(n.z * .5 + .5, 0.0, 1.0);\n        float tw = .85 + .15 * sin(uTime * 2.0 + aIdx * 1.7);\n        gl_PointSize = (26.0 + vHot * 46.0 + uPulse * vHot * 30.0 + uFilt * aOn * 18.0) * tw * (.55 + .45 * vFace) * mix(.55, 1.0, aOn) * uPR * (10.0 / -mv.z); }`,
      fragmentShader: `uniform float uFade, uTime; varying vec3 vC; varying float vHot, vOn, vFace;\n      void main(){ vec2 p = gl_PointCoord - .5; float d = length(p); if (d > .5) discard;\n        float core = smoothstep(.16, .0, d), glow = smoothstep(.5, .0, d); glow *= glow;\n        float ring = vHot * smoothstep(.03, .0, abs(d - .4)) * (.6 + .4 * sin(uTime * 4.0));\n        vec3 c = vC * glow * 1.4 + vec3(1.0) * core * (.55 + vHot * .9) + mix(vC, vec3(1.), .5) * ring;\n        float a = (glow * .9 + core) * mix(.12, 1.0, vOn) * (.35 + .65 * vFace) * uFade;\n        gl_FragColor = vec4(c * a, a);\n        #include <colorspace_fragment>\n      }`
    })), {
      frustumCulled: false
    }));
    const lp = [], lc = [], seen = new Set;
    for (let i = 0; i < N; i++) {
      const d = pos.map((p, j) => [ j, p.distanceTo(pos[i]) ]).filter(x => x[0] !== i).sort((a, b) => a[1] - b[1]);
      d.slice(0, 3).forEach(([j]) => {
        const key = Math.min(i, j) + "-" + Math.max(i, j);
        if (seen.has(key)) return;
        seen.add(key);
        const same = ITEMS[i].dataset.topic === ITEMS[j].dataset.topic, k = same ? .9 : .28;
        const SEG = 10;
        for (let s = 0; s < SEG; s++) {
          const a = pos[i].clone().lerp(pos[j], s / SEG).normalize().multiplyScalar(RAD * 1.002), b = pos[i].clone().lerp(pos[j], (s + 1) / SEG).normalize().multiplyScalar(RAD * 1.002);
          lp.push(a.x, a.y, a.z, b.x, b.y, b.z);
          const ca = col(TCOL[ITEMS[i].dataset.topic]).lerp(col(TCOL[ITEMS[j].dataset.topic]), s / SEG), cb = col(TCOL[ITEMS[i].dataset.topic]).lerp(col(TCOL[ITEMS[j].dataset.topic]), (s + 1) / SEG);
          lc.push(ca.r * k, ca.g * k, ca.b * k, cb.r * k, cb.g * k, cb.b * k);
        }
      });
    }
    const lg = new THREE.BufferGeometry;
    lg.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3));
    lg.setAttribute("color", new THREE.Float32BufferAttribute(lc, 3));
    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: .55,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    orb.add(new THREE.LineSegments(lg, lineMat));
    const SN = tier.shell, sp = new Float32Array(SN * 3), sr = new Float32Array(SN);
    for (let i = 0; i < SN; i++) {
      const u = R() * 2 - 1, t = R() * TAU, r = Math.sqrt(1 - u * u), rr = RAD * (1 + (R() - .5) * .03);
      sp.set([ Math.cos(t) * r * rr, u * rr, Math.sin(t) * r * rr ], i * 3);
      sr[i] = R();
    }
    const sg = new THREE.BufferGeometry;
    sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    sg.setAttribute("aR", new THREE.BufferAttribute(sr, 1));
    const sU = {
      uTime: uTime,
      uPR: uPR,
      uFade: {
        value: 1
      }
    };
    orb.add(Object.assign(new THREE.Points(sg, new THREE.ShaderMaterial({
      uniforms: sU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uPR; attribute float aR; varying float vRim, vR; varying vec3 vP;\n      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; vec3 n = normalize((modelViewMatrix * vec4(position, 0.0)).xyz);\n        vRim = pow(1.0 - abs(n.z), 2.0); vR = aR; vP = position; gl_PointSize = (1.4 + aR * 1.6) * uPR * (10.0 / -mv.z); }`,
      fragmentShader: `uniform float uFade, uTime; varying float vRim, vR; varying vec3 vP;\n      vec3 pal(float t){ vec3 b=vec3(.12,.56,.88), p=vec3(.49,.31,.84), r=vec3(1.,.24,.29); t=fract(t); return t<.5?mix(b,p,t*2.):mix(p,r,(t-.5)*2.); }\n      void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; float s = smoothstep(.5, .0, d);\n        vec3 c = pal(vP.y * .12 + .5 + uTime * .015) * (.35 + vRim * 1.4); float a = s * (.12 + vRim * .55) * uFade * (.6 + .4 * sin(uTime + vR * 30.));\n        gl_FragColor = vec4(c * a, a);\n        #include <colorspace_fragment>\n      }`
    })), {
      frustumCulled: false
    }));
    const glassV = `varying vec3 vN, vV, vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = position; vN = normalize(normalMatrix * normal); vec4 mv = viewMatrix * w; vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
    const gU = {
      uTime: uTime,
      uPulse: {
        value: 0
      },
      uFade: {
        value: 1
      }
    };
    const crystal = new THREE.Mesh(new THREE.IcosahedronGeometry(.95, 0), new THREE.ShaderMaterial({
      uniforms: gU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      vertexShader: glassV,
      fragmentShader: `uniform float uTime, uPulse, uFade; varying vec3 vN, vV, vP;\n      void main(){ float fr = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.);\n        float t = vP.y * .6 + .5 + uTime * .04; vec3 g = t < .5 ? mix(vec3(.12,.56,.88), vec3(.49,.31,.84), fract(t) * 2.) : mix(vec3(.49,.31,.84), vec3(1.,.24,.29), (fract(t) - .5) * 2.);\n        vec3 c = g * (fr * 1.6 + .08 + uPulse * .8); gl_FragColor = vec4(c * uFade, (fr * .7 + .08) * uFade);\n        #include <colorspace_fragment>\n      }`
    }));
    orb.add(crystal);
    const wire = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(.96, 0)), new THREE.LineBasicMaterial({
      color: 12568831,
      transparent: true,
      opacity: .45,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    }));
    orb.add(wire);
    const inner = new THREE.Mesh(new THREE.IcosahedronGeometry(.42, 1), crystal.material);
    orb.add(inner);
    const rings = [];
    [ [ RAD * 1.24, .42, .2 ], [ RAD * 1.4, -.28, .55 ] ].forEach(([r, tx, tz], k) => {
      const M = 360, p = new Float32Array(M * 3), a = new Float32Array(M);
      for (let i = 0; i < M; i++) {
        const t = i / M * TAU;
        p.set([ Math.cos(t) * r, 0, Math.sin(t) * r ], i * 3);
        a[i] = i / M;
      }
      const g = new THREE.BufferGeometry;
      g.setAttribute("position", new THREE.BufferAttribute(p, 3));
      g.setAttribute("aA", new THREE.BufferAttribute(a, 1));
      const m = new THREE.Points(g, new THREE.ShaderMaterial({
        uniforms: {
          uTime: uTime,
          uPR: uPR,
          uK: {
            value: k
          },
          uFade: {
            value: 1
          }
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `uniform float uPR; attribute float aA; varying float vA; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; vA = aA; gl_PointSize = 1.8 * uPR * (10. / -mv.z); }`,
        fragmentShader: `uniform float uTime, uK, uFade; varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard;\n        float head = fract(vA - uTime * (.05 + uK * .03)); float tail = pow(head, 6.);\n        vec3 c = mix(vec3(.12,.56,.88), vec3(1.,.24,.29), uK) ; float a = (.05 + tail * .9) * uFade; gl_FragColor = vec4(c * a * 1.6, a);\n        #include <colorspace_fragment>\n      }`
      }));
      m.rotation.set(tx, 0, tz);
      world.add(m);
      rings.push(m);
    });
    const D = tier.dust, dp = new Float32Array(D * 3), dr = new Float32Array(D);
    for (let i = 0; i < D; i++) {
      dp.set([ (R() - .5) * 30, (R() - .5) * 18, -14 + R() * 18 ], i * 3);
      dr[i] = R();
    }
    const dg = new THREE.BufferGeometry;
    dg.setAttribute("position", new THREE.BufferAttribute(dp, 3));
    dg.setAttribute("aR", new THREE.BufferAttribute(dr, 1));
    scene.add(Object.assign(new THREE.Points(dg, new THREE.ShaderMaterial({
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
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .85, .55, .12));
      if (OutputPass) composer.addPass(new OutputPass);
    }
    const halfW = () => Math.tan(camera.fov * Math.PI / 360) * camera.position.z * camera.aspect, halfH = () => Math.tan(camera.fov * Math.PI / 360) * camera.position.z;
    const place = p => {
      const W = innerWidth, H = innerHeight;
      if (isMobile()) {
        const topPx = 76 + Math.min(Math.max(H * .38, 230), 420) / 2;
        return {
          x: 0,
          y: (1 - topPx / H * 2) * halfH() + p * 1.2,
          s: lerp(Math.min(1, W / H * 1.15), .55, p),
          fade: lerp(1, .14, sstep(.2, .9, p))
        };
      }
      const copyR = $(".fq-copy").getBoundingClientRect().right / W, fx = clamp(lerp(copyR, 1, .5), .62, .76);
      const railX = clamp(($(".fq-rail").getBoundingClientRect().left + $(".fq-rail").offsetWidth / 2) / W, .08, .3);
      const x = lerp(fx, railX, p), y = lerp(.5, .84, p);
      return {
        x: (x * 2 - 1) * halfW(),
        y: (1 - y * 2) * halfH(),
        s: lerp(1, .36, p),
        fade: lerp(1, .4, p)
      };
    };
    const q = new THREE.Quaternion, qT = new THREE.Quaternion, qStep = new THREE.Quaternion, Z = new THREE.Vector3(0, 0, 1), Yax = new THREE.Vector3(0, 1, 0);
    q.setFromAxisAngle(new THREE.Vector3(1, 0, 0), .35);
    let hot = -1, hotAmt = 0, pulse = 0, filterSet = null;
    const api = {
      focus(i) {
        hot = i;
        if (i >= 0) {
          qT.setFromUnitVectors(nodeDir[i], Z);
          const tilt = (new THREE.Quaternion).setFromAxisAngle(new THREE.Vector3(1, 0, 0), -.12);
          qT.premultiply(tilt);
          nU.uHot.value = i;
        }
      },
      pulse() {
        pulse = 1;
      },
      filter(set) {
        filterSet = set;
        for (let i = 0; i < N; i++) non[i] = !set || set.has(i) ? 1 : 0;
        ng.attributes.aOn.needsUpdate = true;
        nU.uFilt.value = set ? 1 : 0;
        pulse = .6;
      }
    };
    let cur = place(0);
    api.frame = () => {
      const dt = Math.min(.05, clock.getDelta());
      uTime.value += dt;
      const t = uTime.value;
      const target = place(state.p), k = 1 - Math.exp(-6 * dt);
      cur.x = lerp(cur.x, target.x, k);
      cur.y = lerp(cur.y, target.y, k);
      cur.s = lerp(cur.s, target.s, k);
      cur.fade = lerp(cur.fade, target.fade, k);
      world.position.set(cur.x + state.mouse.nx * .15, cur.y - state.mouse.ny * .1, 0);
      world.scale.setScalar(cur.s);
      nU.uFade.value = sU.uFade.value = gU.uFade.value = cur.fade;
      lineMat.opacity = .55 * cur.fade;
      rings.forEach(r => r.material.uniforms.uFade.value = cur.fade);
      hotAmt = lerp(hotAmt, hot >= 0 ? 1 : 0, 1 - Math.exp(-5 * dt));
      nU.uHotAmt.value = hotAmt;
      pulse = Math.max(0, pulse - dt * 1.4);
      nU.uPulse.value = pulse;
      gU.uPulse.value = pulse;
      if (hot >= 0 && !state.reduced) q.slerp(qT, 1 - Math.exp(-3.2 * dt)); else if (!state.reduced) {
        qStep.setFromAxisAngle(Yax, dt * .09);
        q.premultiply(qStep);
      }
      orb.quaternion.copy(q);
      crystal.rotation.set(t * .21, t * .17, 0);
      wire.rotation.copy(crystal.rotation);
      inner.rotation.set(-t * .4, t * .3, 0);
      rings[0].rotation.y = t * .05;
      rings[1].rotation.y = -t * .035;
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
    gsap.fromTo(".fq-title span", {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".fq-copy .eyebrow", ".fq-lede", ".fq-search", ".fq-chips a", ".fq-hud", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
    GROUPS.forEach(g => gsap.from($$(".fq-item", g), {
      y: 26,
      autoAlpha: 0,
      stagger: .05,
      duration: 1,
      immediateRender: false,
      scrollTrigger: {
        trigger: g,
        start: "top 85%",
        once: true
      }
    }));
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
    setHot(-1);
    ScrollTrigger.refresh();
    const h = location.hash.slice(1);
    if (h && h.startsWith("q-")) setTimeout(() => goTo(h), 900); else if (h && h.startsWith("t-")) setTimeout(() => scrollToEl(document.getElementById(h)), 900);
  })();
})();