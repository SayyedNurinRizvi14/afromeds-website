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
    max: 99,
    suggest: [ "lt-cwc101", "lt-bsc101", "lt-bi101", "lt-hc101", "lt-gc102", "lt-ci201" ],
    power: [ "230 V · 50 Hz", "220 V · 60 Hz", "110–120 V · 60 Hz", "380–415 V · 50 Hz (three phase)", "Not sure" ],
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
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    mouse: {
      nx: 0,
      ny: 0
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
  const P = id => DATA && DATA.products.find(p => p.id === id);
  const load = () => {
    try {
      return (JSON.parse(localStorage.getItem("afro-cart") || "[]") || []).filter(x => P(x.id));
    } catch {
      return [];
    }
  };
  const save = () => {
    try {
      localStorage.setItem("afro-cart", JSON.stringify(cart));
    } catch {}
  };
  let cart = load(), undo = null;
  {
    const add = new URLSearchParams(location.search).get("add");
    if (add && P(add)) {
      const f = cart.find(x => x.id === add);
      if (f) f.qty = Math.min(CONFIG.max, f.qty + 1); else cart.push({
        id: add,
        qty: 1,
        power: CONFIG.power[0]
      });
      save();
      try {
        history.replaceState(null, "", location.pathname);
      } catch {}
    }
  }
  const colorOf = id => COLS[Math.abs([ ...id ].reduce((a, c) => a * 31 + c.charCodeAt(0), 7)) % COLS.length];
  const list = $("#ctList");
  function rowHTML(x) {
    const p = P(x.id);
    return `<article class="ct-row" data-id="${x.id}" style="--c:${colorOf(x.id)}">\n    <div class="ct-ph"><img src="${esc(p.thumb)}" alt="" loading="lazy"></div>\n    <div class="ct-tx"><span class="mono">${esc(p.catName)} · ${esc(p.subName || "")}</span><a class="ct-name" href="singlecatalog.html?p=${p.id}" data-cursor>${esc(p.name)}</a><span class="mono">${esc(p.model)}</span>\n      <div class="ct-opts"><label class="sr-only" for="pw-${x.id}">Power at site for ${esc(p.name)}</label><select class="ct-pow" id="pw-${x.id}" data-cursor>${CONFIG.power.map(o => `<option${o === x.power ? " selected" : ""}>${o}</option>`).join("")}</select></div></div>\n    <div class="ct-end"><div class="ct-qty" role="group" aria-label="Quantity of ${esc(p.name)}"><button type="button" data-d="-1" aria-label="One fewer" data-cursor>−</button><input type="number" min="1" max="${CONFIG.max}" value="${x.qty}" aria-label="Quantity" inputmode="numeric"><button type="button" data-d="1" aria-label="One more" data-cursor>+</button></div>\n      <button class="ct-rm" type="button" data-cursor>Remove</button></div>\n  </article>`;
  }
  function render(anim) {
    list.innerHTML = cart.map(rowHTML).join("");
    $("#ctEmpty").hidden = cart.length > 0;
    $$(".ct-row", list).forEach(r => {
      const id = r.dataset.id, x = cart.find(c => c.id === id), inp = $("input", r);
      $$(".ct-qty button", r).forEach(b => b.addEventListener("click", () => setQty(id, x.qty + +b.dataset.d)));
      inp.addEventListener("change", () => setQty(id, parseInt(inp.value, 10) || 1));
      $(".ct-pow", r).addEventListener("change", e => {
        x.power = e.target.value;
        save();
        totals();
      });
      $(".ct-rm", r).addEventListener("click", () => remove(id));
      $('[data-d="-1"]', r).disabled = x.qty <= 1;
    });
    if (anim && !state.reduced) gsap.from(".ct-row", {
      y: 24,
      opacity: 0,
      stagger: .06,
      duration: .8
    });
    totals();
    rail();
  }
  function totals() {
    const units = cart.reduce((a, x) => a + x.qty, 0);
    $("#smLines").textContent = cart.length;
    $("#smUnits").textContent = units;
    $("#ctState").textContent = cart.length ? `${cart.length} instrument${cart.length > 1 ? "s" : ""} · ${units} unit${units > 1 ? "s" : ""}` : "Empty";
    $("#ctCrates").textContent = `${units} crate${units === 1 ? "" : "s"}`;
    $("#ctGo").classList.toggle("off", !cart.length);
    $("#ctGo").setAttribute("aria-disabled", !cart.length);
    const msg = [ "Hello Afromeds, please quote for:" ].concat(cart.map((x, i) => {
      const p = P(x.id);
      return `${i + 1}. ${p.name} (${p.model}) × ${x.qty} · ${x.power}`;
    })).join("\n");
    $("#ctWa").href = `https://wa.me/${AC.whatsapp}?text=${encodeURIComponent(cart.length ? msg : "Hello Afromeds, I would like a quotation.")}`;
    GL && GL.sync(cart);
    try {
      window.dispatchEvent(new CustomEvent("afro-cart", {
        detail: cart
      }));
    } catch {}
  }
  function setQty(id, q) {
    const x = cart.find(c => c.id === id);
    if (!x) return;
    x.qty = clamp(q, 1, CONFIG.max);
    save();
    const r = list.querySelector(`[data-id="${id}"]`);
    if (r) {
      $("input", r).value = x.qty;
      $('[data-d="-1"]', r).disabled = x.qty <= 1;
    }
    totals();
  }
  function remove(id) {
    const i = cart.findIndex(c => c.id === id);
    if (i < 0) return;
    const x = cart[i], r = list.querySelector(`[data-id="${id}"]`);
    undo = {
      x: x,
      i: i
    };
    cart.splice(i, 1);
    save();
    totals();
    const done = () => {
      render();
      $("#ctUndo").hidden = false;
      $("#ctUndoTx").textContent = `${P(id).name} removed.`;
    };
    if (r && !state.reduced) gsap.to(r, {
      x: 60,
      opacity: 0,
      height: 0,
      paddingTop: 0,
      paddingBottom: 0,
      marginTop: -10,
      duration: .5,
      ease: "power2.in",
      onComplete: done
    }); else done();
  }
  $("#ctUndoBtn").addEventListener("click", () => {
    if (!undo) return;
    cart.splice(undo.i, 0, undo.x);
    undo = null;
    save();
    $("#ctUndo").hidden = true;
    render(true);
  });
  function add(id) {
    const f = cart.find(x => x.id === id);
    if (f) f.qty = Math.min(CONFIG.max, f.qty + 1); else cart.push({
      id: id,
      qty: 1,
      power: CONFIG.power[0]
    });
    save();
    $("#ctUndo").hidden = true;
    render();
  }
  window.afroCart = {
    add: add,
    get: () => cart.slice()
  };
  function rail() {
    if (!DATA) return;
    const ids = CONFIG.suggest.filter(id => P(id) && !cart.find(c => c.id === id)).slice(0, 4);
    const extra = DATA.products.filter(p => !ids.includes(p.id) && !cart.find(c => c.id === p.id)).slice(0, Math.max(0, 4 - ids.length)).map(p => p.id);
    $("#ctRail").innerHTML = ids.concat(extra).map(id => {
      const p = P(id);
      return `<article class="ct-card"><div class="ct-card-ph"><img src="${esc(p.thumb)}" alt="" loading="lazy"></div>\n    <div class="ct-card-tx"><span class="mono">${esc(p.catName)} · ${esc(p.model)}</span><b>${esc(p.name)}</b><button class="btn btn-ghost btn-sm ct-add" type="button" data-add="${id}" data-cursor>Add to list</button></div></article>`;
    }).join("");
  }
  $("#ctRail").addEventListener("click", e => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    b.classList.add("done");
    b.textContent = "Added";
    setTimeout(() => add(b.dataset.add), 350);
  });
  $("#ctGo").addEventListener("click", e => {
    e.preventDefault();
    if (!cart.length) {
      $("#ctNote").textContent = "Add an instrument first.";
      return;
    }
    const href = $("#ctGo").getAttribute("href"), go = () => {
      $("#siFlash").classList.add("on");
      setTimeout(() => {
        location.href = href;
      }, 500);
    };
    if (GL && !state.reduced && !STILL) GL.ship(go); else go();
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
    const lift = new THREE.Group;
    rig.add(lift);
    const metalV = `varying vec3 vWN, vWP, vLP; void main(){ vLP = position; vec4 w = modelMatrix * vec4(position, 1.); vWP = w.xyz; vWN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
    const metalF = `uniform float uFade, uTime, uStripe; varying vec3 vWN, vWP, vLP; void main(){ vec3 n = normalize(vWN), v = normalize(cameraPosition - vWP), L = normalize(vec3(.6, 1.6, 1.1));\n    float dif = max(dot(n, L), 0.), nh = max(dot(n, normalize(L + v)), 0.), fr = pow(1. - max(dot(n, v), 0.), 3.);\n    float g = .82 + .18 * fract(sin(floor(vLP.x * 90.) * 91.7) * 43758.5); float hz = uStripe * step(.5, fract((vLP.x + vLP.z) * 2.2)) * smoothstep(.6, .9, n.y);\n    vec3 acc = mix(vec3(.12,.56,.88), vec3(1.,.24,.29), .5 + .5 * sin(vLP.x * .8 + uTime * .3)); acc = mix(acc, vec3(.49,.31,.84), .35);\n    vec3 col = vec3(.06,.065,.08) * g * (.3 + dif) + vec3(.86,.9,1.) * (pow(nh, 50.) * 1.3 + pow(nh, 7.) * .08) + acc * fr * .7 + vec3(.95,.7,.15) * hz * .18;\n    gl_FragColor = vec4(col * uFade, uFade); }`;
    const metal = (stripe = 0) => new THREE.ShaderMaterial({
      uniforms: {
        uFade: uFade,
        uTime: uTime,
        uStripe: {
          value: stripe
        }
      },
      vertexShader: metalV,
      fragmentShader: metalF,
      transparent: true
    });
    const box = (w, h, d, m, x, y, z, parent) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      b.position.set(x, y, z);
      parent.add(b);
      return b;
    };
    const floorM = metal(1);
    box(7.4, .14, 5.2, floorM, 0, -1.9, 0, rig);
    const liftM = metal();
    const deck = box(5.4, .12, 3.8, liftM, 0, -.06, 0, lift);
    const scissors = [];
    for (let s = -1; s <= 1; s += 2) for (let k = 0; k < 2; k++) {
      const arm = box(.08, .08, 4.2, liftM, s * 2.4, 0, 0, rig);
      arm.userData = {
        k: k
      };
      scissors.push(arm);
    }
    const palM = metal();
    const pallet = new THREE.Group;
    lift.add(pallet);
    box(4.8, .08, 3.4, palM, 0, .1, 0, pallet);
    [ -1.5, 0, 1.5 ].forEach(z => box(4.8, .18, .26, palM, 0, -.03, z, pallet));
    [ -2.2, 2.2 ].forEach(x => box(.26, .1, 3.4, palM, x, .19, 0, pallet));
    const crateGeo = new THREE.BoxGeometry(1.25, 1, 1.05), edgeGeo = new THREE.EdgesGeometry(crateGeo), panelGeo = new THREE.PlaneGeometry(.95, .8);
    const crateF = `uniform float uFade, uA, uTime; uniform vec3 uC; varying vec3 vN, vV, vP; void main(){ float fr = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.2);\n    vec3 c = mix(vec3(.6,.75,1.), uC, .55) * (fr * .9 + .06) + uC * smoothstep(.45, .5, vP.y) * .2; gl_FragColor = vec4(c * uA * uFade, (fr * .55 + .06) * uA * uFade); }`;
    const glassV = `varying vec3 vN, vV, vP; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`;
    const panelF = `uniform sampler2D uMap; uniform float uFade, uA, uHas; uniform vec3 uC; varying vec2 vUv; void main(){ vec4 t = texture2D(uMap, vUv); float lum = dot(t.rgb, vec3(.33));\n    float alpha = uHas * t.a * smoothstep(.97, .85, lum) ; vec3 c = mix(uC * .2, t.rgb * 1.05, uHas); gl_FragColor = vec4(c * uA * uFade, max(alpha, (1. - uHas) * .3) * uA * uFade); }`;
    const texCache = {}, loader = new THREE.TextureLoader;
    const tex = src => {
      const s = window.__IMG && window.__IMG[src] || src;
      if (texCache[s]) return texCache[s];
      const o = {
        t: null,
        ok: false
      };
      if (location.protocol === "file:" && s === src) return texCache[s] = o;
      o.t = loader.load(s, () => {
        o.ok = true;
      }, undefined, () => {
        o.ok = false;
      });
      o.t.colorSpace = THREE.NoColorSpace;
      texCache[s] = o;
      return o;
    };
    const SLOTS = [ [ -1.55, -.75 ], [ 0, -.75 ], [ 1.55, -.75 ], [ -1.55, .75 ], [ 0, .75 ], [ 1.55, .75 ] ];
    const crates = new Map;
    function makeCrate(id, line, n) {
      const p = P(id), col = new THREE.Color(colorOf(id)), g = new THREE.Group;
      const u = {
        uFade: uFade,
        uTime: uTime,
        uA: {
          value: 0
        },
        uC: {
          value: col
        }
      };
      g.add(new THREE.Mesh(crateGeo, new THREE.ShaderMaterial({
        uniforms: u,
        vertexShader: glassV,
        fragmentShader: crateF,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })));
      const em = new THREE.LineBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      g.add(new THREE.LineSegments(edgeGeo, em));
      const tx = tex(p.thumb), pu = {
        uMap: {
          value: tx.t
        },
        uFade: uFade,
        uA: u.uA,
        uHas: {
          value: 0
        },
        uC: {
          value: col
        }
      };
      const panel = new THREE.Mesh(panelGeo, new THREE.ShaderMaterial({
        uniforms: pu,
        transparent: true,
        depthWrite: false,
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
        fragmentShader: panelF
      }));
      panel.position.z = .53;
      g.add(panel);
      const c = {
        g: g,
        u: u,
        em: em,
        pu: pu,
        tx: tx,
        line: line,
        n: n,
        y: 6,
        vy: 0,
        alive: true,
        a: 0
      };
      g.position.set(0, 6, 0);
      pallet.add(g);
      return c;
    }
    let load = 0, loadS = 0, ship = {
      x: 0
    };
    const api = {
      sync(cartNow) {
        const want = new Set;
        cartNow.slice(0, 6).forEach((x, line) => {
          for (let n = 0; n < Math.min(x.qty, 3); n++) {
            const k = x.id + "#" + n;
            want.add(k);
            let c = crates.get(k);
            if (!c) {
              c = makeCrate(x.id, line, n);
              c.delay = state.reduced ? 0 : n * .12;
              crates.set(k, c);
            }
            c.line = line;
            c.n = n;
            c.alive = true;
          }
        });
        crates.forEach((c, k) => {
          if (!want.has(k)) c.alive = false;
        });
        load = cartNow.reduce((a, x) => a + x.qty, 0);
      },
      ship(cb) {
        gsap.to(ship, {
          x: 9,
          duration: 1.5,
          ease: "power3.in",
          onComplete: cb
        });
      }
    };
    const poolM = new THREE.ShaderMaterial({
      uniforms: {
        uFade: uFade,
        uTime: uTime
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform float uFade, uTime; varying vec2 vUv; void main(){ float g = smoothstep(.5, 0., length((vUv - .5) * vec2(1., 1.4))); g *= g; vec3 c = mix(vec3(.12,.56,.88), vec3(1.,.24,.29), .5 + .5 * sin(uTime * .25)); c = mix(c, vec3(.49,.31,.84), .45); gl_FragColor = vec4(c * g * .8 * uFade, g * uFade); }`
    });
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(12, 9), poolM);
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = -1.82;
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
    let composer = null;
    if (tier.bloom) {
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .7, .6, .16));
      if (OutputPass) composer.addPass(new OutputPass);
    }
    const halfH = () => Math.tan(camera.fov * Math.PI / 360) * CAMZ, halfW = () => halfH() * camera.aspect;
    const place = () => {
      const H = innerHeight, Wd = innerWidth, r = $("#ctStage").getBoundingClientRect(), upp = 2 * halfH() / H;
      const s = clamp(Math.min(r.width / 7.6, r.height / 6.6) * upp, .15, 1.2);
      return {
        x: ((r.left + r.width / 2) / Wd * 2 - 1) * halfW(),
        y: (1 - (r.top + r.height * .6) / H * 2) * halfH(),
        s: s
      };
    };
    let cur = null;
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
      rig.rotation.x = .5 + my * .05;
      rig.rotation.y = -.55 + mx * .25 + Math.sin(t * .15) * .05;
      loadS = lerp(loadS, Math.min(load, 12) / 12, 1 - Math.exp(-2 * dt));
      lift.position.y = -1.4 + loadS * .9;
      lift.position.x = ship.x;
      scissors.forEach((a, i) => {
        const h = lift.position.y + 1.83, ang = Math.asin(clamp(h / 4.2, 0, .95));
        a.position.y = -1.83 + h / 2;
        a.rotation.x = (a.userData.k ? 1 : -1) * (Math.PI / 2 - ang) * 0 + (a.userData.k ? ang : -ang);
        a.position.x = (i < 2 ? -2.4 : 2.4) + ship.x * 0;
        a.visible = ship.x < .5;
      });
      crates.forEach((c, key) => {
        const [sx, sz] = SLOTS[c.line % 6], ty = .74 + c.n * 1.04;
        if (c.alive) {
          if (c.delay > 0) {
            c.delay -= dt;
            return;
          }
          c.vy -= 30 * dt;
          c.y += c.vy * dt;
          if (c.y < ty) {
            c.y = ty;
            c.vy = Math.abs(c.vy) > 2 ? -c.vy * .3 : 0;
          }
          c.a = Math.min(1, c.a + dt * 3);
        } else {
          c.y += dt * 5;
          c.a -= dt * 2.5;
          if (c.a <= 0) {
            pallet.remove(c.g);
            crates.delete(key);
            return;
          }
        }
        c.g.position.set(sx, c.y, sz);
        c.u.uA.value = Math.max(0, c.a);
        c.em.opacity = Math.max(0, c.a) * .9;
        c.pu.uHas.value = c.tx.ok ? 1 : 0;
        c.pu.uMap.value = c.tx.t;
        c.g.rotation.y = Math.sin(t * .6 + c.line) * .02;
      });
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
    gsap.from([ ".si-eyebrow", ".si-lede", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from([ ".ct-row", ".ct-empty" ], {
      y: 30,
      opacity: 0,
      stagger: .07,
      duration: 1.1,
      delay: .7
    });
    gsap.from(".ct-sum", {
      y: 40,
      opacity: 0,
      duration: 1.2,
      delay: .9
    });
    gsap.from(".ct-card", {
      y: 40,
      autoAlpha: 0,
      stagger: .08,
      duration: 1,
      immediateRender: false,
      scrollTrigger: {
        trigger: ".ct-rail",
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
      GL = null;
    }
    render();
    await Promise.race([ document.fonts.ready, new Promise(r => setTimeout(r, 2e3)) ]);
    intro();
    ScrollTrigger.refresh();
  })();
})();