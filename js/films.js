(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [ ...r.querySelectorAll(s) ];
  const STILL = new URLSearchParams(location.search).has("still");
  const mob = innerWidth < 900;
  const reel = $("#reelFrame"), vid = $("#reelVideo"), fb = $("#reelFallback");
  if (reel) {
    fb.innerHTML = [ "cwc/1.webp", "cold-1.webp", "steril-2.webp", "anal-1.webp", "micro-1.webp", "diag-1.webp", "steril-1.webp" ].map(f => `<img src="../assets/products/${f}" alt="">`).join("");
    const ims = $$("img", fb);
    let i = 0;
    const tick = () => {
      ims.forEach((im, k) => im.classList.toggle("on", k === i));
      i = (i + 1) % ims.length;
    };
    tick();
    const timer = setInterval(tick, 2600);
    vid.addEventListener("playing", () => {
      reel.classList.add("playing");
      clearInterval(timer);
    }, {
      once: true
    });
    vid.addEventListener("error", () => vid.remove());
    new IntersectionObserver(es => es.forEach(e => {
      if (!vid.isConnected) return;
      e.isIntersecting ? vid.play().catch(() => {}) : vid.pause();
    }), {
      threshold: .05
    }).observe(reel);
    $("#reelSound").addEventListener("click", e => {
      vid.muted = !vid.muted;
      e.currentTarget.textContent = vid.muted ? "Sound on" : "Sound off";
      if (!vid.muted) vid.play().catch(() => {});
    });
    if (window.gsap && window.ScrollTrigger) {
      gsap.timeline({
        scrollTrigger: {
          trigger: "#reel",
          start: "top top",
          end: "bottom bottom",
          scrub: STILL ? false : 1
        }
      }).fromTo(reel, {
        clipPath: mob ? "inset(30% 6% 14% 6% round 22px)" : "inset(34% 26% 10% 26% round 28px)"
      }, {
        clipPath: "inset(0% 0% 0% 0% round 0px)",
        ease: "power2.inOut",
        duration: 1
      }, 0).fromTo("#reelVideo, #reelFallback", {
        scale: 1.25
      }, {
        scale: 1,
        ease: "power2.out",
        duration: 1
      }, 0).to(".reel-head", {
        yPercent: -60,
        opacity: 0,
        ease: "power2.in",
        duration: .45
      }, .1);
    }
  }
  const fm = $("#filmMedia"), fv = $("#filmVideo");
  if (fm && fv) {
    fv.addEventListener("playing", () => fm.classList.add("playing"), {
      once: true
    });
    fv.addEventListener("error", () => fv.remove());
    new IntersectionObserver(es => es.forEach(e => {
      if (!fv.isConnected) return;
      e.isIntersecting ? fv.play().catch(() => {}) : fv.pause();
    }), {
      threshold: .1
    }).observe(fm);
  }
  addEventListener("load", () => window.ScrollTrigger && ScrollTrigger.refresh());
})();