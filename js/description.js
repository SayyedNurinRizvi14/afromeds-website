(() => {
  const CONFIG = {
    ease: "0.22,1,0.36,1",
    dur: {
      s: .6,
      m: .9,
      l: 1.4
    },
    product: {
      name: "Cell washer centrifuge",
      maxRpm: 4e3,
      maxRcf: 2e3,
      gallery: [ "../assets/products/cwc/1.webp", "../assets/products/cwc/2.webp", "../assets/products/cwc/3.webp", "../assets/products/cwc/4.webp", "../assets/products/cwc/5.webp" ]
    },
    quoteEndpoint: "",
    contact: window.AFRO_CONTACT,
    related: [ {
      name: "Blood serum centrifuge",
      cat: "Laboratory",
      file: "../assets/products/lab-1.webp"
    }, {
      name: "Blood bank refrigerator",
      cat: "Cold chain",
      file: "../assets/products/cold-2.webp"
    }, {
      name: "Blood cell counter",
      cat: "Diagnostics",
      file: "../assets/products/diag-2.webp"
    }, {
      name: "Biochemical incubator",
      cat: "Laboratory",
      file: "../assets/products/lab-2.webp"
    }, {
      name: "Biological microscope",
      cat: "Microscopy",
      file: "../assets/products/micro-1.webp"
    }, {
      name: "Real-time PCR system",
      cat: "Diagnostics",
      file: "../assets/products/diag-1.webp"
    }, {
      name: "Class II biosafety cabinet",
      cat: "Sterilization",
      file: "../assets/products/steril-2.webp"
    }, {
      name: "−86 °C ULT upright freezer",
      cat: "Cold chain",
      file: "../assets/products/cold-1.webp"
    }, {
      name: "UV-Vis spectrophotometer",
      cat: "Analytical",
      file: "../assets/products/anal-1.webp"
    }, {
      name: "Bench-top autoclave",
      cat: "Sterilization",
      file: "../assets/products/steril-1.webp"
    } ],
    tiers: {
      high: {
        rotor: 6e4,
        dust: 7e3,
        dpr: 2,
        bloom: true,
        streak: 0
      },
      medium: {
        rotor: 3e4,
        dust: 3500,
        dpr: 2,
        bloom: true,
        streak: 0
      },
      low: {
        rotor: 16e3,
        dust: 1800,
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
  const sstep = (a, b, v) => {
    const t = clamp((v - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
  const isMobile = () => matchMedia("(max-width: 760px)").matches || innerWidth / innerHeight <= .8;
  const hfov = d => {
    const a = innerWidth / innerHeight;
    return a >= 1.6 ? d : 2 * Math.atan(Math.tan(d * Math.PI / 360) * 1.6 / a) * 180 / Math.PI;
  };
  const fitView = (cam, sel) => {
    const el = document.querySelector(sel), sec = el && (el.closest("section") || el);
    if (!el) return;
    let right = 0;
    const measure = () => {
      right = el.getBoundingClientRect().right + 24;
    };
    measure();
    addEventListener("resize", () => setTimeout(measure, 80));
    addEventListener("load", measure);
    let last = "";
    (function tick() {
      const W = innerWidth, H = innerHeight;
      let s = 1, x = 0, y = 0;
      if (right && !isMobile() && W < 1440) {
        const b = sec.getBoundingClientRect().bottom, k = Math.max(0, Math.min(1, (b - H * .45) / (H * .45)));
        const f0 = Math.min(.5, right / 1440), f = f0 + (Math.min(.64, right / W) - f0) * k;
        if (f > f0 + .004) {
          s = (1 - f) / (1 - f0);
          x = -(W * (f - f0 * s));
          y = -(H * (1 - s) / 2);
        }
      }
      const key = `${s.toFixed(4)}|${x.toFixed(1)}|${W}|${H}`;
      if (key !== last) {
        last = key;
        if (s === 1) cam.clearViewOffset(); else cam.setViewOffset(W * s, H * s, x, y, W, H);
      }
      requestAnimationFrame(tick);
    })();
  };
  const coarse = matchMedia("(pointer: coarse)").matches;
  const TAU = Math.PI * 2;
  const STILL = new URLSearchParams(location.search).has("still");
  const state = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    stage: 0,
    after: 0,
    mouse: {
      nx: 0,
      ny: 0
    },
    view: 0
  };
  try {
    const s = localStorage.getItem("afro-rm");
    if (s !== null) state.reduced = s === "1";
  } catch {}
  document.documentElement.classList.toggle("rm", state.reduced);
  window.__afroReady = true;
  gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText);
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
  gsap.ticker.add(t => {
    lenis && lenis.raf(t * 1e3);
  });
  gsap.ticker.lagSmoothing(0);
  async function loadShader(name) {
    if (window.__SHADERS && window.__SHADERS[name]) return window.__SHADERS[name];
    const r = await fetch(`../shaders/${name}`);
    if (!r.ok) throw new Error("shader " + name);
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
      const dbg = gl.getExtension("WEBGL_debug_renderer_info");
      const gpu = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "" : "";
      const weak = /mali-4|mali-t|mali-g5|adreno \(tm\) [1-5]\d\d|powervr|intel.*hd graphics [2-5]/i.test(gpu), cores = navigator.hardwareConcurrency || 4;
      if (coarse || isMobile()) name = weak || cores <= 4 ? "low" : "medium"; else if (weak || cores <= 2) name = "medium";
      if (/swiftshader|llvmpipe/i.test(gpu)) name = "low";
    } catch {
      name = "medium";
    }
    const q = new URLSearchParams(location.search).get("q");
    if (q && CONFIG.tiers[q]) name = q;
    return name;
  }
  let GL = null;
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
    const scene = new THREE.Scene;
    const camera = new THREE.PerspectiveCamera(isMobile() ? 48 : hfov(32), innerWidth / innerHeight, .1, 100);
    camera.position.set(0, .2, 7);
    fitView(camera, ".pd-copy");
    const clock = new THREE.Clock;
    const colorspace = s => s.includes("colorspace_fragment") ? s : s.replace(/}\s*$/, "  #include <colorspace_fragment>\n}");
    const [dv, pf, gf] = await Promise.all([ "dust.vert.glsl", "particles.frag.glsl", "grade.frag.glsl" ].map(loadShader));
    const R = Math.random;
    const group = new THREE.Group;
    scene.add(group);
    const D = tier.dust, dg = new THREE.BufferGeometry, dp = new Float32Array(D * 3), dc = new Float32Array(D * 3), dr = new Float32Array(D);
    const pal = [ [ 0, .178, .497 ], [ .107, .03, .351 ], [ .863, .027, .041 ], [ .6, .65, .75 ] ];
    for (let i = 0; i < D; i++) {
      dp[i * 3] = (R() - .5) * 26;
      dp[i * 3 + 1] = (R() - .5) * 15;
      dp[i * 3 + 2] = -14 + R() * 18;
      const c = pal[R() < .38 ? 0 : R() < .55 ? 1 : R() < .75 ? 2 : 3], b = .25 + R() * .5;
      dc[i * 3] = c[0] * b;
      dc[i * 3 + 1] = c[1] * b;
      dc[i * 3 + 2] = c[2] * b;
      dr[i] = R();
    }
    dg.setAttribute("position", new THREE.BufferAttribute(dp, 3));
    dg.setAttribute("aColor", new THREE.BufferAttribute(dc, 3));
    dg.setAttribute("aRand", new THREE.BufferAttribute(dr, 1));
    const uTime = {
      value: 0
    }, uPR = {
      value: renderer.getPixelRatio()
    }, uFocus = {
      value: 7
    };
    const dust = new THREE.Points(dg, new THREE.ShaderMaterial({
      vertexShader: dv,
      fragmentShader: colorspace(pf),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: uTime,
        uSize: {
          value: 1.1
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
    }));
    dust.frustumCulled = false;
    scene.add(dust);
    const N = tier.rotor, rg = new THREE.BufferGeometry, aA = new Float32Array(N), aR = new Float32Array(N), aY = new Float32Array(N), aRand = new Float32Array(N), aRing = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const ring = R() < .62 ? 0 : R() < .7 ? 1 : 2;
      aRing[i] = ring;
      aA[i] = R() * TAU;
      aRand[i] = R();
      if (ring === 0) {
        aR[i] = 2.05 + (R() - .5) * .22 + Math.pow(R(), 3) * .25;
        aY[i] = (R() - .5) * .08;
      } else if (ring === 1) {
        aR[i] = 1.55 + (R() - .5) * .08;
        aY[i] = (R() - .5) * .04;
      } else {
        aR[i] = R() * 1.6;
        aY[i] = 0;
      }
    }
    rg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    [ [ "aA", aA ], [ "aR", aR ], [ "aY", aY ], [ "aRand", aRand ], [ "aRing", aRing ] ].forEach(([n, a]) => rg.setAttribute(n, new THREE.BufferAttribute(a, 1)));
    const rU = {
      uTime: uTime,
      uPixelRatio: uPR,
      uAngle: {
        value: 0
      },
      uSpin: {
        value: 0
      },
      uSize: {
        value: tierName === "low" ? 2.4 : 1.6
      },
      uOpacity: {
        value: 1
      },
      uFocus: uFocus
    };
    const rotor = new THREE.Points(rg, new THREE.ShaderMaterial({
      uniforms: rU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime, uPixelRatio, uAngle, uSpin, uSize, uFocus; attribute float aA, aR, aY, aRand, aRing;\n      varying vec3 vColor; varying float vAlpha;\n      vec3 pal(float t){ vec3 b=vec3(0.0,0.178,0.497), p=vec3(0.107,0.03,0.351), r=vec3(0.863,0.027,0.041); t=fract(t); return t<0.5? mix(b,p,t*2.0): mix(p,r,(t-0.5)*2.0); }\n      void main(){\n        float sp = aRing < 0.5 ? 1.0 : aRing < 1.5 ? -0.6 : 0.25;\n        float a = aA + uAngle * sp * (0.85 + aRand * 0.3);\n        float y = aRing < 1.5 ? -0.42 + aY + (aRing < 0.5 ? sin(a*3.0 + uTime)*0.02*(1.0-uSpin) : 0.25) : -1.02;\n        vec3 p = vec3(cos(a) * aR, y, sin(a) * aR);\n        if(aRing > 1.5) p.xz *= 1.0 + uSpin*0.12*sin(aRand*40.0 + uTime*3.0);\n        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;\n        float coc = clamp(abs(-mv.z - uFocus) / uFocus * 1.2, 0.0, 1.0);\n        gl_PointSize = min(uSize * (0.6 + aRand) * (1.0 + coc * 4.0) * (1.0 + uSpin * 0.6) * uPixelRatio * (7.0 / -mv.z), 48.0);\n        vColor = pal(a / 6.2831 * (aRing < 0.5 ? 1.0 : 2.0)) * (aRing > 1.5 ? 0.5 : 1.0) * (1.0 + uSpin * 1.4);\n        vAlpha = (0.35 + 0.65 * fract(aRand * 7.1)) / (1.0 + coc * coc * 10.0) * (aRing > 1.5 ? 0.35 + uSpin * 0.4 : 1.0);\n      }`,
      fragmentShader: `uniform float uOpacity; varying vec3 vColor; varying float vAlpha;\n      void main(){ float d = length(gl_PointCoord - 0.5); if(d > 0.5) discard; float s = smoothstep(0.5, 0.0, d);\n        gl_FragColor = vec4(vColor * (1.4 + s * 2.0), s * s * vAlpha * uOpacity);\n        #include <colorspace_fragment>\n      }`
    }));
    rotor.frustumCulled = false;
    rotor.renderOrder = 2;
    group.add(rotor);
    const texs = await Promise.all(CONFIG.product.gallery.map(src => loadImg(src).then(img => {
      const t = new THREE.Texture(img);
      t.colorSpace = THREE.NoColorSpace;
      t.anisotropy = 8;
      t.needsUpdate = true;
      t.userData.asp = img.width / img.height;
      return t;
    })));
    const sU = {
      uA: {
        value: texs[0]
      },
      uB: {
        value: texs[0]
      },
      uAspA: {
        value: texs[0].userData.asp
      },
      uAspB: {
        value: texs[0].userData.asp
      },
      uMix: {
        value: 0
      },
      uOpacity: {
        value: 1
      },
      uTime: uTime
    };
    const sV = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }";
    const sF = refl => `uniform sampler2D uA, uB; uniform float uAspA, uAspB, uMix, uOpacity, uTime; varying vec2 vUv;\n    vec4 fit(sampler2D t, float a, vec2 uv){ vec2 q = a < 1.0 ? vec2((uv.x - 0.5) / a + 0.5, uv.y) : vec2(uv.x, uv.y * a);\n      if(q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) return vec4(0.0); return texture2D(t, q); }\n    void main(){ vec2 uv = ${refl ? "vec2(vUv.x, 1.0 - vUv.y)" : "vUv"};\n      vec2 cell = floor(uv * 26.0); float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);\n      float g = sin(3.14159 * uMix); vec2 u2 = uv; u2.x += (fract(h * 13.0 + floor(uTime * 16.0)) - 0.5) * 0.05 * g * step(0.5, h);\n      vec4 c = mix(fit(uA, uAspA, u2), fit(uB, uAspB, u2), step(h, uMix));\n      float a = c.a * uOpacity ${refl ? "* 0.2 * smoothstep(0.62, 1.0, vUv.y)" : ""};\n      if(a < 0.01) discard;\n      gl_FragColor = vec4(c.rgb, a);\n      #include <colorspace_fragment>\n    }`;
    const SZ = 2.5, plane = new THREE.PlaneGeometry(SZ, SZ);
    const sprite = new THREE.Mesh(plane, new THREE.ShaderMaterial({
      uniforms: sU,
      vertexShader: sV,
      fragmentShader: sF(false),
      transparent: true,
      depthWrite: true
    }));
    const refl = new THREE.Mesh(plane, new THREE.ShaderMaterial({
      uniforms: sU,
      vertexShader: sV,
      fragmentShader: sF(true),
      transparent: true,
      depthWrite: false
    }));
    sprite.position.y = SZ / 2 - 1.02;
    refl.position.y = -SZ / 2 - 1.02;
    sprite.renderOrder = 1;
    refl.renderOrder = 1;
    group.add(sprite, refl);
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uSpin: rU.uSpin,
        uOpacity: rU.uOpacity
      },
      vertexShader: sV,
      fragmentShader: `uniform float uSpin, uOpacity; varying vec2 vUv; void main(){ float d = length(vUv - 0.5) * 2.0;\n      vec3 c = mix(vec3(0.11,0.03,0.35), vec3(0.0,0.18,0.5), smoothstep(0.0, 0.8, d)); float a = smoothstep(1.0, 0.0, d) * (0.25 + uSpin * 0.35) * uOpacity;\n      gl_FragColor = vec4(c * 1.6, a);\n      #include <colorspace_fragment>\n    }`
    }));
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = -1.03;
    group.add(halo);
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
          value: 1.2
        },
        uPulse: {
          value: 0
        }
      },
      vertexShader: sV,
      fragmentShader: gf
    });
    composer.addPass(grade);
    let busy = false, cur = 0;
    function show(i) {
      if (i === cur || busy) return;
      busy = true;
      sU.uB.value = texs[i];
      sU.uAspB.value = texs[i].userData.asp;
      if (!state.reduced) gsap.fromTo(grade.uniforms.uPulse, {
        value: .5
      }, {
        value: 0,
        duration: .8
      });
      gsap.to(sU.uMix, {
        value: 1,
        duration: state.reduced ? .01 : 1,
        ease: "power2.inOut",
        onComplete: () => {
          sU.uA.value = texs[i];
          sU.uAspA.value = texs[i].userData.asp;
          sU.uMix.value = 0;
          cur = i;
          busy = false;
        }
      });
    }
    let angle = 0, spinS = 0, running = true, gx = 0, gy = 0, gs = 1;
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      clock.getDelta();
    });
    function frame() {
      if (!running) return;
      const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
      uTime.value = t;
      const k = state.reduced || STILL ? 20 : 4;
      const spin = sstep(.04, .8, state.stage);
      spinS = STILL ? spin : damp(spinS, spin, 3, dt);
      rU.uSpin.value = spinS;
      const rpm = spinS * CONFIG.product.maxRpm;
      angle += (.25 + (state.reduced ? 0 : rpm / CONFIG.product.maxRpm * 9)) * dt;
      rU.uAngle.value = angle;
      readout(rpm);
      const mob = isMobile();
      gx = damp(gx, mob ? 0 : innerWidth < 1100 ? .35 : .45, k, dt);
      gy = damp(gy, mob ? .95 : -.05, k, dt);
      gs = damp(gs, mob ? .62 : .82, k, dt);
      group.position.set(gx + state.after * (mob ? 0 : 1.4), gy - state.after * .3, 0);
      group.scale.setScalar(gs);
      sU.uOpacity.value = 1 - state.after * .85;
      rU.uOpacity.value = 1 - state.after * .55;
      group.rotation.y = damp(group.rotation.y, state.mouse.nx * .12, 3, dt);
      const cx = Math.sin(state.stage * 1.4) * -.5 + state.mouse.nx * .25, cy = .25 + state.stage * .35 - state.mouse.ny * .15;
      camera.position.x = damp(camera.position.x, cx, k, dt);
      camera.position.y = damp(camera.position.y, cy, k, dt);
      camera.position.z = damp(camera.position.z, 7 - state.stage * .5, k, dt);
      camera.lookAt(0, gy * gs * .5 - .15, 0);
      uFocus.value = camera.position.length();
      grade.uniforms.uTime.value = t;
      composer.render();
    }
    addEventListener("resize", () => {
      camera.aspect = innerWidth / innerHeight;
      camera.fov = isMobile() ? 48 : hfov(32);
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight, false);
      composer.setSize(innerWidth, innerHeight);
      grade.uniforms.uRes.value.set(innerWidth, innerHeight);
    });
    addEventListener("pagehide", () => {
      rg.dispose();
      dg.dispose();
      plane.dispose();
      texs.forEach(t => t.dispose());
      renderer.dispose();
    });
    GL = {
      frame: frame,
      show: show
    };
    return GL;
  }
  const ro = {
    rpm: $("#roRpm"),
    rcf: $("#roRcf"),
    bar: $("#roBar"),
    note: $("#roNote")
  };
  let lastRo = -1;
  function readout(rpm) {
    const r = Math.round(rpm / 10) * 10;
    if (r === lastRo) return;
    lastRo = r;
    const rcf = CONFIG.product.maxRcf * Math.pow(rpm / CONFIG.product.maxRpm, 2);
    ro.rpm.textContent = String(r).padStart(4, "0");
    ro.rcf.textContent = String(Math.round(rcf)).padStart(4, "0");
    ro.bar.style.width = (rpm / CONFIG.product.maxRpm * 100).toFixed(1) + "%";
    ro.note.textContent = r >= CONFIG.product.maxRpm - 10 ? "Maximum speed · HLA rotor" : r > 0 ? "Accelerating" : "Scroll to spin up";
  }
  $$(".thumb").forEach(b => b.addEventListener("click", () => {
    const i = +b.dataset.i;
    $$(".thumb").forEach(x => x.classList.toggle("on", x === b));
    GL && GL.show(i);
  }));
  $("#relTrack").innerHTML = CONFIG.related.map(p => `<a class="rel" href="${p.cat === "Laboratory" ? "category.html" : "#"}" ${p.cat === "Laboratory" ? "" : `data-quote data-product="${p.name}"`} data-cursor><div class="rel-media"><img src="${p.file}" alt="${p.name}" loading="lazy" decoding="async"></div>\n  <div class="rel-body"><span class="mono">${p.cat}</span><h3>${p.name}</h3><span class="q">${p.cat === "Laboratory" ? "View in catalogue →" : "Request a quote →"}</span></div></a>`).join("");
  ScrollTrigger.create({
    trigger: "#stage",
    start: "top top",
    end: "bottom bottom",
    onUpdate: s => state.stage = s.progress
  });
  ScrollTrigger.create({
    trigger: "#features",
    start: "top bottom",
    end: "top 30%",
    onUpdate: s => state.after = s.progress,
    onLeaveBack: () => state.after = 0
  });
  gsap.to(".pd-copy", {
    opacity: 0,
    y: -30,
    ease: "none",
    scrollTrigger: {
      trigger: "#stage",
      start: "75% bottom",
      end: "bottom 60%",
      scrub: true
    }
  });
  if (!isMobile()) {
    const track = $("#relTrack");
    gsap.to(track, {
      x: () => -(track.scrollWidth - innerWidth + 80),
      ease: "none",
      scrollTrigger: {
        trigger: "#related",
        start: "top top",
        end: () => "+=" + (track.scrollWidth - innerWidth + 80),
        pin: ".rel-pin",
        scrub: true,
        invalidateOnRefresh: true
      }
    });
  }
  if (!state.reduced) {
    $$(".reveal-lines").forEach(el => {
      const s = SplitText.create(el, {
        type: "lines",
        mask: "lines"
      });
      gsap.from(s.lines, {
        yPercent: 110,
        duration: CONFIG.dur.l,
        stagger: .08,
        scrollTrigger: {
          trigger: el,
          start: "top 85%"
        }
      });
    });
    gsap.from(".feat li", {
      y: 40,
      opacity: 0,
      stagger: .06,
      duration: CONFIG.dur.l,
      scrollTrigger: {
        trigger: "#featList",
        start: "top 85%"
      }
    });
    gsap.from(".spec tbody tr", {
      opacity: 0,
      x: -12,
      stagger: .03,
      duration: CONFIG.dur.m,
      scrollTrigger: {
        trigger: ".spec-grid",
        start: "top 80%"
      }
    });
  }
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
  $$("[data-quote]").forEach(el => el.addEventListener("click", e => {
    e.preventDefault();
    openQuote(el.dataset.product);
  }));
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
  $$("[data-whatsapp]").forEach(a => {
    if (CONFIG.contact.whatsapp) {
      a.href = `https://wa.me/${CONFIG.contact.whatsapp}`;
      a.target = "_blank";
      a.rel = "noopener";
    } else a.addEventListener("click", e => {
      e.preventDefault();
      openQuote(CONFIG.product.name);
      $("#formNote").textContent = "WhatsApp number not added yet (CONFIG.contact.whatsapp).";
    });
  });
  const cur = $(".cursor");
  const qx = gsap.quickTo(cur, "x", {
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
  $$("a,button,[data-cursor]").forEach(el => {
    el.addEventListener("pointerenter", () => cur.classList.add("hover"));
    el.addEventListener("pointerleave", () => cur.classList.remove("hover"));
  });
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
    gsap.fromTo(".pd-title span", {
      clipPath: "inset(0 0 100% 0)",
      yPercent: 40
    }, {
      clipPath: "inset(0 0 0% 0)",
      yPercent: 0,
      stagger: .12,
      duration: CONFIG.dur.l,
      delay: .3
    });
    gsap.from([ ".pd-copy .eyebrow", ".pd-lede", ".chips li", ".pd-copy .cta-row", ".pd-readout", ".gallery", ".nav > *" ], {
      opacity: 0,
      y: 18,
      stagger: .05,
      duration: CONFIG.dur.l,
      delay: .5
    });
  }
  (async () => {
    try {
      const gl = await Promise.race([ initGL(), new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 15e3)) ]);
      gsap.ticker.add(gl.frame);
    } catch (e) {
      console.warn("WebGL unavailable → static fallback", e);
      document.documentElement.classList.add("no-webgl");
      const img = document.createElement("img");
      img.className = "pd-static";
      img.src = CONFIG.product.gallery[0];
      img.alt = CONFIG.product.name;
      $(".pd-sticky").appendChild(img);
      $$(".thumb").forEach(b => b.addEventListener("click", () => img.src = CONFIG.product.gallery[+b.dataset.i]));
    }
    await Promise.race([ document.fonts.ready, new Promise(r => setTimeout(r, 2e3)) ]);
    intro();
    ScrollTrigger.refresh();
  })();
})();