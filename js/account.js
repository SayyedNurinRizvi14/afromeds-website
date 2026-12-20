(() => {
  const CONFIG = {
    ease: "0.22,1,0.36,1",
    dur: {
      s: .6,
      m: .9,
      l: 1.4
    },
    quoteEndpoint: "",
    accountEndpoint: "",
    demo: true,
    contact: window.AFRO_CONTACT,
    tiers: {
      high: {
        pts: 9e3,
        dust: 1800,
        bloom: true
      },
      medium: {
        pts: 6e3,
        dust: 1200,
        bloom: true
      },
      low: {
        pts: 5e3,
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
  const TAU = Math.PI * 2;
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
    tab: 0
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
      return JSON.parse(sessionStorage.getItem(k) || localStorage.getItem(k) || "null");
    } catch {
      return null;
    }
  };
  const prof = Object.assign({}, read("afro-signup") || {}, read("afro-profile") || {});
  const sess = read("afro-session") || {};
  if (!prof.phone && sess.phone) prof.phone = sess.phone;
  const first = (prof.name || "").replace(/^(dr|mr|mrs|ms|prof)\.?\s+/i, "").split(/\s+/)[0];
  const welcome = new URLSearchParams(location.search).has("welcome");
  $("#acHi").textContent = welcome ? "Welcome," : "Welcome back,";
  $("#acName").textContent = first ? first + "." : welcome ? "aboard." : "back.";
  if (!first) $("#acHi").textContent = "Welcome";
  if (prof.facility) $("#acFacility").textContent = prof.facility;
  if (welcome) $("#acLede").textContent = "Your account is ready. Ask for a quote and it will be saved here with the reply.";
  $("#acDemo").hidden = !CONFIG.demo;
  const P = id => DATA && DATA.products.find(p => p.id === id) || DATA && DATA.products[0];
  const coldFirst = DATA ? (DATA.products.find(p => p.cat === "cold") || DATA.products[3]).id : "";
  const day = n => {
    const d = new Date;
    d.setDate(d.getDate() - n);
    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };
  const QUOTES = !CONFIG.demo || !DATA ? [] : [ {
    no: "QT-2611-0142",
    p: P("lt-cwc101"),
    qty: 1,
    power: "230 V · 50 Hz",
    st: "quoted",
    when: day(1),
    note: "Quotation ready · valid 30 days"
  }, {
    no: "QT-2611-0139",
    p: P("lt-bi101"),
    qty: 2,
    power: "230 V · 50 Hz",
    st: "waiting",
    when: day(2),
    note: "We reply within one working day"
  }, {
    no: "QT-2610-0118",
    p: P("lt-hc101"),
    qty: 1,
    power: "230 V · 50 Hz",
    st: "ordered",
    when: day(12),
    note: "Ordered as OD-2610-0087"
  }, {
    no: "QT-2610-0104",
    p: P(coldFirst),
    qty: 1,
    power: "230 V · 50 Hz",
    st: "quoted",
    when: day(16),
    note: "Quotation ready · valid 30 days"
  } ];
  const ORDERS = !CONFIG.demo || !DATA ? [] : [ {
    no: "OD-2610-0087",
    p: P("lt-hc101"),
    qty: 1,
    now: 2,
    steps: [ [ "Confirmed", day(11) ], [ "Dispatched", day(6) ], [ "Delivery", "Out for delivery" ], [ "Installation", "Engineer booked on arrival" ], [ "Training", "After installation" ] ]
  } ];
  const ST = {
    quoted: "Quoted",
    waiting: "Awaiting reply",
    ordered: "Ordered"
  };
  const waQ = q => `https://wa.me/${AC.whatsapp}?text=${encodeURIComponent(`Hello Afromeds, about quotation ${q.no}: ${q.p.name} (${q.p.model}) × ${q.qty}.`)}`;
  const qRow = q => `<article class="ac-q" data-st="${q.st}">\n  <div class="ac-q-ph"><img src="${esc(q.p.thumb)}" alt="" loading="lazy"></div>\n  <div class="ac-q-tx"><span class="mono">${q.no} · ${q.when}</span><b>${esc(q.p.name)}</b><small>${esc(q.p.model)} · Qty ${q.qty} · ${q.power} · ${q.note}</small></div>\n  <div class="ac-q-end"><span class="ac-pill ${q.st}">${ST[q.st]}</span>${q.st === "quoted" ? `<a class="btn btn-light btn-sm" href="${waQ(q)}" target="_blank" rel="noopener" data-cursor>Order on WhatsApp</a>` : q.st === "waiting" ? `<a class="btn btn-ghost btn-sm" href="${waQ(q)}" target="_blank" rel="noopener" data-cursor>Ask on WhatsApp</a>` : `<a class="btn btn-ghost btn-sm" href="orderdetails.html?id=OD-2610-0087" data-cursor>Track order</a>`}</div>\n</article>`;
  const empty = t => `<p class="ac-empty">${t}</p>`;
  const track = o => `<ol class="ac-track" style="--p:${o.now / 4}">${o.steps.map(([s, d], i) => `<li class="${i < o.now ? "done" : i === o.now ? "now" : ""}"><i></i>${s}<small>${esc(d)}</small></li>`).join("")}</ol>`;
  const orderCard = o => `<article class="ac-order"><div class="ac-order-top"><div><span class="mono">${o.no} · Qty ${o.qty}</span><b>${esc(o.p.name)} · ${esc(o.p.model)}</b></div><span class="ac-pill ordered">${o.steps[o.now][0]}</span></div>${track(o)}\n  <div class="ac-order-act"><a class="btn btn-light btn-sm" href="orderdetails.html?id=${o.no}" data-cursor>Order details</a><a class="btn btn-ghost btn-sm" href="https://wa.me/${AC.whatsapp}?text=${encodeURIComponent("Hello Afromeds, about order " + o.no + ".")}" target="_blank" rel="noopener" data-cursor>Ask about this order</a></div></article>`;
  $("#ovQuotes").innerHTML = QUOTES.length ? QUOTES.slice(0, 2).map(qRow).join("") : empty("No quotations yet. Ask for one from any product page and it appears here.");
  $("#ovOrder").innerHTML = ORDERS.length ? `<div class="ac-order-top"><div><span class="mono">${ORDERS[0].no}</span><b>${esc(ORDERS[0].p.name)}</b></div></div>${track(ORDERS[0])}` : empty("No orders yet.");
  const drawQ = f => {
    const l = QUOTES.filter(q => f === "all" || q.st === f);
    $("#qList").innerHTML = l.length ? l.map(qRow).join("") : empty("Nothing here yet.");
  };
  drawQ("all");
  $$(".ac-filter button").forEach(b => b.addEventListener("click", () => {
    $$(".ac-filter button").forEach(x => x.classList.toggle("on", x === b));
    drawQ(b.dataset.f);
    gsap.from("#qList .ac-q", {
      y: 16,
      opacity: 0,
      stagger: .05,
      duration: .6
    });
  }));
  $("#oList").innerHTML = ORDERS.length ? ORDERS.map(orderCard).join("") : empty("No orders yet. When you order from a quotation, you can follow it here.");
  const DOCS = [ ...new Map(QUOTES.map(q => [ q.p.id, q.p ])).values() ].map(p => ({
    k: "ds",
    t: "Datasheet",
    n: `${p.name}`,
    s: `${p.model} · catalogue book`,
    href: `singlecatalog.html?p=${p.id}`
  })).concat(ORDERS.length ? [ {
    k: "wc",
    t: "Warranty",
    n: `Warranty card · ${ORDERS[0].p.model}`,
    s: "Issued at installation",
    href: `orderdetails.html?id=${ORDERS[0].no}`
  }, {
    k: "iv",
    t: "Invoice",
    n: `Invoice · ${ORDERS[0].no}`,
    s: "Tax invoice, PDF",
    href: `orderdetails.html?id=${ORDERS[0].no}`
  } ] : []);
  $("#dList").innerHTML = DOCS.length ? DOCS.map(d => `<a class="ac-doc" href="${d.href}" data-cursor><span class="ac-doc-ic ${d.k}">${d.k === "ds" ? "PDF" : d.k === "wc" ? "WAR" : "INV"}</span><b>${esc(d.n)}</b><span>${esc(d.s)}</span></a>`).join("") : empty("Datasheets for the instruments you ask about appear here.");
  const stats = [ [ QUOTES.filter(q => q.st !== "ordered").length, "Open quotations" ], [ ORDERS.length, "Order in progress" ], [ DOCS.length, "Documents" ], [ new Set(QUOTES.map(q => q.p.cat)).size, "Ranges you buy" ] ];
  $("#acStats").innerHTML = stats.map(([n, l]) => `<li class="ac-stat"><b data-n="${n}">0</b><span>${l}</span></li>`).join("");
  $("#n-quotes").textContent = QUOTES.length || "";
  $("#n-orders").textContent = ORDERS.length || "";
  $("#n-docs").textContent = DOCS.length || "";
  const tabs = $$(".ac-tab"), ink = $(".ac-ink"), NAMES = [ "Overview", "Quotations", "Orders", "Documents", "Profile" ];
  const moveInk = () => {
    const t = tabs[state.tab];
    ink.style.width = t.offsetWidth + "px";
    ink.style.transform = `translateX(${t.offsetLeft}px)`;
  };
  function setTab(i, focus) {
    if (i === state.tab && !focus) return;
    state.tab = i;
    tabs.forEach((t, k) => {
      const on = k === i;
      t.classList.toggle("on", on);
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
    moveInk();
    tabs[i].scrollIntoView({
      block: "nearest",
      inline: "nearest"
    });
    $("#acHolo").textContent = NAMES[i];
    GL && GL.morph(i);
    const p = $("#" + tabs[i].getAttribute("aria-controls"));
    if (!state.reduced) gsap.from(p.children, {
      y: 24,
      opacity: 0,
      stagger: .06,
      duration: .7
    });
    const top = $("#acBar").getBoundingClientRect().top + scrollY - 84;
    if (scrollY > top + 10) lenis ? lenis.scrollTo(top, {
      duration: .9
    }) : scrollTo({
      top: top,
      behavior: "smooth"
    });
    try {
      history.replaceState(null, "", "#" + tabs[i].dataset.tab);
    } catch {}
    if (focus) tabs[i].focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => setTab(i));
    t.addEventListener("keydown", e => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      setTab((i + d + tabs.length) % tabs.length, true);
    });
  });
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-go]");
    if (!a) return;
    e.preventDefault();
    setTab([ "overview", "quotes", "orders", "docs", "profile" ].indexOf(a.dataset.go));
  });
  addEventListener("resize", moveInk);
  {
    const h = location.hash.slice(1), k = [ "overview", "quotes", "orders", "docs", "profile" ].indexOf(h);
    if (k > 0) {
      state.tab = -1;
      setTab(k);
    }
  }
  const pf = $("#pfForm"), PF = [ "name", "facility", "phone", "email", "city", "voltage", "address" ];
  PF.forEach(k => {
    const el = pf.elements[k];
    if (el && prof[k]) el.value = prof[k];
  });
  if (prof.phone) pf.elements.phone.value = prof.phone.replace(/^\+91(\d{5})(\d{5})$/, "+91 $1 $2");
  pf.addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(pf));
    const n = $("#pfNote");
    if (!d.name.trim()) {
      n.textContent = "Add your name.";
      n.className = "form-note mono si-note err";
      pf.elements.name.focus();
      return;
    }
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) {
      n.textContent = "Check the email address.";
      n.className = "form-note mono si-note err";
      pf.elements.email.focus();
      return;
    }
    delete d.phone;
    try {
      localStorage.setItem("afro-profile", JSON.stringify(Object.assign({}, prof, d)));
    } catch {}
    n.textContent = "Saved.";
    n.className = "form-note mono si-note ok";
    if (d.name) {
      const f = d.name.replace(/^(dr|mr|mrs|ms|prof)\.?\s+/i, "").split(/\s+/)[0];
      $("#acName").textContent = f + ".";
    }
    GL && GL.pulse();
  });
  $("#acOut").addEventListener("click", () => {
    [ "afro-session", "afro-signin", "afro-signup" ].forEach(k => {
      try {
        sessionStorage.removeItem(k);
      } catch {}
    });
    $("#siFlash").classList.add("on");
    setTimeout(() => {
      location.href = "signin.html";
    }, 500);
  });
  const dlg = $("#quote");
  function openQuote(product) {
    $("#q-msg").value = product ? `Quote for: ${product}\n` : "";
    $("#formNote").textContent = "";
    if (prof.name) $("#q-name").value = prof.name;
    if (prof.facility) $("#q-facility").value = prof.facility;
    if (prof.email) $("#q-email").value = prof.email;
    if (prof.phone) $("#q-phone").value = prof.phone;
    lenis && lenis.stop();
    dlg.showModal();
    $("#q-msg").focus();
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
    a.href = `https://wa.me/${AC.whatsapp}?text=${encodeURIComponent("Hello Afromeds, this is " + (prof.name || "a customer") + (prof.facility ? " from " + prof.facility : "") + ".")}`;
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
    const N = tier.pts;
    const out = () => new Float32Array(N * 3);
    const put = (a, i, x, y, z) => {
      a[i * 3] = x;
      a[i * 3 + 1] = y;
      a[i * 3 + 2] = z;
    };
    const rect = (a, i, cx, cy, cz, w, h, rx = 0, ry = 0, edge = .35) => {
      let u = R() - .5, v = R() - .5;
      if (R() < edge) {
        if (R() < .5) u = Math.sign(u) * .5; else v = Math.sign(v) * .5;
      }
      let x = u * w, y = v * h, z = 0;
      const cy1 = Math.cos(rx), sy1 = Math.sin(rx);
      [y, z] = [ y * cy1 - z * sy1, y * sy1 + z * cy1 ];
      const c2 = Math.cos(ry), s2 = Math.sin(ry);
      [x, z] = [ x * c2 + z * s2, -x * s2 + z * c2 ];
      put(a, i, cx + x, cy + y, cz + z);
    };
    const centrifuge = () => {
      const a = out();
      for (let i = 0; i < N; i++) {
        const r = R(), t = R() * TAU;
        if (r < .4) {
          const y = (R() - .5) * 1.3, ed = R() < .25;
          put(a, i, Math.cos(t) * 1.35, ed ? R() < .5 ? -.65 : .65 : y, Math.sin(t) * 1.35);
        } else if (r < .68) {
          const ph = R() * Math.PI / 2, rr = 1.25 * Math.cos(ph);
          put(a, i, Math.cos(t) * rr, .7 + Math.sin(ph) * .5, Math.sin(t) * rr);
        } else if (r < .8) {
          const rr = Math.sqrt(R()) * 1.35;
          put(a, i, Math.cos(t) * rr, .66, Math.sin(t) * rr * (R() < .3 ? 1 : 1));
        } else if (r < .93) rect(a, i, 0, -.15, 1.38, 1.1, .5, 0, 0, .5); else {
          const k = R() * 6 | 0, aa = k / 6 * TAU;
          put(a, i, Math.cos(aa) * .7 + (R() - .5) * .15, .95 + R() * .05, Math.sin(aa) * .7 + (R() - .5) * .15);
        }
      }
      return a;
    };
    const sheets = () => {
      const a = out();
      for (let i = 0; i < N; i++) {
        const k = R() * 3 | 0, cx = (k - 1) * .35, cy = (k - 1) * -.18, cz = (k - 1) * .4, ry = (k - 1) * -.18;
        if (R() < .45) {
          const line = R() * 9 | 0;
          const w = line === 0 ? .9 : 1.2 - line % 3 * .2;
          let u = (R() - .5) * w - (1.4 - w) / 2, v = .8 - line * .18;
          put(a, i, cx + u * Math.cos(ry), cy + v, cz - u * Math.sin(ry));
        } else rect(a, i, cx, cy, cz, 1.6, 2.1, 0, ry, .45);
      }
      return a;
    };
    const crate = () => {
      const a = out();
      for (let i = 0; i < N; i++) {
        const r = R();
        if (r < .72) {
          const f = R() * 6 | 0, u = R() - .5, v = R() - .5, ed = R() < .4, s = 1.5, uu = ed && R() < .5 ? Math.sign(u) * .5 : u, vv = ed ? Math.sign(v) * .5 : v;
          const p = [ [ uu, vv, .5 ], [ uu, vv, -.5 ], [ .5, uu, vv ], [ -.5, uu, vv ], [ uu, .5, vv ], [ uu, -.5, vv ] ][f];
          put(a, i, p[0] * s, p[1] * s - .1, p[2] * s);
        } else if (r < .82) {
          const u = R() - .5;
          put(a, i, 0, .65, u * 1.5);
        } else {
          const t = R(), x = -2.6 + t * 2.1, y = -.85 + Math.sin(t * Math.PI) * .6;
          put(a, i, x, y + (R() - .5) * .04, .9 - t * .9);
        }
      }
      return a;
    };
    const folder = () => {
      const a = out();
      for (let i = 0; i < N; i++) {
        const r = R();
        if (r < .35) rect(a, i, 0, 0, -.15, 2.2, 1.6, 0, 0, .4); else if (r < .45) rect(a, i, -.65, .9, -.15, .8, .25, 0, 0, .5); else if (r < .8) rect(a, i, 0, -.12, .25, 2.2, 1.36, -.32, 0, .4); else {
          const k = R() * 2 | 0;
          rect(a, i, -.1 + k * .2, .25 + k * .08, .02 + k * .06, 1.8, 1.3, 0, 0, .5);
        }
      }
      return a;
    };
    const badge = () => {
      const a = out();
      for (let i = 0; i < N; i++) {
        const r = R(), t = R() * TAU;
        if (r < .4) rect(a, i, 0, 0, 0, 1.9, 2.5, 0, 0, .45); else if (r < .58) put(a, i, Math.cos(t) * .5, .45 + Math.sin(t) * .5, .02); else if (r < .7) {
          const rr = Math.sqrt(R()) * .22;
          put(a, i, Math.cos(t) * rr, .58 + Math.sin(t) * rr, .03);
        } else if (r < .8) {
          const u = R() - .5;
          put(a, i, u * .7, .2 - Math.abs(u) * .25 + R() * .05, .03);
        } else if (r < .95) {
          const l = R() * 3 | 0;
          put(a, i, (R() - .5) * (1.2 - l * .3), -.45 - l * .22, .03);
        } else {
          put(a, i, (R() - .5) * .5, 1.38 + R() * .1, 0);
        }
      }
      return a;
    };
    const SHAPES = [ centrifuge(), sheets(), crate(), folder(), badge() ];
    const ar = new Float32Array(N);
    for (let i = 0; i < N; i++) ar[i] = R();
    const hg = new THREE.BufferGeometry;
    hg.setAttribute("position", new THREE.BufferAttribute(SHAPES[0].slice(), 3));
    hg.setAttribute("aB", new THREE.BufferAttribute(SHAPES[0].slice(), 3));
    hg.setAttribute("aR", new THREE.BufferAttribute(ar, 1));
    const hU = {
      uTime: uTime,
      uPR: uPR,
      uFade: uFade,
      uMix: {
        value: 1
      },
      uScan: {
        value: 0
      },
      uPulse: {
        value: 0
      }
    };
    const holo = new THREE.Points(hg, new THREE.ShaderMaterial({
      uniforms: hU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uPR, uMix, uScan, uPulse; attribute vec3 aB; attribute float aR; varying float vR, vS, vY;\n      void main(){ float k = clamp((uMix - aR * .35) / .65, 0., 1.); k = k * k * (3. - 2. * k); float mid = sin(k * 3.14159);\n        vec3 p = mix(position, aB, k); p += vec3(sin(aR * 91. + uTime), cos(aR * 57. + uTime * 1.3), sin(aR * 23. + uTime * .7)) * mid * .9;\n        p.x += sin(p.y * 20. + uTime * 9.) * .012 * step(.97, fract(uTime * .37 + aR * .1));        // a flicker now and then\n        vY = p.y; vR = aR; vS = smoothstep(.12, 0., abs(p.y - uScan));\n        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = (2.6 + aR * 2.2 + vS * 3. + uPulse * 2.) * uPR * (10. / -mv.z); }`,
      fragmentShader: `uniform float uFade, uTime, uPulse; varying float vR, vS, vY; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; float s = smoothstep(.5, 0., d);\n      float t = clamp(vY * .3 + .5, 0., 1.); vec3 c = mix(vec3(.25,.7,1.), vec3(.66,.5,1.), t); c = mix(c, vec3(1.,.45,.55), smoothstep(.75, 1., vR) * .5);\n      float lines = .75 + .25 * sin(vY * 60. - uTime * 4.);\n      vec3 col = c * s * (1.25 * lines + vS * 2. + uPulse * 1.5); gl_FragColor = vec4(col * uFade, s * uFade); }`
    }));
    holo.frustumCulled = false;
    holo.position.y = .95;
    holo.scale.setScalar(1.12);
    world.add(holo);
    const metalV = `varying vec3 vWN, vWP, vLP; void main(){ vLP = position; vec4 w = modelMatrix * vec4(position, 1.); vWP = w.xyz; vWN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
    const metalF = `uniform float uFade, uTime; varying vec3 vWN, vWP, vLP; void main(){ vec3 n = normalize(vWN), v = normalize(cameraPosition - vWP), L = normalize(vec3(.5, 1.5, 1.2));\n    float dif = max(dot(n, L), 0.), nh = max(dot(n, normalize(L + v)), 0.), fr = pow(1. - max(dot(n, v), 0.), 3.);\n    float g = .8 + .2 * fract(sin(floor(length(vLP.xz) * 80.) * 91.7) * 43758.5); float tick = smoothstep(.6, .9, n.y) * smoothstep(.46, .49, abs(fract(atan(vLP.z, vLP.x) / 6.28318 * 72.) - .5));\n    vec3 acc = mix(vec3(.12,.56,.88), vec3(.49,.31,.84), .5 + .5 * sin(atan(vLP.z, vLP.x) + uTime * .3));\n    vec3 col = vec3(.05,.055,.072) * g * (.3 + dif) + vec3(.86,.9,1.) * (pow(nh, 60.) * 1.5 + pow(nh, 8.) * .08) + acc * (fr * .8 + tick * .4);\n    gl_FragColor = vec4(col * uFade, uFade); }`;
    const mm = new THREE.ShaderMaterial({
      uniforms: {
        uFade: uFade,
        uTime: uTime
      },
      vertexShader: metalV,
      fragmentShader: metalF,
      transparent: true
    });
    const base = new THREE.Group;
    base.position.y = -1.35;
    world.add(base);
    {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.1, .36, 96), mm);
      m.position.y = -.2;
      base.add(m);
    }
    {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.5, .2, 96), mm);
      m.position.y = .07;
      base.add(m);
    }
    const lensM = new THREE.ShaderMaterial({
      uniforms: {
        uFade: uFade,
        uTime: uTime,
        uPulse: hU.uPulse
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform float uFade, uTime, uPulse; varying vec2 vUv; void main(){ float d = length(vUv - .5) * 2.; float ring = smoothstep(.06, 0., abs(d - .85)) + smoothstep(.04, 0., abs(d - .55)) * .6;\n      float core = smoothstep(.6, 0., d) * (.5 + .2 * sin(uTime * 3.)); vec3 c = mix(vec3(.3,.75,1.), vec3(.66,.5,1.), d) * (ring * 1.4 + core * .9 + uPulse);\n      gl_FragColor = vec4(c * uFade, (ring + core) * uFade); }`
    });
    const lens = new THREE.Mesh(new THREE.CircleGeometry(1.25, 64), lensM);
    lens.rotation.x = -Math.PI / 2;
    lens.position.y = .18;
    base.add(lens);
    const coneM = new THREE.ShaderMaterial({
      uniforms: {
        uFade: uFade,
        uTime: uTime,
        uPulse: hU.uPulse
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform float uFade, uTime, uPulse; varying vec2 vUv; void main(){ float up = vUv.y; float a = pow(1. - up, 1.6) * .22 * (.8 + .2 * sin(vUv.x * 60. + uTime * 2.)) * (1. + uPulse);\n      vec3 c = mix(vec3(.3,.7,1.), vec3(.6,.45,1.), up); gl_FragColor = vec4(c * a * uFade, a * uFade); }`
    });
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 1.2, 4, 64, 1, true), coneM);
    cone.position.y = 2.2;
    base.add(cone);
    const scanM = new THREE.MeshBasicMaterial({
      color: 10275327,
      transparent: true,
      opacity: .55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const scan = new THREE.Mesh(new THREE.RingGeometry(1, 1.04, 96), scanM);
    scan.rotation.x = -Math.PI / 2;
    world.add(scan);
    const poolM = new THREE.ShaderMaterial({
      uniforms: {
        uFade: uFade,
        uTime: uTime
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform float uFade, uTime; varying vec2 vUv; void main(){ float g = smoothstep(.5, 0., length(vUv - .5)); g *= g; vec3 c = mix(vec3(.12,.56,.88), vec3(.49,.31,.84), .5 + .5 * sin(uTime * .3)); gl_FragColor = vec4(c * g * .7 * uFade, g * uFade); }`
    });
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), poolM);
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = -.6;
    base.add(pool);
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
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .9, .6, .1));
      if (OutputPass) composer.addPass(new OutputPass);
    }
    const halfH = () => Math.tan(camera.fov * Math.PI / 360) * CAMZ, halfW = () => halfH() * camera.aspect;
    const place = () => {
      const H = innerHeight, Wd = innerWidth, r = $("#acStage").getBoundingClientRect(), upp = 2 * halfH() / H;
      const s = clamp(Math.min(r.width / 5.4, r.height / 6.4) * upp, .2, 1.3);
      return {
        x: ((r.left + r.width / 2) / Wd * 2 - 1) * halfW(),
        y: (1 - (r.top + r.height * .52) / H * 2) * halfH(),
        s: s
      };
    };
    let cur = null, shape = 0;
    const api = {
      morph(i) {
        if (i === shape) return;
        const pos = hg.attributes.position, b = hg.attributes.aB;
        pos.array.set(b.array);
        b.array.set(SHAPES[i]);
        pos.needsUpdate = b.needsUpdate = true;
        shape = i;
        gsap.fromTo(hU.uMix, {
          value: 0
        }, {
          value: 1,
          duration: state.reduced ? .01 : 1.5,
          ease: "power2.inOut"
        });
        api.pulse();
      },
      pulse() {
        gsap.fromTo(hU.uPulse, {
          value: .8
        }, {
          value: 0,
          duration: 1.2,
          ease: "power2.out"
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
      const mx = coarse ? Math.sin(t * .3) * .3 : state.mouse.nx, my = coarse ? Math.cos(t * .23) * .2 : state.mouse.ny;
      world.rotation.x = .16 + my * .05;
      holo.rotation.y = (state.reduced ? 0 : t * .35) + mx * .4;
      const sy = -.4 + t * .45 % 1 * 3.2;
      scan.position.y = sy;
      hU.uScan.value = sy - holo.position.y;
      const w = 1.5 + Math.sin(clamp((sy + .4) / 3.2) * Math.PI) * .2;
      scan.scale.setScalar(w);
      scanM.opacity = .5 * Math.sin(clamp((sy + .4) / 3.2) * Math.PI);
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
    moveInk();
    $$(".ac-stat b").forEach(b => {
      const n = +b.dataset.n;
      if (state.reduced || STILL) {
        b.textContent = n;
        return;
      }
      const o = {
        v: 0
      };
      gsap.to(o, {
        v: n,
        duration: 1.6,
        delay: .8,
        ease: "power2.out",
        onUpdate: () => b.textContent = Math.round(o.v)
      });
    });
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
    gsap.from([ ".si-eyebrow", ".si-lede", ".ac-demo", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
    gsap.from(".ac-stat", {
      y: 30,
      opacity: 0,
      stagger: .08,
      duration: 1.1,
      delay: .7
    });
    gsap.from([ ".ac-tabs-bar", "#p-overview > *" ], {
      y: 40,
      opacity: 0,
      stagger: .08,
      duration: 1.2,
      delay: .9
    });
  }
  (async () => {
    try {
      GL = initGL();
      gsap.ticker.add(GL.frame);
      if (state.tab > 0) GL.morph(state.tab);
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