(() => {
  const root = document.documentElement;
  let started = false;
  function start() {
    if (started) return;
    started = true;
    const cv = document.createElement("canvas");
    cv.className = "fb2d";
    cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;transition:opacity .8s";
    const anchor = document.querySelector(".fallback-bg");
    anchor && anchor.parentNode ? anchor.parentNode.insertBefore(cv, anchor.nextSibling) : document.body.prepend(cv);
    const x = cv.getContext("2d");
    if (!x) return;
    const home = !!document.getElementById("hero") && !!document.getElementById("morph");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1;
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      W = innerWidth;
      H = innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    addEventListener("resize", size);
    const pal = t => {
      const b = [ 30, 143, 224 ], p = [ 125, 79, 214 ], r = [ 255, 61, 74 ];
      const m = (a, c, k) => a.map((v, i) => Math.round(v + (c[i] - v) * k));
      return t < .5 ? m(b, p, t * 2) : m(p, r, (t - .5) * 2);
    };
    const dust = Array.from({
      length: 70
    }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1 + Math.random() * 5,
      s: .2 + Math.random() * .8,
      c: pal(Math.random()),
      a: .15 + Math.random() * .35
    }));
    const N = 150;
    let t0 = performance.now();
    function frame(now) {
      if (!root.classList.contains("no-webgl")) {
        cv.style.opacity = 0;
        requestAnimationFrame(frame);
        return;
      }
      cv.style.opacity = 1;
      const t = reduce ? 0 : (now - t0) / 1e3;
      x.clearRect(0, 0, W, H);
      x.globalCompositeOperation = "lighter";
      const ox = W * .5, oy = -H * .15;
      for (let i = 0; i < 9; i++) {
        const ang = Math.PI / 2 + (i - 4) * .17 + Math.sin(t * .15 + i) * .03;
        const len = H * 1.4, w = 60 + i % 3 * 40;
        x.save();
        x.translate(ox, oy);
        x.rotate(ang - Math.PI / 2);
        const g = x.createLinearGradient(0, 0, 0, len);
        const c = i % 3 === 0 ? "120,170,230" : i % 3 === 1 ? "150,120,220" : "110,150,210";
        const a = .05 + .03 * Math.sin(t * .4 + i * 1.7);
        g.addColorStop(0, `rgba(${c},${a + .05})`);
        g.addColorStop(.6, `rgba(${c},${a * .5})`);
        g.addColorStop(1, `rgba(${c},0)`);
        x.fillStyle = g;
        x.beginPath();
        x.moveTo(-6, 0);
        x.lineTo(6, 0);
        x.lineTo(w, len);
        x.lineTo(-w, len);
        x.closePath();
        x.fill();
        x.restore();
      }
      for (const d of dust) {
        const yy = ((d.y * H - t * 12 * d.s) % H + H) % H, xx = d.x * W + Math.sin(t * .3 + d.y * 20) * 14;
        const g = x.createRadialGradient(xx, yy, 0, xx, yy, d.r * 3);
        g.addColorStop(0, `rgba(${d.c},${d.a})`);
        g.addColorStop(1, `rgba(${d.c},0)`);
        x.fillStyle = g;
        x.beginPath();
        x.arc(xx, yy, d.r * 3, 0, 7);
        x.fill();
      }
      const fade = home ? Math.max(0, 1 - scrollY / (H * 1.2)) : 0;
      if (fade > 0) {
        const cx = W * .5, amp = Math.min(W * .09, 120), top = -H * .05, span = H * 1.1, turns = 3.2;
        const pts = [];
        for (let s = 0; s < 2; s++) for (let i = 0; i < N; i++) {
          const k = i / (N - 1), ph = k * turns * Math.PI * 2 + t * .6 + s * Math.PI;
          const z = Math.cos(ph);
          pts.push({
            x: cx + Math.sin(ph) * amp,
            y: top + k * span,
            z: z,
            c: pal(s ? 1 - k * .2 : k * .2),
            k: k
          });
        }
        x.lineWidth = 1;
        for (let i = 0; i < N; i += 5) {
          const a = pts[i], b = pts[i + N];
          x.strokeStyle = `rgba(150,120,220,${.12 * fade})`;
          x.beginPath();
          x.moveTo(a.x, a.y);
          x.lineTo(b.x, b.y);
          x.stroke();
        }
        pts.sort((a, b) => a.z - b.z);
        for (const p of pts) {
          const depth = (p.z + 1) / 2, r = 1.2 + depth * 2.6, al = (.25 + depth * .75) * fade;
          const g = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
          g.addColorStop(0, `rgba(255,255,255,${al * .9})`);
          g.addColorStop(.25, `rgba(${p.c},${al})`);
          g.addColorStop(1, `rgba(${p.c},0)`);
          x.fillStyle = g;
          x.beginPath();
          x.arc(p.x, p.y, r * 3, 0, 7);
          x.fill();
        }
      }
      x.globalCompositeOperation = "source-over";
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if (root.classList.contains("no-webgl")) start();
  new MutationObserver(() => {
    if (root.classList.contains("no-webgl")) start();
  }).observe(root, {
    attributes: true,
    attributeFilter: [ "class" ]
  });
})();