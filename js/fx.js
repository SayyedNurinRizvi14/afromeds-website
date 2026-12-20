(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [ ...r.querySelectorAll(s) ];
  const root = document.documentElement, body = document.body;
  const STILL = new URLSearchParams(location.search).has("still");
  let reduced = matchMedia("(prefers-reduced-motion: reduce)").matches || STILL;
  try {
    if (localStorage.getItem("afro-rm") === "1") reduced = true;
  } catch {}
  const coarse = matchMedia("(pointer: coarse)").matches, fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const G = window.gsap;
  const isHome = !!document.getElementById("preloader");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const store = {
    get: k => {
      try {
        return localStorage.getItem(k);
      } catch {
        return null;
      }
    },
    set: (k, v) => {
      try {
        localStorage.setItem(k, v);
      } catch {}
    }
  };
  try {
    history.scrollRestoration = "manual";
  } catch {}
  const toTop = () => {
    if (!location.hash) window.scrollTo(0, 0);
  };
  toTop();
  addEventListener("load", () => {
    toTop();
    setTimeout(toTop, 60);
  });
  addEventListener("pageshow", e => {
    if (e.persisted) toTop();
  });
  const canScroll = el => {
    const s = getComputedStyle(el);
    return /(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 8;
  };
  const markScroll = e => {
    for (let el = e.target; el && el.nodeType === 1 && el !== body; el = el.parentElement) {
      if (el.hasAttribute("data-lenis-prevent")) return;
      if (el.tagName === "DIALOG" || canScroll(el)) {
        el.setAttribute("data-lenis-prevent", "");
        return;
      }
    }
  };
  addEventListener("wheel", markScroll, {
    capture: true,
    passive: true
  });
  addEventListener("touchstart", markScroll, {
    capture: true,
    passive: true
  });
  $$("dialog").forEach(d => d.setAttribute("data-lenis-prevent", ""));
  const S = {
    vel: 0,
    lastY: scrollY,
    amp: 0,
    ca: 0
  };
  window.AFRO_FX = S;
  const loops = [];
  const curtain = $(".curtain");
  let released = !root.classList.contains("fx-hold");
  const onRelease = [];
  const release = () => {
    if (released) return;
    released = true;
    root.classList.remove("fx-hold");
    onRelease.splice(0).forEach(f => f());
  };
  if (curtain && !isHome && !released && !reduced) {
    let seen = false;
    try {
      seen = sessionStorage.getItem("afro-seen") === "1";
      sessionStorage.setItem("afro-seen", "1");
    } catch {}
    const HOLD = seen ? .6 : 1.3;
    const logo = $(".nav-logo img");
    const box = document.createElement("div");
    box.className = "fx-pl";
    box.setAttribute("aria-hidden", "true");
    box.innerHTML = `<div class="fx-pl-logo"><img alt="" src="${logo ? logo.currentSrc || logo.src : ""}"></div><div class="fx-pl-meta"><em class="mono">Calibrating instruments</em><em class="mono fx-pl-n">000</em></div><div class="fx-pl-line"><i></i></div>`;
    curtain.after(box);
    const n = $(".fx-pl-n", box), line = $(".fx-pl-line i", box), logoBox = $(".fx-pl-logo", box);
    if (G) {
      const now = G.globalTimeline.time();
      G.globalTimeline.getChildren(false, true, true).forEach(t => {
        if (!t.scrollTrigger && t.progress() === 0 && !t.paused() && t.startTime() >= now - .2) t.startTime(t.startTime() + HOLD + .15);
      });
    }
    const imgs = $$("img").filter(i => i.loading !== "lazy" && !i.closest("dialog,.footer")), t0 = performance.now();
    (function tick() {
      const tt = (performance.now() - t0) / 1e3, loaded = !imgs.length || tt > HOLD + 1.2 ? 1 : imgs.filter(i => i.complete).length / imgs.length;
      const p = clamp(Math.min(tt / HOLD, .4 + .6 * loaded) * (body.classList.contains("ready") ? 1 : .92));
      n.textContent = String(Math.round(p * 100)).padStart(3, "0");
      line.style.transform = `scaleX(${p.toFixed(3)})`;
      logoBox.style.clipPath = `inset(0 ${(100 - p * 100).toFixed(1)}% 0 0)`;
      if (p >= 1 && tt >= HOLD) {
        box.classList.add("out");
        setTimeout(release, 220);
        setTimeout(() => box.remove(), 1600);
        return;
      }
      if (tt > 6) {
        release();
        box.remove();
        return;
      }
      requestAnimationFrame(tick);
    })();
  } else release();
  const whenOpen = f => released ? f() : onRelease.push(f);
  const tr = document.createElement("div");
  tr.className = "fx-tr";
  tr.setAttribute("aria-hidden", "true");
  tr.innerHTML = '<div class="fx-tr-disc"></div><div class="fx-tr-rings"><i></i><i></i><i></i></div>';
  body.appendChild(tr);
  const disc = $(".fx-tr-disc", tr), rings = $(".fx-tr-rings", tr);
  let leaving = false;
  document.addEventListener("click", e => {
    if (reduced || !G || leaving || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    const href = a.getAttribute("href");
    if (!href || href[0] === "#" || /^(mailto|tel|https?|javascript):/i.test(href) || !/\.html(\?|#|$)/.test(href)) return;
    const here = location.pathname.split("/").pop(), there = href.split(/[?#]/)[0];
    if (there === here && href.includes("#") && !href.includes("?")) return;
    e.preventDefault();
    leaving = true;
    snd.whoosh();
    const r = a.getBoundingClientRect(), x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2;
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 40;
    rings.style.left = x + "px";
    rings.style.top = y + "px";
    tr.classList.add("go");
    G.fromTo(disc, {
      clipPath: `circle(0px at ${x}px ${y}px)`
    }, {
      clipPath: `circle(${R}px at ${x}px ${y}px)`,
      duration: .7,
      ease: "expo.in"
    });
    setTimeout(() => {
      location.href = a.href;
    }, 380);
    const back = () => {
      if (!leaving) return;
      leaving = false;
      G.to(disc, {
        clipPath: `circle(0px at ${x}px ${y}px)`,
        duration: .5,
        ease: "expo.out",
        onComplete: () => tr.classList.remove("go")
      });
    };
    setTimeout(() => {
      if (document.visibilityState === "visible") back();
    }, 2600);
  });
  addEventListener("pageshow", e => {
    if (e.persisted) {
      leaving = false;
      tr.classList.remove("go");
      G && G.set(disc, {
        clipPath: "circle(0px at 50% 50%)"
      });
    }
  });
  addEventListener("keydown", e => {
    if (e.key === "Escape" && leaving) {
      leaving = false;
      G.set(disc, {
        clipPath: "circle(0px at 50% 50%)"
      });
      tr.classList.remove("go");
    }
  });
  {
    const c = document.createElement("canvas");
    c.width = c.height = 160;
    const x = c.getContext("2d"), d = x.createImageData(160, 160);
    for (let i = 0; i < d.data.length; i += 4) {
      const v = Math.random() * 255 | 0;
      d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
      d.data[i + 3] = 255;
    }
    x.putImageData(d, 0, 0);
    const gr = document.createElement("div");
    gr.className = "fx-grain" + (reduced || coarse ? " still" : "");
    gr.setAttribute("aria-hidden", "true");
    gr.style.backgroundImage = `url(${c.toDataURL("image/png")})`;
    const vg = document.createElement("div");
    vg.className = "fx-vig";
    vg.setAttribute("aria-hidden", "true");
    const after = $(".fallback-bg") || $("#gl");
    if (after) after.after(gr, vg); else body.prepend(gr, vg);
  }
  const A3 = window.AFRO3;
  if (A3 && A3.EffectComposer && A3.ShaderPass && !coarse && !reduced) {
    const CineShader = {
      uniforms: {
        tDiffuse: {
          value: null
        },
        uAmt: {
          value: 0
        }
      },
      vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "uniform sampler2D tDiffuse;uniform float uAmt;varying vec2 vUv;void main(){vec2 d=vUv-.5;vec2 o=d*(uAmt+.0016)*(.35+dot(d,d)*3.);vec4 c=texture2D(tDiffuse,vUv);c.r=texture2D(tDiffuse,vUv+o).r;c.b=texture2D(tDiffuse,vUv-o).b;gl_FragColor=c;}"
    };
    const P = A3.EffectComposer.prototype, orig = P.render;
    P.render = function(dt) {
      try {
        if (!this.__fx) {
          this.__fx = new A3.ShaderPass(CineShader);
          this.addPass(this.__fx);
        }
        this.__fx.uniforms.uAmt.value = S.ca;
      } catch {}
      return orig.call(this, dt);
    };
  }
  const bar = document.createElement("div");
  bar.className = "fx-progress";
  bar.setAttribute("aria-hidden", "true");
  bar.innerHTML = "<i></i>";
  body.appendChild(bar);
  const bi = $("i", bar);
  (function frame() {
    const y = scrollY, v = y - S.lastY;
    S.lastY = y;
    S.vel += (v - S.vel) * .2;
    S.ca += (Math.min(.014, Math.abs(S.vel) * 22e-5) - S.ca) * .12;
    const h = root.scrollHeight - innerHeight;
    bi.style.transform = `scaleX(${h > 0 ? clamp(y / h).toFixed(4) : 0})`;
    for (const f of loops) {
      try {
        f();
      } catch {}
    }
    requestAnimationFrame(frame);
  })();
  if (!reduced) {
    const L = document.createElement("div");
    L.className = "fx-light" + (coarse ? " touch" : "");
    L.setAttribute("aria-hidden", "true");
    body.appendChild(L);
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, on = false, hold = 0;
    addEventListener("pointermove", e => {
      if (coarse && e.pointerType === "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!coarse && !on) {
        on = true;
        L.classList.add("on");
      }
    }, {
      passive: true
    });
    if (coarse) {
      addEventListener("pointerdown", e => {
        tx = x = e.clientX;
        ty = y = e.clientY;
        clearTimeout(hold);
        L.classList.add("on");
      }, {
        passive: true
      });
      addEventListener("pointerup", () => {
        clearTimeout(hold);
        hold = setTimeout(() => L.classList.remove("on"), 500);
      }, {
        passive: true
      });
    } else root.addEventListener("pointerleave", () => {
      on = false;
      L.classList.remove("on");
    });
    loops.push(() => {
      x += (tx - x) * .14;
      y += (ty - y) * .14;
      L.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${(1 + S.amp * .6).toFixed(3)})`;
    });
  }
  const SPOT = ".card,.pcard,.cat-tile,.range,.step,.help-card,.featured,.newsletter,.iq,.prod,.lb-book,.mc,.stat,.callout,.ct-figs div,.al-figs div,.f-card,.spec-card,.why-list li,.guide-list details,.tray";
  function mark() {
    if (coarse) return;
    $$(SPOT).forEach(el => {
      if (el.__fx || el.closest("dialog")) return;
      el.__fx = true;
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      const s = document.createElement("i");
      s.className = "fx-sp";
      s.setAttribute("aria-hidden", "true");
      el.appendChild(s);
      el.classList.add("fx-spot");
    });
  }
  document.addEventListener("pointermove", e => {
    const s = e.target.closest && e.target.closest(".fx-spot");
    if (!s) return;
    const r = s.getBoundingClientRect();
    s.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
    s.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
  }, {
    passive: true
  });
  const SKIP = "dialog,.nav,header,.qv,.tray,.fb,.search-ov,[aria-live],.morph-lines,.reveal-lines,.hud,.dp,.curtain,#preloader,.footer,button,a";
  const pinned = el => {
    for (let a = el.parentElement; a && a !== body; a = a.parentElement) {
      const p = getComputedStyle(a).position;
      if (p === "sticky" || p === "fixed") return true;
    }
    return false;
  };
  function split(el) {
    const units = [];
    const wrap = node => {
      const o = document.createElement("span");
      o.className = "fx-w";
      const i = document.createElement("span");
      i.className = "fx-wi";
      i.appendChild(node);
      o.appendChild(i);
      units.push(i);
      return o;
    };
    const walk = parent => {
      [ ...parent.childNodes ].forEach(n => {
        if (n.nodeType === 3) {
          const f = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(p => {
            if (!p) return;
            f.appendChild(/^\s+$/.test(p) ? document.createTextNode(" ") : wrap(document.createTextNode(p)));
          });
          parent.replaceChild(f, n);
        } else if (n.nodeType === 1 && n.tagName !== "BR") {
          const cs = getComputedStyle(n);
          if (cs.display === "block" && !/text/.test(cs.webkitBackgroundClip || cs.backgroundClip || "")) walk(n); else {
            const ph = document.createComment("");
            parent.replaceChild(ph, n);
            parent.replaceChild(wrap(n), ph);
          }
        }
      });
    };
    walk(el);
    el.classList.add("fx-split");
    return units;
  }
  const splitTargets = [];
  let io = null;
  function prepSplit() {
    if (reduced || !G || !window.IntersectionObserver) return;
    io = io || new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const t = splitTargets.find(s => s.el === e.target);
      if (!t) return;
      whenOpen(() => {
        const lines = [];
        let top = null;
        t.units.forEach(u => {
          const y = u.parentElement.offsetTop;
          if (top === null || Math.abs(y - top) > 4) {
            lines.push([]);
            top = y;
          }
          lines[lines.length - 1].push(u);
        });
        lines.forEach((ln, li) => G.to(ln, {
          yPercent: 0,
          rotate: 0,
          duration: 1.15,
          ease: "expo.out",
          stagger: .035,
          delay: .05 + li * .09,
          overwrite: true
        }));
      });
    }), {
      rootMargin: "0px 0px -6% 0px",
      threshold: .1
    });
    $$("main h2, main .display:not(h1)").forEach(el => {
      if (el.__sp || el.closest(SKIP) || pinned(el) || !/[A-Za-z]/.test(el.textContent) || el.querySelector("[style],.char,.word,.line,img,svg,input")) return;
      if (el.getAttribute("style") && !el.__fit || getComputedStyle(el).opacity === "0" || !el.offsetParent) return;
      el.__sp = true;
      const units = split(el);
      if (!units.length) return;
      G.set(units, {
        yPercent: 115,
        rotate: 3
      });
      splitTargets.push({
        el: el,
        units: units
      });
      io.observe(el);
    });
  }
  const para = [];
  function prepParallax() {
    if (reduced) return;
    $$("main img").forEach(img => {
      if (img.__px || img.closest("dialog,.nav,.dp,.qv,.tray,.fb")) return;
      const cs = getComputedStyle(img), p = img.parentElement;
      if (!p) return;
      if (cs.objectFit !== "cover" || cs.position === "fixed") return;
      const ps = getComputedStyle(p);
      if (ps.overflow === "visible" && ps.clipPath === "none") return;
      const r = img.getBoundingClientRect(), q = p.getBoundingClientRect();
      if (r.width < 220 || r.height < q.height * .9) return;
      img.__px = true;
      img.style.scale = "1.12";
      para.push(img);
    });
  }
  loops.push(() => {
    if (!para.length) return;
    const H = innerHeight;
    const rs = para.map(img => img.isConnected ? img.getBoundingClientRect() : null);
    rs.forEach((r, i) => {
      if (!r || r.bottom < -50 || r.top > H + 50) return;
      const p = clamp((r.top + r.height / 2 - H / 2) / (H / 2 + r.height / 2), -1, 1);
      para[i].style.translate = `0 ${(-p * 5).toFixed(2)}%`;
    });
  });
  function prepMagnet() {
    if (!fine || reduced || !G) return;
    $$(".btn, .nav-search, .sw-btn, .fx-snd, .qv-nav button").forEach(b => {
      if (b.__mg || b.classList.contains("magnetic") || b.closest("dialog")) return;
      b.__mg = true;
      const qx = G.quickTo(b, "x", {
        duration: .45,
        ease: "power3"
      }), qy = G.quickTo(b, "y", {
        duration: .45,
        ease: "power3"
      });
      b.addEventListener("pointermove", e => {
        const r = b.getBoundingClientRect();
        qx((e.clientX - r.left - r.width / 2) * .25);
        qy((e.clientY - r.top - r.height / 2) * .35);
      });
      b.addEventListener("pointerleave", () => {
        qx(0);
        qy(0);
      });
    });
  }
  const RIPPABLE = el => el && el.tagName === "IMG" && !el.closest("dialog,.nav,.nav-logo,.footer,.fx-pl,.tray,.footer-logo") && el.naturalWidth > 0 && el.offsetWidth >= 110 && el.offsetHeight >= 80;
  const ripState = {};
  const rip = (() => {
    if (reduced) return null;
    const cv = document.createElement("canvas");
    cv.className = "fx-rip";
    cv.setAttribute("aria-hidden", "true");
    const gl = cv.getContext("webgl", {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false
    });
    if (!gl) return null;
    const sh = (t, s) => {
      const o = gl.createShader(t);
      gl.shaderSource(o, s);
      gl.compileShader(o);
      return o;
    };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}"));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;uniform sampler2D T;uniform vec2 M,R;uniform vec4 B;uniform float t,s,k,b;varying vec2 v;\n    vec4 tx(vec2 q){vec2 u=(q-B.xy)/B.zw;float i=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);return texture2D(T,clamp(u,0.,1.))*i;}\n    void main(){float a=R.x/R.y;vec2 d=v-M;d.x*=a;float r=length(d);vec2 n=r>1e-4?d/r:vec2(0.);n.x/=a;\n      float w=sin(r*34.-t*6.5)*exp(-r*4.5)*(s*.9+b*2.2);vec2 q=v+n*w*.011-(v-M)*.035*s;float c=(.0025+k*.022)*s+b*.01;\n      vec4 g=tx(q);gl_FragColor=vec4(tx(q+n*c).r,g.g,tx(q-n*c).b,g.a);}`));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([ -1, -1, 1, -1, -1, 1, 1, 1 ]), gl.STATIC_DRAW);
    const ap = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(ap);
    gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(pr, n), uM = U("M"), uR = U("R"), uB = U("B"), ut = U("t"), us = U("s"), uk = U("k"), ub = U("b");
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    let img = null, op = "", str = 0, target = 0, burst = 0, mx = .5, my = .5, tmx = .5, tmy = .5, vk = 0, lx = 0, ly = 0, t = 0, box = [ 0, 0, 1, 1 ], lw = 0;
    const pos = (cs, free) => /%$/.test(cs) ? parseFloat(cs) / 100 * free : /px$/.test(cs) ? parseFloat(cs) : free / 2;
    const tf = v => v === "none" ? "" : v;
    function layout() {
      const cs = getComputedStyle(img), W = img.offsetWidth, H = img.offsetHeight;
      const pl = parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth), pt = parseFloat(cs.paddingTop) + parseFloat(cs.borderTopWidth);
      const cw = W - pl - parseFloat(cs.paddingRight) - parseFloat(cs.borderRightWidth), ch = H - pt - parseFloat(cs.paddingBottom) - parseFloat(cs.borderBottomWidth);
      const nw = img.naturalWidth, nh = img.naturalHeight, fit = cs.objectFit;
      let dw = cw, dh = ch;
      if (fit === "contain" || fit === "scale-down") {
        const k = Math.min(cw / nw, ch / nh, fit === "scale-down" ? 1 : 1e9);
        dw = nw * k;
        dh = nh * k;
      } else if (fit === "cover") {
        const k = Math.max(cw / nw, ch / nh);
        dw = nw * k;
        dh = nh * k;
      } else if (fit === "none") {
        dw = nw;
        dh = nh;
      }
      const [px, py] = (op || "50% 50%").split(" ");
      const ox = pos(px, cw - dw), oy = pos(py || "50%", ch - dh);
      const dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = Math.max(1, Math.round(W * dpr));
      cv.height = Math.max(1, Math.round(H * dpr));
      lw = W;
      Object.assign(cv.style, {
        left: "0px",
        top: "0px",
        width: W + "px",
        height: H + "px",
        transform: "",
        translate: "",
        scale: ""
      });
      const c0 = cv.getBoundingClientRect(), opar = img.offsetParent;
      let ox0 = img.offsetLeft, oy0 = img.offsetTop;
      if (opar) {
        const q = opar.getBoundingClientRect();
        ox0 += q.left + opar.clientLeft - c0.left;
        oy0 += q.top + opar.clientTop - c0.top;
      }
      Object.assign(cv.style, {
        left: ox0 + "px",
        top: oy0 + "px",
        borderRadius: cs.borderRadius,
        transform: tf(cs.transform),
        transformOrigin: cs.transformOrigin,
        translate: tf(cs.translate),
        scale: tf(cs.scale),
        filter: tf(cs.filter),
        zIndex: cs.zIndex === "auto" ? "" : cs.zIndex
      });
      box = [ (pl + ox) / W, (pt + oy) / H, dw / W, dh / H ];
      gl.viewport(0, 0, cv.width, cv.height);
    }
    const alt = new Map, IMG = window.__IMG || {};
    const altOf = el => {
      const k = el.getAttribute("src");
      if (!k || !IMG[k]) return null;
      if (!alt.has(k)) {
        const i = new Image;
        i.src = IMG[k];
        alt.set(k, i);
      }
      const i = alt.get(k);
      return i.complete && i.naturalWidth ? i : null;
    };
    let svgMode = false, svgEl = null, dm = null, tb = null, oldFilter = "";
    const svgFilter = () => {
      if (svgEl) return;
      svgEl = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svgEl.setAttribute("aria-hidden", "true");
      svgEl.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
      svgEl.innerHTML = '<filter id="fxRipple" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.011 0.028" numOctaves="1" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>';
      body.appendChild(svgEl);
      dm = svgEl.querySelector("feDisplacementMap");
      tb = svgEl.querySelector("feTurbulence");
    };
    function on(el) {
      if (img === el) {
        target = 1;
        return;
      }
      off(true);
      let ok = true;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, el);
      } catch {
        ok = false;
        const a = altOf(el);
        if (a) {
          try {
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, a);
            ok = true;
          } catch {}
        }
      }
      img = el;
      target = 1;
      str = .001;
      t = 0;
      if (!ok) {
        svgMode = true;
        svgFilter();
        oldFilter = el.style.filter;
        const f = getComputedStyle(el).filter;
        el.style.filter = "url(#fxRipple)" + (f && f !== "none" ? " " + f : "");
        return;
      }
      svgMode = false;
      op = getComputedStyle(el).objectPosition;
      el.after(cv);
      layout();
      el.style.objectPosition = "-99999px -99999px";
    }
    function off(now) {
      if (!img) return;
      if (!now) {
        target = 0;
        return;
      }
      if (svgMode) {
        img.style.filter = oldFilter;
        if (dm) dm.setAttribute("scale", "0");
      } else {
        img.style.objectPosition = "";
        cv.remove();
      }
      img = null;
      str = 0;
      svgMode = false;
    }
    const under = (x, y) => {
      for (const el of document.elementsFromPoint(x, y)) {
        if (el === cv || el === svgEl) continue;
        if (RIPPABLE(el)) return el;
        if (el.tagName === "IMG") return null;
      }
      return null;
    };
    let pend = 0;
    document.addEventListener("pointermove", e => {
      if (pend || e.pointerType !== "mouse") return;
      const x = e.clientX, y = e.clientY;
      pend = requestAnimationFrame(() => {
        pend = 0;
        const el = under(x, y);
        if (el) on(el); else if (img) target = 0;
      });
    }, {
      passive: true
    });
    document.addEventListener("pointermove", e => {
      if (!img || e.pointerType !== "mouse") return;
      const r = (svgMode ? img : cv).getBoundingClientRect();
      tmx = (e.clientX - r.left) / r.width;
      tmy = (e.clientY - r.top) / r.height;
      vk = Math.min(1, vk + Math.hypot(e.clientX - lx, e.clientY - ly) / 260);
      lx = e.clientX;
      ly = e.clientY;
    }, {
      passive: true
    });
    document.addEventListener("pointerdown", e => {
      if (e.pointerType === "mouse") {
        if (img) burst = 1;
        return;
      }
      const el = under(e.clientX, e.clientY);
      if (!el) return;
      on(el);
      const r = el.getBoundingClientRect();
      mx = tmx = (e.clientX - r.left) / r.width;
      my = tmy = (e.clientY - r.top) / r.height;
      burst = 1;
      clearTimeout(ripState.t);
      ripState.t = setTimeout(() => {
        target = 0;
      }, 650);
    }, {
      passive: true
    });
    addEventListener("scroll", () => {
      if (img) target = 0;
    }, {
      passive: true
    });
    loops.push(() => {
      if (!img) return;
      t += 1 / 60;
      str += (target - str) * (target ? .09 : .14);
      burst *= .93;
      vk *= .9;
      mx += (tmx - mx) * .14;
      my += (tmy - my) * .14;
      if (!img.isConnected || !target && str < .02) {
        off(true);
        return;
      }
      if (svgMode) {
        dm.setAttribute("scale", (str * 16 + burst * 26).toFixed(2));
        tb.setAttribute("baseFrequency", `${(.011 + Math.sin(t * 1.3) * .002).toFixed(4)} ${(.028 + Math.cos(t * 1.1) * .004).toFixed(4)}`);
        return;
      }
      if (img.offsetWidth !== lw) layout(); else {
        const cs = getComputedStyle(img);
        cv.style.transform = tf(cs.transform);
        cv.style.translate = tf(cs.translate);
        cv.style.scale = tf(cs.scale);
        cv.style.opacity = cs.opacity;
      }
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uM, mx, my);
      gl.uniform2f(uR, cv.width, cv.height);
      gl.uniform4f(uB, box[0], box[1], box[2], box[3]);
      gl.uniform1f(ut, t);
      gl.uniform1f(us, str);
      gl.uniform1f(uk, vk);
      gl.uniform1f(ub, burst);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    });
    return {
      active: () => img
    };
  })();
  if (fine && !reduced) {
    const c = document.createElement("div");
    c.className = "fx-cur";
    c.setAttribute("aria-hidden", "true");
    c.innerHTML = "<i></i><b></b>";
    body.appendChild(c);
    const lab = $("b", c);
    let x = -100, y = -100, tx = -100, ty = -100, st = "";
    addEventListener("pointermove", e => {
      tx = e.clientX;
      ty = e.clientY;
      c.classList.add("on");
      const el = e.target;
      let s = "";
      if (!el.closest) return;
      if (document.querySelector("dialog[open]") || el.closest("input,textarea,select,[contenteditable]")) s = "hide"; else if (rip && rip.active() && el.closest("a,button,[data-qv],[data-cursor],.card,.pcard,.range,.prod,.mc")) s = "view"; else if (el.tagName === "CANVAS" && /grab/.test(getComputedStyle(el).cursor)) s = "drag"; else if (el.closest("a,button,label,summary,[role=button],[data-qv]")) s = "link";
      if (s !== st) {
        st = s;
        c.dataset.s = s;
        lab.textContent = s === "view" ? "View" : s === "drag" ? "Drag" : "";
      }
    }, {
      passive: true
    });
    root.addEventListener("pointerleave", () => c.classList.remove("on"));
    document.addEventListener("pointerdown", () => c.classList.add("down"));
    document.addEventListener("pointerup", () => c.classList.remove("down"));
    loops.push(() => {
      x += (tx - x) * .2;
      y += (ty - y) * .2;
      c.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      c.style.setProperty("--amp", S.amp.toFixed(3));
    });
  }
  const snd = (() => {
    const AC = window.AudioContext || window.webkitAudioContext;
    const api = {
      whoosh() {},
      tick() {}
    };
    if (!AC) return api;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "fx-snd";
    btn.setAttribute("aria-pressed", "false");
    btn.setAttribute("aria-label", "Ambient sound");
    btn.innerHTML = '<span class="fx-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="fx-snd-l mono">Sound</span>';
    const nav = $(".nav"), cta = nav && $(".nav-cta", nav);
    if (cta) cta.before(btn); else if (nav) nav.appendChild(btn); else {
      btn.classList.add("float");
      body.appendChild(btn);
    }
    const bars = $$(".fx-eq i", btn), lab = $(".fx-snd-l", btn);
    let ctx = null, master, an, data, air, airF, dl, want = store.get("afro-sound") === "1", on = false, nextPing = 0;
    function build() {
      ctx = new AC;
      master = ctx.createGain();
      master.gain.value = 0;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -20;
      comp.ratio.value = 3;
      an = ctx.createAnalyser();
      an.fftSize = 256;
      an.smoothingTimeConstant = .7;
      data = new Uint8Array(an.frequencyBinCount);
      master.connect(comp);
      comp.connect(ctx.destination);
      comp.connect(an);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 900;
      lp.Q.value = .6;
      lp.connect(master);
      const lfo = ctx.createOscillator(), lg = ctx.createGain();
      lfo.frequency.value = .05;
      lg.gain.value = 420;
      lfo.connect(lg);
      lg.connect(lp.frequency);
      lfo.start();
      [ 73.42, 110, 146.83, 220, 277.18, 329.63 ].forEach((f, i) => [ -5, 5 ].forEach((dt, j) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = j ? "triangle" : "sine";
        o.frequency.value = f;
        o.detune.value = dt;
        g.gain.value = (i < 2 ? .06 : .035) * (j ? .6 : 1);
        const tr = ctx.createOscillator(), tg = ctx.createGain();
        tr.frequency.value = .07 + i * .031;
        tg.gain.value = g.gain.value * .5;
        tr.connect(tg);
        tg.connect(g.gain);
        tr.start();
        o.connect(g);
        g.connect(lp);
        o.start();
      }));
      const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), chd = nb.getChannelData(0);
      let b0 = 0;
      for (let i = 0; i < chd.length; i++) {
        b0 = .985 * b0 + .015 * (Math.random() * 2 - 1);
        chd[i] = b0 * 6;
      }
      const ns = ctx.createBufferSource();
      ns.buffer = nb;
      ns.loop = true;
      airF = ctx.createBiquadFilter();
      airF.type = "bandpass";
      airF.frequency.value = 1400;
      airF.Q.value = .8;
      air = ctx.createGain();
      air.gain.value = .05;
      ns.connect(airF);
      airF.connect(air);
      air.connect(master);
      ns.start();
      dl = ctx.createDelay(1);
      dl.delayTime.value = .3;
      const fb = ctx.createGain();
      fb.gain.value = .32;
      dl.connect(fb);
      fb.connect(dl);
      dl.connect(master);
    }
    let panX = 0;
    addEventListener("pointermove", ev => {
      panX = clamp(ev.clientX / innerWidth * 2 - 1, -1, 1);
    }, {
      passive: true
    });
    function ping(f, g = .05, dec = .5) {
      if (!on || !ctx) return;
      const o = ctx.createOscillator(), e0 = ctx.createGain(), t = ctx.currentTime;
      o.type = "sine";
      o.frequency.setValueAtTime(f, t);
      let e = e0;
      if (ctx.createStereoPanner) {
        const pn = ctx.createStereoPanner();
        pn.pan.value = panX * .8;
        e0.connect(pn);
        e = {
          gain: e0.gain,
          connect: n => pn.connect(n)
        };
      }
      e.gain.setValueAtTime(0, t);
      e.gain.linearRampToValueAtTime(g, t + .006);
      e.gain.exponentialRampToValueAtTime(1e-4, t + dec);
      o.connect(e0);
      e.connect(master);
      e.connect(dl);
      o.start(t);
      o.stop(t + dec + .05);
    }
    api.tick = () => ping(2093, .012, .07);
    api.whoosh = () => {
      if (!on) return;
      const t = ctx.currentTime;
      air.gain.cancelScheduledValues(t);
      air.gain.setTargetAtTime(.22, t, .08);
      air.gain.setTargetAtTime(.05, t + .35, .3);
    };
    async function start() {
      try {
        if (!ctx) build();
        if (ctx.state !== "running") await ctx.resume();
      } catch {
        return;
      }
      on = true;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(.6, ctx.currentTime, .6);
      nextPing = ctx.currentTime + 1.5;
      set(true);
    }
    function stop() {
      on = false;
      if (ctx) {
        master.gain.setTargetAtTime(0, ctx.currentTime, .25);
        setTimeout(() => {
          if (!on && ctx) ctx.suspend();
        }, 1200);
      }
      set(false);
      bars.forEach(b => {
        b.style.transform = "";
      });
    }
    function set(v) {
      btn.setAttribute("aria-pressed", String(v));
      btn.classList.toggle("on", v);
      btn.classList.remove("pending");
      root.classList.toggle("fx-sound", v);
      lab.textContent = v ? "Sound on" : "Sound";
    }
    btn.addEventListener("click", () => {
      want = !on;
      store.set("afro-sound", want ? "1" : "0");
      want ? start() : stop();
    });
    if (want) {
      btn.classList.add("pending");
      const go = e => {
        removeEventListener("pointerdown", go, true);
        removeEventListener("keydown", go, true);
        if (e.target.closest && e.target.closest(".fx-snd")) return;
        if (want && !on) start();
      };
      addEventListener("pointerdown", go, true);
      addEventListener("keydown", go, true);
    }
    document.addEventListener("pointerover", e => {
      if (!on || !e.target.closest) return;
      const a = e.target.closest("a,button,[data-qv]");
      if (a && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest("a,button,[data-qv]") === a)) api.tick();
    });
    document.addEventListener("click", e => {
      if (on && e.target.closest && e.target.closest("a,button")) ping(523.25, .035, .35);
    });
    loops.push(() => {
      let lvl = 0;
      if (on && an) {
        an.getByteFrequencyData(data);
        let s = 0;
        for (let i = 2; i < 40; i++) s += data[i];
        lvl = s / (38 * 255);
        const t = ctx.currentTime;
        if (t > nextPing) {
          ping(1046.5, .03, .6);
          setTimeout(() => ping(1318.5, .018, .5), 160);
          nextPing = t + 3.6 + Math.random() * 1.6;
        }
        air.gain.setTargetAtTime(.05 + Math.min(.25, Math.abs(S.vel) * .006), t, .15);
        airF.frequency.setTargetAtTime(1200 + Math.min(2400, Math.abs(S.vel) * 60), t, .2);
        bars.forEach((b, i) => {
          const v = data[3 + i * 7] / 255;
          b.style.transform = `scaleY(${(.2 + v * .95).toFixed(3)})`;
        });
      }
      S.amp += (lvl * 2.2 - S.amp) * .2;
      root.style.setProperty("--fx-amp", S.amp.toFixed(3));
    });
    return api;
  })();
  const STAGE = (() => {
    const T = window.AFRO3 && window.AFRO3.THREE;
    if (!T) return null;
    const cv = document.createElement("canvas");
    cv.className = "fx-stage" + (isHome ? " home" : "");
    cv.setAttribute("aria-hidden", "true");
    let renderer;
    try {
      renderer = new T.WebGLRenderer({
        canvas: cv,
        antialias: false,
        alpha: false,
        powerPreference: coarse ? "low-power" : "high-performance"
      });
    } catch {
      return null;
    }
    const after = $(".fallback-bg") || $("#gl");
    if (after) after.after(cv); else body.prepend(cv);
    let pr = coarse ? Math.min(devicePixelRatio || 1, 1.5) * .6 : Math.min(devicePixelRatio || 1, 1.25);
    renderer.setPixelRatio(pr);
    renderer.setSize(innerWidth, innerHeight, false);
    renderer.setClearColor(0, 1);
    const scene = new T.Scene, cam = new T.PerspectiveCamera(55, innerWidth / innerHeight, .1, 140);
    const rayU = {
      uT: {
        value: 0
      },
      uAmp: {
        value: 0
      },
      uScroll: {
        value: 0
      },
      uRes: {
        value: new T.Vector2(innerWidth, innerHeight)
      },
      uLight: {
        value: new T.Vector2(.72, 1.08)
      },
      uInt: {
        value: isHome ? .55 : .8
      }
    };
    const rays = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
      uniforms: rayU,
      depthTest: false,
      depthWrite: false,
      transparent: true,
      blending: T.AdditiveBlending,
      vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: `precision highp float;varying vec2 vUv;uniform float uT,uAmp,uScroll,uInt;uniform vec2 uRes,uLight;\n      float h(float n){return fract(sin(n)*43758.5453);} float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}\n      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}\n      void main(){vec2 d=vUv-uLight;d.x*=uRes.x/uRes.y;float r=length(d);float a=atan(d.y,d.x);\n        float s=n1(a*11.+uT*.12+uScroll*3.)*.6+n1(a*27.-uT*.09)*.4;s=pow(s,2.6);\n        float fall=exp(-r*1.05)*smoothstep(0.,.3,r);\n        vec3 c=mix(vec3(.16,.5,.95),vec3(.52,.32,.9),smoothstep(.2,1.3,r));c=mix(c,vec3(1.,.28,.34),smoothstep(.9,1.6,r)*.35);\n        gl_FragColor=vec4(aces(c*s*fall*(1.5+uAmp*2.5))*uInt,1.);}`
    }));
    rays.frustumCulled = false;
    rays.renderOrder = -1;
    scene.add(rays);
    const N = coarse ? 4e3 : 12e3, base = new Float32Array(N * 3), rnd = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) {
      base[i * 3] = (Math.random() - .5) * 26;
      base[i * 3 + 1] = (Math.random() - .5) * 20;
      base[i * 3 + 2] = -Math.random() * 46 + 6;
      rnd[i * 4] = Math.random();
      rnd[i * 4 + 1] = Math.random();
      rnd[i * 4 + 2] = Math.random() ** 3;
      rnd[i * 4 + 3] = Math.random();
    }
    const g = new T.BufferGeometry;
    g.setAttribute("position", new T.BufferAttribute(base, 3));
    g.setAttribute("aRnd", new T.BufferAttribute(rnd, 4));
    const pU = {
      uT: {
        value: 0
      },
      uPR: {
        value: renderer.getPixelRatio()
      },
      uAmp: {
        value: 0
      },
      uVel: {
        value: 0
      },
      uFocus: {
        value: 9
      },
      uSize: {
        value: coarse ? 3.2 : 2.6
      },
      uMouse: {
        value: new T.Vector3(0, 0, -100)
      },
      uCamZ: {
        value: 6
      },
      uH: {
        value: innerHeight
      }
    };
    const pts = new T.Points(g, new T.ShaderMaterial({
      uniforms: pU,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: T.AdditiveBlending,
      vertexShader: `uniform float uT,uPR,uAmp,uVel,uFocus,uSize,uCamZ,uH;uniform vec3 uMouse;attribute vec4 aRnd;varying vec3 vCol;varying float vA,vBlur;\n      vec3 flow(vec3 p,float t){return vec3(sin(p.y*.9+t)+sin(p.z*.7+t*1.3),sin(p.z*.8+t*.9)+sin(p.x*.6-t*1.1),sin(p.x*.7+t*1.2)+sin(p.y*.5-t));}\n      vec3 curl(vec3 p,float t){float e=.1;vec3 dx=vec3(e,0.,0.),dy=vec3(0.,e,0.),dz=vec3(0.,0.,e);\n        vec3 a=flow(p+dy,t)-flow(p-dy,t),b=flow(p+dz,t)-flow(p-dz,t),c=flow(p+dx,t)-flow(p-dx,t);\n        return vec3(a.z-b.y,b.x-c.z,c.y-a.x)/(2.*e);}\n      void main(){vec3 p=position;float t=uT*(.1+aRnd.x*.06);\n        p.y=mod(p.y+uT*(.12+aRnd.y*.22)*(1.+uVel*.6)+10.,20.)-10.;\n        p+=curl(p*.18,t)*.55;p+=flow(p*.55+3.,t*1.6)*.18;\n        float span=46.;p.z=mod(p.z-uCamZ+40.,span)+uCamZ-40.;\n        vec3 dm=p-uMouse;float dd=length(dm.xy);float inf=exp(-dd*dd*.22)*step(abs(dm.z),6.);\n        p.xy+=normalize(dm.xy+1e-4)*inf*1.4+vec2(-dm.y,dm.x)*inf*.7;\n        vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;\n        float z=-mv.z;float coc=abs(z-uFocus)*.16;vBlur=clamp(coc,0.,1.);\n        gl_PointSize=min(uSize*uPR*(1.+aRnd.z*2.5)*(1.+coc*2.6)*(1.+uAmp*.9)*(uH/90.)/max(z,1.),uH*.12);\n        vA=(.5+aRnd.w*.5)*smoothstep(44.,10.,z)*smoothstep(.5,2.5,z)/(1.+coc*2.2);\n        vCol=aRnd.x<.42?vec3(.16,.56,.95):aRnd.x<.78?vec3(.55,.36,.95):vec3(1.,.3,.36);vCol*=1.+inf*1.6;}`,
      fragmentShader: `varying vec3 vCol;varying float vA,vBlur;void main(){vec2 c=gl_PointCoord-.5;float r=length(c)*2.;if(r>1.)discard;\n      float edge=mix(.25,.95,vBlur);float a=1.-smoothstep(1.-edge,1.,r);float core=exp(-r*r*7.)*(1.-vBlur*.8);\n      vec3 col=vCol*(a*.42+core*.75)*vA;col=clamp((col*(2.51*col+.03))/(col*(2.43*col+.59)+.14),0.,1.);gl_FragColor=vec4(col,1.);}`
    }));
    pts.frustumCulled = false;
    scene.add(pts);
    let px = 0, py = 0, tpx = 0, tpy = 0, mx = 0, my = 0, mOn = 0, tilt = {
      x: 0,
      y: 0
    };
    const setP = (cx, cy) => {
      tpx = cx / innerWidth * 2 - 1;
      tpy = -(cy / innerHeight * 2 - 1);
      mOn = 1;
    };
    addEventListener("pointermove", e => setP(e.clientX, e.clientY), {
      passive: true
    });
    addEventListener("pointerdown", e => setP(e.clientX, e.clientY), {
      passive: true
    });
    if (coarse) addEventListener("pointerup", () => {
      mOn = 0;
    }, {
      passive: true
    });
    addEventListener("deviceorientation", e => {
      if (e.gamma == null) return;
      tilt.x = clamp(e.gamma / 30, -1, 1);
      tilt.y = clamp((e.beta - 45) / 30, -1, 1);
    }, {
      passive: true
    });
    if (coarse && window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission) addEventListener("pointerdown", function ask() {
      removeEventListener("pointerdown", ask);
      DeviceOrientationEvent.requestPermission().catch(() => {});
    });
    addEventListener("resize", () => {
      cam.aspect = innerWidth / innerHeight;
      cam.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
      rayU.uRes.value.set(innerWidth, innerHeight);
      pU.uH.value = innerHeight;
    });
    const ray = new T.Raycaster, v2 = new T.Vector2, plane = new T.Plane(new T.Vector3(0, 0, 1), 0), hit = new T.Vector3;
    let t = 0, last = performance.now(), slow = 0, frames = 0, shown = N, running = true, roll = 0;
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      last = performance.now();
    });
    function draw() {
      const now = performance.now(), dt = Math.min(.05, (now - last) / 1e3);
      last = now;
      if (!reduced) t += dt;
      const h = root.scrollHeight - innerHeight, prog = h > 0 ? clamp(scrollY / h) : 0;
      px += (tpx + tilt.x * .8 - px) * .06;
      py += (tpy - tilt.y * .6 - py) * .06;
      const camZ = 6 - prog * 30;
      roll += (clamp(S.vel * .0012, -.06, .06) - roll) * .08;
      cam.position.set(px * .9, py * .6, camZ);
      cam.rotation.set(py * .05, -px * .07, roll);
      v2.set(mx += (tpx - mx) * .2, my += (tpy - my) * .2);
      ray.setFromCamera(v2, cam);
      plane.constant = -(camZ - 9);
      ray.ray.intersectPlane(plane, hit);
      pU.uMouse.value.lerp(mOn ? hit : new T.Vector3(hit.x, hit.y, camZ - 200), .15);
      pU.uT.value = t;
      pU.uCamZ.value = camZ;
      pU.uVel.value += (Math.min(4, Math.abs(S.vel) * .05) - pU.uVel.value) * .1;
      pU.uAmp.value = S.amp;
      rayU.uT.value = t;
      rayU.uAmp.value = S.amp;
      rayU.uScroll.value = prog;
      rayU.uLight.value.set(.72 + px * .05, 1.08 + py * .03);
      renderer.render(scene, cam);
      frames++;
      slow = slow * .95 + (dt > 1 / 34 ? 1 : 0) * .05;
      if (frames > 120 && slow > .6 && shown > N / 4) {
        shown = Math.floor(shown / 2);
        g.setDrawRange(0, shown);
        pr = Math.max(.5, pr * .75);
        renderer.setPixelRatio(pr);
        renderer.setSize(innerWidth, innerHeight, false);
        pU.uPR.value = pr;
        slow = 0;
        frames = 0;
      }
    }
    (function loop() {
      if (running) draw();
      if (!reduced) requestAnimationFrame(loop);
    })();
    if (reduced) setTimeout(draw, 300);
    return {
      cv: cv
    };
  })();
  const FLUID = (() => {
    if (reduced) return null;
    const cv = document.createElement("canvas");
    cv.className = "fx-fluid";
    cv.setAttribute("aria-hidden", "true");
    const opts = {
      alpha: false,
      depth: false,
      stencil: false,
      antialias: false,
      preserveDrawingBuffer: false
    };
    let gl = cv.getContext("webgl2", opts);
    const gl2 = !!gl;
    if (!gl) gl = cv.getContext("webgl", opts);
    if (!gl) return null;
    let HF, linear;
    if (gl2) {
      gl.getExtension("EXT_color_buffer_float");
      linear = !!gl.getExtension("OES_texture_float_linear");
      HF = gl.HALF_FLOAT;
    } else {
      const e = gl.getExtension("OES_texture_half_float");
      if (!e) return null;
      linear = !!gl.getExtension("OES_texture_half_float_linear");
      HF = e.HALF_FLOAT_OES;
    }
    const okRT = (internal, format) => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, internal, 4, 4, 0, format, HF, null);
      const fb = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      gl.deleteTexture(t);
      gl.deleteFramebuffer(fb);
      return ok;
    };
    const fmt = (i, f) => okRT(i, f) ? {
      i: i,
      f: f
    } : null;
    const RGBA = gl2 ? fmt(gl.RGBA16F, gl.RGBA) : fmt(gl.RGBA, gl.RGBA);
    if (!RGBA) return null;
    const RG = gl2 ? fmt(gl.RG16F, gl.RG) || RGBA : RGBA, R1 = gl2 ? fmt(gl.R16F, gl.RED) || RG : RGBA;
    const after = $(".fx-stage") || $(".fallback-bg") || $("#gl");
    if (after) after.after(cv); else body.prepend(cv);
    const VS = `precision highp float;attribute vec2 aP;varying vec2 vUv,vL,vR,vT,vB;uniform vec2 tx;void main(){vUv=aP*.5+.5;vL=vUv-vec2(tx.x,0.);vR=vUv+vec2(tx.x,0.);vT=vUv+vec2(0.,tx.y);vB=vUv-vec2(0.,tx.y);gl_Position=vec4(aP,0.,1.);}`;
    const H = "precision highp float;precision highp sampler2D;varying vec2 vUv,vL,vR,vT,vB;";
    const FS = {
      splat: H + "uniform sampler2D uT;uniform float asp,rad;uniform vec3 col;uniform vec2 pt;void main(){vec2 p=vUv-pt;p.x*=asp;vec3 s=exp(-dot(p,p)/rad)*col;gl_FragColor=vec4(texture2D(uT,vUv).xyz+s,1.);}",
      adv: H + `uniform sampler2D uV,uS;uniform vec2 tx,dtx;uniform float dt,dis;\n      vec4 bl(sampler2D s,vec2 uv){vec2 st=uv/dtx-.5;vec2 i=floor(st),f=fract(st);vec4 a=texture2D(s,(i+vec2(.5,.5))*dtx),b=texture2D(s,(i+vec2(1.5,.5))*dtx),c=texture2D(s,(i+vec2(.5,1.5))*dtx),d=texture2D(s,(i+vec2(1.5,1.5))*dtx);return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}\n      void main(){${linear ? "vec2 co=vUv-dt*texture2D(uV,vUv).xy*tx;vec4 r=texture2D(uS,co);" : "vec2 co=vUv-dt*bl(uV,vUv).xy*tx;vec4 r=bl(uS,co);"}gl_FragColor=r/(1.+dis*dt);}`,
      div: H + "uniform sampler2D uV;void main(){float L=texture2D(uV,vL).x,R=texture2D(uV,vR).x,T=texture2D(uV,vT).y,B=texture2D(uV,vB).y;vec2 C=texture2D(uV,vUv).xy;if(vL.x<0.)L=-C.x;if(vR.x>1.)R=-C.x;if(vT.y>1.)T=-C.y;if(vB.y<0.)B=-C.y;gl_FragColor=vec4(.5*(R-L+T-B),0.,0.,1.);}",
      curl: H + "uniform sampler2D uV;void main(){float L=texture2D(uV,vL).y,R=texture2D(uV,vR).y,T=texture2D(uV,vT).x,B=texture2D(uV,vB).x;gl_FragColor=vec4(.5*(R-L-T+B),0.,0.,1.);}",
      vort: H + "uniform sampler2D uV,uC;uniform float k,dt;void main(){float L=texture2D(uC,vL).x,R=texture2D(uC,vR).x,T=texture2D(uC,vT).x,B=texture2D(uC,vB).x,C=texture2D(uC,vUv).x;vec2 f=.5*vec2(abs(T)-abs(B),abs(R)-abs(L));f/=length(f)+.0001;f*=k*C;f.y*=-1.;vec2 v=texture2D(uV,vUv).xy+f*dt;gl_FragColor=vec4(clamp(v,-1000.,1000.),0.,1.);}",
      pres: H + "uniform sampler2D uP,uD;void main(){float L=texture2D(uP,vL).x,R=texture2D(uP,vR).x,T=texture2D(uP,vT).x,B=texture2D(uP,vB).x,d=texture2D(uD,vUv).x;gl_FragColor=vec4((L+R+B+T-d)*.25,0.,0.,1.);}",
      grad: H + "uniform sampler2D uP,uV;void main(){float L=texture2D(uP,vL).x,R=texture2D(uP,vR).x,T=texture2D(uP,vT).x,B=texture2D(uP,vB).x;vec2 v=texture2D(uV,vUv).xy-vec2(R-L,T-B);gl_FragColor=vec4(v,0.,1.);}",
      clear: H + "uniform sampler2D uT;uniform float v;void main(){gl_FragColor=v*texture2D(uT,vUv);}",
      show: H + "uniform sampler2D uT;uniform float amp;void main(){vec3 c=texture2D(uT,vUv).rgb*(1.+amp*.8);c=c/(1.+c*.6);gl_FragColor=vec4(c,1.);}"
    };
    const sh = (t, src) => {
      const o = gl.createShader(t);
      gl.shaderSource(o, src);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
      return o;
    };
    let vs;
    try {
      vs = sh(gl.VERTEX_SHADER, VS);
    } catch {
      return null;
    }
    const prog = {};
    try {
      for (const k in FS) {
        const p = gl.createProgram();
        gl.attachShader(p, vs);
        gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS[k]));
        gl.bindAttribLocation(p, 0, "aP");
        gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(k);
        const u = {};
        const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
        for (let i = 0; i < n; i++) {
          const nm = gl.getActiveUniform(p, i).name;
          u[nm] = gl.getUniformLocation(p, nm);
        }
        prog[k] = {
          p: p,
          u: u
        };
      }
    } catch {
      return null;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([ -1, -1, -1, 1, 1, 1, 1, -1 ]), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([ 0, 1, 2, 0, 2, 3 ]), gl.STATIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);
    const fbo = (w, h, f, filt) => {
      gl.activeTexture(gl.TEXTURE0);
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filt);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filt);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, f.i, w, h, 0, f.f, HF, null);
      const b = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, b);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return {
        t: t,
        b: b,
        w: w,
        h: h,
        tx: [ 1 / w, 1 / h ],
        at(id) {
          gl.activeTexture(gl.TEXTURE0 + id);
          gl.bindTexture(gl.TEXTURE_2D, t);
          return id;
        }
      };
    };
    const dbl = (w, h, f, filt) => {
      let a = fbo(w, h, f, filt), b = fbo(w, h, f, filt);
      return {
        w: w,
        h: h,
        tx: a.tx,
        get r() {
          return a;
        },
        get wr() {
          return b;
        },
        swap() {
          const t = a;
          a = b;
          b = t;
        }
      };
    };
    const SIM = coarse ? 64 : 128, DYE = coarse ? 320 : 560;
    const res = r => {
      const a = innerWidth / innerHeight;
      return a > 1 ? [ Math.round(r * a), r ] : [ r, Math.round(r / a) ];
    };
    let vel, dye, divg, curlT, pres;
    const filt = linear ? gl.LINEAR : gl.NEAREST;
    function init() {
      const [sw, sh2] = res(SIM), [dw, dh] = res(DYE);
      vel = dbl(sw, sh2, RG, filt);
      dye = dbl(dw, dh, RGBA, filt);
      divg = fbo(sw, sh2, R1, gl.NEAREST);
      curlT = fbo(sw, sh2, R1, gl.NEAREST);
      pres = dbl(sw, sh2, R1, gl.NEAREST);
    }
    const size = () => {
      const k = coarse ? .4 : .5;
      cv.width = Math.max(2, Math.round(innerWidth * k));
      cv.height = Math.max(2, Math.round(innerHeight * k));
    };
    size();
    init();
    let rt = 0;
    addEventListener("resize", () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        size();
        init();
      }, 200);
    });
    const draw = target => {
      if (target) {
        gl.viewport(0, 0, target.w, target.h);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.b);
      } else {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    };
    const use = k => {
      gl.useProgram(prog[k].p);
      return prog[k].u;
    };
    const PAL = [ [ .12, .56, .95 ], [ .55, .32, .95 ], [ 1, .24, .3 ], [ .3, .75, 1 ] ];
    let ci = 0;
    function splat(x, y, dx, dy, c) {
      let u = use("splat");
      gl.uniform1i(u.uT, vel.r.at(0));
      gl.uniform1f(u.asp, innerWidth / innerHeight);
      gl.uniform2f(u.pt, x, y);
      gl.uniform3f(u.col, dx, dy, 0);
      gl.uniform1f(u.rad, (coarse ? .0035 : .0022) * (innerWidth > innerHeight ? 1 : innerHeight / innerWidth));
      gl.uniform2f(u.tx, vel.tx[0], vel.tx[1]);
      draw(vel.wr);
      vel.swap();
      gl.uniform1i(u.uT, dye.r.at(0));
      gl.uniform3f(u.col, c[0], c[1], c[2]);
      gl.uniform1f(u.rad, (coarse ? .006 : .0035) * (innerWidth > innerHeight ? 1 : innerHeight / innerWidth));
      draw(dye.wr);
      dye.swap();
    }
    const pt = {
      x: .5,
      y: .5,
      px: .5,
      py: .5,
      moved: false,
      down: false
    };
    addEventListener("pointermove", e => {
      if (coarse && !pt.down) return;
      pt.x = e.clientX / innerWidth;
      pt.y = 1 - e.clientY / innerHeight;
      pt.moved = true;
    }, {
      passive: true
    });
    addEventListener("pointerdown", e => {
      pt.down = true;
      pt.px = pt.x = e.clientX / innerWidth;
      pt.py = pt.y = 1 - e.clientY / innerHeight;
      const c = PAL[ci++ % PAL.length];
      splat(pt.x, pt.y, 0, 0, c.map(v => v * .5));
    }, {
      passive: true
    });
    addEventListener("pointerup", () => {
      pt.down = false;
    }, {
      passive: true
    });
    let last = performance.now(), running = true, slow = 0, frames = 0, idle = 0;
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      last = performance.now();
    });
    for (let i = 0; i < 4; i++) {
      const c = PAL[i % PAL.length];
      splat(.2 + Math.random() * .6, .25 + Math.random() * .5, (Math.random() - .5) * 600, (Math.random() - .5) * 600, c.map(v => v * .35));
    }
    function step() {
      if (!running) return requestAnimationFrame(step);
      const now = performance.now(), dt = Math.min(.016667, (now - last) / 1e3);
      last = now;
      if (pt.moved) {
        pt.moved = false;
        const dx = (pt.x - pt.px) * 5200, dy = (pt.y - pt.py) * 5200;
        if (Math.abs(dx) + Math.abs(dy) > .5) {
          const c = PAL[Math.floor(now / 1400) % PAL.length], k = .1 + S.amp * .15;
          splat(pt.x, pt.y, dx, dy, c.map(v => v * k));
        }
        pt.px = pt.x;
        pt.py = pt.y;
        idle = 0;
      } else idle += dt;
      if (Math.abs(S.vel) > 6) {
        const sx = Math.random() < .5 ? .08 : .92, c = PAL[ci++ % PAL.length];
        splat(sx, .15 + Math.random() * .7, 0, -S.vel * 14, c.map(v => v * .08));
      }
      if (idle > 3.5) {
        idle = 0;
        const c = PAL[ci++ % PAL.length];
        splat(Math.random(), Math.random() * .3, (Math.random() - .5) * 300, 350, c.map(v => v * .12));
      }
      gl.disable(gl.BLEND);
      let u = use("curl");
      gl.uniform2f(u.tx, vel.tx[0], vel.tx[1]);
      gl.uniform1i(u.uV, vel.r.at(0));
      draw(curlT);
      u = use("vort");
      gl.uniform2f(u.tx, vel.tx[0], vel.tx[1]);
      gl.uniform1i(u.uV, vel.r.at(0));
      gl.uniform1i(u.uC, curlT.at(1));
      gl.uniform1f(u.k, 24);
      gl.uniform1f(u.dt, dt);
      draw(vel.wr);
      vel.swap();
      u = use("div");
      gl.uniform2f(u.tx, vel.tx[0], vel.tx[1]);
      gl.uniform1i(u.uV, vel.r.at(0));
      draw(divg);
      u = use("clear");
      gl.uniform1i(u.uT, pres.r.at(0));
      gl.uniform1f(u.v, .8);
      gl.uniform2f(u.tx, pres.tx[0], pres.tx[1]);
      draw(pres.wr);
      pres.swap();
      u = use("pres");
      gl.uniform2f(u.tx, vel.tx[0], vel.tx[1]);
      gl.uniform1i(u.uD, divg.at(0));
      for (let i = 0; i < (coarse ? 12 : 20); i++) {
        gl.uniform1i(u.uP, pres.r.at(1));
        draw(pres.wr);
        pres.swap();
      }
      u = use("grad");
      gl.uniform2f(u.tx, vel.tx[0], vel.tx[1]);
      gl.uniform1i(u.uP, pres.r.at(0));
      gl.uniform1i(u.uV, vel.r.at(1));
      draw(vel.wr);
      vel.swap();
      u = use("adv");
      gl.uniform2f(u.tx, vel.tx[0], vel.tx[1]);
      gl.uniform2f(u.dtx, vel.tx[0], vel.tx[1]);
      let v0 = vel.r.at(0);
      gl.uniform1i(u.uV, v0);
      gl.uniform1i(u.uS, v0);
      gl.uniform1f(u.dt, dt);
      gl.uniform1f(u.dis, .25);
      draw(vel.wr);
      vel.swap();
      gl.uniform2f(u.dtx, dye.tx[0], dye.tx[1]);
      gl.uniform1i(u.uV, vel.r.at(0));
      gl.uniform1i(u.uS, dye.r.at(1));
      gl.uniform1f(u.dis, 1.7);
      draw(dye.wr);
      dye.swap();
      u = use("show");
      gl.uniform2f(u.tx, 1 / cv.width, 1 / cv.height);
      gl.uniform1i(u.uT, dye.r.at(0));
      gl.uniform1f(u.amp, S.amp);
      draw(null);
      frames++;
      slow = slow * .96 + (now - last > 0 && dt >= .0166 && performance.now() - now > 12 ? 1 : 0) * .04;
      if (frames > 180 && slow > .6) {
        cv.remove();
        return;
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    return {
      cv: cv
    };
  })();
  const WIPE_OK = img => img.tagName === "IMG" && !img.__wp && !img.closest("dialog,.nav,.footer,.qv,.tray,.fb,.dp,.thumb,.qv-thumbs,.gallery") && img.offsetWidth >= 120 && img.offsetHeight >= 90 && getComputedStyle(img).opacity !== "0";
  const wio = window.IntersectionObserver && !reduced ? new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    wio.unobserve(e.target);
    const img = e.target.__wimg;
    if (!img) return;
    e.target.__wimg = null;
    const sc = img.__px ? "1.12" : "1";
    const an = img.animate([ {
      clipPath: "inset(100% 0 0 0)",
      scale: img.__px ? "1.3" : "1.18",
      filter: "brightness(1.8) saturate(.4)"
    }, {
      clipPath: "inset(0 0 0 0)",
      scale: sc,
      filter: "brightness(1) saturate(1)"
    } ], {
      duration: 1300,
      easing: "cubic-bezier(.16,1,.3,1)",
      delay: 60
    });
    img.style.clipPath = "";
    an.onfinish = () => {
      img.style.visibility = "";
    };
    img.style.visibility = "";
  }), {
    rootMargin: "0px 0px -8% 0px",
    threshold: .12
  }) : null;
  function prepWipe() {
    if (!wio) return;
    $$("main img").forEach(img => {
      if (!WIPE_OK(img)) return;
      img.__wp = true;
      const r = img.getBoundingClientRect();
      if (r.top < innerHeight * .92 && r.bottom > 0) return;
      const fr = img.parentElement;
      if (!fr || fr.__wimg) return;
      fr.__wimg = img;
      img.style.clipPath = "inset(100% 0 0 0)";
      wio.observe(fr);
    });
  }
  const GLYPH = "▮▯/\\<>_-=+*#%01ABCDEFXZ";
  const dio = window.IntersectionObserver && !reduced ? new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    dio.unobserve(e.target);
    const el = e.target, txt = el.__txt;
    let f = 0;
    const n = 22;
    whenOpen(() => {
      const step = () => {
        f++;
        const k = f / n;
        el.textContent = [ ...txt ].map((c, i) => c === " " || i / txt.length < k ? c : GLYPH[Math.random() * GLYPH.length | 0]).join("");
        if (f < n) requestAnimationFrame(step); else el.textContent = txt;
      };
      step();
    });
  }), {
    threshold: .6
  }) : null;
  function prepDecode() {
    if (!dio) return;
    $$("main .eyebrow, main .eyebrow > span").forEach(el => {
      if (el.__dc || el.id || el.closest("[aria-live],dialog,.nav,[id]:not(section):not(main):not(div)")) return;
      if ([ ...el.childNodes ].some(n => n.nodeType === 1)) return;
      const txt = el.textContent;
      if (!txt.trim() || txt.length > 60) return;
      el.__dc = true;
      el.__txt = txt;
      dio.observe(el);
    });
  }
  setTimeout(() => {
    const b = $(".fx-snd");
    if (!b || store.get("afro-sound-hint") || b.classList.contains("on")) return;
    store.set("afro-sound-hint", "1");
    const tip = document.createElement("div");
    tip.className = "fx-tip mono";
    tip.textContent = "Turn on sound for the full experience";
    body.appendChild(tip);
    const r = b.getBoundingClientRect();
    tip.style.top = r.bottom + 12 + "px";
    tip.style.right = Math.max(12, innerWidth - r.right - 4) + "px";
    requestAnimationFrame(() => tip.classList.add("on"));
    const bye = () => {
      tip.classList.remove("on");
      setTimeout(() => tip.remove(), 600);
    };
    setTimeout(bye, 5200);
    b.addEventListener("click", bye, {
      once: true
    });
  }, 2600);
  const MOTIONS = {
    1: {
      src: "../assets/video/motion-1.mp4",
      small: "../assets/video/motion-1-720.mp4",
      poster: "../assets/video/motion-1.jpg"
    },
    2: {
      src: "../assets/video/motion-2.mp4",
      small: "../assets/video/motion-2-720.mp4",
      poster: "../assets/video/motion-2.jpg"
    }
  };
  const mio = window.IntersectionObserver ? new IntersectionObserver(es => es.forEach(e => {
    const v = e.target.querySelector("video");
    if (!v) return;
    if (e.isIntersecting && !reduced) v.play().catch(() => {}); else v.pause();
  }), {
    threshold: .05
  }) : null;
  function addMotion(host, cls, which = 1) {
    const MOTION = MOTIONS[which];
    if (!host || host.querySelector(":scope > .fx-mo")) return;
    const w = document.createElement("div");
    w.className = "fx-mo " + (cls || "");
    w.setAttribute("aria-hidden", "true");
    const v = document.createElement("video");
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.setAttribute("muted", "");
    v.preload = "metadata";
    v.poster = MOTION.poster;
    v.src = matchMedia("(max-width: 900px)").matches ? MOTION.small : MOTION.src;
    v.addEventListener("playing", () => w.classList.add("on"), {
      once: true
    });
    w.append(v, Object.assign(document.createElement("i"), {
      className: "fx-mo-tint"
    }));
    host.prepend(w);
    mio && mio.observe(w);
  }
  $$(".help-card").forEach(h => addMotion(h, "mo-card"));
  addMotion($(".sx-hero .sx-sticky"), "floor");
  addMotion($(".cmp-cta .cta-card"), "mo-orb", 2);
  addMotion($(".pd-cta"), "mo-orb wide", 2);
  function fitHeads() {
    $$("main h1, main h2, main .display, .qv-name").forEach(el => {
      if (el.__fit) {
        el.style.fontSize = "";
        el.__fit = false;
      }
      const w = el.clientWidth;
      if (!w || el.closest(".dp,.morph-lines")) return;
      const sw = el.scrollWidth;
      if (sw <= w + 2) return;
      const fs = parseFloat(getComputedStyle(el).fontSize);
      el.style.fontSize = Math.max(fs * .6, fs * w / sw * .97).toFixed(1) + "px";
      el.__fit = true;
    });
  }
  let ft = 0;
  addEventListener("resize", () => {
    clearTimeout(ft);
    ft = setTimeout(fitHeads, 200);
  });
  function boot() {
    mark();
    prepMagnet();
    prepParallax();
    prepWipe();
    prepDecode();
  }
  mark();
  prepMagnet();
  let mt = 0;
  new MutationObserver(ms => {
    if (ms.every(m => [ ...m.addedNodes, ...m.removedNodes ].every(n => n.nodeType !== 1 || /^fx-/.test(typeof n.className === "string" ? n.className : "")))) return;
    clearTimeout(mt);
    mt = setTimeout(boot, 160);
  }).observe(body, {
    childList: true,
    subtree: true
  });
  const late = () => {
    fitHeads();
    prepSplit();
    prepParallax();
    prepWipe();
    prepDecode();
  };
  if (document.readyState === "complete") setTimeout(late, 80); else addEventListener("load", () => setTimeout(late, 80));
})();