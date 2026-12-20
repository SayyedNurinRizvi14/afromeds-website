(() => {
  const DATA = window.CATEGORY;
  const CONFIG = {
    ease: "0.22,1,0.36,1",
    dur: {
      s: .6,
      m: .9,
      l: 1.4
    },
    quoteEndpoint: "",
    contact: window.AFRO_CONTACT,
    max: 3,
    defaults: [ "lt-bsc101", "lt-cwc101", "lt-hc101" ],
    colors: [ "#2a8fe6", "#8a5be0", "#ff4553" ],
    tiers: {
      high: {
        dust: 6e3,
        ring: 6e3,
        dpr: 2,
        bloom: true,
        streak: 0
      },
      medium: {
        dust: 3e3,
        ring: 3500,
        dpr: 2,
        bloom: true,
        streak: 0
      },
      low: {
        dust: 1500,
        ring: 2e3,
        dpr: 2,
        bloom: false,
        streak: 0
      }
    }
  };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [ ...r.querySelectorAll(s) ];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
  const isNarrow = () => innerWidth <= 1e3;
  const coarse = matchMedia("(pointer: coarse)").matches;
  const TAU = Math.PI * 2;
  const STILL = new URLSearchParams(location.search).has("still");
  const byId = id => DATA.products.find(p => p.id === id);
  const subName = id => (DATA.subs.find(s => s.id === id) || {}).name || id;
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    ids: [],
    metric: 0,
    rows: [],
    mouse: {
      nx: 0,
      ny: 0
    },
    hoverRow: -1,
    diff: false
  };
  try {
    const s = localStorage.getItem("afro-rm");
    if (s !== null) state.reduced = s === "1";
  } catch {}
  document.documentElement.classList.toggle("rm", state.reduced);
  window.__afroReady = true;
  {
    const q = new URLSearchParams(location.search).get("ids");
    let ids = q ? q.split(",") : [];
    if (ids.length < 2) {
      try {
        ids = JSON.parse(localStorage.getItem("afro-compare") || "[]");
      } catch {
        ids = [];
      }
    }
    ids = ids.filter(byId).slice(0, CONFIG.max);
    if (ids.length === 1) {
      const p = byId(ids[0]);
      ids = ids.concat(DATA.products.filter(x => x.sub === p.sub && x.id !== p.id).slice(0, 2).map(x => x.id));
    }
    state.ids = ids.length >= 2 ? ids : CONFIG.defaults.slice();
  }
  const save = () => {
    try {
      localStorage.setItem("afro-compare", JSON.stringify(state.ids));
    } catch {}
  };
  gsap.registerPlugin(ScrollTrigger, CustomEase, Flip);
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
  function numeric(str) {
    if (!str) return null;
    const s = String(str).replace(/(\d),(\d{3})/g, "$1$2").replace(/(\d) (\d{3})\b/g, "$1$2");
    const nums = (s.match(/\d+(?:\.\d+)?/g) || []).map(Number);
    if (!nums.length) return null;
    if (/×/.test(s) && /ml/i.test(s) && nums.length >= 2) return nums[0] * nums[1];
    return Math.max(...nums);
  }
  function buildRows() {
    const prods = state.ids.map(byId), keys = [];
    prods.forEach(p => p.specs.forEach(([k]) => {
      if (!keys.includes(k)) keys.push(k);
    }));
    const rows = keys.map(k => {
      const vals = prods.map(p => (p.specs.find(s => s[0] === k) || [])[1] || null);
      const nums = vals.map(numeric), present = nums.filter(n => n != null);
      const isNum = present.length >= 2 && new Set(present).size > 1;
      const same = vals.every(v => v === vals[0]);
      return {
        k: k,
        vals: vals,
        nums: nums,
        isNum: isNum,
        same: same,
        shared: vals.filter(Boolean).length
      };
    });
    rows.sort((a, b) => b.shared - a.shared || b.isNum - a.isNum);
    state.rows = rows;
    state.metric = Math.max(0, rows.findIndex(r => r.isNum));
  }
  function slotHTML(p, i) {
    return `<article class="slot" style="--col:${CONFIG.colors[i]}"><img src="${p.file}" alt="">\n  <div><span class="mono">${String(i + 1).padStart(2, "0")} · ${subName(p.sub)}</span><h3>${p.name}${p.variant ? `<small>${p.variant}</small>` : ""}</h3></div>\n  <button class="rm" type="button" data-rm="${p.id}" aria-label="Remove ${p.name}">×</button></article>`;
  }
  function render() {
    buildRows();
    const prods = state.ids.map(byId);
    $("#slots").innerHTML = prods.map(slotHTML).join("") + (prods.length < CONFIG.max ? `<button class="slot add" type="button" id="addSlot" data-cursor>+ Add a product</button>` : "");
    document.documentElement.style.setProperty("--n", prods.length);
    $("#stickyHeads").innerHTML = `<div>Specification</div>` + prods.map((p, i) => `<div style="color:${CONFIG.colors[i]}"><img src="${p.file}" alt=""><span>${p.name}</span></div>`).join("");
    $("#thead").innerHTML = `<tr><th scope="col">Specification</th>${prods.map(p => `<th scope="col">${p.name}</th>`).join("")}</tr>`;
    const colgroup = `<colgroup><col class="k">${prods.map(() => "<col>").join("")}</colgroup>`;
    $("#tbody").innerHTML = state.rows.map((r, ri) => {
      const max = Math.max(...r.nums.filter(n => n != null), 0);
      return `<tr data-ri="${ri}" class="${r.isNum ? "numeric" : ""} ${r.same ? "same" : ""}"><th scope="row">${r.k}</th>${r.vals.map((v, i) => {
        if (!v) return `<td class="missing">—</td>`;
        const best = r.isNum && r.nums[i] === max ? " best" : "";
        const bar = r.isNum && r.nums[i] != null ? `<span class="bar"><i data-w="${(r.nums[i] / max * 100).toFixed(1)}"></i></span>` : "";
        return `<td class="${best.trim()}" style="--col:${CONFIG.colors[i]}">${v}${bar}</td>`;
      }).join("")}</tr>`;
    }).join("");
    const t = $("#cmpTable");
    const old = t.querySelector("colgroup");
    if (old) old.remove();
    t.insertAdjacentHTML("afterbegin", colgroup);
    applyDiff();
    bindRows();
    GL && GL.setProducts(prods);
    setMetric(state.metric, true);
    ScrollTrigger.refresh();
  }
  function applyDiff() {
    $$("#tbody tr").forEach(tr => tr.classList.toggle("hidden-row", state.diff && state.rows[+tr.dataset.ri].same));
  }
  function bindRows() {
    $$("#tbody tr").forEach(tr => {
      const ri = +tr.dataset.ri;
      if (!state.rows[ri].isNum) return;
      tr.addEventListener("pointerenter", () => {
        if (coarse) return;
        state.hoverRow = ri;
        setMetric(ri);
      });
      tr.addEventListener("pointerleave", () => {
        state.hoverRow = -1;
      });
      tr.addEventListener("click", () => setMetric(ri));
      ScrollTrigger.create({
        trigger: tr,
        start: "top 60%",
        end: "bottom 60%",
        onToggle: s => {
          if (s.isActive && state.hoverRow < 0) setMetric(ri);
        }
      });
    });
    $$("#tbody .bar i").forEach(i => ScrollTrigger.create({
      trigger: i,
      start: "top 92%",
      once: true,
      onEnter: () => {
        i.style.width = i.dataset.w + "%";
      }
    }));
  }
  function setMetric(ri, force) {
    const r = state.rows[ri];
    if (!r || !r.isNum) return;
    if (ri === state.metric && !force) return;
    state.metric = ri;
    $$("#tbody tr").forEach(tr => tr.classList.toggle("active", +tr.dataset.ri === ri));
    const mn = $("#metricName");
    mn.textContent = r.k;
    if (!state.reduced) gsap.fromTo(mn, {
      opacity: 0,
      y: 8
    }, {
      opacity: 1,
      y: 0,
      duration: .5
    });
    GL && GL.setMetric(r);
  }
  document.addEventListener("click", e => {
    const rm = e.target.closest("[data-rm]");
    if (rm) {
      if (state.ids.length <= 2) {
        openPicker();
        return;
      }
      const st = Flip.getState(".slot");
      state.ids = state.ids.filter(id => id !== rm.dataset.rm);
      save();
      render();
      if (!state.reduced) Flip.from(st, {
        duration: .6,
        ease: "afro",
        absolute: true
      });
      return;
    }
    if (e.target.closest("#addSlot") || e.target.closest("#openPicker")) openPicker();
  });
  $("#diffOnly").addEventListener("change", e => {
    state.diff = e.target.checked;
    applyDiff();
    ScrollTrigger.refresh();
  });
  const picker = $("#picker");
  let draft = [];
  function renderPicker() {
    $("#pickerBody").innerHTML = DATA.subs.map(s => `<div class="picker-group"><p class="mono">${s.name}</p><div class="picker-grid">${DATA.products.filter(p => p.sub === s.id).map(p => {
      const on = draft.includes(p.id), dis = !on && draft.length >= CONFIG.max;
      return `<button class="pick" type="button" data-pick="${p.id}" aria-pressed="${on}" ${dis ? "disabled" : ""}><img src="${p.file}" alt="">${p.name}${p.variant ? `<small>${p.variant}</small>` : ""}</button>`;
    }).join("")}</div></div>`).join("");
    $("#pickerCount").textContent = `${draft.length} of ${CONFIG.max} selected${draft.length < 2 ? " · pick at least 2" : ""}`;
    $("#pickerDone").disabled = draft.length < 2;
  }
  function openPicker() {
    draft = state.ids.slice();
    renderPicker();
    lenis && lenis.stop();
    picker.showModal();
  }
  picker.addEventListener("close", () => lenis && lenis.start());
  $("#pickerClose").addEventListener("click", () => picker.close());
  picker.addEventListener("click", e => {
    if (e.target === picker) picker.close();
    const b = e.target.closest("[data-pick]");
    if (!b) return;
    const id = b.dataset.pick;
    draft = draft.includes(id) ? draft.filter(x => x !== id) : draft.concat(id).slice(0, CONFIG.max);
    renderPicker();
  });
  $("#pickerDone").addEventListener("click", () => {
    state.ids = draft.slice();
    save();
    picker.close();
    render();
    GL && GL.pulse();
  });
  const dlg = $("#quote");
  function openQuote() {
    $("#q-msg").value = state.ids.map(byId).map(p => `• ${p.name}${p.variant ? " (" + p.variant + ")" : ""} — qty 1`).join("\n") + "\n";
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
  $$("[data-quote-all]").forEach(b => b.addEventListener("click", openQuote));
  $("#quoteForm").addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target, note = $("#formNote"), data = Object.fromEntries(new FormData(f));
    if (!data.name || !(data.email || data.phone)) {
      note.textContent = "Add your name and an email or phone number.";
      return;
    }
    if (!CONFIG.quoteEndpoint) {
      afroSend(data, note, f);
      return;
    }
    try {
      const r = await fetch(CONFIG.quoteEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      note.textContent = r.ok ? "Request received. We will reply within working hours." : "Could not send. Please call or WhatsApp us.";
      if (r.ok) f.reset();
    } catch {
      note.textContent = "Could not send. Please call or WhatsApp us.";
    }
  });
  let GL = null;
  async function loadShader(name) {
    if (window.__SHADERS && window.__SHADERS[name]) return window.__SHADERS[name];
    const r = await fetch(`../shaders/${name}`);
    if (!r.ok) throw new Error(name);
    return r.text();
  }
  const loadImg = src => new Promise((res, rej) => {
    const i = new Image;
    i.decoding = "async";
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = window.__IMG && window.__IMG[src] || src;
  });
  function pickTier(gl) {
    let name = "high";
    try {
      const dbg = gl.getExtension("WEBGL_debug_renderer_info"), gpu = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "" : "";
      const weak = /mali-4|mali-t|mali-g5|adreno \(tm\) [1-5]\d\d|powervr|intel.*hd graphics [2-5]/i.test(gpu), cores = navigator.hardwareConcurrency || 4;
      if (coarse || innerWidth < 760) name = weak || cores <= 4 ? "low" : "medium"; else if (weak || cores <= 2) name = "medium";
      if (/swiftshader|llvmpipe/i.test(gpu)) name = "low";
    } catch {
      name = "medium";
    }
    const q = new URLSearchParams(location.search).get("q");
    return q && CONFIG.tiers[q] ? q : name;
  }
  async function initGL() {
    const THREE = window.AFRO3.THREE;
    THREE.ColorManagement.enabled = false;
    const {EffectComposer: EffectComposer} = window.AFRO3;
    const {RenderPass: RenderPass} = window.AFRO3;
    const {UnrealBloomPass: UnrealBloomPass} = window.AFRO3;
    const {ShaderPass: ShaderPass} = window.AFRO3;
    const {OutputPass: OutputPass} = window.AFRO3;
    const canvas = $("#gl");
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    const tierName = pickTier(renderer.getContext()), tier = CONFIG.tiers[tierName];
    THREE.ColorManagement.enabled = false;
    renderer.setClearColor(460812, 1);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(innerWidth, innerHeight, false);
    renderer.toneMapping = THREE.NoToneMapping;
    const scene = new THREE.Scene, camera = new THREE.PerspectiveCamera(34, innerWidth / innerHeight, .1, 100), clock = new THREE.Clock;
    camera.position.set(0, 2.1, 7.4);
    const colorspace = s => s.includes("colorspace_fragment") ? s : s.replace(/}\s*$/, "  #include <colorspace_fragment>\n}");
    const [dv, pf, gf] = await Promise.all([ "dust.vert.glsl", "particles.frag.glsl", "grade.frag.glsl" ].map(loadShader));
    const R = Math.random, uTime = {
      value: 0
    }, uPR = {
      value: renderer.getPixelRatio()
    }, uFocus = {
      value: 7.5
    };
    const lin = hex => {
      const c = new THREE.Color(hex);
      return c;
    };
    const D = tier.dust, dg = new THREE.BufferGeometry, dp = new Float32Array(D * 3), dc = new Float32Array(D * 3), dr = new Float32Array(D);
    const pal = [ [ 0, .178, .497 ], [ .107, .03, .351 ], [ .863, .027, .041 ], [ .6, .65, .75 ] ];
    for (let i = 0; i < D; i++) {
      dp.set([ (R() - .5) * 26, (R() - .5) * 15, -14 + R() * 18 ], i * 3);
      const c = pal[R() < .38 ? 0 : R() < .55 ? 1 : R() < .75 ? 2 : 3], b = .25 + R() * .5;
      dc.set([ c[0] * b, c[1] * b, c[2] * b ], i * 3);
      dr[i] = R();
    }
    dg.setAttribute("position", new THREE.BufferAttribute(dp, 3));
    dg.setAttribute("aColor", new THREE.BufferAttribute(dc, 3));
    dg.setAttribute("aRand", new THREE.BufferAttribute(dr, 1));
    scene.add(Object.assign(new THREE.Points(dg, new THREE.ShaderMaterial({
      vertexShader: dv,
      fragmentShader: colorspace(pf),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: uTime,
        uSize: {
          value: 1.05
        },
        uPixelRatio: uPR,
        uFocus: uFocus,
        uDrift: {
          value: new THREE.Vector3
        },
        uOpacity: {
          value: 1
        },
        uWarmMix: {
          value: 0
        }
      }
    })), {
      frustumCulled: false
    }));
    const stage = new THREE.Group;
    scene.add(stage);
    const sV = "varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }";
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: uTime
      },
      vertexShader: sV,
      fragmentShader: `uniform float uTime; varying vec2 vUv; varying vec3 vP;\n      void main(){ vec2 p = vP.xy; float d = length(p);\n        vec2 g = abs(fract(p * 2.0) - 0.5); float grid = smoothstep(0.48, 0.5, max(g.x, g.y)) * 0.25;\n        float ring = smoothstep(0.02, 0.0, abs(d - 3.0)) * 0.5 + smoothstep(0.015, 0.0, abs(d - 3.2)) * 0.25;\n        float tick = step(0.92, fract(atan(p.y, p.x) / 6.2831 * 120.0)) * smoothstep(0.06, 0.0, abs(d - 3.1));\n        vec3 c = mix(vec3(0.0,0.18,0.5), vec3(0.11,0.03,0.35), smoothstep(0.0, 4.0, d));\n        float a = (grid + ring + tick * 0.6) * smoothstep(6.5, 1.0, d) + smoothstep(3.5, 0.0, d) * 0.12;\n        gl_FragColor = vec4(c * 1.4 + vec3(0.25) * (ring + tick), a);\n        #include <colorspace_fragment>\n      }`
    }));
    floor.rotation.x = -Math.PI / 2;
    stage.add(floor);
    const podGeo = new THREE.CylinderGeometry(.5, .5, 1, 64, 1, true);
    podGeo.translate(0, .5, 0);
    const capGeo = new THREE.RingGeometry(.44, .52, 64);
    capGeo.rotateX(-Math.PI / 2);
    const podV = `varying vec3 vN; varying vec3 vView; varying float vY; void main(){ vY = position.y; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vView = -mv.xyz; gl_Position = projectionMatrix * mv; }`;
    const podF = `uniform vec3 uCol; uniform float uTime, uH, uOpacity; varying vec3 vN; varying vec3 vView; varying float vY;\n    void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vView))), 2.2);\n      float band = smoothstep(0.03, 0.0, abs(fract(vY * 3.0 / max(uH, 0.2) - uTime * 0.35) - 0.5) - 0.46);\n      float top = smoothstep(0.92, 1.0, vY);\n      vec3 c = uCol * (0.25 + f * 2.2 + band * 0.9 + top * 1.5);\n      float a = (0.14 + f * 0.7 + band * 0.35 + top * 0.4) * uOpacity;\n      gl_FragColor = vec4(c, a);\n      #include <colorspace_fragment>\n    }`;
    const sprV = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }";
    const sprF = refl => `uniform sampler2D uMap; uniform float uOpacity; varying vec2 vUv;\n    void main(){ vec2 uv = ${refl ? "vec2(vUv.x, 1.0 - vUv.y)" : "vUv"}; vec4 c = texture2D(uMap, uv);\n      float a = c.a * uOpacity ${refl ? "* 0.16 * smoothstep(0.6, 1.0, vUv.y)" : ""}; if(a < 0.01) discard;\n      gl_FragColor = vec4(c.rgb, a);\n      #include <colorspace_fragment>\n    }`;
    const ringV = `uniform float uTime, uPR, uFocus; attribute float aA, aR, aRand; varying float vA;\n    void main(){ float a = aA + uTime * (0.3 + aRand * 0.4); vec3 p = vec3(cos(a) * aR, 0.01 + aRand * 0.02, sin(a) * aR);\n      vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = min((1.2 + aRand * 1.6) * uPR * (7.0 / -mv.z), 30.0); vA = 0.4 + 0.6 * aRand; }`;
    const ringF = `uniform vec3 uCol; uniform float uOpacity; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if(d > 0.5) discard; float s = smoothstep(0.5, 0.0, d);\n      gl_FragColor = vec4(uCol * (1.5 + s * 2.0), s * s * vA * uOpacity);\n      #include <colorspace_fragment>\n    }`;
    const NR = tier.ring, rg = new THREE.BufferGeometry, rA = new Float32Array(NR), rR = new Float32Array(NR), rRand = new Float32Array(NR);
    for (let i = 0; i < NR; i++) {
      rA[i] = R() * TAU;
      rR[i] = .62 + Math.pow(R(), 2) * .35;
      rRand[i] = R();
    }
    rg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(NR * 3), 3));
    rg.setAttribute("aA", new THREE.BufferAttribute(rA, 1));
    rg.setAttribute("aR", new THREE.BufferAttribute(rR, 1));
    rg.setAttribute("aRand", new THREE.BufferAttribute(rRand, 1));
    const texCache = {};
    const getTex = src => texCache[src] || (texCache[src] = loadImg(src).then(img => {
      const t = new THREE.Texture(img);
      t.colorSpace = THREE.NoColorSpace;
      t.anisotropy = 4;
      t.needsUpdate = true;
      t.userData.asp = img.width / img.height;
      return t;
    }));
    let pods = [];
    function makePod(i) {
      const col = lin(CONFIG.colors[i]);
      const u = {
        uCol: {
          value: col
        },
        uTime: uTime,
        uH: {
          value: 1
        },
        uOpacity: {
          value: 0
        }
      };
      const g = new THREE.Group;
      const col1 = new THREE.Mesh(podGeo, new THREE.ShaderMaterial({
        uniforms: u,
        vertexShader: podV,
        fragmentShader: podF,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
      }));
      const cap = new THREE.Mesh(capGeo, new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      }));
      const ring = new THREE.Points(rg, new THREE.ShaderMaterial({
        uniforms: {
          uTime: uTime,
          uPR: uPR,
          uFocus: uFocus,
          uCol: {
            value: col
          },
          uOpacity: u.uOpacity
        },
        vertexShader: ringV,
        fragmentShader: ringF,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      }));
      ring.frustumCulled = false;
      const su = {
        uMap: {
          value: null
        },
        uOpacity: {
          value: 0
        }
      };
      const sprite = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
        uniforms: su,
        vertexShader: sprV,
        fragmentShader: sprF(false),
        transparent: true,
        depthWrite: false
      }));
      const refl = new THREE.Mesh(sprite.geometry, new THREE.ShaderMaterial({
        uniforms: su,
        vertexShader: sprV,
        fragmentShader: sprF(true),
        transparent: true,
        depthWrite: false
      }));
      sprite.renderOrder = 5;
      refl.renderOrder = 1;
      g.add(col1, cap, ring, sprite);
      stage.add(g, refl);
      return {
        g: g,
        u: u,
        cap: cap,
        sprite: sprite,
        refl: refl,
        su: su,
        h: .4,
        target: .9,
        val: "",
        x: 0
      };
    }
    const tagsEl = $("#podiumTags");
    async function setProducts(prods) {
      while (pods.length < prods.length) pods.push(makePod(pods.length));
      pods.forEach((p, i) => {
        p.active = i < prods.length;
      });
      const n = prods.length, gap = n === 3 ? 1.55 : 1.8;
      prods.forEach((pr, i) => {
        pods[i].x = (i - (n - 1) / 2) * gap;
        pods[i].product = pr;
      });
      tagsEl.innerHTML = prods.map((pr, i) => `<div class="ptag" style="color:${CONFIG.colors[i]}"><b>—</b><span>${pr.name}</span><i></i></div>`).join("");
      await Promise.all(prods.map(async (pr, i) => {
        const t = await getTex(pr.file);
        const p = pods[i];
        p.su.uMap.value = t;
        const h = t.userData.asp > 1.3 ? 1.05 / t.userData.asp * 1.3 : 1.05, w = h * t.userData.asp;
        p.sprite.scale.set(w, h, 1);
        p.refl.scale.set(w, h, 1);
        p.sh = h;
      }));
    }
    function setMetricGL(row) {
      if (!row || !row.nums) return;
      const vals = row.nums, max = Math.max(...vals.filter(v => v != null), 1e-9);
      pods.forEach((p, i) => {
        if (!p.active) return;
        const v = vals[i];
        p.target = v == null ? .25 : .45 + v / max * 1.75;
        p.val = row.vals[i] || "—";
      });
      $$(".ptag b", tagsEl).forEach((b, i) => {
        b.textContent = row.vals[i] || "—";
      });
      if (!state.reduced) gsap.fromTo(grade.uniforms.uPulse, {
        value: .25
      }, {
        value: 0,
        duration: .6
      });
    }
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    let bloom = null;
    if (tier.bloom) {
      bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .55, .35, .96);
      composer.addPass(bloom);
    }
    const grade = new ShaderPass({
      defines: {
        STREAK_TAPS: tier.streak
      },
      uniforms: {
        tDiffuse: {
          value: null
        },
        uRes: {
          value: new THREE.Vector2(innerWidth, innerHeight)
        },
        uTime: {
          value: 0
        },
        uWarm: {
          value: 0
        },
        uAberration: {
          value: .9
        },
        uGrain: {
          value: .035
        },
        uStreak: {
          value: 1.1
        },
        uPulse: {
          value: 0
        }
      },
      vertexShader: sprV,
      fragmentShader: gf
    });
    composer.addPass(grade);
    function layout() {
      const W = innerWidth, H = innerHeight;
      camera.aspect = W / H;
      camera.fov = isNarrow() ? W < 640 ? 48 : 40 : 34;
      if (isNarrow()) camera.setViewOffset(W, H, 0, H * .24, W, H); else {
        const stageW = W * .44;
        camera.setViewOffset(W, H, W / 2 - stageW / 2, -H * .02, W, H);
      }
      camera.updateProjectionMatrix();
      renderer.setSize(W, H, false);
      composer.setSize(W, H);
      grade.uniforms.uRes.value.set(W, H);
    }
    layout();
    addEventListener("resize", layout);
    let running = true;
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      clock.getDelta();
    });
    const v = new THREE.Vector3, tagEls = () => $$(".ptag", tagsEl);
    let cycleT = 0;
    function frame() {
      if (!running) return;
      const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
      uTime.value = t;
      const k = state.reduced || STILL ? 20 : 3.2;
      if (isNarrow() && scrollY < innerHeight * .3 && !state.reduced && !STILL) {
        cycleT += dt;
        if (cycleT > 2.8) {
          cycleT = 0;
          const nums = state.rows.map((r, i) => r.isNum ? i : -1).filter(i => i >= 0);
          const nx = nums[(nums.indexOf(state.metric) + 1) % nums.length];
          setMetric(nx);
        }
      }
      if (isNarrow()) {
        const o = clamp(1 - scrollY / (innerHeight * .55), .18, 1);
        canvas.style.opacity = o;
        $(".stage-ui").style.opacity = o > .5 ? 1 : 0;
        if (state.lift) {
          state.lift = 0;
          canvas.style.transform = $(".stage-ui").style.transform = "";
        }
      } else {
        const ft = $("footer");
        const lift = ft ? Math.min(0, ft.getBoundingClientRect().top - innerHeight) : 0;
        if (lift !== state.lift) {
          state.lift = lift;
          const tf = lift ? `translate3d(0,${lift.toFixed(1)}px,0)` : "";
          canvas.style.transform = tf;
          $(".stage-ui").style.transform = tf;
          const fo = String(+clamp(1 + lift / (innerHeight * .45), 0, 1).toFixed(3));
          canvas.style.opacity = fo;
          $(".stage-ui").style.opacity = fo;
        }
      }
      const sc = isNarrow() ? innerWidth < 640 ? .62 : .75 : clamp(innerWidth / 2600, .46, .6);
      stage.scale.setScalar(damp(stage.scale.x, sc, 4, dt));
      stage.rotation.y = damp(stage.rotation.y, state.mouse.nx * .18, 3, dt);
      const els = tagEls();
      pods.forEach((p, i) => {
        const on = p.active ? 1 : 0;
        p.h = damp(p.h, p.target, k, dt);
        p.g.position.x = damp(p.g.position.x, p.x, 4, dt);
        p.refl.position.x = p.g.position.x;
        p.g.children[0].scale.y = p.h;
        p.u.uH.value = p.h;
        p.cap.position.y = p.h + .001;
        p.u.uOpacity.value = damp(p.u.uOpacity.value, on, 3, dt);
        p.cap.material.opacity = p.u.uOpacity.value * .9;
        p.su.uOpacity.value = p.u.uOpacity.value;
        const sh = p.sh || 1;
        p.sprite.position.y = p.h + sh / 2 + Math.sin(t * 1.1 + i) * .02;
        p.refl.position.y = -sh / 2 - .02;
        p.refl.position.z = 0;
        p.sprite.quaternion.copy(camera.quaternion);
        p.refl.quaternion.copy(camera.quaternion);
        if (els[i]) {
          v.set(0, p.h + sh + .12, 0);
          p.g.localToWorld(v);
          v.project(camera);
          els[i].style.transform = `translate(${((v.x * .5 + .5) * innerWidth).toFixed(1)}px,${((-v.y * .5 + .5) * innerHeight).toFixed(1)}px) translate(-50%,-100%)`;
          els[i].style.opacity = p.u.uOpacity.value;
        }
      });
      camera.position.x = damp(camera.position.x, state.mouse.nx * .35, 3, dt);
      camera.position.y = damp(camera.position.y, 2.1 - state.mouse.ny * .2, 3, dt);
      camera.lookAt(0, .75, 0);
      uFocus.value = camera.position.length();
      grade.uniforms.uTime.value = t;
      composer.render();
    }
    addEventListener("pagehide", () => {
      dg.dispose();
      rg.dispose();
      podGeo.dispose();
      renderer.dispose();
    });
    GL = {
      frame: frame,
      setProducts: setProducts,
      setMetric: setMetricGL,
      pulse: () => !state.reduced && gsap.fromTo(grade.uniforms.uPulse, {
        value: .5
      }, {
        value: 0,
        duration: .8
      })
    };
    return GL;
  }
  const cur = $(".cursor"), qx = gsap.quickTo(cur, "x", {
    duration: .22,
    ease: "power3"
  }), qy = gsap.quickTo(cur, "y", {
    duration: .22,
    ease: "power3"
  });
  addEventListener("pointermove", e => {
    qx(e.clientX);
    qy(e.clientY);
    state.mouse.nx = e.clientX / innerWidth * 2 - 1;
    state.mouse.ny = e.clientY / innerHeight * 2 - 1;
  }, {
    passive: true
  });
  document.addEventListener("pointerover", e => cur.classList.toggle("hover", !!e.target.closest("a,button,[data-cursor],label,tr.numeric")));
  if (!coarse) $$(".magnetic").forEach(el => {
    el.addEventListener("pointermove", e => {
      if (state.reduced) return;
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - r.left - r.width / 2) * .3,
        y: (e.clientY - r.top - r.height / 2) * .35,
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
  function intro() {
    document.body.classList.add("ready");
    if (state.reduced) return;
    gsap.fromTo(".cmp-title span", {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".cmp-head .eyebrow", ".cmp-lede", ".slot", ".cmp-tools", ".stage-legend", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from("#tbody tr", {
      opacity: 0,
      x: 16,
      stagger: .03,
      duration: CONFIG.dur.m,
      scrollTrigger: {
        trigger: "#cmpTable",
        start: "top 85%"
      }
    });
  }
  (async () => {
    try {
      const gl = await Promise.race([ initGL(), new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 15e3)) ]);
      gsap.ticker.add(gl.frame);
    } catch (e) {
      console.warn("WebGL unavailable → table only", e);
      document.documentElement.classList.add("no-webgl");
    }
    render();
    await Promise.race([ document.fonts.ready, new Promise(r => setTimeout(r, 2e3)) ]);
    intro();
    ScrollTrigger.refresh();
  })();
})();