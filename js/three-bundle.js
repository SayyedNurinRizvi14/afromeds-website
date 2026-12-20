(() => {
  var Up = Object.defineProperty;
  var Dp = (r, t) => {
    for (var e in t) Up(r, e, {
      get: t[e],
      enumerable: !0
    });
  };
  var wu = {};
  Dp(wu, {
    ACESFilmicToneMapping: () => dl,
    AddEquation: () => Qn,
    AddOperation: () => Of,
    AdditiveAnimationBlendMode: () => _u,
    AdditiveBlending: () => nr,
    AgXToneMapping: () => fl,
    AlphaFormat: () => Hf,
    AlwaysCompare: () => ap,
    AlwaysDepth: () => Pf,
    AlwaysStencilFunc: () => Wc,
    AmbientLight: () => Qo,
    AnimationAction: () => ol,
    AnimationClip: () => Hi,
    AnimationLoader: () => Mh,
    AnimationMixer: () => Oh,
    AnimationObjectGroup: () => Fh,
    AnimationUtils: () => sy,
    ArcCurve: () => xo,
    ArrayCamera: () => so,
    ArrowHelper: () => ru,
    AttachedBindMode: () => xc,
    Audio: () => rl,
    AudioAnalyser: () => Dh,
    AudioContext: () => qr,
    AudioListener: () => Ih,
    AudioLoader: () => Ph,
    AxesHelper: () => au,
    BackSide: () => Ce,
    BasicDepthPacking: () => Kf,
    BasicShadowMap: () => Bp,
    BatchedMesh: () => mo,
    Bone: () => Ar,
    BooleanKeyframeTrack: () => Hn,
    Box2: () => qh,
    Box3: () => Pe,
    Box3Helper: () => iu,
    BoxGeometry: () => kn,
    BoxHelper: () => nu,
    BufferAttribute: () => Kt,
    BufferGeometry: () => Ot,
    BufferGeometryLoader: () => sl,
    ByteType: () => Vf,
    Cache: () => Dn,
    Camera: () => Ss,
    CameraHelper: () => eu,
    CanvasTexture: () => gh,
    CapsuleGeometry: () => Eo,
    CatmullRomCurve3: () => vo,
    CineonToneMapping: () => ul,
    CircleGeometry: () => To,
    ClampToEdgeWrapping: () => Oe,
    Clock: () => Ps,
    Color: () => ct,
    ColorKeyframeTrack: () => kr,
    ColorManagement: () => $t,
    CompressedArrayTexture: () => ph,
    CompressedCubeTexture: () => mh,
    CompressedTexture: () => Ts,
    CompressedTextureLoader: () => Sh,
    ConeGeometry: () => wo,
    ConstantAlphaFactor: () => Af,
    ConstantColorFactor: () => Tf,
    CubeCamera: () => no,
    CubeReflectionMapping: () => Vn,
    CubeRefractionMapping: () => ii,
    CubeTexture: () => Di,
    CubeTextureLoader: () => bh,
    CubeUVReflectionMapping: () => Ls,
    CubicBezierCurve: () => Cr,
    CubicBezierCurve3: () => yo,
    CubicInterpolant: () => qo,
    CullFaceBack: () => fc,
    CullFaceFront: () => uf,
    CullFaceFrontBack: () => Op,
    CullFaceNone: () => hf,
    Curve: () => tn,
    CurvePath: () => bo,
    CustomBlending: () => ff,
    CustomToneMapping: () => Bf,
    CylinderGeometry: () => As,
    Cylindrical: () => Xh,
    Data3DTexture: () => _r,
    DataArrayTexture: () => vs,
    DataTexture: () => On,
    DataTextureLoader: () => Gr,
    DataUtils: () => Is,
    DecrementStencilOp: () => $p,
    DecrementWrapStencilOp: () => Qp,
    DefaultLoadingManager: () => Ep,
    DepthFormat: () => ei,
    DepthStencilFormat: () => Ui,
    DepthTexture: () => br,
    DetachedBindMode: () => zf,
    DirectionalLight: () => Ko,
    DirectionalLightHelper: () => tu,
    DiscreteInterpolant: () => Yo,
    DisplayP3ColorSpace: () => _l,
    DodecahedronGeometry: () => Ao,
    DoubleSide: () => vn,
    DstAlphaFactor: () => yf,
    DstColorFactor: () => Sf,
    DynamicCopyUsage: () => fm,
    DynamicDrawUsage: () => om,
    DynamicReadUsage: () => hm,
    EdgesGeometry: () => Ro,
    EllipseCurve: () => ws,
    EqualCompare: () => np,
    EqualDepth: () => If,
    EqualStencilFunc: () => nm,
    EquirectangularReflectionMapping: () => sr,
    EquirectangularRefractionMapping: () => rr,
    Euler: () => xr,
    EventDispatcher: () => pn,
    ExtrudeGeometry: () => Co,
    FileLoader: () => mn,
    Float16BufferAttribute: () => eh,
    Float32BufferAttribute: () => gt,
    Float64BufferAttribute: () => nh,
    FloatType: () => We,
    Fog: () => lo,
    FogExp2: () => oo,
    FramebufferTexture: () => fh,
    FrontSide: () => zn,
    Frustum: () => Ni,
    GLBufferAttribute: () => kh,
    GLSL1: () => mm,
    GLSL3: () => Xc,
    GreaterCompare: () => ip,
    GreaterDepth: () => Df,
    GreaterEqualCompare: () => rp,
    GreaterEqualDepth: () => Uf,
    GreaterEqualStencilFunc: () => am,
    GreaterStencilFunc: () => sm,
    GridHelper: () => Qh,
    Group: () => jn,
    HalfFloatType: () => Le,
    HemisphereLight: () => Jo,
    HemisphereLightHelper: () => Kh,
    IcosahedronGeometry: () => Po,
    ImageBitmapLoader: () => Ch,
    ImageLoader: () => Gi,
    ImageUtils: () => gr,
    IncrementStencilOp: () => Jp,
    IncrementWrapStencilOp: () => Kp,
    InstancedBufferAttribute: () => oi,
    InstancedBufferGeometry: () => il,
    InstancedInterleavedBuffer: () => Vh,
    InstancedMesh: () => po,
    Int16BufferAttribute: () => jc,
    Int32BufferAttribute: () => th,
    Int8BufferAttribute: () => $c,
    IntType: () => hu,
    InterleavedBuffer: () => Es,
    InterleavedBufferAttribute: () => Fi,
    Interpolant: () => zi,
    InterpolateDiscrete: () => lr,
    InterpolateLinear: () => cr,
    InterpolateSmooth: () => Ja,
    InvertStencilOp: () => jp,
    KeepStencilOp: () => Ti,
    KeyframeTrack: () => en,
    LOD: () => ho,
    LatheGeometry: () => Dr,
    Layers: () => ys,
    LessCompare: () => ep,
    LessDepth: () => Lf,
    LessEqualCompare: () => vu,
    LessEqualDepth: () => ir,
    LessEqualStencilFunc: () => im,
    LessStencilFunc: () => em,
    Light: () => Sn,
    LightProbe: () => el,
    Line: () => Mn,
    Line3: () => Yh,
    LineBasicMaterial: () => Ie,
    LineCurve: () => Pr,
    LineCurve3: () => Mo,
    LineDashedMaterial: () => Xo,
    LineLoop: () => go,
    LineSegments: () => on,
    LinearDisplayP3ColorSpace: () => Zr,
    LinearEncoding: () => xu,
    LinearFilter: () => ae,
    LinearInterpolant: () => Vr,
    LinearMipMapLinearFilter: () => Gp,
    LinearMipMapNearestFilter: () => Hp,
    LinearMipmapLinearFilter: () => si,
    LinearMipmapNearestFilter: () => cu,
    LinearSRGBColorSpace: () => an,
    LinearToneMapping: () => cl,
    LinearTransfer: () => ur,
    Loader: () => ze,
    LoaderUtils: () => Xr,
    LoadingManager: () => Hr,
    LoopOnce: () => Zf,
    LoopPingPong: () => $f,
    LoopRepeat: () => Jf,
    LuminanceAlphaFormat: () => Wf,
    LuminanceFormat: () => Gf,
    MOUSE: () => Np,
    Material: () => Re,
    MaterialLoader: () => nl,
    MathUtils: () => Pm,
    Matrix3: () => Gt,
    Matrix4: () => Lt,
    MaxEquation: () => _c,
    Mesh: () => Zt,
    MeshBasicMaterial: () => Ze,
    MeshDepthMaterial: () => Er,
    MeshDistanceMaterial: () => Tr,
    MeshLambertMaterial: () => Go,
    MeshMatcapMaterial: () => Wo,
    MeshNormalMaterial: () => Ho,
    MeshPhongMaterial: () => Vo,
    MeshPhysicalMaterial: () => zo,
    MeshStandardMaterial: () => ci,
    MeshToonMaterial: () => ko,
    MinEquation: () => gc,
    MirroredRepeatWrapping: () => or,
    MixOperation: () => Ff,
    MultiplyBlending: () => mc,
    MultiplyOperation: () => Yr,
    NearestFilter: () => me,
    NearestMipMapLinearFilter: () => kp,
    NearestMipMapNearestFilter: () => Vp,
    NearestMipmapLinearFilter: () => $s,
    NearestMipmapNearestFilter: () => Qa,
    NeverCompare: () => tp,
    NeverDepth: () => Cf,
    NeverStencilFunc: () => tm,
    NoBlending: () => fn,
    NoColorSpace: () => Qe,
    NoToneMapping: () => Nn,
    NormalAnimationBlendMode: () => gl,
    NormalBlending: () => Li,
    NotEqualCompare: () => sp,
    NotEqualDepth: () => Nf,
    NotEqualStencilFunc: () => rm,
    NumberKeyframeTrack: () => Vi,
    Object3D: () => Qt,
    ObjectLoader: () => Rh,
    ObjectSpaceNormalMap: () => jf,
    OctahedronGeometry: () => Br,
    OneFactor: () => _f,
    OneMinusConstantAlphaFactor: () => Rf,
    OneMinusConstantColorFactor: () => wf,
    OneMinusDstAlphaFactor: () => Mf,
    OneMinusDstColorFactor: () => bf,
    OneMinusSrcAlphaFactor: () => Ka,
    OneMinusSrcColorFactor: () => vf,
    OrthographicCamera: () => aQz,
    P3Primaries: () => fr,
    PCFShadowMap: () => lu,
    PCFSoftShadowMap: () => df,
    PMREMGenerator: () => Sr,
    Path: () => Oi,
    PerspectiveCamera: () => ve,
    Plane: () => xn,
    PlaneGeometry: () => Mr,
    PlaneHelper: () => su,
    PointLight: () => Cs,
    PointLightHelper: () => $h,
    Points: () => _o,
    PointsMaterial: () => Rr,
    PolarGridHelper: () => jh,
    PolyhedronGeometry: () => li,
    PositionalAudio: () => Uh,
    PropertyBinding: () => te,
    PropertyMixer: () => al,
    QuadraticBezierCurve: () => Lr,
    QuadraticBezierCurve3: () => Ir,
    Quaternion: () => Be,
    QuaternionKeyframeTrack: () => hi,
    QuaternionLinearInterpolant: () => Zo,
    RED_GREEN_RGTC2_Format: () => Hc,
    RED_RGTC1_Format: () => Yf,
    REVISION: () => ll,
    RGBADepthPacking: () => Qf,
    RGBAFormat: () => qe,
    RGBAIntegerFormat: () => mu,
    RGBA_ASTC_10x10_Format: () => Fc,
    RGBA_ASTC_10x5_Format: () => Uc,
    RGBA_ASTC_10x6_Format: () => Dc,
    RGBA_ASTC_10x8_Format: () => Nc,
    RGBA_ASTC_12x10_Format: () => Oc,
    RGBA_ASTC_12x12_Format: () => Bc,
    RGBA_ASTC_4x4_Format: () => Tc,
    RGBA_ASTC_5x4_Format: () => wc,
    RGBA_ASTC_5x5_Format: () => Ac,
    RGBA_ASTC_6x5_Format: () => Rc,
    RGBA_ASTC_6x6_Format: () => Cc,
    RGBA_ASTC_8x5_Format: () => Pc,
    RGBA_ASTC_8x6_Format: () => Lc,
    RGBA_ASTC_8x8_Format: () => Ic,
    RGBA_BPTC_Format: () => Za,
    RGBA_ETC2_EAC_Format: () => Ec,
    RGBA_PVRTC_2BPPV1_Format: () => Sc,
    RGBA_PVRTC_4BPPV1_Format: () => Mc,
    RGBA_S3TC_DXT1_Format: () => Xa,
    RGBA_S3TC_DXT3_Format: () => qa,
    RGBA_S3TC_DXT5_Format: () => Ya,
    RGB_BPTC_SIGNED_Format: () => zc,
    RGB_BPTC_UNSIGNED_Format: () => Vc,
    RGB_ETC1_Format: () => gu,
    RGB_ETC2_Format: () => bc,
    RGB_PVRTC_2BPPV1_Format: () => yc,
    RGB_PVRTC_4BPPV1_Format: () => vc,
    RGB_S3TC_DXT1_Format: () => Wa,
    RGFormat: () => qf,
    RGIntegerFormat: () => pu,
    RawShaderMaterial: () => Rs,
    Ray: () => ri,
    Raycaster: () => Hh,
    Rec709Primaries: () => dr,
    RectAreaLight: () => jo,
    RedFormat: () => Xf,
    RedIntegerFormat: () => fu,
    ReinhardToneMapping: () => hl,
    RenderTarget: () => eo,
    RepeatWrapping: () => ar,
    ReplaceStencilOp: () => Zp,
    ReverseSubtractEquation: () => mf,
    RingGeometry: () => Lo,
    SIGNED_RED_GREEN_RGTC2_Format: () => Gc,
    SIGNED_RED_RGTC1_Format: () => kc,
    SRGBColorSpace: () => xe,
    SRGBTransfer: () => ne,
    Scene: () => bs,
    ShaderChunk: () => Vt,
    ShaderLib: () => un,
    ShaderMaterial: () => _e,
    ShadowMaterial: () => Bo,
    Shape: () => Bn,
    ShapeGeometry: () => Io,
    ShapePath: () => ou,
    ShapeUtils: () => yn,
    ShortType: () => kf,
    Skeleton: () => fo,
    SkeletonHelper: () => Jh,
    SkinnedMesh: () => uo,
    Source: () => In,
    Sphere: () => Ae,
    SphereGeometry: () => zr,
    Spherical: () => Wh,
    SphericalHarmonics3: () => tl,
    SplineCurve: () => Ur,
    SpotLight: () => $o,
    SpotLightHelper: () => Zh,
    Sprite: () => co,
    SpriteMaterial: () => wr,
    SrcAlphaFactor: () => $a,
    SrcAlphaSaturateFactor: () => Ef,
    SrcColorFactor: () => xf,
    StaticCopyUsage: () => dm,
    StaticDrawUsage: () => pr,
    StaticReadUsage: () => cm,
    StereoCamera: () => Lh,
    StreamCopyUsage: () => pm,
    StreamDrawUsage: () => lm,
    StreamReadUsage: () => um,
    StringKeyframeTrack: () => Gn,
    SubtractEquation: () => pf,
    SubtractiveBlending: () => pc,
    TOUCH: () => Fp,
    TangentSpaceNormalMap: () => ui,
    TetrahedronGeometry: () => Uo,
    Texture: () => ye,
    TextureLoader: () => Eh,
    TorusGeometry: () => Do,
    TorusKnotGeometry: () => No,
    Triangle: () => Un,
    TriangleFanDrawMode: () => qp,
    TriangleStripDrawMode: () => Xp,
    TrianglesDrawMode: () => Wp,
    TubeGeometry: () => Fo,
    TwoPassDoubleSide: () => zp,
    UVMapping: () => pl,
    Uint16BufferAttribute: () => vr,
    Uint32BufferAttribute: () => yr,
    Uint8BufferAttribute: () => Kc,
    Uint8ClampedBufferAttribute: () => Qc,
    Uniform: () => Bh,
    UniformsGroup: () => zh,
    UniformsLib: () => ot,
    UniformsUtils: () => Wn,
    UnsignedByteType: () => Fn,
    UnsignedInt248Type: () => ti,
    UnsignedIntType: () => Ln,
    UnsignedShort4444Type: () => uu,
    UnsignedShort5551Type: () => du,
    UnsignedShortType: () => ml,
    VSMShadowMap: () => _n,
    Vector2: () => X,
    Vector3: () => A,
    Vector4: () => ee,
    VectorKeyframeTrack: () => ki,
    VideoTexture: () => dh,
    WebGL1Renderer: () => ao,
    WebGL3DRenderTarget: () => Zc,
    WebGLArrayRenderTarget: () => Yc,
    WebGLCoordinateSystem: () => dn,
    WebGLCubeRenderTarget: () => io,
    WebGLMultipleRenderTargets: () => Jc,
    WebGLRenderTarget: () => Me,
    WebGLRenderer: () => ro,
    WebGLUtils: () => _p,
    WebGPUCoordinateSystem: () => _s,
    WireframeGeometry: () => Oo,
    WrapAroundEnding: () => hr,
    ZeroCurvatureEnding: () => Ri,
    ZeroFactor: () => gf,
    ZeroSlopeEnding: () => Ci,
    ZeroStencilOp: () => Yp,
    _SRGBAFormat: () => ja,
    createCanvasElement: () => lp,
    sRGBEncoding: () => ni
  });
  var ll = "160", Np = {
    LEFT: 0,
    MIDDLE: 1,
    RIGHT: 2,
    ROTATE: 0,
    DOLLY: 1,
    PAN: 2
  }, Fp = {
    ROTATE: 0,
    PAN: 1,
    DOLLY_PAN: 2,
    DOLLY_ROTATE: 3
  }, hf = 0, fc = 1, uf = 2, Op = 3, Bp = 0, lu = 1, df = 2, _n = 3, zn = 0, Ce = 1, vn = 2, zp = 2, fn = 0, Li = 1, nr = 2, pc = 3, mc = 4, ff = 5, Qn = 100, pf = 101, mf = 102, gc = 103, _c = 104, gf = 200, _f = 201, xf = 202, vf = 203, $a = 204, Ka = 205, yf = 206, Mf = 207, Sf = 208, bf = 209, Ef = 210, Tf = 211, wf = 212, Af = 213, Rf = 214, Cf = 0, Pf = 1, Lf = 2, ir = 3, If = 4, Uf = 5, Df = 6, Nf = 7, Yr = 0, Ff = 1, Of = 2, Nn = 0, cl = 1, hl = 2, ul = 3, dl = 4, Bf = 5, fl = 6, xc = "attached", zf = "detached", pl = 300, Vn = 301, ii = 302, sr = 303, rr = 304, Ls = 306, ar = 1e3, Oe = 1001, or = 1002, me = 1003, Qa = 1004, Vp = 1004, $s = 1005, kp = 1005, ae = 1006, cu = 1007, Hp = 1007, si = 1008, Gp = 1008, Fn = 1009, Vf = 1010, kf = 1011, ml = 1012, hu = 1013, Ln = 1014, We = 1015, Le = 1016, uu = 1017, du = 1018, ti = 1020, Hf = 1021, qe = 1023, Gf = 1024, Wf = 1025, ei = 1026, Ui = 1027, Xf = 1028, fu = 1029, qf = 1030, pu = 1031, mu = 1033, Wa = 33776, Xa = 33777, qa = 33778, Ya = 33779, vc = 35840, yc = 35841, Mc = 35842, Sc = 35843, gu = 36196, bc = 37492, Ec = 37496, Tc = 37808, wc = 37809, Ac = 37810, Rc = 37811, Cc = 37812, Pc = 37813, Lc = 37814, Ic = 37815, Uc = 37816, Dc = 37817, Nc = 37818, Fc = 37819, Oc = 37820, Bc = 37821, Za = 36492, zc = 36494, Vc = 36495, Yf = 36283, kc = 36284, Hc = 36285, Gc = 36286, Zf = 2200, Jf = 2201, $f = 2202, lr = 2300, cr = 2301, Ja = 2302, Ri = 2400, Ci = 2401, hr = 2402, gl = 2500, _u = 2501, Wp = 0, Xp = 1, qp = 2, xu = 3e3, ni = 3001, Kf = 3200, Qf = 3201, ui = 0, jf = 1, Qe = "", xe = "srgb", an = "srgb-linear", _l = "display-p3", Zr = "display-p3-linear", ur = "linear", ne = "srgb", dr = "rec709", fr = "p3", Yp = 0, Ti = 7680, Zp = 7681, Jp = 7682, $p = 7683, Kp = 34055, Qp = 34056, jp = 5386, tm = 512, em = 513, nm = 514, im = 515, sm = 516, rm = 517, am = 518, Wc = 519, tp = 512, ep = 513, np = 514, vu = 515, ip = 516, sp = 517, rp = 518, ap = 519, pr = 35044, om = 35048, lm = 35040, cm = 35045, hm = 35049, um = 35041, dm = 35046, fm = 35050, pm = 35042, mm = "100", Xc = "300 es", ja = 1035, dn = 2e3, _s = 2001, pn = class {
    addEventListener(t, e) {
      this._listeners === void 0 && (this._listeners = {});
      let n = this._listeners;
      n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e);
    }
    hasEventListener(t, e) {
      if (this._listeners === void 0) return !1;
      let n = this._listeners;
      return n[t] !== void 0 && n[t].indexOf(e) !== -1;
    }
    removeEventListener(t, e) {
      if (this._listeners === void 0) return;
      let i = this._listeners[t];
      if (i !== void 0) {
        let s = i.indexOf(e);
        s !== -1 && i.splice(s, 1);
      }
    }
    dispatchEvent(t) {
      if (this._listeners === void 0) return;
      let n = this._listeners[t.type];
      if (n !== void 0) {
        t.target = this;
        let i = n.slice(0);
        for (let s = 0, a = i.length; s < a; s++) i[s].call(this, t);
        t.target = null;
      }
    }
  }, De = [ "00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff" ], Du = 1234567, Ii = Math.PI / 180, xs = 180 / Math.PI;
  function je() {
    let r = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
    return (De[r & 255] + De[r >> 8 & 255] + De[r >> 16 & 255] + De[r >> 24 & 255] + "-" + De[t & 255] + De[t >> 8 & 255] + "-" + De[t >> 16 & 15 | 64] + De[t >> 24 & 255] + "-" + De[e & 63 | 128] + De[e >> 8 & 255] + "-" + De[e >> 16 & 255] + De[e >> 24 & 255] + De[n & 255] + De[n >> 8 & 255] + De[n >> 16 & 255] + De[n >> 24 & 255]).toLowerCase();
  }
  function de(r, t, e) {
    return Math.max(t, Math.min(e, r));
  }
  function yu(r, t) {
    return (r % t + t) % t;
  }
  function gm(r, t, e, n, i) {
    return n + (r - t) * (i - n) / (e - t);
  }
  function _m(r, t, e) {
    return r !== t ? (e - r) / (t - r) : 0;
  }
  function Ks(r, t, e) {
    return (1 - e) * r + e * t;
  }
  function xm(r, t, e, n) {
    return Ks(r, t, 1 - Math.exp(-e * n));
  }
  function vm(r, t = 1) {
    return t - Math.abs(yu(r, t * 2) - t);
  }
  function ym(r, t, e) {
    return r <= t ? 0 : r >= e ? 1 : (r = (r - t) / (e - t), r * r * (3 - 2 * r));
  }
  function Mm(r, t, e) {
    return r <= t ? 0 : r >= e ? 1 : (r = (r - t) / (e - t), r * r * r * (r * (r * 6 - 15) + 10));
  }
  function Sm(r, t) {
    return r + Math.floor(Math.random() * (t - r + 1));
  }
  function bm(r, t) {
    return r + Math.random() * (t - r);
  }
  function Em(r) {
    return r * (.5 - Math.random());
  }
  function Tm(r) {
    r !== void 0 && (Du = r);
    let t = Du += 1831565813;
    return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), 
    ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  function wm(r) {
    return r * Ii;
  }
  function Am(r) {
    return r * xs;
  }
  function qc(r) {
    return (r & r - 1) === 0 && r !== 0;
  }
  function Rm(r) {
    return Math.pow(2, Math.ceil(Math.log(r) / Math.LN2));
  }
  function to(r) {
    return Math.pow(2, Math.floor(Math.log(r) / Math.LN2));
  }
  function Cm(r, t, e, n, i) {
    let s = Math.cos, a = Math.sin, o = s(e / 2), l = a(e / 2), c = s((t + n) / 2), h = a((t + n) / 2), u = s((t - n) / 2), d = a((t - n) / 2), f = s((n - t) / 2), m = a((n - t) / 2);
    switch (i) {
     case "XYX":
      r.set(o * h, l * u, l * d, o * c);
      break;

     case "YZY":
      r.set(l * d, o * h, l * u, o * c);
      break;

     case "ZXZ":
      r.set(l * u, l * d, o * h, o * c);
      break;

     case "XZX":
      r.set(o * h, l * m, l * f, o * c);
      break;

     case "YXY":
      r.set(l * f, o * h, l * m, o * c);
      break;

     case "ZYZ":
      r.set(l * m, l * f, o * h, o * c);
      break;

     default:
      console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + i);
    }
  }
  function Ye(r, t) {
    switch (t.constructor) {
     case Float32Array:
      return r;

     case Uint32Array:
      return r / 4294967295;

     case Uint16Array:
      return r / 65535;

     case Uint8Array:
      return r / 255;

     case Int32Array:
      return Math.max(r / 2147483647, -1);

     case Int16Array:
      return Math.max(r / 32767, -1);

     case Int8Array:
      return Math.max(r / 127, -1);

     default:
      throw new Error("Invalid component type.");
    }
  }
  function kt(r, t) {
    switch (t.constructor) {
     case Float32Array:
      return r;

     case Uint32Array:
      return Math.round(r * 4294967295);

     case Uint16Array:
      return Math.round(r * 65535);

     case Uint8Array:
      return Math.round(r * 255);

     case Int32Array:
      return Math.round(r * 2147483647);

     case Int16Array:
      return Math.round(r * 32767);

     case Int8Array:
      return Math.round(r * 127);

     default:
      throw new Error("Invalid component type.");
    }
  }
  var Pm = {
    DEG2RAD: Ii,
    RAD2DEG: xs,
    generateUUID: je,
    clamp: de,
    euclideanModulo: yu,
    mapLinear: gm,
    inverseLerp: _m,
    lerp: Ks,
    damp: xm,
    pingpong: vm,
    smoothstep: ym,
    smootherstep: Mm,
    randInt: Sm,
    randFloat: bm,
    randFloatSpread: Em,
    seededRandom: Tm,
    degToRad: wm,
    radToDeg: Am,
    isPowerOfTwo: qc,
    ceilPowerOfTwo: Rm,
    floorPowerOfTwo: to,
    setQuaternionFromProperEuler: Cm,
    normalize: kt,
    denormalize: Ye
  }, X = class r {
    constructor(t = 0, e = 0) {
      r.prototype.isVector2 = !0, this.x = t, this.y = e;
    }
    get width() {
      return this.x;
    }
    set width(t) {
      this.x = t;
    }
    get height() {
      return this.y;
    }
    set height(t) {
      this.y = t;
    }
    set(t, e) {
      return this.x = t, this.y = e, this;
    }
    setScalar(t) {
      return this.x = t, this.y = t, this;
    }
    setX(t) {
      return this.x = t, this;
    }
    setY(t) {
      return this.y = t, this;
    }
    setComponent(t, e) {
      switch (t) {
       case 0:
        this.x = e;
        break;

       case 1:
        this.y = e;
        break;

       default:
        throw new Error("index is out of range: " + t);
      }
      return this;
    }
    getComponent(t) {
      switch (t) {
       case 0:
        return this.x;

       case 1:
        return this.y;

       default:
        throw new Error("index is out of range: " + t);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y);
    }
    copy(t) {
      return this.x = t.x, this.y = t.y, this;
    }
    add(t) {
      return this.x += t.x, this.y += t.y, this;
    }
    addScalar(t) {
      return this.x += t, this.y += t, this;
    }
    addVectors(t, e) {
      return this.x = t.x + e.x, this.y = t.y + e.y, this;
    }
    addScaledVector(t, e) {
      return this.x += t.x * e, this.y += t.y * e, this;
    }
    sub(t) {
      return this.x -= t.x, this.y -= t.y, this;
    }
    subScalar(t) {
      return this.x -= t, this.y -= t, this;
    }
    subVectors(t, e) {
      return this.x = t.x - e.x, this.y = t.y - e.y, this;
    }
    multiply(t) {
      return this.x *= t.x, this.y *= t.y, this;
    }
    multiplyScalar(t) {
      return this.x *= t, this.y *= t, this;
    }
    divide(t) {
      return this.x /= t.x, this.y /= t.y, this;
    }
    divideScalar(t) {
      return this.multiplyScalar(1 / t);
    }
    applyMatrix3(t) {
      let e = this.x, n = this.y, i = t.elements;
      return this.x = i[0] * e + i[3] * n + i[6], this.y = i[1] * e + i[4] * n + i[7], 
      this;
    }
    min(t) {
      return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
    }
    max(t) {
      return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
    }
    clamp(t, e) {
      return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), 
      this;
    }
    clampScalar(t, e) {
      return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), 
      this;
    }
    clampLength(t, e) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this;
    }
    dot(t) {
      return this.x * t.x + this.y * t.y;
    }
    cross(t) {
      return this.x * t.y - this.y * t.x;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    angle() {
      return Math.atan2(-this.y, -this.x) + Math.PI;
    }
    angleTo(t) {
      let e = Math.sqrt(this.lengthSq() * t.lengthSq());
      if (e === 0) return Math.PI / 2;
      let n = this.dot(t) / e;
      return Math.acos(de(n, -1, 1));
    }
    distanceTo(t) {
      return Math.sqrt(this.distanceToSquared(t));
    }
    distanceToSquared(t) {
      let e = this.x - t.x, n = this.y - t.y;
      return e * e + n * n;
    }
    manhattanDistanceTo(t) {
      return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
    }
    setLength(t) {
      return this.normalize().multiplyScalar(t);
    }
    lerp(t, e) {
      return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
    }
    lerpVectors(t, e, n) {
      return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this;
    }
    equals(t) {
      return t.x === this.x && t.y === this.y;
    }
    fromArray(t, e = 0) {
      return this.x = t[e], this.y = t[e + 1], this;
    }
    toArray(t = [], e = 0) {
      return t[e] = this.x, t[e + 1] = this.y, t;
    }
    fromBufferAttribute(t, e) {
      return this.x = t.getX(e), this.y = t.getY(e), this;
    }
    rotateAround(t, e) {
      let n = Math.cos(e), i = Math.sin(e), s = this.x - t.x, a = this.y - t.y;
      return this.x = s * n - a * i + t.x, this.y = s * i + a * n + t.y, this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this;
    }
    * [Symbol.iterator]() {
      yield this.x, yield this.y;
    }
  }, Gt = class r {
    constructor(t, e, n, i, s, a, o, l, c) {
      r.prototype.isMatrix3 = !0, this.elements = [ 1, 0, 0, 0, 1, 0, 0, 0, 1 ], t !== void 0 && this.set(t, e, n, i, s, a, o, l, c);
    }
    set(t, e, n, i, s, a, o, l, c) {
      let h = this.elements;
      return h[0] = t, h[1] = i, h[2] = o, h[3] = e, h[4] = s, h[5] = l, h[6] = n, h[7] = a, 
      h[8] = c, this;
    }
    identity() {
      return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
    }
    copy(t) {
      let e = this.elements, n = t.elements;
      return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], 
      e[6] = n[6], e[7] = n[7], e[8] = n[8], this;
    }
    extractBasis(t, e, n) {
      return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), 
      this;
    }
    setFromMatrix4(t) {
      let e = t.elements;
      return this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this;
    }
    multiply(t) {
      return this.multiplyMatrices(this, t);
    }
    premultiply(t) {
      return this.multiplyMatrices(t, this);
    }
    multiplyMatrices(t, e) {
      let n = t.elements, i = e.elements, s = this.elements, a = n[0], o = n[3], l = n[6], c = n[1], h = n[4], u = n[7], d = n[2], f = n[5], m = n[8], _ = i[0], g = i[3], p = i[6], v = i[1], x = i[4], M = i[7], C = i[2], w = i[5], R = i[8];
      return s[0] = a * _ + o * v + l * C, s[3] = a * g + o * x + l * w, s[6] = a * p + o * M + l * R, 
      s[1] = c * _ + h * v + u * C, s[4] = c * g + h * x + u * w, s[7] = c * p + h * M + u * R, 
      s[2] = d * _ + f * v + m * C, s[5] = d * g + f * x + m * w, s[8] = d * p + f * M + m * R, 
      this;
    }
    multiplyScalar(t) {
      let e = this.elements;
      return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, 
      e[5] *= t, e[8] *= t, this;
    }
    determinant() {
      let t = this.elements, e = t[0], n = t[1], i = t[2], s = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8];
      return e * a * h - e * o * c - n * s * h + n * o * l + i * s * c - i * a * l;
    }
    invert() {
      let t = this.elements, e = t[0], n = t[1], i = t[2], s = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], u = h * a - o * c, d = o * l - h * s, f = c * s - a * l, m = e * u + n * d + i * f;
      if (m === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      let _ = 1 / m;
      return t[0] = u * _, t[1] = (i * c - h * n) * _, t[2] = (o * n - i * a) * _, t[3] = d * _, 
      t[4] = (h * e - i * l) * _, t[5] = (i * s - o * e) * _, t[6] = f * _, t[7] = (n * l - c * e) * _, 
      t[8] = (a * e - n * s) * _, this;
    }
    transpose() {
      let t, e = this.elements;
      return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], 
      e[5] = e[7], e[7] = t, this;
    }
    getNormalMatrix(t) {
      return this.setFromMatrix4(t).invert().transpose();
    }
    transposeIntoArray(t) {
      let e = this.elements;
      return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], 
      t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
    }
    setUvTransform(t, e, n, i, s, a, o) {
      let l = Math.cos(s), c = Math.sin(s);
      return this.set(n * l, n * c, -n * (l * a + c * o) + a + t, -i * c, i * l, -i * (-c * a + l * o) + o + e, 0, 0, 1), 
      this;
    }
    scale(t, e) {
      return this.premultiply(Ll.makeScale(t, e)), this;
    }
    rotate(t) {
      return this.premultiply(Ll.makeRotation(-t)), this;
    }
    translate(t, e) {
      return this.premultiply(Ll.makeTranslation(t, e)), this;
    }
    makeTranslation(t, e) {
      return t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1), 
      this;
    }
    makeRotation(t) {
      let e = Math.cos(t), n = Math.sin(t);
      return this.set(e, -n, 0, n, e, 0, 0, 0, 1), this;
    }
    makeScale(t, e) {
      return this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this;
    }
    equals(t) {
      let e = this.elements, n = t.elements;
      for (let i = 0; i < 9; i++) if (e[i] !== n[i]) return !1;
      return !0;
    }
    fromArray(t, e = 0) {
      for (let n = 0; n < 9; n++) this.elements[n] = t[n + e];
      return this;
    }
    toArray(t = [], e = 0) {
      let n = this.elements;
      return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], 
      t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t;
    }
    clone() {
      return (new this.constructor).fromArray(this.elements);
    }
  }, Ll = new Gt;
  function op(r) {
    for (let t = r.length - 1; t >= 0; --t) if (r[t] >= 65535) return !0;
    return !1;
  }
  var Lm = {
    Int8Array: Int8Array,
    Uint8Array: Uint8Array,
    Uint8ClampedArray: Uint8ClampedArray,
    Int16Array: Int16Array,
    Uint16Array: Uint16Array,
    Int32Array: Int32Array,
    Uint32Array: Uint32Array,
    Float32Array: Float32Array,
    Float64Array: Float64Array
  };
  function us(r, t) {
    return new Lm[r](t);
  }
  function mr(r) {
    return document.createElementNS("http://www.w3.org/1999/xhtml", r);
  }
  function lp() {
    let r = mr("canvas");
    return r.style.display = "block", r;
  }
  var Nu = {};
  function Qs(r) {
    r in Nu || (Nu[r] = !0, console.warn(r));
  }
  var Fu = (new Gt).set(.8224621, .177538, 0, .0331941, .9668058, 0, .0170827, .0723974, .9105199), Ou = (new Gt).set(1.2249401, -.2249404, 0, -.0420569, 1.0420571, 0, -.0196376, -.0786361, 1.0982735), Qr = {
    [an]: {
      transfer: ur,
      primaries: dr,
      toReference: r => r,
      fromReference: r => r
    },
    [xe]: {
      transfer: ne,
      primaries: dr,
      toReference: r => r.convertSRGBToLinear(),
      fromReference: r => r.convertLinearToSRGB()
    },
    [Zr]: {
      transfer: ur,
      primaries: fr,
      toReference: r => r.applyMatrix3(Ou),
      fromReference: r => r.applyMatrix3(Fu)
    },
    [_l]: {
      transfer: ne,
      primaries: fr,
      toReference: r => r.convertSRGBToLinear().applyMatrix3(Ou),
      fromReference: r => r.applyMatrix3(Fu).convertLinearToSRGB()
    }
  }, Im = new Set([ an, Zr ]), $t = {
    enabled: !0,
    _workingColorSpace: an,
    get workingColorSpace() {
      return this._workingColorSpace;
    },
    set workingColorSpace(r) {
      if (!Im.has(r)) throw new Error(`Unsupported working color space, "${r}".`);
      this._workingColorSpace = r;
    },
    convert: function(r, t, e) {
      if (this.enabled === !1 || t === e || !t || !e) return r;
      let n = Qr[t].toReference, i = Qr[e].fromReference;
      return i(n(r));
    },
    fromWorkingColorSpace: function(r, t) {
      return this.convert(r, this._workingColorSpace, t);
    },
    toWorkingColorSpace: function(r, t) {
      return this.convert(r, t, this._workingColorSpace);
    },
    getPrimaries: function(r) {
      return Qr[r].primaries;
    },
    getTransfer: function(r) {
      return r === Qe ? ur : Qr[r].transfer;
    }
  };
  function ms(r) {
    return r < .04045 ? r * .0773993808 : Math.pow(r * .9478672986 + .0521327014, 2.4);
  }
  function Il(r) {
    return r < .0031308 ? r * 12.92 : 1.055 * Math.pow(r, .41666) - .055;
  }
  var Wi, gr = class {
    static getDataURL(t) {
      if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
      let e;
      if (t instanceof HTMLCanvasElement) e = t; else {
        Wi === void 0 && (Wi = mr("canvas")), Wi.width = t.width, Wi.height = t.height;
        let n = Wi.getContext("2d");
        t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), 
        e = Wi;
      }
      return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), 
      e.toDataURL("image/jpeg", .6)) : e.toDataURL("image/png");
    }
    static sRGBToLinear(t) {
      if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
        let e = mr("canvas");
        e.width = t.width, e.height = t.height;
        let n = e.getContext("2d");
        n.drawImage(t, 0, 0, t.width, t.height);
        let i = n.getImageData(0, 0, t.width, t.height), s = i.data;
        for (let a = 0; a < s.length; a++) s[a] = ms(s[a] / 255) * 255;
        return n.putImageData(i, 0, 0), e;
      } else if (t.data) {
        let e = t.data.slice(0);
        for (let n = 0; n < e.length; n++) e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(ms(e[n] / 255) * 255) : e[n] = ms(e[n]);
        return {
          data: e,
          width: t.width,
          height: t.height
        };
      } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), 
      t;
    }
  }, Um = 0, In = class {
    constructor(t = null) {
      this.isSource = !0, Object.defineProperty(this, "id", {
        value: Um++
      }), this.uuid = je(), this.data = t, this.version = 0;
    }
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == "string";
      if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
      let n = {
        uuid: this.uuid,
        url: ""
      }, i = this.data;
      if (i !== null) {
        let s;
        if (Array.isArray(i)) {
          s = [];
          for (let a = 0, o = i.length; a < o; a++) i[a].isDataTexture ? s.push(Ul(i[a].image)) : s.push(Ul(i[a]));
        } else s = Ul(i);
        n.url = s;
      }
      return e || (t.images[this.uuid] = n), n;
    }
  };
  function Ul(r) {
    return typeof HTMLImageElement < "u" && r instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && r instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && r instanceof ImageBitmap ? gr.getDataURL(r) : r.data ? {
      data: Array.from(r.data),
      width: r.width,
      height: r.height,
      type: r.data.constructor.name
    } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
  }
  var Dm = 0, ye = class r extends pn {
    constructor(t = r.DEFAULT_IMAGE, e = r.DEFAULT_MAPPING, n = Oe, i = Oe, s = ae, a = si, o = qe, l = Fn, c = r.DEFAULT_ANISOTROPY, h = Qe) {
      super(), this.isTexture = !0, Object.defineProperty(this, "id", {
        value: Dm++
      }), this.uuid = je(), this.name = "", this.source = new In(t), this.mipmaps = [], 
      this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = i, this.magFilter = s, 
      this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, 
      this.type = l, this.offset = new X(0, 0), this.repeat = new X(1, 1), this.center = new X(0, 0), 
      this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Gt, this.generateMipmaps = !0, 
      this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, typeof h == "string" ? this.colorSpace = h : (Qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."), 
      this.colorSpace = h === ni ? xe : Qe), this.userData = {}, this.version = 0, this.onUpdate = null, 
      this.isRenderTargetTexture = !1, this.needsPMREMUpdate = !1;
    }
    get image() {
      return this.source.data;
    }
    set image(t = null) {
      this.source.data = t;
    }
    updateMatrix() {
      this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
    }
    clone() {
      return (new this.constructor).copy(this);
    }
    copy(t) {
      return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), 
      this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, 
      this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, 
      this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, 
      this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), 
      this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), 
      this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, 
      this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, 
      this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this;
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == "string";
      if (!e && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
      let n = {
        metadata: {
          version: 4.6,
          type: "Texture",
          generator: "Texture.toJSON"
        },
        uuid: this.uuid,
        name: this.name,
        image: this.source.toJSON(t).uuid,
        mapping: this.mapping,
        channel: this.channel,
        repeat: [ this.repeat.x, this.repeat.y ],
        offset: [ this.offset.x, this.offset.y ],
        center: [ this.center.x, this.center.y ],
        rotation: this.rotation,
        wrap: [ this.wrapS, this.wrapT ],
        format: this.format,
        internalFormat: this.internalFormat,
        type: this.type,
        colorSpace: this.colorSpace,
        minFilter: this.minFilter,
        magFilter: this.magFilter,
        anisotropy: this.anisotropy,
        flipY: this.flipY,
        generateMipmaps: this.generateMipmaps,
        premultiplyAlpha: this.premultiplyAlpha,
        unpackAlignment: this.unpackAlignment
      };
      return Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), 
      n;
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      });
    }
    transformUv(t) {
      if (this.mapping !== pl) return t;
      if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1) switch (this.wrapS) {
       case ar:
        t.x = t.x - Math.floor(t.x);
        break;

       case Oe:
        t.x = t.x < 0 ? 0 : 1;
        break;

       case or:
        Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
        break;
      }
      if (t.y < 0 || t.y > 1) switch (this.wrapT) {
       case ar:
        t.y = t.y - Math.floor(t.y);
        break;

       case Oe:
        t.y = t.y < 0 ? 0 : 1;
        break;

       case or:
        Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
        break;
      }
      return this.flipY && (t.y = 1 - t.y), t;
    }
    set needsUpdate(t) {
      t === !0 && (this.version++, this.source.needsUpdate = !0);
    }
    get encoding() {
      return Qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."), 
      this.colorSpace === xe ? ni : xu;
    }
    set encoding(t) {
      Qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."), this.colorSpace = t === ni ? xe : Qe;
    }
  };
  ye.DEFAULT_IMAGE = null;
  ye.DEFAULT_MAPPING = pl;
  ye.DEFAULT_ANISOTROPY = 1;
  var ee = class r {
    constructor(t = 0, e = 0, n = 0, i = 1) {
      r.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = i;
    }
    get width() {
      return this.z;
    }
    set width(t) {
      this.z = t;
    }
    get height() {
      return this.w;
    }
    set height(t) {
      this.w = t;
    }
    set(t, e, n, i) {
      return this.x = t, this.y = e, this.z = n, this.w = i, this;
    }
    setScalar(t) {
      return this.x = t, this.y = t, this.z = t, this.w = t, this;
    }
    setX(t) {
      return this.x = t, this;
    }
    setY(t) {
      return this.y = t, this;
    }
    setZ(t) {
      return this.z = t, this;
    }
    setW(t) {
      return this.w = t, this;
    }
    setComponent(t, e) {
      switch (t) {
       case 0:
        this.x = e;
        break;

       case 1:
        this.y = e;
        break;

       case 2:
        this.z = e;
        break;

       case 3:
        this.w = e;
        break;

       default:
        throw new Error("index is out of range: " + t);
      }
      return this;
    }
    getComponent(t) {
      switch (t) {
       case 0:
        return this.x;

       case 1:
        return this.y;

       case 2:
        return this.z;

       case 3:
        return this.w;

       default:
        throw new Error("index is out of range: " + t);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z, this.w);
    }
    copy(t) {
      return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, 
      this;
    }
    add(t) {
      return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
    }
    addScalar(t) {
      return this.x += t, this.y += t, this.z += t, this.w += t, this;
    }
    addVectors(t, e) {
      return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, 
      this;
    }
    addScaledVector(t, e) {
      return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, 
      this;
    }
    sub(t) {
      return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
    }
    subScalar(t) {
      return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
    }
    subVectors(t, e) {
      return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, 
      this;
    }
    multiply(t) {
      return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
    }
    multiplyScalar(t) {
      return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
    }
    applyMatrix4(t) {
      let e = this.x, n = this.y, i = this.z, s = this.w, a = t.elements;
      return this.x = a[0] * e + a[4] * n + a[8] * i + a[12] * s, this.y = a[1] * e + a[5] * n + a[9] * i + a[13] * s, 
      this.z = a[2] * e + a[6] * n + a[10] * i + a[14] * s, this.w = a[3] * e + a[7] * n + a[11] * i + a[15] * s, 
      this;
    }
    divideScalar(t) {
      return this.multiplyScalar(1 / t);
    }
    setAxisAngleFromQuaternion(t) {
      this.w = 2 * Math.acos(t.w);
      let e = Math.sqrt(1 - t.w * t.w);
      return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, 
      this.z = t.z / e), this;
    }
    setAxisAngleFromRotationMatrix(t) {
      let e, n, i, s, l = t.elements, c = l[0], h = l[4], u = l[8], d = l[1], f = l[5], m = l[9], _ = l[2], g = l[6], p = l[10];
      if (Math.abs(h - d) < .01 && Math.abs(u - _) < .01 && Math.abs(m - g) < .01) {
        if (Math.abs(h + d) < .1 && Math.abs(u + _) < .1 && Math.abs(m + g) < .1 && Math.abs(c + f + p - 3) < .1) return this.set(1, 0, 0, 0), 
        this;
        e = Math.PI;
        let x = (c + 1) / 2, M = (f + 1) / 2, C = (p + 1) / 2, w = (h + d) / 4, R = (u + _) / 4, L = (m + g) / 4;
        return x > M && x > C ? x < .01 ? (n = 0, i = .707106781, s = .707106781) : (n = Math.sqrt(x), 
        i = w / n, s = R / n) : M > C ? M < .01 ? (n = .707106781, i = 0, s = .707106781) : (i = Math.sqrt(M), 
        n = w / i, s = L / i) : C < .01 ? (n = .707106781, i = .707106781, s = 0) : (s = Math.sqrt(C), 
        n = R / s, i = L / s), this.set(n, i, s, e), this;
      }
      let v = Math.sqrt((g - m) * (g - m) + (u - _) * (u - _) + (d - h) * (d - h));
      return Math.abs(v) < .001 && (v = 1), this.x = (g - m) / v, this.y = (u - _) / v, 
      this.z = (d - h) / v, this.w = Math.acos((c + f + p - 1) / 2), this;
    }
    min(t) {
      return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), 
      this.w = Math.min(this.w, t.w), this;
    }
    max(t) {
      return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), 
      this.w = Math.max(this.w, t.w), this;
    }
    clamp(t, e) {
      return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), 
      this.z = Math.max(t.z, Math.min(e.z, this.z)), this.w = Math.max(t.w, Math.min(e.w, this.w)), 
      this;
    }
    clampScalar(t, e) {
      return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), 
      this.z = Math.max(t, Math.min(e, this.z)), this.w = Math.max(t, Math.min(e, this.w)), 
      this;
    }
    clampLength(t, e) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), 
      this.w = Math.floor(this.w), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), 
      this.w = Math.ceil(this.w), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), 
      this.w = Math.round(this.w), this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), 
      this.w = Math.trunc(this.w), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
    }
    dot(t) {
      return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(t) {
      return this.normalize().multiplyScalar(t);
    }
    lerp(t, e) {
      return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, 
      this.w += (t.w - this.w) * e, this;
    }
    lerpVectors(t, e, n) {
      return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, 
      this.w = t.w + (e.w - t.w) * n, this;
    }
    equals(t) {
      return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
    }
    fromArray(t, e = 0) {
      return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
    }
    toArray(t = [], e = 0) {
      return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
    }
    fromBufferAttribute(t, e) {
      return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), 
      this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), 
      this;
    }
    * [Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z, yield this.w;
    }
  }, eo = class extends pn {
    constructor(t = 1, e = 1, n = {}) {
      super(), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = 1, 
      this.scissor = new ee(0, 0, t, e), this.scissorTest = !1, this.viewport = new ee(0, 0, t, e);
      let i = {
        width: t,
        height: e,
        depth: 1
      };
      n.encoding !== void 0 && (Qs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."), 
      n.colorSpace = n.encoding === ni ? xe : Qe), n = Object.assign({
        generateMipmaps: !1,
        internalFormat: null,
        minFilter: ae,
        depthBuffer: !0,
        stencilBuffer: !1,
        depthTexture: null,
        samples: 0
      }, n), this.texture = new ye(i, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace), 
      this.texture.isRenderTargetTexture = !0, this.texture.flipY = !1, this.texture.generateMipmaps = n.generateMipmaps, 
      this.texture.internalFormat = n.internalFormat, this.depthBuffer = n.depthBuffer, 
      this.stencilBuffer = n.stencilBuffer, this.depthTexture = n.depthTexture, this.samples = n.samples;
    }
    setSize(t, e, n = 1) {
      (this.width !== t || this.height !== e || this.depth !== n) && (this.width = t, 
      this.height = e, this.depth = n, this.texture.image.width = t, this.texture.image.height = e, 
      this.texture.image.depth = n, this.dispose()), this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
    }
    clone() {
      return (new this.constructor).copy(this);
    }
    copy(t) {
      this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), 
      this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.texture = t.texture.clone(), 
      this.texture.isRenderTargetTexture = !0;
      let e = Object.assign({}, t.texture.image);
      return this.texture.source = new In(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, 
      t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, 
      this;
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      });
    }
  }, Me = class extends eo {
    constructor(t = 1, e = 1, n = {}) {
      super(t, e, n), this.isWebGLRenderTarget = !0;
    }
  }, vs = class extends ye {
    constructor(t = null, e = 1, n = 1, i = 1) {
      super(null), this.isDataArrayTexture = !0, this.image = {
        data: t,
        width: e,
        height: n,
        depth: i
      }, this.magFilter = me, this.minFilter = me, this.wrapR = Oe, this.generateMipmaps = !1, 
      this.flipY = !1, this.unpackAlignment = 1;
    }
  }, Yc = class extends Me {
    constructor(t = 1, e = 1, n = 1, i = {}) {
      super(t, e, i), this.isWebGLArrayRenderTarget = !0, this.depth = n, this.texture = new vs(null, t, e, n), 
      this.texture.isRenderTargetTexture = !0;
    }
  }, _r = class extends ye {
    constructor(t = null, e = 1, n = 1, i = 1) {
      super(null), this.isData3DTexture = !0, this.image = {
        data: t,
        width: e,
        height: n,
        depth: i
      }, this.magFilter = me, this.minFilter = me, this.wrapR = Oe, this.generateMipmaps = !1, 
      this.flipY = !1, this.unpackAlignment = 1;
    }
  }, Zc = class extends Me {
    constructor(t = 1, e = 1, n = 1, i = {}) {
      super(t, e, i), this.isWebGL3DRenderTarget = !0, this.depth = n, this.texture = new _r(null, t, e, n), 
      this.texture.isRenderTargetTexture = !0;
    }
  }, Jc = class extends Me {
    constructor(t = 1, e = 1, n = 1, i = {}) {
      super(t, e, i), this.isWebGLMultipleRenderTargets = !0;
      let s = this.texture;
      this.texture = [];
      for (let a = 0; a < n; a++) this.texture[a] = s.clone(), this.texture[a].isRenderTargetTexture = !0;
    }
    setSize(t, e, n = 1) {
      if (this.width !== t || this.height !== e || this.depth !== n) {
        this.width = t, this.height = e, this.depth = n;
        for (let i = 0, s = this.texture.length; i < s; i++) this.texture[i].image.width = t, 
        this.texture[i].image.height = e, this.texture[i].image.depth = n;
        this.dispose();
      }
      this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
    }
    copy(t) {
      this.dispose(), this.width = t.width, this.height = t.height, this.depth = t.depth, 
      this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), 
      this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), 
      this.texture.length = 0;
      for (let e = 0, n = t.texture.length; e < n; e++) this.texture[e] = t.texture[e].clone(), 
      this.texture[e].isRenderTargetTexture = !0;
      return this;
    }
  }, Be = class {
    constructor(t = 0, e = 0, n = 0, i = 1) {
      this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = i;
    }
    static slerpFlat(t, e, n, i, s, a, o) {
      let l = n[i + 0], c = n[i + 1], h = n[i + 2], u = n[i + 3], d = s[a + 0], f = s[a + 1], m = s[a + 2], _ = s[a + 3];
      if (o === 0) {
        t[e + 0] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
        return;
      }
      if (o === 1) {
        t[e + 0] = d, t[e + 1] = f, t[e + 2] = m, t[e + 3] = _;
        return;
      }
      if (u !== _ || l !== d || c !== f || h !== m) {
        let g = 1 - o, p = l * d + c * f + h * m + u * _, v = p >= 0 ? 1 : -1, x = 1 - p * p;
        if (x > Number.EPSILON) {
          let C = Math.sqrt(x), w = Math.atan2(C, p * v);
          g = Math.sin(g * w) / C, o = Math.sin(o * w) / C;
        }
        let M = o * v;
        if (l = l * g + d * M, c = c * g + f * M, h = h * g + m * M, u = u * g + _ * M, 
        g === 1 - o) {
          let C = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
          l *= C, c *= C, h *= C, u *= C;
        }
      }
      t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
    }
    static multiplyQuaternionsFlat(t, e, n, i, s, a) {
      let o = n[i], l = n[i + 1], c = n[i + 2], h = n[i + 3], u = s[a], d = s[a + 1], f = s[a + 2], m = s[a + 3];
      return t[e] = o * m + h * u + l * f - c * d, t[e + 1] = l * m + h * d + c * u - o * f, 
      t[e + 2] = c * m + h * f + o * d - l * u, t[e + 3] = h * m - o * u - l * d - c * f, 
      t;
    }
    get x() {
      return this._x;
    }
    set x(t) {
      this._x = t, this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(t) {
      this._y = t, this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(t) {
      this._z = t, this._onChangeCallback();
    }
    get w() {
      return this._w;
    }
    set w(t) {
      this._w = t, this._onChangeCallback();
    }
    set(t, e, n, i) {
      return this._x = t, this._y = e, this._z = n, this._w = i, this._onChangeCallback(), 
      this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._w);
    }
    copy(t) {
      return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), 
      this;
    }
    setFromEuler(t, e = !0) {
      let n = t._x, i = t._y, s = t._z, a = t._order, o = Math.cos, l = Math.sin, c = o(n / 2), h = o(i / 2), u = o(s / 2), d = l(n / 2), f = l(i / 2), m = l(s / 2);
      switch (a) {
       case "XYZ":
        this._x = d * h * u + c * f * m, this._y = c * f * u - d * h * m, this._z = c * h * m + d * f * u, 
        this._w = c * h * u - d * f * m;
        break;

       case "YXZ":
        this._x = d * h * u + c * f * m, this._y = c * f * u - d * h * m, this._z = c * h * m - d * f * u, 
        this._w = c * h * u + d * f * m;
        break;

       case "ZXY":
        this._x = d * h * u - c * f * m, this._y = c * f * u + d * h * m, this._z = c * h * m + d * f * u, 
        this._w = c * h * u - d * f * m;
        break;

       case "ZYX":
        this._x = d * h * u - c * f * m, this._y = c * f * u + d * h * m, this._z = c * h * m - d * f * u, 
        this._w = c * h * u + d * f * m;
        break;

       case "YZX":
        this._x = d * h * u + c * f * m, this._y = c * f * u + d * h * m, this._z = c * h * m - d * f * u, 
        this._w = c * h * u - d * f * m;
        break;

       case "XZY":
        this._x = d * h * u - c * f * m, this._y = c * f * u - d * h * m, this._z = c * h * m + d * f * u, 
        this._w = c * h * u + d * f * m;
        break;

       default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
      }
      return e === !0 && this._onChangeCallback(), this;
    }
    setFromAxisAngle(t, e) {
      let n = e / 2, i = Math.sin(n);
      return this._x = t.x * i, this._y = t.y * i, this._z = t.z * i, this._w = Math.cos(n), 
      this._onChangeCallback(), this;
    }
    setFromRotationMatrix(t) {
      let e = t.elements, n = e[0], i = e[4], s = e[8], a = e[1], o = e[5], l = e[9], c = e[2], h = e[6], u = e[10], d = n + o + u;
      if (d > 0) {
        let f = .5 / Math.sqrt(d + 1);
        this._w = .25 / f, this._x = (h - l) * f, this._y = (s - c) * f, this._z = (a - i) * f;
      } else if (n > o && n > u) {
        let f = 2 * Math.sqrt(1 + n - o - u);
        this._w = (h - l) / f, this._x = .25 * f, this._y = (i + a) / f, this._z = (s + c) / f;
      } else if (o > u) {
        let f = 2 * Math.sqrt(1 + o - n - u);
        this._w = (s - c) / f, this._x = (i + a) / f, this._y = .25 * f, this._z = (l + h) / f;
      } else {
        let f = 2 * Math.sqrt(1 + u - n - o);
        this._w = (a - i) / f, this._x = (s + c) / f, this._y = (l + h) / f, this._z = .25 * f;
      }
      return this._onChangeCallback(), this;
    }
    setFromUnitVectors(t, e) {
      let n = t.dot(e) + 1;
      return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, 
      this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, 
      this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, 
      this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
    }
    angleTo(t) {
      return 2 * Math.acos(Math.abs(de(this.dot(t), -1, 1)));
    }
    rotateTowards(t, e) {
      let n = this.angleTo(t);
      if (n === 0) return this;
      let i = Math.min(1, e / n);
      return this.slerp(t, i), this;
    }
    identity() {
      return this.set(0, 0, 0, 1);
    }
    invert() {
      return this.conjugate();
    }
    conjugate() {
      return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
    }
    dot(t) {
      return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
    }
    lengthSq() {
      return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
    }
    length() {
      return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
    }
    normalize() {
      let t = this.length();
      return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, 
      this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), 
      this._onChangeCallback(), this;
    }
    multiply(t) {
      return this.multiplyQuaternions(this, t);
    }
    premultiply(t) {
      return this.multiplyQuaternions(t, this);
    }
    multiplyQuaternions(t, e) {
      let n = t._x, i = t._y, s = t._z, a = t._w, o = e._x, l = e._y, c = e._z, h = e._w;
      return this._x = n * h + a * o + i * c - s * l, this._y = i * h + a * l + s * o - n * c, 
      this._z = s * h + a * c + n * l - i * o, this._w = a * h - n * o - i * l - s * c, 
      this._onChangeCallback(), this;
    }
    slerp(t, e) {
      if (e === 0) return this;
      if (e === 1) return this.copy(t);
      let n = this._x, i = this._y, s = this._z, a = this._w, o = a * t._w + n * t._x + i * t._y + s * t._z;
      if (o < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, 
      o = -o) : this.copy(t), o >= 1) return this._w = a, this._x = n, this._y = i, this._z = s, 
      this;
      let l = 1 - o * o;
      if (l <= Number.EPSILON) {
        let f = 1 - e;
        return this._w = f * a + e * this._w, this._x = f * n + e * this._x, this._y = f * i + e * this._y, 
        this._z = f * s + e * this._z, this.normalize(), this;
      }
      let c = Math.sqrt(l), h = Math.atan2(c, o), u = Math.sin((1 - e) * h) / c, d = Math.sin(e * h) / c;
      return this._w = a * u + this._w * d, this._x = n * u + this._x * d, this._y = i * u + this._y * d, 
      this._z = s * u + this._z * d, this._onChangeCallback(), this;
    }
    slerpQuaternions(t, e, n) {
      return this.copy(t).slerp(e, n);
    }
    random() {
      let t = Math.random(), e = Math.sqrt(1 - t), n = Math.sqrt(t), i = 2 * Math.PI * Math.random(), s = 2 * Math.PI * Math.random();
      return this.set(e * Math.cos(i), n * Math.sin(s), n * Math.cos(s), e * Math.sin(i));
    }
    equals(t) {
      return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
    }
    fromArray(t, e = 0) {
      return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], 
      this._onChangeCallback(), this;
    }
    toArray(t = [], e = 0) {
      return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, 
      t;
    }
    fromBufferAttribute(t, e) {
      return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), 
      this._onChangeCallback(), this;
    }
    toJSON() {
      return this.toArray();
    }
    _onChange(t) {
      return this._onChangeCallback = t, this;
    }
    _onChangeCallback() {}
    * [Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._w;
    }
  }, A = class r {
    constructor(t = 0, e = 0, n = 0) {
      r.prototype.isVector3 = !0, this.x = t, this.y = e, this.z = n;
    }
    set(t, e, n) {
      return n === void 0 && (n = this.z), this.x = t, this.y = e, this.z = n, this;
    }
    setScalar(t) {
      return this.x = t, this.y = t, this.z = t, this;
    }
    setX(t) {
      return this.x = t, this;
    }
    setY(t) {
      return this.y = t, this;
    }
    setZ(t) {
      return this.z = t, this;
    }
    setComponent(t, e) {
      switch (t) {
       case 0:
        this.x = e;
        break;

       case 1:
        this.y = e;
        break;

       case 2:
        this.z = e;
        break;

       default:
        throw new Error("index is out of range: " + t);
      }
      return this;
    }
    getComponent(t) {
      switch (t) {
       case 0:
        return this.x;

       case 1:
        return this.y;

       case 2:
        return this.z;

       default:
        throw new Error("index is out of range: " + t);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z);
    }
    copy(t) {
      return this.x = t.x, this.y = t.y, this.z = t.z, this;
    }
    add(t) {
      return this.x += t.x, this.y += t.y, this.z += t.z, this;
    }
    addScalar(t) {
      return this.x += t, this.y += t, this.z += t, this;
    }
    addVectors(t, e) {
      return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
    }
    addScaledVector(t, e) {
      return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
    }
    sub(t) {
      return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
    }
    subScalar(t) {
      return this.x -= t, this.y -= t, this.z -= t, this;
    }
    subVectors(t, e) {
      return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
    }
    multiply(t) {
      return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
    }
    multiplyScalar(t) {
      return this.x *= t, this.y *= t, this.z *= t, this;
    }
    multiplyVectors(t, e) {
      return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
    }
    applyEuler(t) {
      return this.applyQuaternion(Bu.setFromEuler(t));
    }
    applyAxisAngle(t, e) {
      return this.applyQuaternion(Bu.setFromAxisAngle(t, e));
    }
    applyMatrix3(t) {
      let e = this.x, n = this.y, i = this.z, s = t.elements;
      return this.x = s[0] * e + s[3] * n + s[6] * i, this.y = s[1] * e + s[4] * n + s[7] * i, 
      this.z = s[2] * e + s[5] * n + s[8] * i, this;
    }
    applyNormalMatrix(t) {
      return this.applyMatrix3(t).normalize();
    }
    applyMatrix4(t) {
      let e = this.x, n = this.y, i = this.z, s = t.elements, a = 1 / (s[3] * e + s[7] * n + s[11] * i + s[15]);
      return this.x = (s[0] * e + s[4] * n + s[8] * i + s[12]) * a, this.y = (s[1] * e + s[5] * n + s[9] * i + s[13]) * a, 
      this.z = (s[2] * e + s[6] * n + s[10] * i + s[14]) * a, this;
    }
    applyQuaternion(t) {
      let e = this.x, n = this.y, i = this.z, s = t.x, a = t.y, o = t.z, l = t.w, c = 2 * (a * i - o * n), h = 2 * (o * e - s * i), u = 2 * (s * n - a * e);
      return this.x = e + l * c + a * u - o * h, this.y = n + l * h + o * c - s * u, this.z = i + l * u + s * h - a * c, 
      this;
    }
    project(t) {
      return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
    }
    unproject(t) {
      return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
    }
    transformDirection(t) {
      let e = this.x, n = this.y, i = this.z, s = t.elements;
      return this.x = s[0] * e + s[4] * n + s[8] * i, this.y = s[1] * e + s[5] * n + s[9] * i, 
      this.z = s[2] * e + s[6] * n + s[10] * i, this.normalize();
    }
    divide(t) {
      return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
    }
    divideScalar(t) {
      return this.multiplyScalar(1 / t);
    }
    min(t) {
      return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), 
      this;
    }
    max(t) {
      return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), 
      this;
    }
    clamp(t, e) {
      return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), 
      this.z = Math.max(t.z, Math.min(e.z, this.z)), this;
    }
    clampScalar(t, e) {
      return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), 
      this.z = Math.max(t, Math.min(e, this.z)), this;
    }
    clampLength(t, e) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), 
      this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), 
      this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), 
      this;
    }
    roundToZero() {
      return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), 
      this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
    }
    dot(t) {
      return this.x * t.x + this.y * t.y + this.z * t.z;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(t) {
      return this.normalize().multiplyScalar(t);
    }
    lerp(t, e) {
      return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, 
      this;
    }
    lerpVectors(t, e, n) {
      return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, 
      this;
    }
    cross(t) {
      return this.crossVectors(this, t);
    }
    crossVectors(t, e) {
      let n = t.x, i = t.y, s = t.z, a = e.x, o = e.y, l = e.z;
      return this.x = i * l - s * o, this.y = s * a - n * l, this.z = n * o - i * a, this;
    }
    projectOnVector(t) {
      let e = t.lengthSq();
      if (e === 0) return this.set(0, 0, 0);
      let n = t.dot(this) / e;
      return this.copy(t).multiplyScalar(n);
    }
    projectOnPlane(t) {
      return Dl.copy(this).projectOnVector(t), this.sub(Dl);
    }
    reflect(t) {
      return this.sub(Dl.copy(t).multiplyScalar(2 * this.dot(t)));
    }
    angleTo(t) {
      let e = Math.sqrt(this.lengthSq() * t.lengthSq());
      if (e === 0) return Math.PI / 2;
      let n = this.dot(t) / e;
      return Math.acos(de(n, -1, 1));
    }
    distanceTo(t) {
      return Math.sqrt(this.distanceToSquared(t));
    }
    distanceToSquared(t) {
      let e = this.x - t.x, n = this.y - t.y, i = this.z - t.z;
      return e * e + n * n + i * i;
    }
    manhattanDistanceTo(t) {
      return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
    }
    setFromSpherical(t) {
      return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
    }
    setFromSphericalCoords(t, e, n) {
      let i = Math.sin(e) * t;
      return this.x = i * Math.sin(n), this.y = Math.cos(e) * t, this.z = i * Math.cos(n), 
      this;
    }
    setFromCylindrical(t) {
      return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
    }
    setFromCylindricalCoords(t, e, n) {
      return this.x = t * Math.sin(e), this.y = n, this.z = t * Math.cos(e), this;
    }
    setFromMatrixPosition(t) {
      let e = t.elements;
      return this.x = e[12], this.y = e[13], this.z = e[14], this;
    }
    setFromMatrixScale(t) {
      let e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), i = this.setFromMatrixColumn(t, 2).length();
      return this.x = e, this.y = n, this.z = i, this;
    }
    setFromMatrixColumn(t, e) {
      return this.fromArray(t.elements, e * 4);
    }
    setFromMatrix3Column(t, e) {
      return this.fromArray(t.elements, e * 3);
    }
    setFromEuler(t) {
      return this.x = t._x, this.y = t._y, this.z = t._z, this;
    }
    setFromColor(t) {
      return this.x = t.r, this.y = t.g, this.z = t.b, this;
    }
    equals(t) {
      return t.x === this.x && t.y === this.y && t.z === this.z;
    }
    fromArray(t, e = 0) {
      return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
    }
    toArray(t = [], e = 0) {
      return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
    }
    fromBufferAttribute(t, e) {
      return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
    }
    randomDirection() {
      let t = (Math.random() - .5) * 2, e = Math.random() * Math.PI * 2, n = Math.sqrt(1 - t ** 2);
      return this.x = n * Math.cos(e), this.y = n * Math.sin(e), this.z = t, this;
    }
    * [Symbol.iterator]() {
      yield this.x, yield this.y, yield this.z;
    }
  }, Dl = new A, Bu = new Be, Pe = class {
    constructor(t = new A(1 / 0, 1 / 0, 1 / 0), e = new A(-1 / 0, -1 / 0, -1 / 0)) {
      this.isBox3 = !0, this.min = t, this.max = e;
    }
    set(t, e) {
      return this.min.copy(t), this.max.copy(e), this;
    }
    setFromArray(t) {
      this.makeEmpty();
      for (let e = 0, n = t.length; e < n; e += 3) this.expandByPoint(ln.fromArray(t, e));
      return this;
    }
    setFromBufferAttribute(t) {
      this.makeEmpty();
      for (let e = 0, n = t.count; e < n; e++) this.expandByPoint(ln.fromBufferAttribute(t, e));
      return this;
    }
    setFromPoints(t) {
      this.makeEmpty();
      for (let e = 0, n = t.length; e < n; e++) this.expandByPoint(t[e]);
      return this;
    }
    setFromCenterAndSize(t, e) {
      let n = ln.copy(e).multiplyScalar(.5);
      return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
    }
    setFromObject(t, e = !1) {
      return this.makeEmpty(), this.expandByObject(t, e);
    }
    clone() {
      return (new this.constructor).copy(this);
    }
    copy(t) {
      return this.min.copy(t.min), this.max.copy(t.max), this;
    }
    makeEmpty() {
      return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, 
      this;
    }
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
    }
    getCenter(t) {
      return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(.5);
    }
    getSize(t) {
      return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
    }
    expandByPoint(t) {
      return this.min.min(t), this.max.max(t), this;
    }
    expandByVector(t) {
      return this.min.sub(t), this.max.add(t), this;
    }
    expandByScalar(t) {
      return this.min.addScalar(-t), this.max.addScalar(t), this;
    }
    expandByObject(t, e = !1) {
      t.updateWorldMatrix(!1, !1);
      let n = t.geometry;
      if (n !== void 0) {
        let s = n.getAttribute("position");
        if (e === !0 && s !== void 0 && t.isInstancedMesh !== !0) for (let a = 0, o = s.count; a < o; a++) t.isMesh === !0 ? t.getVertexPosition(a, ln) : ln.fromBufferAttribute(s, a), 
        ln.applyMatrix4(t.matrixWorld), this.expandByPoint(ln); else t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), 
        jr.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), jr.copy(n.boundingBox)), 
        jr.applyMatrix4(t.matrixWorld), this.union(jr);
      }
      let i = t.children;
      for (let s = 0, a = i.length; s < a; s++) this.expandByObject(i[s], e);
      return this;
    }
    containsPoint(t) {
      return !(t.x < this.min.x || t.x > this.max.x || t.y < this.min.y || t.y > this.max.y || t.z < this.min.z || t.z > this.max.z);
    }
    containsBox(t) {
      return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
    }
    getParameter(t, e) {
      return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y), (t.z - this.min.z) / (this.max.z - this.min.z));
    }
    intersectsBox(t) {
      return !(t.max.x < this.min.x || t.min.x > this.max.x || t.max.y < this.min.y || t.min.y > this.max.y || t.max.z < this.min.z || t.min.z > this.max.z);
    }
    intersectsSphere(t) {
      return this.clampPoint(t.center, ln), ln.distanceToSquared(t.center) <= t.radius * t.radius;
    }
    intersectsPlane(t) {
      let e, n;
      return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, 
      n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, 
      n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, 
      n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
    }
    intersectsTriangle(t) {
      if (this.isEmpty()) return !1;
      this.getCenter(Bs), ta.subVectors(this.max, Bs), Xi.subVectors(t.a, Bs), qi.subVectors(t.b, Bs), 
      Yi.subVectors(t.c, Bs), Xn.subVectors(qi, Xi), qn.subVectors(Yi, qi), mi.subVectors(Xi, Yi);
      let e = [ 0, -Xn.z, Xn.y, 0, -qn.z, qn.y, 0, -mi.z, mi.y, Xn.z, 0, -Xn.x, qn.z, 0, -qn.x, mi.z, 0, -mi.x, -Xn.y, Xn.x, 0, -qn.y, qn.x, 0, -mi.y, mi.x, 0 ];
      return !Nl(e, Xi, qi, Yi, ta) || (e = [ 1, 0, 0, 0, 1, 0, 0, 0, 1 ], !Nl(e, Xi, qi, Yi, ta)) ? !1 : (ea.crossVectors(Xn, qn), 
      e = [ ea.x, ea.y, ea.z ], Nl(e, Xi, qi, Yi, ta));
    }
    clampPoint(t, e) {
      return e.copy(t).clamp(this.min, this.max);
    }
    distanceToPoint(t) {
      return this.clampPoint(t, ln).distanceTo(t);
    }
    getBoundingSphere(t) {
      return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(ln).length() * .5), 
      t;
    }
    intersect(t) {
      return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), 
      this;
    }
    union(t) {
      return this.min.min(t.min), this.max.max(t.max), this;
    }
    applyMatrix4(t) {
      return this.isEmpty() ? this : (En[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), 
      En[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), En[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), 
      En[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), En[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), 
      En[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), En[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), 
      En[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(En), 
      this);
    }
    translate(t) {
      return this.min.add(t), this.max.add(t), this;
    }
    equals(t) {
      return t.min.equals(this.min) && t.max.equals(this.max);
    }
  }, En = [ new A, new A, new A, new A, new A, new A, new A, new A ], ln = new A, jr = new Pe, Xi = new A, qi = new A, Yi = new A, Xn = new A, qn = new A, mi = new A, Bs = new A, ta = new A, ea = new A, gi = new A;
  function Nl(r, t, e, n, i) {
    for (let s = 0, a = r.length - 3; s <= a; s += 3) {
      gi.fromArray(r, s);
      let o = i.x * Math.abs(gi.x) + i.y * Math.abs(gi.y) + i.z * Math.abs(gi.z), l = t.dot(gi), c = e.dot(gi), h = n.dot(gi);
      if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o) return !1;
    }
    return !0;
  }
  var Nm = new Pe, zs = new A, Fl = new A, Ae = class {
    constructor(t = new A, e = -1) {
      this.isSphere = !0, this.center = t, this.radius = e;
    }
    set(t, e) {
      return this.center.copy(t), this.radius = e, this;
    }
    setFromPoints(t, e) {
      let n = this.center;
      e !== void 0 ? n.copy(e) : Nm.setFromPoints(t).getCenter(n);
      let i = 0;
      for (let s = 0, a = t.length; s < a; s++) i = Math.max(i, n.distanceToSquared(t[s]));
      return this.radius = Math.sqrt(i), this;
    }
    copy(t) {
      return this.center.copy(t.center), this.radius = t.radius, this;
    }
    isEmpty() {
      return this.radius < 0;
    }
    makeEmpty() {
      return this.center.set(0, 0, 0), this.radius = -1, this;
    }
    containsPoint(t) {
      return t.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    distanceToPoint(t) {
      return t.distanceTo(this.center) - this.radius;
    }
    intersectsSphere(t) {
      let e = this.radius + t.radius;
      return t.center.distanceToSquared(this.center) <= e * e;
    }
    intersectsBox(t) {
      return t.intersectsSphere(this);
    }
    intersectsPlane(t) {
      return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
    }
    clampPoint(t, e) {
      let n = this.center.distanceToSquared(t);
      return e.copy(t), n > this.radius * this.radius && (e.sub(this.center).normalize(), 
      e.multiplyScalar(this.radius).add(this.center)), e;
    }
    getBoundingBox(t) {
      return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), 
      t);
    }
    applyMatrix4(t) {
      return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), 
      this;
    }
    translate(t) {
      return this.center.add(t), this;
    }
    expandByPoint(t) {
      if (this.isEmpty()) return this.center.copy(t), this.radius = 0, this;
      zs.subVectors(t, this.center);
      let e = zs.lengthSq();
      if (e > this.radius * this.radius) {
        let n = Math.sqrt(e), i = (n - this.radius) * .5;
        this.center.addScaledVector(zs, i / n), this.radius += i;
      }
      return this;
    }
    union(t) {
      return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (Fl.subVectors(t.center, this.center).setLength(t.radius), 
      this.expandByPoint(zs.copy(t.center).add(Fl)), this.expandByPoint(zs.copy(t.center).sub(Fl))), 
      this);
    }
    equals(t) {
      return t.center.equals(this.center) && t.radius === this.radius;
    }
    clone() {
      return (new this.constructor).copy(this);
    }
  }, Tn = new A, Ol = new A, na = new A, Yn = new A, Bl = new A, ia = new A, zl = new A, ri = class {
    constructor(t = new A, e = new A(0, 0, -1)) {
      this.origin = t, this.direction = e;
    }
    set(t, e) {
      return this.origin.copy(t), this.direction.copy(e), this;
    }
    copy(t) {
      return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
    }
    at(t, e) {
      return e.copy(this.origin).addScaledVector(this.direction, t);
    }
    lookAt(t) {
      return this.direction.copy(t).sub(this.origin).normalize(), this;
    }
    recast(t) {
      return this.origin.copy(this.at(t, Tn)), this;
    }
    closestPointToPoint(t, e) {
      e.subVectors(t, this.origin);
      let n = e.dot(this.direction);
      return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n);
    }
    distanceToPoint(t) {
      return Math.sqrt(this.distanceSqToPoint(t));
    }
    distanceSqToPoint(t) {
      let e = Tn.subVectors(t, this.origin).dot(this.direction);
      return e < 0 ? this.origin.distanceToSquared(t) : (Tn.copy(this.origin).addScaledVector(this.direction, e), 
      Tn.distanceToSquared(t));
    }
    distanceSqToSegment(t, e, n, i) {
      Ol.copy(t).add(e).multiplyScalar(.5), na.copy(e).sub(t).normalize(), Yn.copy(this.origin).sub(Ol);
      let s = t.distanceTo(e) * .5, a = -this.direction.dot(na), o = Yn.dot(this.direction), l = -Yn.dot(na), c = Yn.lengthSq(), h = Math.abs(1 - a * a), u, d, f, m;
      if (h > 0) if (u = a * l - o, d = a * o - l, m = s * h, u >= 0) if (d >= -m) if (d <= m) {
        let _ = 1 / h;
        u *= _, d *= _, f = u * (u + a * d + 2 * o) + d * (a * u + d + 2 * l) + c;
      } else d = s, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * l) + c; else d = -s, 
      u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * l) + c; else d <= -m ? (u = Math.max(0, -(-a * s + o)), 
      d = u > 0 ? -s : Math.min(Math.max(-s, -l), s), f = -u * u + d * (d + 2 * l) + c) : d <= m ? (u = 0, 
      d = Math.min(Math.max(-s, -l), s), f = d * (d + 2 * l) + c) : (u = Math.max(0, -(a * s + o)), 
      d = u > 0 ? s : Math.min(Math.max(-s, -l), s), f = -u * u + d * (d + 2 * l) + c); else d = a > 0 ? -s : s, 
      u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * l) + c;
      return n && n.copy(this.origin).addScaledVector(this.direction, u), i && i.copy(Ol).addScaledVector(na, d), 
      f;
    }
    intersectSphere(t, e) {
      Tn.subVectors(t.center, this.origin);
      let n = Tn.dot(this.direction), i = Tn.dot(Tn) - n * n, s = t.radius * t.radius;
      if (i > s) return null;
      let a = Math.sqrt(s - i), o = n - a, l = n + a;
      return l < 0 ? null : o < 0 ? this.at(l, e) : this.at(o, e);
    }
    intersectsSphere(t) {
      return this.distanceSqToPoint(t.center) <= t.radius * t.radius;
    }
    distanceToPlane(t) {
      let e = t.normal.dot(this.direction);
      if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
      let n = -(this.origin.dot(t.normal) + t.constant) / e;
      return n >= 0 ? n : null;
    }
    intersectPlane(t, e) {
      let n = this.distanceToPlane(t);
      return n === null ? null : this.at(n, e);
    }
    intersectsPlane(t) {
      let e = t.distanceToPoint(this.origin);
      return e === 0 || t.normal.dot(this.direction) * e < 0;
    }
    intersectBox(t, e) {
      let n, i, s, a, o, l, c = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, d = this.origin;
      return c >= 0 ? (n = (t.min.x - d.x) * c, i = (t.max.x - d.x) * c) : (n = (t.max.x - d.x) * c, 
      i = (t.min.x - d.x) * c), h >= 0 ? (s = (t.min.y - d.y) * h, a = (t.max.y - d.y) * h) : (s = (t.max.y - d.y) * h, 
      a = (t.min.y - d.y) * h), n > a || s > i || ((s > n || isNaN(n)) && (n = s), (a < i || isNaN(i)) && (i = a), 
      u >= 0 ? (o = (t.min.z - d.z) * u, l = (t.max.z - d.z) * u) : (o = (t.max.z - d.z) * u, 
      l = (t.min.z - d.z) * u), n > l || o > i) || ((o > n || n !== n) && (n = o), (l < i || i !== i) && (i = l), 
      i < 0) ? null : this.at(n >= 0 ? n : i, e);
    }
    intersectsBox(t) {
      return this.intersectBox(t, Tn) !== null;
    }
    intersectTriangle(t, e, n, i, s) {
      Bl.subVectors(e, t), ia.subVectors(n, t), zl.crossVectors(Bl, ia);
      let a = this.direction.dot(zl), o;
      if (a > 0) {
        if (i) return null;
        o = 1;
      } else if (a < 0) o = -1, a = -a; else return null;
      Yn.subVectors(this.origin, t);
      let l = o * this.direction.dot(ia.crossVectors(Yn, ia));
      if (l < 0) return null;
      let c = o * this.direction.dot(Bl.cross(Yn));
      if (c < 0 || l + c > a) return null;
      let h = -o * Yn.dot(zl);
      return h < 0 ? null : this.at(h / a, s);
    }
    applyMatrix4(t) {
      return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
    }
    equals(t) {
      return t.origin.equals(this.origin) && t.direction.equals(this.direction);
    }
    clone() {
      return (new this.constructor).copy(this);
    }
  }, Lt = class r {
    constructor(t, e, n, i, s, a, o, l, c, h, u, d, f, m, _, g) {
      r.prototype.isMatrix4 = !0, this.elements = [ 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1 ], 
      t !== void 0 && this.set(t, e, n, i, s, a, o, l, c, h, u, d, f, m, _, g);
    }
    set(t, e, n, i, s, a, o, l, c, h, u, d, f, m, _, g) {
      let p = this.elements;
      return p[0] = t, p[4] = e, p[8] = n, p[12] = i, p[1] = s, p[5] = a, p[9] = o, p[13] = l, 
      p[2] = c, p[6] = h, p[10] = u, p[14] = d, p[3] = f, p[7] = m, p[11] = _, p[15] = g, 
      this;
    }
    identity() {
      return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    clone() {
      return (new r).fromArray(this.elements);
    }
    copy(t) {
      let e = this.elements, n = t.elements;
      return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], 
      e[6] = n[6], e[7] = n[7], e[8] = n[8], e[9] = n[9], e[10] = n[10], e[11] = n[11], 
      e[12] = n[12], e[13] = n[13], e[14] = n[14], e[15] = n[15], this;
    }
    copyPosition(t) {
      let e = this.elements, n = t.elements;
      return e[12] = n[12], e[13] = n[13], e[14] = n[14], this;
    }
    setFromMatrix3(t) {
      let e = t.elements;
      return this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1), 
      this;
    }
    extractBasis(t, e, n) {
      return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), 
      this;
    }
    makeBasis(t, e, n) {
      return this.set(t.x, e.x, n.x, 0, t.y, e.y, n.y, 0, t.z, e.z, n.z, 0, 0, 0, 0, 1), 
      this;
    }
    extractRotation(t) {
      let e = this.elements, n = t.elements, i = 1 / Zi.setFromMatrixColumn(t, 0).length(), s = 1 / Zi.setFromMatrixColumn(t, 1).length(), a = 1 / Zi.setFromMatrixColumn(t, 2).length();
      return e[0] = n[0] * i, e[1] = n[1] * i, e[2] = n[2] * i, e[3] = 0, e[4] = n[4] * s, 
      e[5] = n[5] * s, e[6] = n[6] * s, e[7] = 0, e[8] = n[8] * a, e[9] = n[9] * a, e[10] = n[10] * a, 
      e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
    }
    makeRotationFromEuler(t) {
      let e = this.elements, n = t.x, i = t.y, s = t.z, a = Math.cos(n), o = Math.sin(n), l = Math.cos(i), c = Math.sin(i), h = Math.cos(s), u = Math.sin(s);
      if (t.order === "XYZ") {
        let d = a * h, f = a * u, m = o * h, _ = o * u;
        e[0] = l * h, e[4] = -l * u, e[8] = c, e[1] = f + m * c, e[5] = d - _ * c, e[9] = -o * l, 
        e[2] = _ - d * c, e[6] = m + f * c, e[10] = a * l;
      } else if (t.order === "YXZ") {
        let d = l * h, f = l * u, m = c * h, _ = c * u;
        e[0] = d + _ * o, e[4] = m * o - f, e[8] = a * c, e[1] = a * u, e[5] = a * h, e[9] = -o, 
        e[2] = f * o - m, e[6] = _ + d * o, e[10] = a * l;
      } else if (t.order === "ZXY") {
        let d = l * h, f = l * u, m = c * h, _ = c * u;
        e[0] = d - _ * o, e[4] = -a * u, e[8] = m + f * o, e[1] = f + m * o, e[5] = a * h, 
        e[9] = _ - d * o, e[2] = -a * c, e[6] = o, e[10] = a * l;
      } else if (t.order === "ZYX") {
        let d = a * h, f = a * u, m = o * h, _ = o * u;
        e[0] = l * h, e[4] = m * c - f, e[8] = d * c + _, e[1] = l * u, e[5] = _ * c + d, 
        e[9] = f * c - m, e[2] = -c, e[6] = o * l, e[10] = a * l;
      } else if (t.order === "YZX") {
        let d = a * l, f = a * c, m = o * l, _ = o * c;
        e[0] = l * h, e[4] = _ - d * u, e[8] = m * u + f, e[1] = u, e[5] = a * h, e[9] = -o * h, 
        e[2] = -c * h, e[6] = f * u + m, e[10] = d - _ * u;
      } else if (t.order === "XZY") {
        let d = a * l, f = a * c, m = o * l, _ = o * c;
        e[0] = l * h, e[4] = -u, e[8] = c * h, e[1] = d * u + _, e[5] = a * h, e[9] = f * u - m, 
        e[2] = m * u - f, e[6] = o * h, e[10] = _ * u + d;
      }
      return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, 
      this;
    }
    makeRotationFromQuaternion(t) {
      return this.compose(Fm, t, Om);
    }
    lookAt(t, e, n) {
      let i = this.elements;
      return $e.subVectors(t, e), $e.lengthSq() === 0 && ($e.z = 1), $e.normalize(), Zn.crossVectors(n, $e), 
      Zn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? $e.x += 1e-4 : $e.z += 1e-4, $e.normalize(), 
      Zn.crossVectors(n, $e)), Zn.normalize(), sa.crossVectors($e, Zn), i[0] = Zn.x, i[4] = sa.x, 
      i[8] = $e.x, i[1] = Zn.y, i[5] = sa.y, i[9] = $e.y, i[2] = Zn.z, i[6] = sa.z, i[10] = $e.z, 
      this;
    }
    multiply(t) {
      return this.multiplyMatrices(this, t);
    }
    premultiply(t) {
      return this.multiplyMatrices(t, this);
    }
    multiplyMatrices(t, e) {
      let n = t.elements, i = e.elements, s = this.elements, a = n[0], o = n[4], l = n[8], c = n[12], h = n[1], u = n[5], d = n[9], f = n[13], m = n[2], _ = n[6], g = n[10], p = n[14], v = n[3], x = n[7], M = n[11], C = n[15], w = i[0], R = i[4], L = i[8], y = i[12], b = i[1], D = i[5], V = i[9], Z = i[13], P = i[2], N = i[6], B = i[10], $ = i[14], J = i[3], W = i[7], K = i[11], tt = i[15];
      return s[0] = a * w + o * b + l * P + c * J, s[4] = a * R + o * D + l * N + c * W, 
      s[8] = a * L + o * V + l * B + c * K, s[12] = a * y + o * Z + l * $ + c * tt, s[1] = h * w + u * b + d * P + f * J, 
      s[5] = h * R + u * D + d * N + f * W, s[9] = h * L + u * V + d * B + f * K, s[13] = h * y + u * Z + d * $ + f * tt, 
      s[2] = m * w + _ * b + g * P + p * J, s[6] = m * R + _ * D + g * N + p * W, s[10] = m * L + _ * V + g * B + p * K, 
      s[14] = m * y + _ * Z + g * $ + p * tt, s[3] = v * w + x * b + M * P + C * J, s[7] = v * R + x * D + M * N + C * W, 
      s[11] = v * L + x * V + M * B + C * K, s[15] = v * y + x * Z + M * $ + C * tt, this;
    }
    multiplyScalar(t) {
      let e = this.elements;
      return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, 
      e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, 
      e[11] *= t, e[15] *= t, this;
    }
    determinant() {
      let t = this.elements, e = t[0], n = t[4], i = t[8], s = t[12], a = t[1], o = t[5], l = t[9], c = t[13], h = t[2], u = t[6], d = t[10], f = t[14], m = t[3], _ = t[7], g = t[11], p = t[15];
      return m * (+s * l * u - i * c * u - s * o * d + n * c * d + i * o * f - n * l * f) + _ * (+e * l * f - e * c * d + s * a * d - i * a * f + i * c * h - s * l * h) + g * (+e * c * u - e * o * f - s * a * u + n * a * f + s * o * h - n * c * h) + p * (-i * o * h - e * l * u + e * o * d + i * a * u - n * a * d + n * l * h);
    }
    transpose() {
      let t = this.elements, e;
      return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], 
      t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], 
      t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
    }
    setPosition(t, e, n) {
      let i = this.elements;
      return t.isVector3 ? (i[12] = t.x, i[13] = t.y, i[14] = t.z) : (i[12] = t, i[13] = e, 
      i[14] = n), this;
    }
    invert() {
      let t = this.elements, e = t[0], n = t[1], i = t[2], s = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], u = t[9], d = t[10], f = t[11], m = t[12], _ = t[13], g = t[14], p = t[15], v = u * g * c - _ * d * c + _ * l * f - o * g * f - u * l * p + o * d * p, x = m * d * c - h * g * c - m * l * f + a * g * f + h * l * p - a * d * p, M = h * _ * c - m * u * c + m * o * f - a * _ * f - h * o * p + a * u * p, C = m * u * l - h * _ * l - m * o * d + a * _ * d + h * o * g - a * u * g, w = e * v + n * x + i * M + s * C;
      if (w === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      let R = 1 / w;
      return t[0] = v * R, t[1] = (_ * d * s - u * g * s - _ * i * f + n * g * f + u * i * p - n * d * p) * R, 
      t[2] = (o * g * s - _ * l * s + _ * i * c - n * g * c - o * i * p + n * l * p) * R, 
      t[3] = (u * l * s - o * d * s - u * i * c + n * d * c + o * i * f - n * l * f) * R, 
      t[4] = x * R, t[5] = (h * g * s - m * d * s + m * i * f - e * g * f - h * i * p + e * d * p) * R, 
      t[6] = (m * l * s - a * g * s - m * i * c + e * g * c + a * i * p - e * l * p) * R, 
      t[7] = (a * d * s - h * l * s + h * i * c - e * d * c - a * i * f + e * l * f) * R, 
      t[8] = M * R, t[9] = (m * u * s - h * _ * s - m * n * f + e * _ * f + h * n * p - e * u * p) * R, 
      t[10] = (a * _ * s - m * o * s + m * n * c - e * _ * c - a * n * p + e * o * p) * R, 
      t[11] = (h * o * s - a * u * s - h * n * c + e * u * c + a * n * f - e * o * f) * R, 
      t[12] = C * R, t[13] = (h * _ * i - m * u * i + m * n * d - e * _ * d - h * n * g + e * u * g) * R, 
      t[14] = (m * o * i - a * _ * i - m * n * l + e * _ * l + a * n * g - e * o * g) * R, 
      t[15] = (a * u * i - h * o * i + h * n * l - e * u * l - a * n * d + e * o * d) * R, 
      this;
    }
    scale(t) {
      let e = this.elements, n = t.x, i = t.y, s = t.z;
      return e[0] *= n, e[4] *= i, e[8] *= s, e[1] *= n, e[5] *= i, e[9] *= s, e[2] *= n, 
      e[6] *= i, e[10] *= s, e[3] *= n, e[7] *= i, e[11] *= s, this;
    }
    getMaxScaleOnAxis() {
      let t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], i = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
      return Math.sqrt(Math.max(e, n, i));
    }
    makeTranslation(t, e, n) {
      return t.isVector3 ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1) : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, n, 0, 0, 0, 1), 
      this;
    }
    makeRotationX(t) {
      let e = Math.cos(t), n = Math.sin(t);
      return this.set(1, 0, 0, 0, 0, e, -n, 0, 0, n, e, 0, 0, 0, 0, 1), this;
    }
    makeRotationY(t) {
      let e = Math.cos(t), n = Math.sin(t);
      return this.set(e, 0, n, 0, 0, 1, 0, 0, -n, 0, e, 0, 0, 0, 0, 1), this;
    }
    makeRotationZ(t) {
      let e = Math.cos(t), n = Math.sin(t);
      return this.set(e, -n, 0, 0, n, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    makeRotationAxis(t, e) {
      let n = Math.cos(e), i = Math.sin(e), s = 1 - n, a = t.x, o = t.y, l = t.z, c = s * a, h = s * o;
      return this.set(c * a + n, c * o - i * l, c * l + i * o, 0, c * o + i * l, h * o + n, h * l - i * a, 0, c * l - i * o, h * l + i * a, s * l * l + n, 0, 0, 0, 0, 1), 
      this;
    }
    makeScale(t, e, n) {
      return this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
    }
    makeShear(t, e, n, i, s, a) {
      return this.set(1, n, s, 0, t, 1, a, 0, e, i, 1, 0, 0, 0, 0, 1), this;
    }
    compose(t, e, n) {
      let i = this.elements, s = e._x, a = e._y, o = e._z, l = e._w, c = s + s, h = a + a, u = o + o, d = s * c, f = s * h, m = s * u, _ = a * h, g = a * u, p = o * u, v = l * c, x = l * h, M = l * u, C = n.x, w = n.y, R = n.z;
      return i[0] = (1 - (_ + p)) * C, i[1] = (f + M) * C, i[2] = (m - x) * C, i[3] = 0, 
      i[4] = (f - M) * w, i[5] = (1 - (d + p)) * w, i[6] = (g + v) * w, i[7] = 0, i[8] = (m + x) * R, 
      i[9] = (g - v) * R, i[10] = (1 - (d + _)) * R, i[11] = 0, i[12] = t.x, i[13] = t.y, 
      i[14] = t.z, i[15] = 1, this;
    }
    decompose(t, e, n) {
      let i = this.elements, s = Zi.set(i[0], i[1], i[2]).length(), a = Zi.set(i[4], i[5], i[6]).length(), o = Zi.set(i[8], i[9], i[10]).length();
      this.determinant() < 0 && (s = -s), t.x = i[12], t.y = i[13], t.z = i[14], cn.copy(this);
      let c = 1 / s, h = 1 / a, u = 1 / o;
      return cn.elements[0] *= c, cn.elements[1] *= c, cn.elements[2] *= c, cn.elements[4] *= h, 
      cn.elements[5] *= h, cn.elements[6] *= h, cn.elements[8] *= u, cn.elements[9] *= u, 
      cn.elements[10] *= u, e.setFromRotationMatrix(cn), n.x = s, n.y = a, n.z = o, this;
    }
    makePerspective(t, e, n, i, s, a, o = dn) {
      let l = this.elements, c = 2 * s / (e - t), h = 2 * s / (n - i), u = (e + t) / (e - t), d = (n + i) / (n - i), f, m;
      if (o === dn) f = -(a + s) / (a - s), m = -2 * a * s / (a - s); else if (o === _s) f = -a / (a - s), 
      m = -a * s / (a - s); else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
      return l[0] = c, l[4] = 0, l[8] = u, l[12] = 0, l[1] = 0, l[5] = h, l[9] = d, l[13] = 0, 
      l[2] = 0, l[6] = 0, l[10] = f, l[14] = m, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, 
      this;
    }
    makeOrthographic(t, e, n, i, s, a, o = dn) {
      let l = this.elements, c = 1 / (e - t), h = 1 / (n - i), u = 1 / (a - s), d = (e + t) * c, f = (n + i) * h, m, _;
      if (o === dn) m = (a + s) * u, _ = -2 * u; else if (o === _s) m = s * u, _ = -1 * u; else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
      return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -d, l[1] = 0, l[5] = 2 * h, l[9] = 0, 
      l[13] = -f, l[2] = 0, l[6] = 0, l[10] = _, l[14] = -m, l[3] = 0, l[7] = 0, l[11] = 0, 
      l[15] = 1, this;
    }
    equals(t) {
      let e = this.elements, n = t.elements;
      for (let i = 0; i < 16; i++) if (e[i] !== n[i]) return !1;
      return !0;
    }
    fromArray(t, e = 0) {
      for (let n = 0; n < 16; n++) this.elements[n] = t[n + e];
      return this;
    }
    toArray(t = [], e = 0) {
      let n = this.elements;
      return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], 
      t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t[e + 9] = n[9], 
      t[e + 10] = n[10], t[e + 11] = n[11], t[e + 12] = n[12], t[e + 13] = n[13], t[e + 14] = n[14], 
      t[e + 15] = n[15], t;
    }
  }, Zi = new A, cn = new Lt, Fm = new A(0, 0, 0), Om = new A(1, 1, 1), Zn = new A, sa = new A, $e = new A, zu = new Lt, Vu = new Be, xr = class r {
    constructor(t = 0, e = 0, n = 0, i = r.DEFAULT_ORDER) {
      this.isEuler = !0, this._x = t, this._y = e, this._z = n, this._order = i;
    }
    get x() {
      return this._x;
    }
    set x(t) {
      this._x = t, this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(t) {
      this._y = t, this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(t) {
      this._z = t, this._onChangeCallback();
    }
    get order() {
      return this._order;
    }
    set order(t) {
      this._order = t, this._onChangeCallback();
    }
    set(t, e, n, i = this._order) {
      return this._x = t, this._y = e, this._z = n, this._order = i, this._onChangeCallback(), 
      this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._order);
    }
    copy(t) {
      return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), 
      this;
    }
    setFromRotationMatrix(t, e = this._order, n = !0) {
      let i = t.elements, s = i[0], a = i[4], o = i[8], l = i[1], c = i[5], h = i[9], u = i[2], d = i[6], f = i[10];
      switch (e) {
       case "XYZ":
        this._y = Math.asin(de(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(-h, f), 
        this._z = Math.atan2(-a, s)) : (this._x = Math.atan2(d, c), this._z = 0);
        break;

       case "YXZ":
        this._x = Math.asin(-de(h, -1, 1)), Math.abs(h) < .9999999 ? (this._y = Math.atan2(o, f), 
        this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, s), this._z = 0);
        break;

       case "ZXY":
        this._x = Math.asin(de(d, -1, 1)), Math.abs(d) < .9999999 ? (this._y = Math.atan2(-u, f), 
        this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(l, s));
        break;

       case "ZYX":
        this._y = Math.asin(-de(u, -1, 1)), Math.abs(u) < .9999999 ? (this._x = Math.atan2(d, f), 
        this._z = Math.atan2(l, s)) : (this._x = 0, this._z = Math.atan2(-a, c));
        break;

       case "YZX":
        this._z = Math.asin(de(l, -1, 1)), Math.abs(l) < .9999999 ? (this._x = Math.atan2(-h, c), 
        this._y = Math.atan2(-u, s)) : (this._x = 0, this._y = Math.atan2(o, f));
        break;

       case "XZY":
        this._z = Math.asin(-de(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(d, c), 
        this._y = Math.atan2(o, s)) : (this._x = Math.atan2(-h, f), this._y = 0);
        break;

       default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
      }
      return this._order = e, n === !0 && this._onChangeCallback(), this;
    }
    setFromQuaternion(t, e, n) {
      return zu.makeRotationFromQuaternion(t), this.setFromRotationMatrix(zu, e, n);
    }
    setFromVector3(t, e = this._order) {
      return this.set(t.x, t.y, t.z, e);
    }
    reorder(t) {
      return Vu.setFromEuler(this), this.setFromQuaternion(Vu, t);
    }
    equals(t) {
      return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
    }
    fromArray(t) {
      return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), 
      this._onChangeCallback(), this;
    }
    toArray(t = [], e = 0) {
      return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, 
      t;
    }
    _onChange(t) {
      return this._onChangeCallback = t, this;
    }
    _onChangeCallback() {}
    * [Symbol.iterator]() {
      yield this._x, yield this._y, yield this._z, yield this._order;
    }
  };
  xr.DEFAULT_ORDER = "XYZ";
  var ys = class {
    constructor() {
      this.mask = 1;
    }
    set(t) {
      this.mask = (1 << t | 0) >>> 0;
    }
    enable(t) {
      this.mask |= 1 << t | 0;
    }
    enableAll() {
      this.mask = -1;
    }
    toggle(t) {
      this.mask ^= 1 << t | 0;
    }
    disable(t) {
      this.mask &= ~(1 << t | 0);
    }
    disableAll() {
      this.mask = 0;
    }
    test(t) {
      return (this.mask & t.mask) !== 0;
    }
    isEnabled(t) {
      return (this.mask & (1 << t | 0)) !== 0;
    }
  }, Bm = 0, ku = new A, Ji = new Be, wn = new Lt, ra = new A, Vs = new A, zm = new A, Vm = new Be, Hu = new A(1, 0, 0), Gu = new A(0, 1, 0), Wu = new A(0, 0, 1), km = {
    type: "added"
  }, Hm = {
    type: "removed"
  }, Qt = class r extends pn {
    constructor() {
      super(), this.isObject3D = !0, Object.defineProperty(this, "id", {
        value: Bm++
      }), this.uuid = je(), this.name = "", this.type = "Object3D", this.parent = null, 
      this.children = [], this.up = r.DEFAULT_UP.clone();
      let t = new A, e = new xr, n = new Be, i = new A(1, 1, 1);
      function s() {
        n.setFromEuler(e, !1);
      }
      function a() {
        e.setFromQuaternion(n, void 0, !1);
      }
      e._onChange(s), n._onChange(a), Object.defineProperties(this, {
        position: {
          configurable: !0,
          enumerable: !0,
          value: t
        },
        rotation: {
          configurable: !0,
          enumerable: !0,
          value: e
        },
        quaternion: {
          configurable: !0,
          enumerable: !0,
          value: n
        },
        scale: {
          configurable: !0,
          enumerable: !0,
          value: i
        },
        modelViewMatrix: {
          value: new Lt
        },
        normalMatrix: {
          value: new Gt
        }
      }), this.matrix = new Lt, this.matrixWorld = new Lt, this.matrixAutoUpdate = r.DEFAULT_MATRIX_AUTO_UPDATE, 
      this.matrixWorldAutoUpdate = r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, 
      this.layers = new ys, this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, 
      this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
    }
    onBeforeShadow() {}
    onAfterShadow() {}
    onBeforeRender() {}
    onAfterRender() {}
    applyMatrix4(t) {
      this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
    }
    applyQuaternion(t) {
      return this.quaternion.premultiply(t), this;
    }
    setRotationFromAxisAngle(t, e) {
      this.quaternion.setFromAxisAngle(t, e);
    }
    setRotationFromEuler(t) {
      this.quaternion.setFromEuler(t, !0);
    }
    setRotationFromMatrix(t) {
      this.quaternion.setFromRotationMatrix(t);
    }
    setRotationFromQuaternion(t) {
      this.quaternion.copy(t);
    }
    rotateOnAxis(t, e) {
      return Ji.setFromAxisAngle(t, e), this.quaternion.multiply(Ji), this;
    }
    rotateOnWorldAxis(t, e) {
      return Ji.setFromAxisAngle(t, e), this.quaternion.premultiply(Ji), this;
    }
    rotateX(t) {
      return this.rotateOnAxis(Hu, t);
    }
    rotateY(t) {
      return this.rotateOnAxis(Gu, t);
    }
    rotateZ(t) {
      return this.rotateOnAxis(Wu, t);
    }
    translateOnAxis(t, e) {
      return ku.copy(t).applyQuaternion(this.quaternion), this.position.add(ku.multiplyScalar(e)), 
      this;
    }
    translateX(t) {
      return this.translateOnAxis(Hu, t);
    }
    translateY(t) {
      return this.translateOnAxis(Gu, t);
    }
    translateZ(t) {
      return this.translateOnAxis(Wu, t);
    }
    localToWorld(t) {
      return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
    }
    worldToLocal(t) {
      return this.updateWorldMatrix(!0, !1), t.applyMatrix4(wn.copy(this.matrixWorld).invert());
    }
    lookAt(t, e, n) {
      t.isVector3 ? ra.copy(t) : ra.set(t, e, n);
      let i = this.parent;
      this.updateWorldMatrix(!0, !1), Vs.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? wn.lookAt(Vs, ra, this.up) : wn.lookAt(ra, Vs, this.up), 
      this.quaternion.setFromRotationMatrix(wn), i && (wn.extractRotation(i.matrixWorld), 
      Ji.setFromRotationMatrix(wn), this.quaternion.premultiply(Ji.invert()));
    }
    add(t) {
      if (arguments.length > 1) {
        for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
        return this;
      }
      return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), 
      this) : (t && t.isObject3D ? (t.parent !== null && t.parent.remove(t), t.parent = this, 
      this.children.push(t), t.dispatchEvent(km)) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), 
      this);
    }
    remove(t) {
      if (arguments.length > 1) {
        for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
        return this;
      }
      let e = this.children.indexOf(t);
      return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(Hm)), 
      this;
    }
    removeFromParent() {
      let t = this.parent;
      return t !== null && t.remove(this), this;
    }
    clear() {
      return this.remove(...this.children);
    }
    attach(t) {
      return this.updateWorldMatrix(!0, !1), wn.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), 
      wn.multiply(t.parent.matrixWorld)), t.applyMatrix4(wn), this.add(t), t.updateWorldMatrix(!1, !0), 
      this;
    }
    getObjectById(t) {
      return this.getObjectByProperty("id", t);
    }
    getObjectByName(t) {
      return this.getObjectByProperty("name", t);
    }
    getObjectByProperty(t, e) {
      if (this[t] === e) return this;
      for (let n = 0, i = this.children.length; n < i; n++) {
        let a = this.children[n].getObjectByProperty(t, e);
        if (a !== void 0) return a;
      }
    }
    getObjectsByProperty(t, e, n = []) {
      this[t] === e && n.push(this);
      let i = this.children;
      for (let s = 0, a = i.length; s < a; s++) i[s].getObjectsByProperty(t, e, n);
      return n;
    }
    getWorldPosition(t) {
      return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
    }
    getWorldQuaternion(t) {
      return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Vs, t, zm), t;
    }
    getWorldScale(t) {
      return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Vs, Vm, t), t;
    }
    getWorldDirection(t) {
      this.updateWorldMatrix(!0, !1);
      let e = this.matrixWorld.elements;
      return t.set(e[8], e[9], e[10]).normalize();
    }
    raycast() {}
    traverse(t) {
      t(this);
      let e = this.children;
      for (let n = 0, i = e.length; n < i; n++) e[n].traverse(t);
    }
    traverseVisible(t) {
      if (this.visible === !1) return;
      t(this);
      let e = this.children;
      for (let n = 0, i = e.length; n < i; n++) e[n].traverseVisible(t);
    }
    traverseAncestors(t) {
      let e = this.parent;
      e !== null && (t(e), e.traverseAncestors(t));
    }
    updateMatrix() {
      this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
    }
    updateMatrixWorld(t) {
      this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix), 
      this.matrixWorldNeedsUpdate = !1, t = !0);
      let e = this.children;
      for (let n = 0, i = e.length; n < i; n++) {
        let s = e[n];
        (s.matrixWorldAutoUpdate === !0 || t === !0) && s.updateMatrixWorld(t);
      }
    }
    updateWorldMatrix(t, e) {
      let n = this.parent;
      if (t === !0 && n !== null && n.matrixWorldAutoUpdate === !0 && n.updateWorldMatrix(!0, !1), 
      this.matrixAutoUpdate && this.updateMatrix(), this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix), 
      e === !0) {
        let i = this.children;
        for (let s = 0, a = i.length; s < a; s++) {
          let o = i[s];
          o.matrixWorldAutoUpdate === !0 && o.updateWorldMatrix(!1, !0);
        }
      }
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == "string", n = {};
      e && (t = {
        geometries: {},
        materials: {},
        textures: {},
        images: {},
        shapes: {},
        skeletons: {},
        animations: {},
        nodes: {}
      }, n.metadata = {
        version: 4.6,
        type: "Object",
        generator: "Object3D.toJSON"
      });
      let i = {};
      i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), 
      this.castShadow === !0 && (i.castShadow = !0), this.receiveShadow === !0 && (i.receiveShadow = !0), 
      this.visible === !1 && (i.visible = !1), this.frustumCulled === !1 && (i.frustumCulled = !1), 
      this.renderOrder !== 0 && (i.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (i.userData = this.userData), 
      i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), i.up = this.up.toArray(), 
      this.matrixAutoUpdate === !1 && (i.matrixAutoUpdate = !1), this.isInstancedMesh && (i.type = "InstancedMesh", 
      i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (i.instanceColor = this.instanceColor.toJSON())), 
      this.isBatchedMesh && (i.type = "BatchedMesh", i.perObjectFrustumCulled = this.perObjectFrustumCulled, 
      i.sortObjects = this.sortObjects, i.drawRanges = this._drawRanges, i.reservedRanges = this._reservedRanges, 
      i.visibility = this._visibility, i.active = this._active, i.bounds = this._bounds.map(o => ({
        boxInitialized: o.boxInitialized,
        boxMin: o.box.min.toArray(),
        boxMax: o.box.max.toArray(),
        sphereInitialized: o.sphereInitialized,
        sphereRadius: o.sphere.radius,
        sphereCenter: o.sphere.center.toArray()
      })), i.maxGeometryCount = this._maxGeometryCount, i.maxVertexCount = this._maxVertexCount, 
      i.maxIndexCount = this._maxIndexCount, i.geometryInitialized = this._geometryInitialized, 
      i.geometryCount = this._geometryCount, i.matricesTexture = this._matricesTexture.toJSON(t), 
      this.boundingSphere !== null && (i.boundingSphere = {
        center: i.boundingSphere.center.toArray(),
        radius: i.boundingSphere.radius
      }), this.boundingBox !== null && (i.boundingBox = {
        min: i.boundingBox.min.toArray(),
        max: i.boundingBox.max.toArray()
      }));
      function s(o, l) {
        return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(t)), l.uuid;
      }
      if (this.isScene) this.background && (this.background.isColor ? i.background = this.background.toJSON() : this.background.isTexture && (i.background = this.background.toJSON(t).uuid)), 
      this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (i.environment = this.environment.toJSON(t).uuid); else if (this.isMesh || this.isLine || this.isPoints) {
        i.geometry = s(t.geometries, this.geometry);
        let o = this.geometry.parameters;
        if (o !== void 0 && o.shapes !== void 0) {
          let l = o.shapes;
          if (Array.isArray(l)) for (let c = 0, h = l.length; c < h; c++) {
            let u = l[c];
            s(t.shapes, u);
          } else s(t.shapes, l);
        }
      }
      if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), 
      this.skeleton !== void 0 && (s(t.skeletons, this.skeleton), i.skeleton = this.skeleton.uuid)), 
      this.material !== void 0) if (Array.isArray(this.material)) {
        let o = [];
        for (let l = 0, c = this.material.length; l < c; l++) o.push(s(t.materials, this.material[l]));
        i.material = o;
      } else i.material = s(t.materials, this.material);
      if (this.children.length > 0) {
        i.children = [];
        for (let o = 0; o < this.children.length; o++) i.children.push(this.children[o].toJSON(t).object);
      }
      if (this.animations.length > 0) {
        i.animations = [];
        for (let o = 0; o < this.animations.length; o++) {
          let l = this.animations[o];
          i.animations.push(s(t.animations, l));
        }
      }
      if (e) {
        let o = a(t.geometries), l = a(t.materials), c = a(t.textures), h = a(t.images), u = a(t.shapes), d = a(t.skeletons), f = a(t.animations), m = a(t.nodes);
        o.length > 0 && (n.geometries = o), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), 
        h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), d.length > 0 && (n.skeletons = d), 
        f.length > 0 && (n.animations = f), m.length > 0 && (n.nodes = m);
      }
      return n.object = i, n;
      function a(o) {
        let l = [];
        for (let c in o) {
          let h = o[c];
          delete h.metadata, l.push(h);
        }
        return l;
      }
    }
    clone(t) {
      return (new this.constructor).copy(this, t);
    }
    copy(t, e = !0) {
      if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, 
      this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), 
      this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, 
      this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, 
      this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, 
      this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, 
      this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), 
      e === !0) for (let n = 0; n < t.children.length; n++) {
        let i = t.children[n];
        this.add(i.clone());
      }
      return this;
    }
  };
  Qt.DEFAULT_UP = new A(0, 1, 0);
  Qt.DEFAULT_MATRIX_AUTO_UPDATE = !0;
  Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
  var hn = new A, An = new A, Vl = new A, Rn = new A, $i = new A, Ki = new A, Xu = new A, kl = new A, Hl = new A, Gl = new A, aa = !1, Un = class r {
    constructor(t = new A, e = new A, n = new A) {
      this.a = t, this.b = e, this.c = n;
    }
    static getNormal(t, e, n, i) {
      i.subVectors(n, e), hn.subVectors(t, e), i.cross(hn);
      let s = i.lengthSq();
      return s > 0 ? i.multiplyScalar(1 / Math.sqrt(s)) : i.set(0, 0, 0);
    }
    static getBarycoord(t, e, n, i, s) {
      hn.subVectors(i, e), An.subVectors(n, e), Vl.subVectors(t, e);
      let a = hn.dot(hn), o = hn.dot(An), l = hn.dot(Vl), c = An.dot(An), h = An.dot(Vl), u = a * c - o * o;
      if (u === 0) return s.set(0, 0, 0), null;
      let d = 1 / u, f = (c * l - o * h) * d, m = (a * h - o * l) * d;
      return s.set(1 - f - m, m, f);
    }
    static containsPoint(t, e, n, i) {
      return this.getBarycoord(t, e, n, i, Rn) === null ? !1 : Rn.x >= 0 && Rn.y >= 0 && Rn.x + Rn.y <= 1;
    }
    static getUV(t, e, n, i, s, a, o, l) {
      return aa === !1 && (console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."), 
      aa = !0), this.getInterpolation(t, e, n, i, s, a, o, l);
    }
    static getInterpolation(t, e, n, i, s, a, o, l) {
      return this.getBarycoord(t, e, n, i, Rn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), 
      "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(s, Rn.x), l.addScaledVector(a, Rn.y), 
      l.addScaledVector(o, Rn.z), l);
    }
    static isFrontFacing(t, e, n, i) {
      return hn.subVectors(n, e), An.subVectors(t, e), hn.cross(An).dot(i) < 0;
    }
    set(t, e, n) {
      return this.a.copy(t), this.b.copy(e), this.c.copy(n), this;
    }
    setFromPointsAndIndices(t, e, n, i) {
      return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[i]), this;
    }
    setFromAttributeAndIndices(t, e, n, i) {
      return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, i), 
      this;
    }
    clone() {
      return (new this.constructor).copy(this);
    }
    copy(t) {
      return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
    }
    getArea() {
      return hn.subVectors(this.c, this.b), An.subVectors(this.a, this.b), hn.cross(An).length() * .5;
    }
    getMidpoint(t) {
      return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
    }
    getNormal(t) {
      return r.getNormal(this.a, this.b, this.c, t);
    }
    getPlane(t) {
      return t.setFromCoplanarPoints(this.a, this.b, this.c);
    }
    getBarycoord(t, e) {
      return r.getBarycoord(t, this.a, this.b, this.c, e);
    }
    getUV(t, e, n, i, s) {
      return aa === !1 && (console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."), 
      aa = !0), r.getInterpolation(t, this.a, this.b, this.c, e, n, i, s);
    }
    getInterpolation(t, e, n, i, s) {
      return r.getInterpolation(t, this.a, this.b, this.c, e, n, i, s);
    }
    containsPoint(t) {
      return r.containsPoint(t, this.a, this.b, this.c);
    }
    isFrontFacing(t) {
      return r.isFrontFacing(this.a, this.b, this.c, t);
    }
    intersectsBox(t) {
      return t.intersectsTriangle(this);
    }
    closestPointToPoint(t, e) {
      let n = this.a, i = this.b, s = this.c, a, o;
      $i.subVectors(i, n), Ki.subVectors(s, n), kl.subVectors(t, n);
      let l = $i.dot(kl), c = Ki.dot(kl);
      if (l <= 0 && c <= 0) return e.copy(n);
      Hl.subVectors(t, i);
      let h = $i.dot(Hl), u = Ki.dot(Hl);
      if (h >= 0 && u <= h) return e.copy(i);
      let d = l * u - h * c;
      if (d <= 0 && l >= 0 && h <= 0) return a = l / (l - h), e.copy(n).addScaledVector($i, a);
      Gl.subVectors(t, s);
      let f = $i.dot(Gl), m = Ki.dot(Gl);
      if (m >= 0 && f <= m) return e.copy(s);
      let _ = f * c - l * m;
      if (_ <= 0 && c >= 0 && m <= 0) return o = c / (c - m), e.copy(n).addScaledVector(Ki, o);
      let g = h * m - f * u;
      if (g <= 0 && u - h >= 0 && f - m >= 0) return Xu.subVectors(s, i), o = (u - h) / (u - h + (f - m)), 
      e.copy(i).addScaledVector(Xu, o);
      let p = 1 / (g + _ + d);
      return a = _ * p, o = d * p, e.copy(n).addScaledVector($i, a).addScaledVector(Ki, o);
    }
    equals(t) {
      return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
    }
  }, cp = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074
  }, Jn = {
    h: 0,
    s: 0,
    l: 0
  }, oa = {
    h: 0,
    s: 0,
    l: 0
  };
  function Wl(r, t, e) {
    return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? r + (t - r) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? r + (t - r) * 6 * (2 / 3 - e) : r;
  }
  var ct = class {
    constructor(t, e, n) {
      return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n);
    }
    set(t, e, n) {
      if (e === void 0 && n === void 0) {
        let i = t;
        i && i.isColor ? this.copy(i) : typeof i == "number" ? this.setHex(i) : typeof i == "string" && this.setStyle(i);
      } else this.setRGB(t, e, n);
      return this;
    }
    setScalar(t) {
      return this.r = t, this.g = t, this.b = t, this;
    }
    setHex(t, e = xe) {
      return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, 
      this.b = (t & 255) / 255, $t.toWorkingColorSpace(this, e), this;
    }
    setRGB(t, e, n, i = $t.workingColorSpace) {
      return this.r = t, this.g = e, this.b = n, $t.toWorkingColorSpace(this, i), this;
    }
    setHSL(t, e, n, i = $t.workingColorSpace) {
      if (t = yu(t, 1), e = de(e, 0, 1), n = de(n, 0, 1), e === 0) this.r = this.g = this.b = n; else {
        let s = n <= .5 ? n * (1 + e) : n + e - n * e, a = 2 * n - s;
        this.r = Wl(a, s, t + 1 / 3), this.g = Wl(a, s, t), this.b = Wl(a, s, t - 1 / 3);
      }
      return $t.toWorkingColorSpace(this, i), this;
    }
    setStyle(t, e = xe) {
      function n(s) {
        s !== void 0 && parseFloat(s) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
      }
      let i;
      if (i = /^(\w+)\(([^\)]*)\)/.exec(t)) {
        let s, a = i[1], o = i[2];
        switch (a) {
         case "rgb":
         case "rgba":
          if (s = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(s[4]), 
          this.setRGB(Math.min(255, parseInt(s[1], 10)) / 255, Math.min(255, parseInt(s[2], 10)) / 255, Math.min(255, parseInt(s[3], 10)) / 255, e);
          if (s = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(s[4]), 
          this.setRGB(Math.min(100, parseInt(s[1], 10)) / 100, Math.min(100, parseInt(s[2], 10)) / 100, Math.min(100, parseInt(s[3], 10)) / 100, e);
          break;

         case "hsl":
         case "hsla":
          if (s = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(s[4]), 
          this.setHSL(parseFloat(s[1]) / 360, parseFloat(s[2]) / 100, parseFloat(s[3]) / 100, e);
          break;

         default:
          console.warn("THREE.Color: Unknown color model " + t);
        }
      } else if (i = /^\#([A-Fa-f\d]+)$/.exec(t)) {
        let s = i[1], a = s.length;
        if (a === 3) return this.setRGB(parseInt(s.charAt(0), 16) / 15, parseInt(s.charAt(1), 16) / 15, parseInt(s.charAt(2), 16) / 15, e);
        if (a === 6) return this.setHex(parseInt(s, 16), e);
        console.warn("THREE.Color: Invalid hex color " + t);
      } else if (t && t.length > 0) return this.setColorName(t, e);
      return this;
    }
    setColorName(t, e = xe) {
      let n = cp[t.toLowerCase()];
      return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), 
      this;
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    copy(t) {
      return this.r = t.r, this.g = t.g, this.b = t.b, this;
    }
    copySRGBToLinear(t) {
      return this.r = ms(t.r), this.g = ms(t.g), this.b = ms(t.b), this;
    }
    copyLinearToSRGB(t) {
      return this.r = Il(t.r), this.g = Il(t.g), this.b = Il(t.b), this;
    }
    convertSRGBToLinear() {
      return this.copySRGBToLinear(this), this;
    }
    convertLinearToSRGB() {
      return this.copyLinearToSRGB(this), this;
    }
    getHex(t = xe) {
      return $t.fromWorkingColorSpace(Ne.copy(this), t), Math.round(de(Ne.r * 255, 0, 255)) * 65536 + Math.round(de(Ne.g * 255, 0, 255)) * 256 + Math.round(de(Ne.b * 255, 0, 255));
    }
    getHexString(t = xe) {
      return ("000000" + this.getHex(t).toString(16)).slice(-6);
    }
    getHSL(t, e = $t.workingColorSpace) {
      $t.fromWorkingColorSpace(Ne.copy(this), e);
      let n = Ne.r, i = Ne.g, s = Ne.b, a = Math.max(n, i, s), o = Math.min(n, i, s), l, c, h = (o + a) / 2;
      if (o === a) l = 0, c = 0; else {
        let u = a - o;
        switch (c = h <= .5 ? u / (a + o) : u / (2 - a - o), a) {
         case n:
          l = (i - s) / u + (i < s ? 6 : 0);
          break;

         case i:
          l = (s - n) / u + 2;
          break;

         case s:
          l = (n - i) / u + 4;
          break;
        }
        l /= 6;
      }
      return t.h = l, t.s = c, t.l = h, t;
    }
    getRGB(t, e = $t.workingColorSpace) {
      return $t.fromWorkingColorSpace(Ne.copy(this), e), t.r = Ne.r, t.g = Ne.g, t.b = Ne.b, 
      t;
    }
    getStyle(t = xe) {
      $t.fromWorkingColorSpace(Ne.copy(this), t);
      let e = Ne.r, n = Ne.g, i = Ne.b;
      return t !== xe ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(i * 255)})`;
    }
    offsetHSL(t, e, n) {
      return this.getHSL(Jn), this.setHSL(Jn.h + t, Jn.s + e, Jn.l + n);
    }
    add(t) {
      return this.r += t.r, this.g += t.g, this.b += t.b, this;
    }
    addColors(t, e) {
      return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
    }
    addScalar(t) {
      return this.r += t, this.g += t, this.b += t, this;
    }
    sub(t) {
      return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), 
      this;
    }
    multiply(t) {
      return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
    }
    multiplyScalar(t) {
      return this.r *= t, this.g *= t, this.b *= t, this;
    }
    lerp(t, e) {
      return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, 
      this;
    }
    lerpColors(t, e, n) {
      return this.r = t.r + (e.r - t.r) * n, this.g = t.g + (e.g - t.g) * n, this.b = t.b + (e.b - t.b) * n, 
      this;
    }
    lerpHSL(t, e) {
      this.getHSL(Jn), t.getHSL(oa);
      let n = Ks(Jn.h, oa.h, e), i = Ks(Jn.s, oa.s, e), s = Ks(Jn.l, oa.l, e);
      return this.setHSL(n, i, s), this;
    }
    setFromVector3(t) {
      return this.r = t.x, this.g = t.y, this.b = t.z, this;
    }
    applyMatrix3(t) {
      let e = this.r, n = this.g, i = this.b, s = t.elements;
      return this.r = s[0] * e + s[3] * n + s[6] * i, this.g = s[1] * e + s[4] * n + s[7] * i, 
      this.b = s[2] * e + s[5] * n + s[8] * i, this;
    }
    equals(t) {
      return t.r === this.r && t.g === this.g && t.b === this.b;
    }
    fromArray(t, e = 0) {
      return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
    }
    toArray(t = [], e = 0) {
      return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
    }
    fromBufferAttribute(t, e) {
      return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
    }
    toJSON() {
      return this.getHex();
    }
    * [Symbol.iterator]() {
      yield this.r, yield this.g, yield this.b;
    }
  }, Ne = new ct;
  ct.NAMES = cp;
  var Gm = 0, Re = class extends pn {
    constructor() {
      super(), this.isMaterial = !0, Object.defineProperty(this, "id", {
        value: Gm++
      }), this.uuid = je(), this.name = "", this.type = "Material", this.blending = Li, 
      this.side = zn, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, 
      this.alphaHash = !1, this.blendSrc = $a, this.blendDst = Ka, this.blendEquation = Qn, 
      this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, 
      this.blendColor = new ct(0, 0, 0), this.blendAlpha = 0, this.depthFunc = ir, this.depthTest = !0, 
      this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = Wc, this.stencilRef = 0, 
      this.stencilFuncMask = 255, this.stencilFail = Ti, this.stencilZFail = Ti, this.stencilZPass = Ti, 
      this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, 
      this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, 
      this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, 
      this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, 
      this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
    }
    get alphaTest() {
      return this._alphaTest;
    }
    set alphaTest(t) {
      this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
    }
    onBuild() {}
    onBeforeRender() {}
    onBeforeCompile() {}
    customProgramCacheKey() {
      return this.onBeforeCompile.toString();
    }
    setValues(t) {
      if (t !== void 0) for (let e in t) {
        let n = t[e];
        if (n === void 0) {
          console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
          continue;
        }
        let i = this[e];
        if (i === void 0) {
          console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
          continue;
        }
        i && i.isColor ? i.set(n) : i && i.isVector3 && n && n.isVector3 ? i.copy(n) : this[e] = n;
      }
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == "string";
      e && (t = {
        textures: {},
        images: {}
      });
      let n = {
        metadata: {
          version: 4.6,
          type: "Material",
          generator: "Material.toJSON"
        }
      };
      n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), 
      this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), 
      this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), 
      this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), 
      this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), 
      this.emissiveIntensity && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), 
      this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), 
      this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), 
      this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), 
      this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), 
      this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), 
      this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), 
      this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), 
      this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, 
      n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.iridescence !== void 0 && (n.iridescence = this.iridescence), 
      this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), 
      this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), 
      this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), 
      this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), 
      this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), 
      this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid), 
      this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid), 
      this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(t).uuid, 
      n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(t).uuid, 
      n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(t).uuid, 
      n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(t).uuid, 
      n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), 
      this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(t).uuid, 
      n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), 
      this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(t).uuid), 
      this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(t).uuid), 
      this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(t).uuid), 
      this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(t).uuid), 
      this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), 
      this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(t).uuid), 
      this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(t).uuid, 
      this.combine !== void 0 && (n.combine = this.combine)), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), 
      this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), 
      this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(t).uuid), 
      this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(t).uuid), 
      this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(t).uuid), 
      this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), 
      this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), 
      this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), 
      this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== Li && (n.blending = this.blending), 
      this.side !== zn && (n.side = this.side), this.vertexColors === !0 && (n.vertexColors = !0), 
      this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = !0), 
      this.blendSrc !== $a && (n.blendSrc = this.blendSrc), this.blendDst !== Ka && (n.blendDst = this.blendDst), 
      this.blendEquation !== Qn && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), 
      this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), 
      this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), 
      this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== ir && (n.depthFunc = this.depthFunc), 
      this.depthTest === !1 && (n.depthTest = this.depthTest), this.depthWrite === !1 && (n.depthWrite = this.depthWrite), 
      this.colorWrite === !1 && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), 
      this.stencilFunc !== Wc && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), 
      this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== Ti && (n.stencilFail = this.stencilFail), 
      this.stencilZFail !== Ti && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== Ti && (n.stencilZPass = this.stencilZPass), 
      this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), 
      this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), 
      this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), 
      this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), 
      this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), 
      this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), 
      this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === !0 && (n.alphaHash = !0), 
      this.alphaToCoverage === !0 && (n.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0), 
      this.forceSinglePass === !0 && (n.forceSinglePass = !0), this.wireframe === !0 && (n.wireframe = !0), 
      this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), 
      this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), 
      this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), 
      this.flatShading === !0 && (n.flatShading = !0), this.visible === !1 && (n.visible = !1), 
      this.toneMapped === !1 && (n.toneMapped = !1), this.fog === !1 && (n.fog = !1), 
      Object.keys(this.userData).length > 0 && (n.userData = this.userData);
      function i(s) {
        let a = [];
        for (let o in s) {
          let l = s[o];
          delete l.metadata, a.push(l);
        }
        return a;
      }
      if (e) {
        let s = i(t.textures), a = i(t.images);
        s.length > 0 && (n.textures = s), a.length > 0 && (n.images = a);
      }
      return n;
    }
    clone() {
      return (new this.constructor).copy(this);
    }
    copy(t) {
      this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, 
      this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, 
      this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, 
      this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, 
      this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, 
      this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, 
      this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, 
      this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, 
      this.stencilWrite = t.stencilWrite;
      let e = t.clippingPlanes, n = null;
      if (e !== null) {
        let i = e.length;
        n = new Array(i);
        for (let s = 0; s !== i; ++s) n[s] = e[s].clone();
      }
      return this.clippingPlanes = n, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, 
      this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, 
      this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, 
      this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, 
      this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, 
      this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped, 
      this.userData = JSON.parse(JSON.stringify(t.userData)), this;
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      });
    }
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
  }, Ze = class extends Re {
    constructor(t) {
      super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new ct(16777215), 
      this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, 
      this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, 
      this.combine = Yr, this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, 
      this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", 
      this.fog = !0, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, 
      this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, 
      this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, 
      this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, 
      this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, 
      this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
    }
  }, Pn = Wm();
  function Wm() {
    let r = new ArrayBuffer(4), t = new Float32Array(r), e = new Uint32Array(r), n = new Uint32Array(512), i = new Uint32Array(512);
    for (let l = 0; l < 256; ++l) {
      let c = l - 127;
      c < -27 ? (n[l] = 0, n[l | 256] = 32768, i[l] = 24, i[l | 256] = 24) : c < -14 ? (n[l] = 1024 >> -c - 14, 
      n[l | 256] = 1024 >> -c - 14 | 32768, i[l] = -c - 1, i[l | 256] = -c - 1) : c <= 15 ? (n[l] = c + 15 << 10, 
      n[l | 256] = c + 15 << 10 | 32768, i[l] = 13, i[l | 256] = 13) : c < 128 ? (n[l] = 31744, 
      n[l | 256] = 64512, i[l] = 24, i[l | 256] = 24) : (n[l] = 31744, n[l | 256] = 64512, 
      i[l] = 13, i[l | 256] = 13);
    }
    let s = new Uint32Array(2048), a = new Uint32Array(64), o = new Uint32Array(64);
    for (let l = 1; l < 1024; ++l) {
      let c = l << 13, h = 0;
      for (;!(c & 8388608); ) c <<= 1, h -= 8388608;
      c &= -8388609, h += 947912704, s[l] = c | h;
    }
    for (let l = 1024; l < 2048; ++l) s[l] = 939524096 + (l - 1024 << 13);
    for (let l = 1; l < 31; ++l) a[l] = l << 23;
    a[31] = 1199570944, a[32] = 2147483648;
    for (let l = 33; l < 63; ++l) a[l] = 2147483648 + (l - 32 << 23);
    a[63] = 3347054592;
    for (let l = 1; l < 64; ++l) l !== 32 && (o[l] = 1024);
    return {
      floatView: t,
      uint32View: e,
      baseTable: n,
      shiftTable: i,
      mantissaTable: s,
      exponentTable: a,
      offsetTable: o
    };
  }
  function Xe(r) {
    Math.abs(r) > 65504 && console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."), 
    r = de(r, -65504, 65504), Pn.floatView[0] = r;
    let t = Pn.uint32View[0], e = t >> 23 & 511;
    return Pn.baseTable[e] + ((t & 8388607) >> Pn.shiftTable[e]);
  }
  function Js(r) {
    let t = r >> 10;
    return Pn.uint32View[0] = Pn.mantissaTable[Pn.offsetTable[t] + (r & 1023)] + Pn.exponentTable[t], 
    Pn.floatView[0];
  }
  var Is = {
    toHalfFloat: Xe,
    fromHalfFloat: Js
  }, ge = new A, la = new X, Kt = class {
    constructor(t, e, n = !1) {
      if (Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
      this.isBufferAttribute = !0, this.name = "", this.array = t, this.itemSize = e, 
      this.count = t !== void 0 ? t.length / e : 0, this.normalized = n, this.usage = pr, 
      this._updateRange = {
        offset: 0,
        count: -1
      }, this.updateRanges = [], this.gpuType = We, this.version = 0;
    }
    onUploadCallback() {}
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
    get updateRange() {
      return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."), 
      this._updateRange;
    }
    setUsage(t) {
      return this.usage = t, this;
    }
    addUpdateRange(t, e) {
      this.updateRanges.push({
        start: t,
        count: e
      });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(t) {
      return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, 
      this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, 
      this;
    }
    copyAt(t, e, n) {
      t *= this.itemSize, n *= e.itemSize;
      for (let i = 0, s = this.itemSize; i < s; i++) this.array[t + i] = e.array[n + i];
      return this;
    }
    copyArray(t) {
      return this.array.set(t), this;
    }
    applyMatrix3(t) {
      if (this.itemSize === 2) for (let e = 0, n = this.count; e < n; e++) la.fromBufferAttribute(this, e), 
      la.applyMatrix3(t), this.setXY(e, la.x, la.y); else if (this.itemSize === 3) for (let e = 0, n = this.count; e < n; e++) ge.fromBufferAttribute(this, e), 
      ge.applyMatrix3(t), this.setXYZ(e, ge.x, ge.y, ge.z);
      return this;
    }
    applyMatrix4(t) {
      for (let e = 0, n = this.count; e < n; e++) ge.fromBufferAttribute(this, e), ge.applyMatrix4(t), 
      this.setXYZ(e, ge.x, ge.y, ge.z);
      return this;
    }
    applyNormalMatrix(t) {
      for (let e = 0, n = this.count; e < n; e++) ge.fromBufferAttribute(this, e), ge.applyNormalMatrix(t), 
      this.setXYZ(e, ge.x, ge.y, ge.z);
      return this;
    }
    transformDirection(t) {
      for (let e = 0, n = this.count; e < n; e++) ge.fromBufferAttribute(this, e), ge.transformDirection(t), 
      this.setXYZ(e, ge.x, ge.y, ge.z);
      return this;
    }
    set(t, e = 0) {
      return this.array.set(t, e), this;
    }
    getComponent(t, e) {
      let n = this.array[t * this.itemSize + e];
      return this.normalized && (n = Ye(n, this.array)), n;
    }
    setComponent(t, e, n) {
      return this.normalized && (n = kt(n, this.array)), this.array[t * this.itemSize + e] = n, 
      this;
    }
    getX(t) {
      let e = this.array[t * this.itemSize];
      return this.normalized && (e = Ye(e, this.array)), e;
    }
    setX(t, e) {
      return this.normalized && (e = kt(e, this.array)), this.array[t * this.itemSize] = e, 
      this;
    }
    getY(t) {
      let e = this.array[t * this.itemSize + 1];
      return this.normalized && (e = Ye(e, this.array)), e;
    }
    setY(t, e) {
      return this.normalized && (e = kt(e, this.array)), this.array[t * this.itemSize + 1] = e, 
      this;
    }
    getZ(t) {
      let e = this.array[t * this.itemSize + 2];
      return this.normalized && (e = Ye(e, this.array)), e;
    }
    setZ(t, e) {
      return this.normalized && (e = kt(e, this.array)), this.array[t * this.itemSize + 2] = e, 
      this;
    }
    getW(t) {
      let e = this.array[t * this.itemSize + 3];
      return this.normalized && (e = Ye(e, this.array)), e;
    }
    setW(t, e) {
      return this.normalized && (e = kt(e, this.array)), this.array[t * this.itemSize + 3] = e, 
      this;
    }
    setXY(t, e, n) {
      return t *= this.itemSize, this.normalized && (e = kt(e, this.array), n = kt(n, this.array)), 
      this.array[t + 0] = e, this.array[t + 1] = n, this;
    }
    setXYZ(t, e, n, i) {
      return t *= this.itemSize, this.normalized && (e = kt(e, this.array), n = kt(n, this.array), 
      i = kt(i, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, 
      this;
    }
    setXYZW(t, e, n, i, s) {
      return t *= this.itemSize, this.normalized && (e = kt(e, this.array), n = kt(n, this.array), 
      i = kt(i, this.array), s = kt(s, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, 
      this.array[t + 2] = i, this.array[t + 3] = s, this;
    }
    onUpload(t) {
      return this.onUploadCallback = t, this;
    }
    clone() {
      return new this.constructor(this.array, this.itemSize).copy(this);
    }
    toJSON() {
      let t = {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: Array.from(this.array),
        normalized: this.normalized
      };
      return this.name !== "" && (t.name = this.name), this.usage !== pr && (t.usage = this.usage), 
      t;
    }
  }, $c = class extends Kt {
    constructor(t, e, n) {
      super(new Int8Array(t), e, n);
    }
  }, Kc = class extends Kt {
    constructor(t, e, n) {
      super(new Uint8Array(t), e, n);
    }
  }, Qc = class extends Kt {
    constructor(t, e, n) {
      super(new Uint8ClampedArray(t), e, n);
    }
  }, jc = class extends Kt {
    constructor(t, e, n) {
      super(new Int16Array(t), e, n);
    }
  }, vr = class extends Kt {
    constructor(t, e, n) {
      super(new Uint16Array(t), e, n);
    }
  }, th = class extends Kt {
    constructor(t, e, n) {
      super(new Int32Array(t), e, n);
    }
  }, yr = class extends Kt {
    constructor(t, e, n) {
      super(new Uint32Array(t), e, n);
    }
  }, eh = class extends Kt {
    constructor(t, e, n) {
      super(new Uint16Array(t), e, n), this.isFloat16BufferAttribute = !0;
    }
    getX(t) {
      let e = Js(this.array[t * this.itemSize]);
      return this.normalized && (e = Ye(e, this.array)), e;
    }
    setX(t, e) {
      return this.normalized && (e = kt(e, this.array)), this.array[t * this.itemSize] = Xe(e), 
      this;
    }
    getY(t) {
      let e = Js(this.array[t * this.itemSize + 1]);
      return this.normalized && (e = Ye(e, this.array)), e;
    }
    setY(t, e) {
      return this.normalized && (e = kt(e, this.array)), this.array[t * this.itemSize + 1] = Xe(e), 
      this;
    }
    getZ(t) {
      let e = Js(this.array[t * this.itemSize + 2]);
      return this.normalized && (e = Ye(e, this.array)), e;
    }
    setZ(t, e) {
      return this.normalized && (e = kt(e, this.array)), this.array[t * this.itemSize + 2] = Xe(e), 
      this;
    }
    getW(t) {
      let e = Js(this.array[t * this.itemSize + 3]);
      return this.normalized && (e = Ye(e, this.array)), e;
    }
    setW(t, e) {
      return this.normalized && (e = kt(e, this.array)), this.array[t * this.itemSize + 3] = Xe(e), 
      this;
    }
    setXY(t, e, n) {
      return t *= this.itemSize, this.normalized && (e = kt(e, this.array), n = kt(n, this.array)), 
      this.array[t + 0] = Xe(e), this.array[t + 1] = Xe(n), this;
    }
    setXYZ(t, e, n, i) {
      return t *= this.itemSize, this.normalized && (e = kt(e, this.array), n = kt(n, this.array), 
      i = kt(i, this.array)), this.array[t + 0] = Xe(e), this.array[t + 1] = Xe(n), this.array[t + 2] = Xe(i), 
      this;
    }
    setXYZW(t, e, n, i, s) {
      return t *= this.itemSize, this.normalized && (e = kt(e, this.array), n = kt(n, this.array), 
      i = kt(i, this.array), s = kt(s, this.array)), this.array[t + 0] = Xe(e), this.array[t + 1] = Xe(n), 
      this.array[t + 2] = Xe(i), this.array[t + 3] = Xe(s), this;
    }
  }, gt = class extends Kt {
    constructor(t, e, n) {
      super(new Float32Array(t), e, n);
    }
  }, nh = class extends Kt {
    constructor(t, e, n) {
      super(new Float64Array(t), e, n);
    }
  }, Xm = 0, rn = new Lt, Xl = new Qt, Qi = new A, Ke = new Pe, ks = new Pe, we = new A, Ot = class r extends pn {
    constructor() {
      super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", {
        value: Xm++
      }), this.uuid = je(), this.name = "", this.type = "BufferGeometry", this.index = null, 
      this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, 
      this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
        start: 0,
        count: 1 / 0
      }, this.userData = {};
    }
    getIndex() {
      return this.index;
    }
    setIndex(t) {
      return Array.isArray(t) ? this.index = new (op(t) ? yr : vr)(t, 1) : this.index = t, 
      this;
    }
    getAttribute(t) {
      return this.attributes[t];
    }
    setAttribute(t, e) {
      return this.attributes[t] = e, this;
    }
    deleteAttribute(t) {
      return delete this.attributes[t], this;
    }
    hasAttribute(t) {
      return this.attributes[t] !== void 0;
    }
    addGroup(t, e, n = 0) {
      this.groups.push({
        start: t,
        count: e,
        materialIndex: n
      });
    }
    clearGroups() {
      this.groups = [];
    }
    setDrawRange(t, e) {
      this.drawRange.start = t, this.drawRange.count = e;
    }
    applyMatrix4(t) {
      let e = this.attributes.position;
      e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = !0);
      let n = this.attributes.normal;
      if (n !== void 0) {
        let s = (new Gt).getNormalMatrix(t);
        n.applyNormalMatrix(s), n.needsUpdate = !0;
      }
      let i = this.attributes.tangent;
      return i !== void 0 && (i.transformDirection(t), i.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), 
      this.boundingSphere !== null && this.computeBoundingSphere(), this;
    }
    applyQuaternion(t) {
      return rn.makeRotationFromQuaternion(t), this.applyMatrix4(rn), this;
    }
    rotateX(t) {
      return rn.makeRotationX(t), this.applyMatrix4(rn), this;
    }
    rotateY(t) {
      return rn.makeRotationY(t), this.applyMatrix4(rn), this;
    }
    rotateZ(t) {
      return rn.makeRotationZ(t), this.applyMatrix4(rn), this;
    }
    translate(t, e, n) {
      return rn.makeTranslation(t, e, n), this.applyMatrix4(rn), this;
    }
    scale(t, e, n) {
      return rn.makeScale(t, e, n), this.applyMatrix4(rn), this;
    }
    lookAt(t) {
      return Xl.lookAt(t), Xl.updateMatrix(), this.applyMatrix4(Xl.matrix), this;
    }
    center() {
      return this.computeBoundingBox(), this.boundingBox.getCenter(Qi).negate(), this.translate(Qi.x, Qi.y, Qi.z), 
      this;
    }
    setFromPoints(t) {
      let e = [];
      for (let n = 0, i = t.length; n < i; n++) {
        let s = t[n];
        e.push(s.x, s.y, s.z || 0);
      }
      return this.setAttribute("position", new gt(e, 3)), this;
    }
    computeBoundingBox() {
      this.boundingBox === null && (this.boundingBox = new Pe);
      let t = this.attributes.position, e = this.morphAttributes.position;
      if (t && t.isGLBufferAttribute) {
        console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".', this), 
        this.boundingBox.set(new A(-1 / 0, -1 / 0, -1 / 0), new A(1 / 0, 1 / 0, 1 / 0));
        return;
      }
      if (t !== void 0) {
        if (this.boundingBox.setFromBufferAttribute(t), e) for (let n = 0, i = e.length; n < i; n++) {
          let s = e[n];
          Ke.setFromBufferAttribute(s), this.morphTargetsRelative ? (we.addVectors(this.boundingBox.min, Ke.min), 
          this.boundingBox.expandByPoint(we), we.addVectors(this.boundingBox.max, Ke.max), 
          this.boundingBox.expandByPoint(we)) : (this.boundingBox.expandByPoint(Ke.min), this.boundingBox.expandByPoint(Ke.max));
        }
      } else this.boundingBox.makeEmpty();
      (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
    }
    computeBoundingSphere() {
      this.boundingSphere === null && (this.boundingSphere = new Ae);
      let t = this.attributes.position, e = this.morphAttributes.position;
      if (t && t.isGLBufferAttribute) {
        console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".', this), 
        this.boundingSphere.set(new A, 1 / 0);
        return;
      }
      if (t) {
        let n = this.boundingSphere.center;
        if (Ke.setFromBufferAttribute(t), e) for (let s = 0, a = e.length; s < a; s++) {
          let o = e[s];
          ks.setFromBufferAttribute(o), this.morphTargetsRelative ? (we.addVectors(Ke.min, ks.min), 
          Ke.expandByPoint(we), we.addVectors(Ke.max, ks.max), Ke.expandByPoint(we)) : (Ke.expandByPoint(ks.min), 
          Ke.expandByPoint(ks.max));
        }
        Ke.getCenter(n);
        let i = 0;
        for (let s = 0, a = t.count; s < a; s++) we.fromBufferAttribute(t, s), i = Math.max(i, n.distanceToSquared(we));
        if (e) for (let s = 0, a = e.length; s < a; s++) {
          let o = e[s], l = this.morphTargetsRelative;
          for (let c = 0, h = o.count; c < h; c++) we.fromBufferAttribute(o, c), l && (Qi.fromBufferAttribute(t, c), 
          we.add(Qi)), i = Math.max(i, n.distanceToSquared(we));
        }
        this.boundingSphere.radius = Math.sqrt(i), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
      }
    }
    computeTangents() {
      let t = this.index, e = this.attributes;
      if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
        console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
        return;
      }
      let n = t.array, i = e.position.array, s = e.normal.array, a = e.uv.array, o = i.length / 3;
      this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new Kt(new Float32Array(4 * o), 4));
      let l = this.getAttribute("tangent").array, c = [], h = [];
      for (let b = 0; b < o; b++) c[b] = new A, h[b] = new A;
      let u = new A, d = new A, f = new A, m = new X, _ = new X, g = new X, p = new A, v = new A;
      function x(b, D, V) {
        u.fromArray(i, b * 3), d.fromArray(i, D * 3), f.fromArray(i, V * 3), m.fromArray(a, b * 2), 
        _.fromArray(a, D * 2), g.fromArray(a, V * 2), d.sub(u), f.sub(u), _.sub(m), g.sub(m);
        let Z = 1 / (_.x * g.y - g.x * _.y);
        isFinite(Z) && (p.copy(d).multiplyScalar(g.y).addScaledVector(f, -_.y).multiplyScalar(Z), 
        v.copy(f).multiplyScalar(_.x).addScaledVector(d, -g.x).multiplyScalar(Z), c[b].add(p), 
        c[D].add(p), c[V].add(p), h[b].add(v), h[D].add(v), h[V].add(v));
      }
      let M = this.groups;
      M.length === 0 && (M = [ {
        start: 0,
        count: n.length
      } ]);
      for (let b = 0, D = M.length; b < D; ++b) {
        let V = M[b], Z = V.start, P = V.count;
        for (let N = Z, B = Z + P; N < B; N += 3) x(n[N + 0], n[N + 1], n[N + 2]);
      }
      let C = new A, w = new A, R = new A, L = new A;
      function y(b) {
        R.fromArray(s, b * 3), L.copy(R);
        let D = c[b];
        C.copy(D), C.sub(R.multiplyScalar(R.dot(D))).normalize(), w.crossVectors(L, D);
        let Z = w.dot(h[b]) < 0 ? -1 : 1;
        l[b * 4] = C.x, l[b * 4 + 1] = C.y, l[b * 4 + 2] = C.z, l[b * 4 + 3] = Z;
      }
      for (let b = 0, D = M.length; b < D; ++b) {
        let V = M[b], Z = V.start, P = V.count;
        for (let N = Z, B = Z + P; N < B; N += 3) y(n[N + 0]), y(n[N + 1]), y(n[N + 2]);
      }
    }
    computeVertexNormals() {
      let t = this.index, e = this.getAttribute("position");
      if (e !== void 0) {
        let n = this.getAttribute("normal");
        if (n === void 0) n = new Kt(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n); else for (let d = 0, f = n.count; d < f; d++) n.setXYZ(d, 0, 0, 0);
        let i = new A, s = new A, a = new A, o = new A, l = new A, c = new A, h = new A, u = new A;
        if (t) for (let d = 0, f = t.count; d < f; d += 3) {
          let m = t.getX(d + 0), _ = t.getX(d + 1), g = t.getX(d + 2);
          i.fromBufferAttribute(e, m), s.fromBufferAttribute(e, _), a.fromBufferAttribute(e, g), 
          h.subVectors(a, s), u.subVectors(i, s), h.cross(u), o.fromBufferAttribute(n, m), 
          l.fromBufferAttribute(n, _), c.fromBufferAttribute(n, g), o.add(h), l.add(h), c.add(h), 
          n.setXYZ(m, o.x, o.y, o.z), n.setXYZ(_, l.x, l.y, l.z), n.setXYZ(g, c.x, c.y, c.z);
        } else for (let d = 0, f = e.count; d < f; d += 3) i.fromBufferAttribute(e, d + 0), 
        s.fromBufferAttribute(e, d + 1), a.fromBufferAttribute(e, d + 2), h.subVectors(a, s), 
        u.subVectors(i, s), h.cross(u), n.setXYZ(d + 0, h.x, h.y, h.z), n.setXYZ(d + 1, h.x, h.y, h.z), 
        n.setXYZ(d + 2, h.x, h.y, h.z);
        this.normalizeNormals(), n.needsUpdate = !0;
      }
    }
    normalizeNormals() {
      let t = this.attributes.normal;
      for (let e = 0, n = t.count; e < n; e++) we.fromBufferAttribute(t, e), we.normalize(), 
      t.setXYZ(e, we.x, we.y, we.z);
    }
    toNonIndexed() {
      function t(o, l) {
        let c = o.array, h = o.itemSize, u = o.normalized, d = new c.constructor(l.length * h), f = 0, m = 0;
        for (let _ = 0, g = l.length; _ < g; _++) {
          o.isInterleavedBufferAttribute ? f = l[_] * o.data.stride + o.offset : f = l[_] * h;
          for (let p = 0; p < h; p++) d[m++] = c[f++];
        }
        return new Kt(d, h, u);
      }
      if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), 
      this;
      let e = new r, n = this.index.array, i = this.attributes;
      for (let o in i) {
        let l = i[o], c = t(l, n);
        e.setAttribute(o, c);
      }
      let s = this.morphAttributes;
      for (let o in s) {
        let l = [], c = s[o];
        for (let h = 0, u = c.length; h < u; h++) {
          let d = c[h], f = t(d, n);
          l.push(f);
        }
        e.morphAttributes[o] = l;
      }
      e.morphTargetsRelative = this.morphTargetsRelative;
      let a = this.groups;
      for (let o = 0, l = a.length; o < l; o++) {
        let c = a[o];
        e.addGroup(c.start, c.count, c.materialIndex);
      }
      return e;
    }
    toJSON() {
      let t = {
        metadata: {
          version: 4.6,
          type: "BufferGeometry",
          generator: "BufferGeometry.toJSON"
        }
      };
      if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), 
      Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0) {
        let l = this.parameters;
        for (let c in l) l[c] !== void 0 && (t[c] = l[c]);
        return t;
      }
      t.data = {
        attributes: {}
      };
      let e = this.index;
      e !== null && (t.data.index = {
        type: e.array.constructor.name,
        array: Array.prototype.slice.call(e.array)
      });
      let n = this.attributes;
      for (let l in n) {
        let c = n[l];
        t.data.attributes[l] = c.toJSON(t.data);
      }
      let i = {}, s = !1;
      for (let l in this.morphAttributes) {
        let c = this.morphAttributes[l], h = [];
        for (let u = 0, d = c.length; u < d; u++) {
          let f = c[u];
          h.push(f.toJSON(t.data));
        }
        h.length > 0 && (i[l] = h, s = !0);
      }
      s && (t.data.morphAttributes = i, t.data.morphTargetsRelative = this.morphTargetsRelative);
      let a = this.groups;
      a.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(a)));
      let o = this.boundingSphere;
      return o !== null && (t.data.boundingSphere = {
        center: o.center.toArray(),
        radius: o.radius
      }), t;
    }
    clone() {
      return (new this.constructor).copy(this);
    }
    copy(t) {
      this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], 
      this.boundingBox = null, this.boundingSphere = null;
      let e = {};
      this.name = t.name;
      let n = t.index;
      n !== null && this.setIndex(n.clone(e));
      let i = t.attributes;
      for (let c in i) {
        let h = i[c];
        this.setAttribute(c, h.clone(e));
      }
      let s = t.morphAttributes;
      for (let c in s) {
        let h = [], u = s[c];
        for (let d = 0, f = u.length; d < f; d++) h.push(u[d].clone(e));
        this.morphAttributes[c] = h;
      }
      this.morphTargetsRelative = t.morphTargetsRelative;
      let a = t.groups;
      for (let c = 0, h = a.length; c < h; c++) {
        let u = a[c];
        this.addGroup(u.start, u.count, u.materialIndex);
      }
      let o = t.boundingBox;
      o !== null && (this.boundingBox = o.clone());
      let l = t.boundingSphere;
      return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = t.drawRange.start, 
      this.drawRange.count = t.drawRange.count, this.userData = t.userData, this;
    }
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      });
    }
  }, qu = new Lt, _i = new ri, ca = new Ae, Yu = new A, ji = new A, ts = new A, es = new A, ql = new A, ha = new A, ua = new X, da = new X, fa = new X, Zu = new A, Ju = new A, $u = new A, pa = new A, ma = new A, Zt = class extends Qt {
    constructor(t = new Ot, e = new Ze) {
      super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, 
      this.updateMorphTargets();
    }
    copy(t, e) {
      return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), 
      t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), 
      this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, 
      this;
    }
    updateMorphTargets() {
      let e = this.geometry.morphAttributes, n = Object.keys(e);
      if (n.length > 0) {
        let i = e[n[0]];
        if (i !== void 0) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let s = 0, a = i.length; s < a; s++) {
            let o = i[s].name || String(s);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = s;
          }
        }
      }
    }
    getVertexPosition(t, e) {
      let n = this.geometry, i = n.attributes.position, s = n.morphAttributes.position, a = n.morphTargetsRelative;
      e.fromBufferAttribute(i, t);
      let o = this.morphTargetInfluences;
      if (s && o) {
        ha.set(0, 0, 0);
        for (let l = 0, c = s.length; l < c; l++) {
          let h = o[l], u = s[l];
          h !== 0 && (ql.fromBufferAttribute(u, t), a ? ha.addScaledVector(ql, h) : ha.addScaledVector(ql.sub(e), h));
        }
        e.add(ha);
      }
      return e;
    }
    raycast(t, e) {
      let n = this.geometry, i = this.material, s = this.matrixWorld;
      i !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), ca.copy(n.boundingSphere), 
      ca.applyMatrix4(s), _i.copy(t.ray).recast(t.near), !(ca.containsPoint(_i.origin) === !1 && (_i.intersectSphere(ca, Yu) === null || _i.origin.distanceToSquared(Yu) > (t.far - t.near) ** 2)) && (qu.copy(s).invert(), 
      _i.copy(t.ray).applyMatrix4(qu), !(n.boundingBox !== null && _i.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, _i)));
    }
    _computeIntersections(t, e, n) {
      let i, s = this.geometry, a = this.material, o = s.index, l = s.attributes.position, c = s.attributes.uv, h = s.attributes.uv1, u = s.attributes.normal, d = s.groups, f = s.drawRange;
      if (o !== null) if (Array.isArray(a)) for (let m = 0, _ = d.length; m < _; m++) {
        let g = d[m], p = a[g.materialIndex], v = Math.max(g.start, f.start), x = Math.min(o.count, Math.min(g.start + g.count, f.start + f.count));
        for (let M = v, C = x; M < C; M += 3) {
          let w = o.getX(M), R = o.getX(M + 1), L = o.getX(M + 2);
          i = ga(this, p, t, n, c, h, u, w, R, L), i && (i.faceIndex = Math.floor(M / 3), 
          i.face.materialIndex = g.materialIndex, e.push(i));
        }
      } else {
        let m = Math.max(0, f.start), _ = Math.min(o.count, f.start + f.count);
        for (let g = m, p = _; g < p; g += 3) {
          let v = o.getX(g), x = o.getX(g + 1), M = o.getX(g + 2);
          i = ga(this, a, t, n, c, h, u, v, x, M), i && (i.faceIndex = Math.floor(g / 3), 
          e.push(i));
        }
      } else if (l !== void 0) if (Array.isArray(a)) for (let m = 0, _ = d.length; m < _; m++) {
        let g = d[m], p = a[g.materialIndex], v = Math.max(g.start, f.start), x = Math.min(l.count, Math.min(g.start + g.count, f.start + f.count));
        for (let M = v, C = x; M < C; M += 3) {
          let w = M, R = M + 1, L = M + 2;
          i = ga(this, p, t, n, c, h, u, w, R, L), i && (i.faceIndex = Math.floor(M / 3), 
          i.face.materialIndex = g.materialIndex, e.push(i));
        }
      } else {
        let m = Math.max(0, f.start), _ = Math.min(l.count, f.start + f.count);
        for (let g = m, p = _; g < p; g += 3) {
          let v = g, x = g + 1, M = g + 2;
          i = ga(this, a, t, n, c, h, u, v, x, M), i && (i.faceIndex = Math.floor(g / 3), 
          e.push(i));
        }
      }
    }
  };
  function qm(r, t, e, n, i, s, a, o) {
    let l;
    if (t.side === Ce ? l = n.intersectTriangle(a, s, i, !0, o) : l = n.intersectTriangle(i, s, a, t.side === zn, o), 
    l === null) return null;
    ma.copy(o), ma.applyMatrix4(r.matrixWorld);
    let c = e.ray.origin.distanceTo(ma);
    return c < e.near || c > e.far ? null : {
      distance: c,
      point: ma.clone(),
      object: r
    };
  }
  function ga(r, t, e, n, i, s, a, o, l, c) {
    r.getVertexPosition(o, ji), r.getVertexPosition(l, ts), r.getVertexPosition(c, es);
    let h = qm(r, t, e, n, ji, ts, es, pa);
    if (h) {
      i && (ua.fromBufferAttribute(i, o), da.fromBufferAttribute(i, l), fa.fromBufferAttribute(i, c), 
      h.uv = Un.getInterpolation(pa, ji, ts, es, ua, da, fa, new X)), s && (ua.fromBufferAttribute(s, o), 
      da.fromBufferAttribute(s, l), fa.fromBufferAttribute(s, c), h.uv1 = Un.getInterpolation(pa, ji, ts, es, ua, da, fa, new X), 
      h.uv2 = h.uv1), a && (Zu.fromBufferAttribute(a, o), Ju.fromBufferAttribute(a, l), 
      $u.fromBufferAttribute(a, c), h.normal = Un.getInterpolation(pa, ji, ts, es, Zu, Ju, $u, new A), 
      h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
      let u = {
        a: o,
        b: l,
        c: c,
        normal: new A,
        materialIndex: 0
      };
      Un.getNormal(ji, ts, es, u.normal), h.face = u;
    }
    return h;
  }
  var kn = class r extends Ot {
    constructor(t = 1, e = 1, n = 1, i = 1, s = 1, a = 1) {
      super(), this.type = "BoxGeometry", this.parameters = {
        width: t,
        height: e,
        depth: n,
        widthSegments: i,
        heightSegments: s,
        depthSegments: a
      };
      let o = this;
      i = Math.floor(i), s = Math.floor(s), a = Math.floor(a);
      let l = [], c = [], h = [], u = [], d = 0, f = 0;
      m("z", "y", "x", -1, -1, n, e, t, a, s, 0), m("z", "y", "x", 1, -1, n, e, -t, a, s, 1), 
      m("x", "z", "y", 1, 1, t, n, e, i, a, 2), m("x", "z", "y", 1, -1, t, n, -e, i, a, 3), 
      m("x", "y", "z", 1, -1, t, e, n, i, s, 4), m("x", "y", "z", -1, -1, t, e, -n, i, s, 5), 
      this.setIndex(l), this.setAttribute("position", new gt(c, 3)), this.setAttribute("normal", new gt(h, 3)), 
      this.setAttribute("uv", new gt(u, 2));
      function m(_, g, p, v, x, M, C, w, R, L, y) {
        let b = M / R, D = C / L, V = M / 2, Z = C / 2, P = w / 2, N = R + 1, B = L + 1, $ = 0, J = 0, W = new A;
        for (let K = 0; K < B; K++) {
          let tt = K * D - Z;
          for (let rt = 0; rt < N; rt++) {
            let H = rt * b - V;
            W[_] = H * v, W[g] = tt * x, W[p] = P, c.push(W.x, W.y, W.z), W[_] = 0, W[g] = 0, 
            W[p] = w > 0 ? 1 : -1, h.push(W.x, W.y, W.z), u.push(rt / R), u.push(1 - K / L), 
            $ += 1;
          }
        }
        for (let K = 0; K < L; K++) for (let tt = 0; tt < R; tt++) {
          let rt = d + tt + N * K, H = d + tt + N * (K + 1), Q = d + (tt + 1) + N * (K + 1), ft = d + (tt + 1) + N * K;
          l.push(rt, H, ft), l.push(H, Q, ft), J += 6;
        }
        o.addGroup(f, J, y), f += J, d += $;
      }
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
    }
    static fromJSON(t) {
      return new r(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
    }
  };
  function Ms(r) {
    let t = {};
    for (let e in r) {
      t[e] = {};
      for (let n in r[e]) {
        let i = r[e][n];
        i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion) ? i.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), 
        t[e][n] = null) : t[e][n] = i.clone() : Array.isArray(i) ? t[e][n] = i.slice() : t[e][n] = i;
      }
    }
    return t;
  }
  function Ge(r) {
    let t = {};
    for (let e = 0; e < r.length; e++) {
      let n = Ms(r[e]);
      for (let i in n) t[i] = n[i];
    }
    return t;
  }
  function Ym(r) {
    let t = [];
    for (let e = 0; e < r.length; e++) t.push(r[e].clone());
    return t;
  }
  function hp(r) {
    return r.getRenderTarget() === null ? r.outputColorSpace : $t.workingColorSpace;
  }
  var Wn = {
    clone: Ms,
    merge: Ge
  }, Zm = `void main() {\n\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}`, Jm = `void main() {\n\tgl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}`, _e = class extends Re {
    constructor(t) {
      super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, 
      this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Zm, this.fragmentShader = Jm, 
      this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, 
      this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
        derivatives: !1,
        fragDepth: !1,
        drawBuffers: !1,
        shaderTextureLOD: !1,
        clipCullDistance: !1
      }, this.defaultAttributeValues = {
        color: [ 1, 1, 1 ],
        uv: [ 0, 0 ],
        uv1: [ 0, 0 ]
      }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, 
      t !== void 0 && this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, 
      this.uniforms = Ms(t.uniforms), this.uniformsGroups = Ym(t.uniformsGroups), this.defines = Object.assign({}, t.defines), 
      this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, 
      this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), 
      this.glslVersion = t.glslVersion, this;
    }
    toJSON(t) {
      let e = super.toJSON(t);
      e.glslVersion = this.glslVersion, e.uniforms = {};
      for (let i in this.uniforms) {
        let a = this.uniforms[i].value;
        a && a.isTexture ? e.uniforms[i] = {
          type: "t",
          value: a.toJSON(t).uuid
        } : a && a.isColor ? e.uniforms[i] = {
          type: "c",
          value: a.getHex()
        } : a && a.isVector2 ? e.uniforms[i] = {
          type: "v2",
          value: a.toArray()
        } : a && a.isVector3 ? e.uniforms[i] = {
          type: "v3",
          value: a.toArray()
        } : a && a.isVector4 ? e.uniforms[i] = {
          type: "v4",
          value: a.toArray()
        } : a && a.isMatrix3 ? e.uniforms[i] = {
          type: "m3",
          value: a.toArray()
        } : a && a.isMatrix4 ? e.uniforms[i] = {
          type: "m4",
          value: a.toArray()
        } : e.uniforms[i] = {
          value: a
        };
      }
      Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, 
      e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
      let n = {};
      for (let i in this.extensions) this.extensions[i] === !0 && (n[i] = !0);
      return Object.keys(n).length > 0 && (e.extensions = n), e;
    }
  }, Ss = class extends Qt {
    constructor() {
      super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new Lt, 
      this.projectionMatrix = new Lt, this.projectionMatrixInverse = new Lt, this.coordinateSystem = dn;
    }
    copy(t, e) {
      return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), 
      this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, 
      this;
    }
    getWorldDirection(t) {
      return super.getWorldDirection(t).negate();
    }
    updateMatrixWorld(t) {
      super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
    }
    updateWorldMatrix(t, e) {
      super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
    }
    clone() {
      return (new this.constructor).copy(this);
    }
  }, ve = class extends Ss {
    constructor(t = 50, e = 1, n = .1, i = 2e3) {
      super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, 
      this.zoom = 1, this.near = n, this.far = i, this.focus = 10, this.aspect = e, this.view = null, 
      this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
    }
    copy(t, e) {
      return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, 
      this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), 
      this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
    }
    setFocalLength(t) {
      let e = .5 * this.getFilmHeight() / t;
      this.fov = xs * 2 * Math.atan(e), this.updateProjectionMatrix();
    }
    getFocalLength() {
      let t = Math.tan(Ii * .5 * this.fov);
      return .5 * this.getFilmHeight() / t;
    }
    getEffectiveFOV() {
      return xs * 2 * Math.atan(Math.tan(Ii * .5 * this.fov) / this.zoom);
    }
    getFilmWidth() {
      return this.filmGauge * Math.min(this.aspect, 1);
    }
    getFilmHeight() {
      return this.filmGauge / Math.max(this.aspect, 1);
    }
    setViewOffset(t, e, n, i, s, a) {
      this.aspect = t / e, this.view === null && (this.view = {
        enabled: !0,
        fullWidth: 1,
        fullHeight: 1,
        offsetX: 0,
        offsetY: 0,
        width: 1,
        height: 1
      }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, 
      this.view.offsetY = i, this.view.width = s, this.view.height = a, this.updateProjectionMatrix();
    }
    clearViewOffset() {
      this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      let t = this.near, e = t * Math.tan(Ii * .5 * this.fov) / this.zoom, n = 2 * e, i = this.aspect * n, s = -.5 * i, a = this.view;
      if (this.view !== null && this.view.enabled) {
        let l = a.fullWidth, c = a.fullHeight;
        s += a.offsetX * i / l, e -= a.offsetY * n / c, i *= a.width / l, n *= a.height / c;
      }
      let o = this.filmOffset;
      o !== 0 && (s += t * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(s, s + i, e, e - n, t, this.far, this.coordinateSystem), 
      this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, 
      e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, 
      this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, 
      e.object.filmOffset = this.filmOffset, e;
    }
  }, ns = -90, is = 1, no = class extends Qt {
    constructor(t, e, n) {
      super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, 
      this.activeMipmapLevel = 0;
      let i = new ve(ns, is, t, e);
      i.layers = this.layers, this.add(i);
      let s = new ve(ns, is, t, e);
      s.layers = this.layers, this.add(s);
      let a = new ve(ns, is, t, e);
      a.layers = this.layers, this.add(a);
      let o = new ve(ns, is, t, e);
      o.layers = this.layers, this.add(o);
      let l = new ve(ns, is, t, e);
      l.layers = this.layers, this.add(l);
      let c = new ve(ns, is, t, e);
      c.layers = this.layers, this.add(c);
    }
    updateCoordinateSystem() {
      let t = this.coordinateSystem, e = this.children.concat(), [n, i, s, a, o, l] = e;
      for (let c of e) this.remove(c);
      if (t === dn) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), i.up.set(0, 1, 0), i.lookAt(-1, 0, 0), 
      s.up.set(0, 0, -1), s.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), 
      o.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1); else if (t === _s) n.up.set(0, -1, 0), 
      n.lookAt(-1, 0, 0), i.up.set(0, -1, 0), i.lookAt(1, 0, 0), s.up.set(0, 0, 1), s.lookAt(0, 1, 0), 
      a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), l.up.set(0, -1, 0), 
      l.lookAt(0, 0, -1); else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
      for (let c of e) this.add(c), c.updateMatrixWorld();
    }
    update(t, e) {
      this.parent === null && this.updateMatrixWorld();
      let {renderTarget: n, activeMipmapLevel: i} = this;
      this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, 
      this.updateCoordinateSystem());
      let [s, a, o, l, c, h] = this.children, u = t.getRenderTarget(), d = t.getActiveCubeFace(), f = t.getActiveMipmapLevel(), m = t.xr.enabled;
      t.xr.enabled = !1;
      let _ = n.texture.generateMipmaps;
      n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, i), t.render(e, s), t.setRenderTarget(n, 1, i), 
      t.render(e, a), t.setRenderTarget(n, 2, i), t.render(e, o), t.setRenderTarget(n, 3, i), 
      t.render(e, l), t.setRenderTarget(n, 4, i), t.render(e, c), n.texture.generateMipmaps = _, 
      t.setRenderTarget(n, 5, i), t.render(e, h), t.setRenderTarget(u, d, f), t.xr.enabled = m, 
      n.texture.needsPMREMUpdate = !0;
    }
  }, Di = class extends ye {
    constructor(t, e, n, i, s, a, o, l, c, h) {
      t = t !== void 0 ? t : [], e = e !== void 0 ? e : Vn, super(t, e, n, i, s, a, o, l, c, h), 
      this.isCubeTexture = !0, this.flipY = !1;
    }
    get images() {
      return this.image;
    }
    set images(t) {
      this.image = t;
    }
  }, io = class extends Me {
    constructor(t = 1, e = {}) {
      super(t, t, e), this.isWebGLCubeRenderTarget = !0;
      let n = {
        width: t,
        height: t,
        depth: 1
      }, i = [ n, n, n, n, n, n ];
      e.encoding !== void 0 && (Qs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."), 
      e.colorSpace = e.encoding === ni ? xe : Qe), this.texture = new Di(i, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), 
      this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, 
      this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : ae;
    }
    fromEquirectangularTexture(t, e) {
      this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, 
      this.texture.minFilter = e.minFilter, this.texture.magFilter = e.magFilter;
      let n = {
        uniforms: {
          tEquirect: {
            value: null
          }
        },
        vertexShader: `\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\tvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n\t\t\t\t\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n\t\t\t\t}\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvWorldDirection = transformDirection( position, modelMatrix );\n\n\t\t\t\t\t#include <begin_vertex>\n\t\t\t\t\t#include <project_vertex>\n\n\t\t\t\t}\n\t\t\t`,
        fragmentShader: `\n\n\t\t\t\tuniform sampler2D tEquirect;\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\t#include <common>\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvec3 direction = normalize( vWorldDirection );\n\n\t\t\t\t\tvec2 sampleUV = equirectUv( direction );\n\n\t\t\t\t\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\n\t\t\t\t}\n\t\t\t`
      }, i = new kn(5, 5, 5), s = new _e({
        name: "CubemapFromEquirect",
        uniforms: Ms(n.uniforms),
        vertexShader: n.vertexShader,
        fragmentShader: n.fragmentShader,
        side: Ce,
        blending: fn
      });
      s.uniforms.tEquirect.value = e;
      let a = new Zt(i, s), o = e.minFilter;
      return e.minFilter === si && (e.minFilter = ae), new no(1, 10, this).update(t, a), 
      e.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
    }
    clear(t, e, n, i) {
      let s = t.getRenderTarget();
      for (let a = 0; a < 6; a++) t.setRenderTarget(this, a), t.clear(e, n, i);
      t.setRenderTarget(s);
    }
  }, Yl = new A, $m = new A, Km = new Gt, xn = class {
    constructor(t = new A(1, 0, 0), e = 0) {
      this.isPlane = !0, this.normal = t, this.constant = e;
    }
    set(t, e) {
      return this.normal.copy(t), this.constant = e, this;
    }
    setComponents(t, e, n, i) {
      return this.normal.set(t, e, n), this.constant = i, this;
    }
    setFromNormalAndCoplanarPoint(t, e) {
      return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
    }
    setFromCoplanarPoints(t, e, n) {
      let i = Yl.subVectors(n, e).cross($m.subVectors(t, e)).normalize();
      return this.setFromNormalAndCoplanarPoint(i, t), this;
    }
    copy(t) {
      return this.normal.copy(t.normal), this.constant = t.constant, this;
    }
    normalize() {
      let t = 1 / this.normal.length();
      return this.normal.multiplyScalar(t), this.constant *= t, this;
    }
    negate() {
      return this.constant *= -1, this.normal.negate(), this;
    }
    distanceToPoint(t) {
      return this.normal.dot(t) + this.constant;
    }
    distanceToSphere(t) {
      return this.distanceToPoint(t.center) - t.radius;
    }
    projectPoint(t, e) {
      return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
    }
    intersectLine(t, e) {
      let n = t.delta(Yl), i = this.normal.dot(n);
      if (i === 0) return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
      let s = -(t.start.dot(this.normal) + this.constant) / i;
      return s < 0 || s > 1 ? null : e.copy(t.start).addScaledVector(n, s);
    }
    intersectsLine(t) {
      let e = this.distanceToPoint(t.start), n = this.distanceToPoint(t.end);
      return e < 0 && n > 0 || n < 0 && e > 0;
    }
    intersectsBox(t) {
      return t.intersectsPlane(this);
    }
    intersectsSphere(t) {
      return t.intersectsPlane(this);
    }
    coplanarPoint(t) {
      return t.copy(this.normal).multiplyScalar(-this.constant);
    }
    applyMatrix4(t, e) {
      let n = e || Km.getNormalMatrix(t), i = this.coplanarPoint(Yl).applyMatrix4(t), s = this.normal.applyMatrix3(n).normalize();
      return this.constant = -i.dot(s), this;
    }
    translate(t) {
      return this.constant -= t.dot(this.normal), this;
    }
    equals(t) {
      return t.normal.equals(this.normal) && t.constant === this.constant;
    }
    clone() {
      return (new this.constructor).copy(this);
    }
  }, xi = new Ae, _a = new A, Ni = class {
    constructor(t = new xn, e = new xn, n = new xn, i = new xn, s = new xn, a = new xn) {
      this.planes = [ t, e, n, i, s, a ];
    }
    set(t, e, n, i, s, a) {
      let o = this.planes;
      return o[0].copy(t), o[1].copy(e), o[2].copy(n), o[3].copy(i), o[4].copy(s), o[5].copy(a), 
      this;
    }
    copy(t) {
      let e = this.planes;
      for (let n = 0; n < 6; n++) e[n].copy(t.planes[n]);
      return this;
    }
    setFromProjectionMatrix(t, e = dn) {
      let n = this.planes, i = t.elements, s = i[0], a = i[1], o = i[2], l = i[3], c = i[4], h = i[5], u = i[6], d = i[7], f = i[8], m = i[9], _ = i[10], g = i[11], p = i[12], v = i[13], x = i[14], M = i[15];
      if (n[0].setComponents(l - s, d - c, g - f, M - p).normalize(), n[1].setComponents(l + s, d + c, g + f, M + p).normalize(), 
      n[2].setComponents(l + a, d + h, g + m, M + v).normalize(), n[3].setComponents(l - a, d - h, g - m, M - v).normalize(), 
      n[4].setComponents(l - o, d - u, g - _, M - x).normalize(), e === dn) n[5].setComponents(l + o, d + u, g + _, M + x).normalize(); else if (e === _s) n[5].setComponents(o, u, _, x).normalize(); else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
      return this;
    }
    intersectsObject(t) {
      if (t.boundingSphere !== void 0) t.boundingSphere === null && t.computeBoundingSphere(), 
      xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld); else {
        let e = t.geometry;
        e.boundingSphere === null && e.computeBoundingSphere(), xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
      }
      return this.intersectsSphere(xi);
    }
    intersectsSprite(t) {
      return xi.center.set(0, 0, 0), xi.radius = .7071067811865476, xi.applyMatrix4(t.matrixWorld), 
      this.intersectsSphere(xi);
    }
    intersectsSphere(t) {
      let e = this.planes, n = t.center, i = -t.radius;
      for (let s = 0; s < 6; s++) if (e[s].distanceToPoint(n) < i) return !1;
      return !0;
    }
    intersectsBox(t) {
      let e = this.planes;
      for (let n = 0; n < 6; n++) {
        let i = e[n];
        if (_a.x = i.normal.x > 0 ? t.max.x : t.min.x, _a.y = i.normal.y > 0 ? t.max.y : t.min.y, 
        _a.z = i.normal.z > 0 ? t.max.z : t.min.z, i.distanceToPoint(_a) < 0) return !1;
      }
      return !0;
    }
    containsPoint(t) {
      let e = this.planes;
      for (let n = 0; n < 6; n++) if (e[n].distanceToPoint(t) < 0) return !1;
      return !0;
    }
    clone() {
      return (new this.constructor).copy(this);
    }
  };
  function up() {
    let r = null, t = !1, e = null, n = null;
    function i(s, a) {
      e(s, a), n = r.requestAnimationFrame(i);
    }
    return {
      start: function() {
        t !== !0 && e !== null && (n = r.requestAnimationFrame(i), t = !0);
      },
      stop: function() {
        r.cancelAnimationFrame(n), t = !1;
      },
      setAnimationLoop: function(s) {
        e = s;
      },
      setContext: function(s) {
        r = s;
      }
    };
  }
  function Qm(r, t) {
    let e = t.isWebGL2, n = new WeakMap;
    function i(c, h) {
      let u = c.array, d = c.usage, f = u.byteLength, m = r.createBuffer();
      r.bindBuffer(h, m), r.bufferData(h, u, d), c.onUploadCallback();
      let _;
      if (u instanceof Float32Array) _ = r.FLOAT; else if (u instanceof Uint16Array) if (c.isFloat16BufferAttribute) if (e) _ = r.HALF_FLOAT; else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."); else _ = r.UNSIGNED_SHORT; else if (u instanceof Int16Array) _ = r.SHORT; else if (u instanceof Uint32Array) _ = r.UNSIGNED_INT; else if (u instanceof Int32Array) _ = r.INT; else if (u instanceof Int8Array) _ = r.BYTE; else if (u instanceof Uint8Array) _ = r.UNSIGNED_BYTE; else if (u instanceof Uint8ClampedArray) _ = r.UNSIGNED_BYTE; else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + u);
      return {
        buffer: m,
        type: _,
        bytesPerElement: u.BYTES_PER_ELEMENT,
        version: c.version,
        size: f
      };
    }
    function s(c, h, u) {
      let d = h.array, f = h._updateRange, m = h.updateRanges;
      if (r.bindBuffer(u, c), f.count === -1 && m.length === 0 && r.bufferSubData(u, 0, d), 
      m.length !== 0) {
        for (let _ = 0, g = m.length; _ < g; _++) {
          let p = m[_];
          e ? r.bufferSubData(u, p.start * d.BYTES_PER_ELEMENT, d, p.start, p.count) : r.bufferSubData(u, p.start * d.BYTES_PER_ELEMENT, d.subarray(p.start, p.start + p.count));
        }
        h.clearUpdateRanges();
      }
      f.count !== -1 && (e ? r.bufferSubData(u, f.offset * d.BYTES_PER_ELEMENT, d, f.offset, f.count) : r.bufferSubData(u, f.offset * d.BYTES_PER_ELEMENT, d.subarray(f.offset, f.offset + f.count)), 
      f.count = -1), h.onUploadCallback();
    }
    function a(c) {
      return c.isInterleavedBufferAttribute && (c = c.data), n.get(c);
    }
    function o(c) {
      c.isInterleavedBufferAttribute && (c = c.data);
      let h = n.get(c);
      h && (r.deleteBuffer(h.buffer), n.delete(c));
    }
    function l(c, h) {
      if (c.isGLBufferAttribute) {
        let d = n.get(c);
        (!d || d.version < c.version) && n.set(c, {
          buffer: c.buffer,
          type: c.type,
          bytesPerElement: c.elementSize,
          version: c.version
        });
        return;
      }
      c.isInterleavedBufferAttribute && (c = c.data);
      let u = n.get(c);
      if (u === void 0) n.set(c, i(c, h)); else if (u.version < c.version) {
        if (u.size !== c.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
        s(u.buffer, c, h), u.version = c.version;
      }
    }
    return {
      get: a,
      remove: o,
      update: l
    };
  }
  var Mr = class r extends Ot {
    constructor(t = 1, e = 1, n = 1, i = 1) {
      super(), this.type = "PlaneGeometry", this.parameters = {
        width: t,
        height: e,
        widthSegments: n,
        heightSegments: i
      };
      let s = t / 2, a = e / 2, o = Math.floor(n), l = Math.floor(i), c = o + 1, h = l + 1, u = t / o, d = e / l, f = [], m = [], _ = [], g = [];
      for (let p = 0; p < h; p++) {
        let v = p * d - a;
        for (let x = 0; x < c; x++) {
          let M = x * u - s;
          m.push(M, -v, 0), _.push(0, 0, 1), g.push(x / o), g.push(1 - p / l);
        }
      }
      for (let p = 0; p < l; p++) for (let v = 0; v < o; v++) {
        let x = v + c * p, M = v + c * (p + 1), C = v + 1 + c * (p + 1), w = v + 1 + c * p;
        f.push(x, M, w), f.push(M, C, w);
      }
      this.setIndex(f), this.setAttribute("position", new gt(m, 3)), this.setAttribute("normal", new gt(_, 3)), 
      this.setAttribute("uv", new gt(g, 2));
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
    }
    static fromJSON(t) {
      return new r(t.width, t.height, t.widthSegments, t.heightSegments);
    }
  }, jm = `#ifdef USE_ALPHAHASH\n\tif ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif`, tg = `#ifdef USE_ALPHAHASH\n\tconst float ALPHA_HASH_SCALE = 0.05;\n\tfloat hash2D( vec2 value ) {\n\t\treturn fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n\t}\n\tfloat hash3D( vec3 value ) {\n\t\treturn hash2D( vec2( hash2D( value.xy ), value.z ) );\n\t}\n\tfloat getAlphaHashThreshold( vec3 position ) {\n\t\tfloat maxDeriv = max(\n\t\t\tlength( dFdx( position.xyz ) ),\n\t\t\tlength( dFdy( position.xyz ) )\n\t\t);\n\t\tfloat pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n\t\tvec2 pixScales = vec2(\n\t\t\texp2( floor( log2( pixScale ) ) ),\n\t\t\texp2( ceil( log2( pixScale ) ) )\n\t\t);\n\t\tvec2 alpha = vec2(\n\t\t\thash3D( floor( pixScales.x * position.xyz ) ),\n\t\t\thash3D( floor( pixScales.y * position.xyz ) )\n\t\t);\n\t\tfloat lerpFactor = fract( log2( pixScale ) );\n\t\tfloat x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n\t\tfloat a = min( lerpFactor, 1.0 - lerpFactor );\n\t\tvec3 cases = vec3(\n\t\t\tx * x / ( 2.0 * a * ( 1.0 - a ) ),\n\t\t\t( x - 0.5 * a ) / ( 1.0 - a ),\n\t\t\t1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n\t\t);\n\t\tfloat threshold = ( x < ( 1.0 - a ) )\n\t\t\t? ( ( x < a ) ? cases.x : cases.y )\n\t\t\t: cases.z;\n\t\treturn clamp( threshold , 1.0e-6, 1.0 );\n\t}\n#endif`, eg = `#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif`, ng = `#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif`, ig = `#ifdef USE_ALPHATEST\n\tif ( diffuseColor.a < alphaTest ) discard;\n#endif`, sg = `#ifdef USE_ALPHATEST\n\tuniform float alphaTest;\n#endif`, rg = `#ifdef USE_AOMAP\n\tfloat ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n\treflectedLight.indirectDiffuse *= ambientOcclusion;\n\t#if defined( USE_CLEARCOAT ) \n\t\tclearcoatSpecularIndirect *= ambientOcclusion;\n\t#endif\n\t#if defined( USE_SHEEN ) \n\t\tsheenSpecularIndirect *= ambientOcclusion;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD )\n\t\tfloat dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n\t\treflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n\t#endif\n#endif`, ag = `#ifdef USE_AOMAP\n\tuniform sampler2D aoMap;\n\tuniform float aoMapIntensity;\n#endif`, og = `#ifdef USE_BATCHING\n\tattribute float batchId;\n\tuniform highp sampler2D batchingTexture;\n\tmat4 getBatchingMatrix( const in float i ) {\n\t\tint size = textureSize( batchingTexture, 0 ).x;\n\t\tint j = int( i ) * 4;\n\t\tint x = j % size;\n\t\tint y = j / size;\n\t\tvec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n\t\tvec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n\t\tvec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n\t\tvec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n\t\treturn mat4( v1, v2, v3, v4 );\n\t}\n#endif`, lg = `#ifdef USE_BATCHING\n\tmat4 batchingMatrix = getBatchingMatrix( batchId );\n#endif`, cg = `vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n\tvPosition = vec3( position );\n#endif`, hg = `vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n\tvec3 objectTangent = vec3( tangent.xyz );\n#endif`, ug = `float G_BlinnPhong_Implicit( ) {\n\treturn 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n\treturn RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\tvec3 F = F_Schlick( specularColor, 1.0, dotVH );\n\tfloat G = G_BlinnPhong_Implicit( );\n\tfloat D = D_BlinnPhong( shininess, dotNH );\n\treturn F * ( G * D );\n} // validated`, dg = `#ifdef USE_IRIDESCENCE\n\tconst mat3 XYZ_TO_REC709 = mat3(\n\t\t 3.2404542, -0.9692660,  0.0556434,\n\t\t-1.5371385,  1.8760108, -0.2040259,\n\t\t-0.4985314,  0.0415560,  1.0572252\n\t);\n\tvec3 Fresnel0ToIor( vec3 fresnel0 ) {\n\t\tvec3 sqrtF0 = sqrt( fresnel0 );\n\t\treturn ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n\t}\n\tvec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n\t\treturn pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n\t}\n\tfloat IorToFresnel0( float transmittedIor, float incidentIor ) {\n\t\treturn pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n\t}\n\tvec3 evalSensitivity( float OPD, vec3 shift ) {\n\t\tfloat phase = 2.0 * PI * OPD * 1.0e-9;\n\t\tvec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n\t\tvec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n\t\tvec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n\t\tvec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n\t\txyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n\t\txyz /= 1.0685e-7;\n\t\tvec3 rgb = XYZ_TO_REC709 * xyz;\n\t\treturn rgb;\n\t}\n\tvec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n\t\tvec3 I;\n\t\tfloat iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n\t\tfloat sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n\t\tfloat cosTheta2Sq = 1.0 - sinTheta2Sq;\n\t\tif ( cosTheta2Sq < 0.0 ) {\n\t\t\treturn vec3( 1.0 );\n\t\t}\n\t\tfloat cosTheta2 = sqrt( cosTheta2Sq );\n\t\tfloat R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n\t\tfloat R12 = F_Schlick( R0, 1.0, cosTheta1 );\n\t\tfloat T121 = 1.0 - R12;\n\t\tfloat phi12 = 0.0;\n\t\tif ( iridescenceIOR < outsideIOR ) phi12 = PI;\n\t\tfloat phi21 = PI - phi12;\n\t\tvec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );\t\tvec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n\t\tvec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n\t\tvec3 phi23 = vec3( 0.0 );\n\t\tif ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n\t\tif ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n\t\tif ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n\t\tfloat OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n\t\tvec3 phi = vec3( phi21 ) + phi23;\n\t\tvec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n\t\tvec3 r123 = sqrt( R123 );\n\t\tvec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n\t\tvec3 C0 = R12 + Rs;\n\t\tI = C0;\n\t\tvec3 Cm = Rs - T121;\n\t\tfor ( int m = 1; m <= 2; ++ m ) {\n\t\t\tCm *= r123;\n\t\t\tvec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n\t\t\tI += Cm * Sm;\n\t\t}\n\t\treturn max( I, vec3( 0.0 ) );\n\t}\n#endif`, fg = `#ifdef USE_BUMPMAP\n\tuniform sampler2D bumpMap;\n\tuniform float bumpScale;\n\tvec2 dHdxy_fwd() {\n\t\tvec2 dSTdx = dFdx( vBumpMapUv );\n\t\tvec2 dSTdy = dFdy( vBumpMapUv );\n\t\tfloat Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n\t\tfloat dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n\t\tfloat dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n\t\treturn vec2( dBx, dBy );\n\t}\n\tvec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n\t\tvec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n\t\tvec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n\t\tvec3 vN = surf_norm;\n\t\tvec3 R1 = cross( vSigmaY, vN );\n\t\tvec3 R2 = cross( vN, vSigmaX );\n\t\tfloat fDet = dot( vSigmaX, R1 ) * faceDirection;\n\t\tvec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n\t\treturn normalize( abs( fDet ) * surf_norm - vGrad );\n\t}\n#endif`, pg = `#if NUM_CLIPPING_PLANES > 0\n\tvec4 plane;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n\t\tplane = clippingPlanes[ i ];\n\t\tif ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n\t}\n\t#pragma unroll_loop_end\n\t#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n\t\tbool clipped = true;\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n\t\t\tplane = clippingPlanes[ i ];\n\t\t\tclipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t\tif ( clipped ) discard;\n\t#endif\n#endif`, mg = `#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n\tuniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif`, gg = `#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n#endif`, _g = `#if NUM_CLIPPING_PLANES > 0\n\tvClipPosition = - mvPosition.xyz;\n#endif`, xg = `#if defined( USE_COLOR_ALPHA )\n\tdiffuseColor *= vColor;\n#elif defined( USE_COLOR )\n\tdiffuseColor.rgb *= vColor;\n#endif`, vg = `#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR )\n\tvarying vec3 vColor;\n#endif`, yg = `#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n\tvarying vec3 vColor;\n#endif`, Mg = `#if defined( USE_COLOR_ALPHA )\n\tvColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n\tvColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n\tvColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n\tvColor.xyz *= instanceColor.xyz;\n#endif`, Sg = `#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n\tconst highp float a = 12.9898, b = 78.233, c = 43758.5453;\n\thighp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n\treturn fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n\tfloat precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n\tfloat precisionSafeLength( vec3 v ) {\n\t\tfloat maxComponent = max3( abs( v ) );\n\t\treturn length( v / maxComponent ) * maxComponent;\n\t}\n#endif\nstruct IncidentLight {\n\tvec3 color;\n\tvec3 direction;\n\tbool visible;\n};\nstruct ReflectedLight {\n\tvec3 directDiffuse;\n\tvec3 directSpecular;\n\tvec3 indirectDiffuse;\n\tvec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n\tvarying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nmat3 transposeMat3( const in mat3 m ) {\n\tmat3 tmp;\n\ttmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n\ttmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n\ttmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n\treturn tmp;\n}\nfloat luminance( const in vec3 rgb ) {\n\tconst vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );\n\treturn dot( weights, rgb );\n}\nbool isPerspectiveMatrix( mat4 m ) {\n\treturn m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n\tfloat u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n\tfloat v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n\treturn vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n\treturn RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n\tfloat fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n\treturn f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n\tfloat fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n\treturn f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated`, bg = `#ifdef ENVMAP_TYPE_CUBE_UV\n\t#define cubeUV_minMipLevel 4.0\n\t#define cubeUV_minTileSize 16.0\n\tfloat getFace( vec3 direction ) {\n\t\tvec3 absDirection = abs( direction );\n\t\tfloat face = - 1.0;\n\t\tif ( absDirection.x > absDirection.z ) {\n\t\t\tif ( absDirection.x > absDirection.y )\n\t\t\t\tface = direction.x > 0.0 ? 0.0 : 3.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t} else {\n\t\t\tif ( absDirection.z > absDirection.y )\n\t\t\t\tface = direction.z > 0.0 ? 2.0 : 5.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t}\n\t\treturn face;\n\t}\n\tvec2 getUV( vec3 direction, float face ) {\n\t\tvec2 uv;\n\t\tif ( face == 0.0 ) {\n\t\t\tuv = vec2( direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 1.0 ) {\n\t\t\tuv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n\t\t} else if ( face == 2.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.y ) / abs( direction.z );\n\t\t} else if ( face == 3.0 ) {\n\t\t\tuv = vec2( - direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 4.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.z ) / abs( direction.y );\n\t\t} else {\n\t\t\tuv = vec2( direction.x, direction.y ) / abs( direction.z );\n\t\t}\n\t\treturn 0.5 * ( uv + 1.0 );\n\t}\n\tvec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n\t\tfloat face = getFace( direction );\n\t\tfloat filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n\t\tmipInt = max( mipInt, cubeUV_minMipLevel );\n\t\tfloat faceSize = exp2( mipInt );\n\t\thighp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;\n\t\tif ( face > 2.0 ) {\n\t\t\tuv.y += faceSize;\n\t\t\tface -= 3.0;\n\t\t}\n\t\tuv.x += face * faceSize;\n\t\tuv.x += filterInt * 3.0 * cubeUV_minTileSize;\n\t\tuv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );\n\t\tuv.x *= CUBEUV_TEXEL_WIDTH;\n\t\tuv.y *= CUBEUV_TEXEL_HEIGHT;\n\t\t#ifdef texture2DGradEXT\n\t\t\treturn texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;\n\t\t#else\n\t\t\treturn texture2D( envMap, uv ).rgb;\n\t\t#endif\n\t}\n\t#define cubeUV_r0 1.0\n\t#define cubeUV_m0 - 2.0\n\t#define cubeUV_r1 0.8\n\t#define cubeUV_m1 - 1.0\n\t#define cubeUV_r4 0.4\n\t#define cubeUV_m4 2.0\n\t#define cubeUV_r5 0.305\n\t#define cubeUV_m5 3.0\n\t#define cubeUV_r6 0.21\n\t#define cubeUV_m6 4.0\n\tfloat roughnessToMip( float roughness ) {\n\t\tfloat mip = 0.0;\n\t\tif ( roughness >= cubeUV_r1 ) {\n\t\t\tmip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;\n\t\t} else if ( roughness >= cubeUV_r4 ) {\n\t\t\tmip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;\n\t\t} else if ( roughness >= cubeUV_r5 ) {\n\t\t\tmip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;\n\t\t} else if ( roughness >= cubeUV_r6 ) {\n\t\t\tmip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;\n\t\t} else {\n\t\t\tmip = - 2.0 * log2( 1.16 * roughness );\t\t}\n\t\treturn mip;\n\t}\n\tvec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n\t\tfloat mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );\n\t\tfloat mipF = fract( mip );\n\t\tfloat mipInt = floor( mip );\n\t\tvec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n\t\tif ( mipF == 0.0 ) {\n\t\t\treturn vec4( color0, 1.0 );\n\t\t} else {\n\t\t\tvec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n\t\t\treturn vec4( mix( color0, color1, mipF ), 1.0 );\n\t\t}\n\t}\n#endif`, Eg = `vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n\tvec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n\tmat3 bm = mat3( batchingMatrix );\n\ttransformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n\ttransformedNormal = bm * transformedNormal;\n\t#ifdef USE_TANGENT\n\t\ttransformedTangent = bm * transformedTangent;\n\t#endif\n#endif\n#ifdef USE_INSTANCING\n\tmat3 im = mat3( instanceMatrix );\n\ttransformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n\ttransformedNormal = im * transformedNormal;\n\t#ifdef USE_TANGENT\n\t\ttransformedTangent = im * transformedTangent;\n\t#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n\ttransformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n\ttransformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n\t#ifdef FLIP_SIDED\n\t\ttransformedTangent = - transformedTangent;\n\t#endif\n#endif`, Tg = `#ifdef USE_DISPLACEMENTMAP\n\tuniform sampler2D displacementMap;\n\tuniform float displacementScale;\n\tuniform float displacementBias;\n#endif`, wg = `#ifdef USE_DISPLACEMENTMAP\n\ttransformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif`, Ag = `#ifdef USE_EMISSIVEMAP\n\tvec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n\ttotalEmissiveRadiance *= emissiveColor.rgb;\n#endif`, Rg = `#ifdef USE_EMISSIVEMAP\n\tuniform sampler2D emissiveMap;\n#endif`, Cg = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Pg = `\nconst mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(\n\tvec3( 0.8224621, 0.177538, 0.0 ),\n\tvec3( 0.0331941, 0.9668058, 0.0 ),\n\tvec3( 0.0170827, 0.0723974, 0.9105199 )\n);\nconst mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(\n\tvec3( 1.2249401, - 0.2249404, 0.0 ),\n\tvec3( - 0.0420569, 1.0420571, 0.0 ),\n\tvec3( - 0.0196376, - 0.0786361, 1.0982735 )\n);\nvec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {\n\treturn vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );\n}\nvec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {\n\treturn vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );\n}\nvec4 LinearTransferOETF( in vec4 value ) {\n\treturn value;\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n\treturn vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}\nvec4 LinearToLinear( in vec4 value ) {\n\treturn value;\n}\nvec4 LinearTosRGB( in vec4 value ) {\n\treturn sRGBTransferOETF( value );\n}`, Lg = `#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvec3 cameraToFrag;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToFrag = normalize( vWorldPosition - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvec3 reflectVec = reflect( cameraToFrag, worldNormal );\n\t\t#else\n\t\t\tvec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n\t\t#endif\n\t#else\n\t\tvec3 reflectVec = vReflect;\n\t#endif\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n\t#else\n\t\tvec4 envColor = vec4( 0.0 );\n\t#endif\n\t#ifdef ENVMAP_BLENDING_MULTIPLY\n\t\toutgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_MIX )\n\t\toutgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_ADD )\n\t\toutgoingLight += envColor.xyz * specularStrength * reflectivity;\n\t#endif\n#endif`, Ig = `#ifdef USE_ENVMAP\n\tuniform float envMapIntensity;\n\tuniform float flipEnvMap;\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tuniform samplerCube envMap;\n\t#else\n\t\tuniform sampler2D envMap;\n\t#endif\n\t\n#endif`, Ug = `#ifdef USE_ENVMAP\n\tuniform float reflectivity;\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\tvarying vec3 vWorldPosition;\n\t\tuniform float refractionRatio;\n\t#else\n\t\tvarying vec3 vReflect;\n\t#endif\n#endif`, Dg = `#ifdef USE_ENVMAP\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\t\n\t\tvarying vec3 vWorldPosition;\n\t#else\n\t\tvarying vec3 vReflect;\n\t\tuniform float refractionRatio;\n\t#endif\n#endif`, Ng = `#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvWorldPosition = worldPosition.xyz;\n\t#else\n\t\tvec3 cameraToVertex;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvReflect = reflect( cameraToVertex, worldNormal );\n\t\t#else\n\t\t\tvReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n\t\t#endif\n\t#endif\n#endif`, Fg = `#ifdef USE_FOG\n\tvFogDepth = - mvPosition.z;\n#endif`, Og = `#ifdef USE_FOG\n\tvarying float vFogDepth;\n#endif`, Bg = `#ifdef USE_FOG\n\t#ifdef FOG_EXP2\n\t\tfloat fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n\t#else\n\t\tfloat fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n\t#endif\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif`, zg = `#ifdef USE_FOG\n\tuniform vec3 fogColor;\n\tvarying float vFogDepth;\n\t#ifdef FOG_EXP2\n\t\tuniform float fogDensity;\n\t#else\n\t\tuniform float fogNear;\n\t\tuniform float fogFar;\n\t#endif\n#endif`, Vg = `#ifdef USE_GRADIENTMAP\n\tuniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n\tfloat dotNL = dot( normal, lightDirection );\n\tvec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n\t#ifdef USE_GRADIENTMAP\n\t\treturn vec3( texture2D( gradientMap, coord ).r );\n\t#else\n\t\tvec2 fw = fwidth( coord ) * 0.5;\n\t\treturn mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n\t#endif\n}`, kg = `#ifdef USE_LIGHTMAP\n\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\tvec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n\treflectedLight.indirectDiffuse += lightMapIrradiance;\n#endif`, Hg = `#ifdef USE_LIGHTMAP\n\tuniform sampler2D lightMap;\n\tuniform float lightMapIntensity;\n#endif`, Gg = `LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;`, Wg = `varying vec3 vViewPosition;\nstruct LambertMaterial {\n\tvec3 diffuseColor;\n\tfloat specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Lambert\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Lambert`, Xg = `uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\n#if defined( USE_LIGHT_PROBES )\n\tuniform vec3 lightProbe[ 9 ];\n#endif\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n\tfloat x = normal.x, y = normal.y, z = normal.z;\n\tvec3 result = shCoefficients[ 0 ] * 0.886227;\n\tresult += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n\tresult += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n\tresult += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n\tresult += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n\tresult += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n\tresult += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n\tresult += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n\tresult += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n\treturn result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\tvec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n\treturn irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n\tvec3 irradiance = ambientLightColor;\n\treturn irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n\t#if defined ( LEGACY_LIGHTS )\n\t\tif ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {\n\t\t\treturn pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );\n\t\t}\n\t\treturn 1.0;\n\t#else\n\t\tfloat distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n\t\tif ( cutoffDistance > 0.0 ) {\n\t\t\tdistanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n\t\t}\n\t\treturn distanceFalloff;\n\t#endif\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n\treturn smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_DIR_LIGHTS > 0\n\tstruct DirectionalLight {\n\t\tvec3 direction;\n\t\tvec3 color;\n\t};\n\tuniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n\tvoid getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n\t\tlight.color = directionalLight.color;\n\t\tlight.direction = directionalLight.direction;\n\t\tlight.visible = true;\n\t}\n#endif\n#if NUM_POINT_LIGHTS > 0\n\tstruct PointLight {\n\t\tvec3 position;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t};\n\tuniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n\tvoid getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n\t\tvec3 lVector = pointLight.position - geometryPosition;\n\t\tlight.direction = normalize( lVector );\n\t\tfloat lightDistance = length( lVector );\n\t\tlight.color = pointLight.color;\n\t\tlight.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n\t\tlight.visible = ( light.color != vec3( 0.0 ) );\n\t}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n\tstruct SpotLight {\n\t\tvec3 position;\n\t\tvec3 direction;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t\tfloat coneCos;\n\t\tfloat penumbraCos;\n\t};\n\tuniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n\tvoid getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n\t\tvec3 lVector = spotLight.position - geometryPosition;\n\t\tlight.direction = normalize( lVector );\n\t\tfloat angleCos = dot( light.direction, spotLight.direction );\n\t\tfloat spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n\t\tif ( spotAttenuation > 0.0 ) {\n\t\t\tfloat lightDistance = length( lVector );\n\t\t\tlight.color = spotLight.color * spotAttenuation;\n\t\t\tlight.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n\t\t\tlight.visible = ( light.color != vec3( 0.0 ) );\n\t\t} else {\n\t\t\tlight.color = vec3( 0.0 );\n\t\t\tlight.visible = false;\n\t\t}\n\t}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n\tstruct RectAreaLight {\n\t\tvec3 color;\n\t\tvec3 position;\n\t\tvec3 halfWidth;\n\t\tvec3 halfHeight;\n\t};\n\tuniform sampler2D ltc_1;\tuniform sampler2D ltc_2;\n\tuniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n\tstruct HemisphereLight {\n\t\tvec3 direction;\n\t\tvec3 skyColor;\n\t\tvec3 groundColor;\n\t};\n\tuniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n\tvec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n\t\tfloat dotNL = dot( normal, hemiLight.direction );\n\t\tfloat hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n\t\tvec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n\t\treturn irradiance;\n\t}\n#endif`, qg = `#ifdef USE_ENVMAP\n\tvec3 getIBLIrradiance( const in vec3 normal ) {\n\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );\n\t\t\treturn PI * envMapColor.rgb * envMapIntensity;\n\t\t#else\n\t\t\treturn vec3( 0.0 );\n\t\t#endif\n\t}\n\tvec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\tvec3 reflectVec = reflect( - viewDir, normal );\n\t\t\treflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n\t\t\treflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );\n\t\t\treturn envMapColor.rgb * envMapIntensity;\n\t\t#else\n\t\t\treturn vec3( 0.0 );\n\t\t#endif\n\t}\n\t#ifdef USE_ANISOTROPY\n\t\tvec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n\t\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\t\tvec3 bentNormal = cross( bitangent, viewDir );\n\t\t\t\tbentNormal = normalize( cross( bentNormal, bitangent ) );\n\t\t\t\tbentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n\t\t\t\treturn getIBLRadiance( viewDir, bentNormal, roughness );\n\t\t\t#else\n\t\t\t\treturn vec3( 0.0 );\n\t\t\t#endif\n\t\t}\n\t#endif\n#endif`, Yg = `ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;`, Zg = `varying vec3 vViewPosition;\nstruct ToonMaterial {\n\tvec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\tvec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Toon\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Toon`, Jg = `BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;`, $g = `varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n\tvec3 diffuseColor;\n\tvec3 specularColor;\n\tfloat specularShininess;\n\tfloat specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n\treflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_BlinnPhong\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_BlinnPhong`, Kg = `PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef IOR\n\tmaterial.ior = ior;\n\t#ifdef USE_SPECULAR\n\t\tfloat specularIntensityFactor = specularIntensity;\n\t\tvec3 specularColorFactor = specularColor;\n\t\t#ifdef USE_SPECULAR_COLORMAP\n\t\t\tspecularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n\t\t#endif\n\t\t#ifdef USE_SPECULAR_INTENSITYMAP\n\t\t\tspecularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n\t\t#endif\n\t\tmaterial.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n\t#else\n\t\tfloat specularIntensityFactor = 1.0;\n\t\tvec3 specularColorFactor = vec3( 1.0 );\n\t\tmaterial.specularF90 = 1.0;\n\t#endif\n\tmaterial.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );\n#else\n\tmaterial.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );\n\tmaterial.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n\tmaterial.clearcoat = clearcoat;\n\tmaterial.clearcoatRoughness = clearcoatRoughness;\n\tmaterial.clearcoatF0 = vec3( 0.04 );\n\tmaterial.clearcoatF90 = 1.0;\n\t#ifdef USE_CLEARCOATMAP\n\t\tmaterial.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n\t#endif\n\t#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\t\tmaterial.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n\t#endif\n\tmaterial.clearcoat = saturate( material.clearcoat );\tmaterial.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n\tmaterial.clearcoatRoughness += geometryRoughness;\n\tmaterial.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_IRIDESCENCE\n\tmaterial.iridescence = iridescence;\n\tmaterial.iridescenceIOR = iridescenceIOR;\n\t#ifdef USE_IRIDESCENCEMAP\n\t\tmaterial.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n\t#endif\n\t#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\t\tmaterial.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n\t#else\n\t\tmaterial.iridescenceThickness = iridescenceThicknessMaximum;\n\t#endif\n#endif\n#ifdef USE_SHEEN\n\tmaterial.sheenColor = sheenColor;\n\t#ifdef USE_SHEEN_COLORMAP\n\t\tmaterial.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n\t#endif\n\tmaterial.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );\n\t#ifdef USE_SHEEN_ROUGHNESSMAP\n\t\tmaterial.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n\t#endif\n#endif\n#ifdef USE_ANISOTROPY\n\t#ifdef USE_ANISOTROPYMAP\n\t\tmat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n\t\tvec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n\t\tvec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n\t#else\n\t\tvec2 anisotropyV = anisotropyVector;\n\t#endif\n\tmaterial.anisotropy = length( anisotropyV );\n\tif( material.anisotropy == 0.0 ) {\n\t\tanisotropyV = vec2( 1.0, 0.0 );\n\t} else {\n\t\tanisotropyV /= material.anisotropy;\n\t\tmaterial.anisotropy = saturate( material.anisotropy );\n\t}\n\tmaterial.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n\tmaterial.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n\tmaterial.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif`, Qg = `struct PhysicalMaterial {\n\tvec3 diffuseColor;\n\tfloat roughness;\n\tvec3 specularColor;\n\tfloat specularF90;\n\t#ifdef USE_CLEARCOAT\n\t\tfloat clearcoat;\n\t\tfloat clearcoatRoughness;\n\t\tvec3 clearcoatF0;\n\t\tfloat clearcoatF90;\n\t#endif\n\t#ifdef USE_IRIDESCENCE\n\t\tfloat iridescence;\n\t\tfloat iridescenceIOR;\n\t\tfloat iridescenceThickness;\n\t\tvec3 iridescenceFresnel;\n\t\tvec3 iridescenceF0;\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tvec3 sheenColor;\n\t\tfloat sheenRoughness;\n\t#endif\n\t#ifdef IOR\n\t\tfloat ior;\n\t#endif\n\t#ifdef USE_TRANSMISSION\n\t\tfloat transmission;\n\t\tfloat transmissionAlpha;\n\t\tfloat thickness;\n\t\tfloat attenuationDistance;\n\t\tvec3 attenuationColor;\n\t#endif\n\t#ifdef USE_ANISOTROPY\n\t\tfloat anisotropy;\n\t\tfloat alphaT;\n\t\tvec3 anisotropyT;\n\t\tvec3 anisotropyB;\n\t#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n\tfloat a2 = pow2( alpha );\n\tfloat gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n\tfloat gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n\treturn 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n\tfloat a2 = pow2( alpha );\n\tfloat denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n\treturn RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n\tfloat V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n\t\tfloat gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n\t\tfloat gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n\t\tfloat v = 0.5 / ( gv + gl );\n\t\treturn saturate(v);\n\t}\n\tfloat D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n\t\tfloat a2 = alphaT * alphaB;\n\t\thighp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n\t\thighp float v2 = dot( v, v );\n\t\tfloat w2 = a2 / v2;\n\t\treturn RECIPROCAL_PI * a2 * pow2 ( w2 );\n\t}\n#endif\n#ifdef USE_CLEARCOAT\n\tvec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n\t\tvec3 f0 = material.clearcoatF0;\n\t\tfloat f90 = material.clearcoatF90;\n\t\tfloat roughness = material.clearcoatRoughness;\n\t\tfloat alpha = pow2( roughness );\n\t\tvec3 halfDir = normalize( lightDir + viewDir );\n\t\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\t\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\t\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\t\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\t\tvec3 F = F_Schlick( f0, f90, dotVH );\n\t\tfloat V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\t\tfloat D = D_GGX( alpha, dotNH );\n\t\treturn F * ( V * D );\n\t}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n\tvec3 f0 = material.specularColor;\n\tfloat f90 = material.specularF90;\n\tfloat roughness = material.roughness;\n\tfloat alpha = pow2( roughness );\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\tvec3 F = F_Schlick( f0, f90, dotVH );\n\t#ifdef USE_IRIDESCENCE\n\t\tF = mix( F, material.iridescenceFresnel, material.iridescence );\n\t#endif\n\t#ifdef USE_ANISOTROPY\n\t\tfloat dotTL = dot( material.anisotropyT, lightDir );\n\t\tfloat dotTV = dot( material.anisotropyT, viewDir );\n\t\tfloat dotTH = dot( material.anisotropyT, halfDir );\n\t\tfloat dotBL = dot( material.anisotropyB, lightDir );\n\t\tfloat dotBV = dot( material.anisotropyB, viewDir );\n\t\tfloat dotBH = dot( material.anisotropyB, halfDir );\n\t\tfloat V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n\t\tfloat D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );\n\t#else\n\t\tfloat V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\t\tfloat D = D_GGX( alpha, dotNH );\n\t#endif\n\treturn F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n\tconst float LUT_SIZE = 64.0;\n\tconst float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n\tconst float LUT_BIAS = 0.5 / LUT_SIZE;\n\tfloat dotNV = saturate( dot( N, V ) );\n\tvec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n\tuv = uv * LUT_SCALE + LUT_BIAS;\n\treturn uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n\tfloat l = length( f );\n\treturn max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n\tfloat x = dot( v1, v2 );\n\tfloat y = abs( x );\n\tfloat a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n\tfloat b = 3.4175940 + ( 4.1616724 + y ) * y;\n\tfloat v = a / b;\n\tfloat theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n\treturn cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n\tvec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n\tvec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n\tvec3 lightNormal = cross( v1, v2 );\n\tif( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n\tvec3 T1, T2;\n\tT1 = normalize( V - N * dot( V, N ) );\n\tT2 = - cross( N, T1 );\n\tmat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n\tvec3 coords[ 4 ];\n\tcoords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n\tcoords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n\tcoords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n\tcoords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n\tcoords[ 0 ] = normalize( coords[ 0 ] );\n\tcoords[ 1 ] = normalize( coords[ 1 ] );\n\tcoords[ 2 ] = normalize( coords[ 2 ] );\n\tcoords[ 3 ] = normalize( coords[ 3 ] );\n\tvec3 vectorFormFactor = vec3( 0.0 );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n\tfloat result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n\treturn vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n\tfloat alpha = pow2( roughness );\n\tfloat invAlpha = 1.0 / alpha;\n\tfloat cos2h = dotNH * dotNH;\n\tfloat sin2h = max( 1.0 - cos2h, 0.0078125 );\n\treturn ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n\treturn saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat D = D_Charlie( sheenRoughness, dotNH );\n\tfloat V = V_Neubelt( dotNV, dotNL );\n\treturn sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat r2 = roughness * roughness;\n\tfloat a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;\n\tfloat b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;\n\tfloat DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );\n\treturn saturate( DG * RECIPROCAL_PI );\n}\nvec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tconst vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n\tconst vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n\tvec4 r = roughness * c0 + c1;\n\tfloat a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n\tvec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;\n\treturn fab;\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n\tvec2 fab = DFGApprox( normal, viewDir, roughness );\n\treturn specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n\tvec2 fab = DFGApprox( normal, viewDir, roughness );\n\t#ifdef USE_IRIDESCENCE\n\t\tvec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n\t#else\n\t\tvec3 Fr = specularColor;\n\t#endif\n\tvec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n\tfloat Ess = fab.x + fab.y;\n\tfloat Ems = 1.0 - Ess;\n\tvec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;\tvec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n\tsingleScatter += FssEss;\n\tmultiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n\tvoid RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\t\tvec3 normal = geometryNormal;\n\t\tvec3 viewDir = geometryViewDir;\n\t\tvec3 position = geometryPosition;\n\t\tvec3 lightPos = rectAreaLight.position;\n\t\tvec3 halfWidth = rectAreaLight.halfWidth;\n\t\tvec3 halfHeight = rectAreaLight.halfHeight;\n\t\tvec3 lightColor = rectAreaLight.color;\n\t\tfloat roughness = material.roughness;\n\t\tvec3 rectCoords[ 4 ];\n\t\trectCoords[ 0 ] = lightPos + halfWidth - halfHeight;\t\trectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n\t\trectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n\t\trectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n\t\tvec2 uv = LTC_Uv( normal, viewDir, roughness );\n\t\tvec4 t1 = texture2D( ltc_1, uv );\n\t\tvec4 t2 = texture2D( ltc_2, uv );\n\t\tmat3 mInv = mat3(\n\t\t\tvec3( t1.x, 0, t1.y ),\n\t\t\tvec3(    0, 1,    0 ),\n\t\t\tvec3( t1.z, 0, t1.w )\n\t\t);\n\t\tvec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n\t\treflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n\t\treflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n\t}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\t#ifdef USE_CLEARCOAT\n\t\tfloat dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n\t\tvec3 ccIrradiance = dotNLcc * directLight.color;\n\t\tclearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tsheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n\t#endif\n\treflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n\t#ifdef USE_CLEARCOAT\n\t\tclearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tsheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n\t#endif\n\tvec3 singleScattering = vec3( 0.0 );\n\tvec3 multiScattering = vec3( 0.0 );\n\tvec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n\t#ifdef USE_IRIDESCENCE\n\t\tcomputeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );\n\t#else\n\t\tcomputeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );\n\t#endif\n\tvec3 totalScattering = singleScattering + multiScattering;\n\tvec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );\n\treflectedLight.indirectSpecular += radiance * singleScattering;\n\treflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n\treflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct\t\t\t\tRE_Direct_Physical\n#define RE_Direct_RectArea\t\tRE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular\t\tRE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n\treturn saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}`, jg = `\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n\tgeometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n\tfloat dotNVi = saturate( dot( normal, geometryViewDir ) );\n\tif ( material.iridescenceThickness == 0.0 ) {\n\t\tmaterial.iridescence = 0.0;\n\t} else {\n\t\tmaterial.iridescence = saturate( material.iridescence );\n\t}\n\tif ( material.iridescence > 0.0 ) {\n\t\tmaterial.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n\t\tmaterial.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );\n\t}\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n\tPointLight pointLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n\t\tpointLight = pointLights[ i ];\n\t\tgetPointLightInfo( pointLight, geometryPosition, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n\t\tpointLightShadow = pointLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n\tSpotLight spotLight;\n\tvec4 spotColor;\n\tvec3 spotLightCoord;\n\tbool inSpotLightMap;\n\t#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n\t\tspotLight = spotLights[ i ];\n\t\tgetSpotLightInfo( spotLight, geometryPosition, directLight );\n\t\t#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n\t\t#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n\t\t#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\t#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n\t\t#else\n\t\t#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n\t\t#endif\n\t\t#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n\t\t\tspotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n\t\t\tinSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n\t\t\tspotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n\t\t\tdirectLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n\t\t#endif\n\t\t#undef SPOT_LIGHT_MAP_INDEX\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\tspotLightShadow = spotLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n\tDirectionalLight directionalLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n\t\tdirectionalLight = directionalLights[ i ];\n\t\tgetDirectionalLightInfo( directionalLight, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n\t\tdirectionalLightShadow = directionalLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n\tRectAreaLight rectAreaLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n\t\trectAreaLight = rectAreaLights[ i ];\n\t\tRE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n\tvec3 iblIrradiance = vec3( 0.0 );\n\tvec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n\t#if defined( USE_LIGHT_PROBES )\n\t\tirradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n\t#endif\n\t#if ( NUM_HEMI_LIGHTS > 0 )\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n\t\t\tirradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if defined( RE_IndirectSpecular )\n\tvec3 radiance = vec3( 0.0 );\n\tvec3 clearcoatRadiance = vec3( 0.0 );\n#endif`, t_ = `#if defined( RE_IndirectDiffuse )\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\t\tvec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n\t\tirradiance += lightMapIrradiance;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n\t\tiblIrradiance += getIBLIrradiance( geometryNormal );\n\t#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n\t#ifdef USE_ANISOTROPY\n\t\tradiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n\t#else\n\t\tradiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n\t#endif\n\t#ifdef USE_CLEARCOAT\n\t\tclearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n\t#endif\n#endif`, e_ = `#if defined( RE_IndirectDiffuse )\n\tRE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n\tRE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif`, n_ = `#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tgl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif`, i_ = `#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tuniform float logDepthBufFC;\n\tvarying float vFragDepth;\n\tvarying float vIsPerspective;\n#endif`, s_ = `#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvarying float vFragDepth;\n\t\tvarying float vIsPerspective;\n\t#else\n\t\tuniform float logDepthBufFC;\n\t#endif\n#endif`, r_ = `#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvFragDepth = 1.0 + gl_Position.w;\n\t\tvIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n\t#else\n\t\tif ( isPerspectiveMatrix( projectionMatrix ) ) {\n\t\t\tgl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;\n\t\t\tgl_Position.z *= gl_Position.w;\n\t\t}\n\t#endif\n#endif`, a_ = `#ifdef USE_MAP\n\tvec4 sampledDiffuseColor = texture2D( map, vMapUv );\n\t#ifdef DECODE_VIDEO_TEXTURE\n\t\tsampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );\n\t\n\t#endif\n\tdiffuseColor *= sampledDiffuseColor;\n#endif`, o_ = `#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif`, l_ = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\t#if defined( USE_POINTS_UV )\n\t\tvec2 uv = vUv;\n\t#else\n\t\tvec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n\t#endif\n#endif\n#ifdef USE_MAP\n\tdiffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif`, c_ = `#if defined( USE_POINTS_UV )\n\tvarying vec2 vUv;\n#else\n\t#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\t\tuniform mat3 uvTransform;\n\t#endif\n#endif\n#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif`, h_ = `float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n\tvec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n\tmetalnessFactor *= texelMetalness.b;\n#endif`, u_ = `#ifdef USE_METALNESSMAP\n\tuniform sampler2D metalnessMap;\n#endif`, d_ = `#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )\n\tvColor *= morphTargetBaseInfluence;\n\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t#if defined( USE_COLOR_ALPHA )\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n\t\t#elif defined( USE_COLOR )\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n\t\t#endif\n\t}\n#endif`, f_ = `#ifdef USE_MORPHNORMALS\n\tobjectNormal *= morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n\t\t}\n\t#else\n\t\tobjectNormal += morphNormal0 * morphTargetInfluences[ 0 ];\n\t\tobjectNormal += morphNormal1 * morphTargetInfluences[ 1 ];\n\t\tobjectNormal += morphNormal2 * morphTargetInfluences[ 2 ];\n\t\tobjectNormal += morphNormal3 * morphTargetInfluences[ 3 ];\n\t#endif\n#endif`, p_ = `#ifdef USE_MORPHTARGETS\n\tuniform float morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tuniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n\t\tuniform sampler2DArray morphTargetsTexture;\n\t\tuniform ivec2 morphTargetsTextureSize;\n\t\tvec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n\t\t\tint texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n\t\t\tint y = texelIndex / morphTargetsTextureSize.x;\n\t\t\tint x = texelIndex - y * morphTargetsTextureSize.x;\n\t\t\tivec3 morphUV = ivec3( x, y, morphTargetIndex );\n\t\t\treturn texelFetch( morphTargetsTexture, morphUV, 0 );\n\t\t}\n\t#else\n\t\t#ifndef USE_MORPHNORMALS\n\t\t\tuniform float morphTargetInfluences[ 8 ];\n\t\t#else\n\t\t\tuniform float morphTargetInfluences[ 4 ];\n\t\t#endif\n\t#endif\n#endif`, m_ = `#ifdef USE_MORPHTARGETS\n\ttransformed *= morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n\t\t}\n\t#else\n\t\ttransformed += morphTarget0 * morphTargetInfluences[ 0 ];\n\t\ttransformed += morphTarget1 * morphTargetInfluences[ 1 ];\n\t\ttransformed += morphTarget2 * morphTargetInfluences[ 2 ];\n\t\ttransformed += morphTarget3 * morphTargetInfluences[ 3 ];\n\t\t#ifndef USE_MORPHNORMALS\n\t\t\ttransformed += morphTarget4 * morphTargetInfluences[ 4 ];\n\t\t\ttransformed += morphTarget5 * morphTargetInfluences[ 5 ];\n\t\t\ttransformed += morphTarget6 * morphTargetInfluences[ 6 ];\n\t\t\ttransformed += morphTarget7 * morphTargetInfluences[ 7 ];\n\t\t#endif\n\t#endif\n#endif`, g_ = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n\tvec3 fdx = dFdx( vViewPosition );\n\tvec3 fdy = dFdy( vViewPosition );\n\tvec3 normal = normalize( cross( fdx, fdy ) );\n#else\n\tvec3 normal = normalize( vNormal );\n\t#ifdef DOUBLE_SIDED\n\t\tnormal *= faceDirection;\n\t#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n\t#ifdef USE_TANGENT\n\t\tmat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\t#else\n\t\tmat3 tbn = getTangentFrame( - vViewPosition, normal,\n\t\t#if defined( USE_NORMALMAP )\n\t\t\tvNormalMapUv\n\t\t#elif defined( USE_CLEARCOAT_NORMALMAP )\n\t\t\tvClearcoatNormalMapUv\n\t\t#else\n\t\t\tvUv\n\t\t#endif\n\t\t);\n\t#endif\n\t#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\t\ttbn[0] *= faceDirection;\n\t\ttbn[1] *= faceDirection;\n\t#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\t#ifdef USE_TANGENT\n\t\tmat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\t#else\n\t\tmat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n\t#endif\n\t#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\t\ttbn2[0] *= faceDirection;\n\t\ttbn2[1] *= faceDirection;\n\t#endif\n#endif\nvec3 nonPerturbedNormal = normal;`, __ = `#ifdef USE_NORMALMAP_OBJECTSPACE\n\tnormal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\t#ifdef FLIP_SIDED\n\t\tnormal = - normal;\n\t#endif\n\t#ifdef DOUBLE_SIDED\n\t\tnormal = normal * faceDirection;\n\t#endif\n\tnormal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n\tvec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\tmapN.xy *= normalScale;\n\tnormal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n\tnormal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif`, x_ = `#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif`, v_ = `#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif`, y_ = `#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n\t#ifdef USE_TANGENT\n\t\tvTangent = normalize( transformedTangent );\n\t\tvBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n\t#endif\n#endif`, M_ = `#ifdef USE_NORMALMAP\n\tuniform sampler2D normalMap;\n\tuniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n\tuniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n\tmat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n\t\tvec3 q0 = dFdx( eye_pos.xyz );\n\t\tvec3 q1 = dFdy( eye_pos.xyz );\n\t\tvec2 st0 = dFdx( uv.st );\n\t\tvec2 st1 = dFdy( uv.st );\n\t\tvec3 N = surf_norm;\n\t\tvec3 q1perp = cross( q1, N );\n\t\tvec3 q0perp = cross( N, q0 );\n\t\tvec3 T = q1perp * st0.x + q0perp * st1.x;\n\t\tvec3 B = q1perp * st0.y + q0perp * st1.y;\n\t\tfloat det = max( dot( T, T ), dot( B, B ) );\n\t\tfloat scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n\t\treturn mat3( T * scale, B * scale, N );\n\t}\n#endif`, S_ = `#ifdef USE_CLEARCOAT\n\tvec3 clearcoatNormal = nonPerturbedNormal;\n#endif`, b_ = `#ifdef USE_CLEARCOAT_NORMALMAP\n\tvec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n\tclearcoatMapN.xy *= clearcoatNormalScale;\n\tclearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif`, E_ = `#ifdef USE_CLEARCOATMAP\n\tuniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform sampler2D clearcoatNormalMap;\n\tuniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform sampler2D clearcoatRoughnessMap;\n#endif`, T_ = `#ifdef USE_IRIDESCENCEMAP\n\tuniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tuniform sampler2D iridescenceThicknessMap;\n#endif`, w_ = `#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );`, A_ = `vec3 packNormalToRGB( const in vec3 normal ) {\n\treturn normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n\treturn 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;\nconst vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );\nconst vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );\nconst float ShiftRight8 = 1. / 256.;\nvec4 packDepthToRGBA( const in float v ) {\n\tvec4 r = vec4( fract( v * PackFactors ), v );\n\tr.yzw -= r.xyz * ShiftRight8;\treturn r * PackUpscale;\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n\treturn dot( v, UnpackFactors );\n}\nvec2 packDepthToRG( in highp float v ) {\n\treturn packDepthToRGBA( v ).yx;\n}\nfloat unpackRGToDepth( const in highp vec2 v ) {\n\treturn unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );\n}\nvec4 pack2HalfToRGBA( vec2 v ) {\n\tvec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n\treturn vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( vec4 v ) {\n\treturn vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n\treturn depth * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n\treturn ( near * far ) / ( ( far - near ) * depth - far );\n}`, R_ = `#ifdef PREMULTIPLIED_ALPHA\n\tgl_FragColor.rgb *= gl_FragColor.a;\n#endif`, C_ = `vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n\tmvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n\tmvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;`, P_ = `#ifdef DITHERING\n\tgl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif`, L_ = `#ifdef DITHERING\n\tvec3 dithering( vec3 color ) {\n\t\tfloat grid_position = rand( gl_FragCoord.xy );\n\t\tvec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n\t\tdither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n\t\treturn color + dither_shift_RGB;\n\t}\n#endif`, I_ = `float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n\tvec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n\troughnessFactor *= texelRoughness.g;\n#endif`, U_ = `#ifdef USE_ROUGHNESSMAP\n\tuniform sampler2D roughnessMap;\n#endif`, D_ = `#if NUM_SPOT_LIGHT_COORDS > 0\n\tvarying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n\tuniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n\tfloat texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n\t\treturn step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );\n\t}\n\tvec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n\t\treturn unpackRGBATo2Half( texture2D( shadow, uv ) );\n\t}\n\tfloat VSMShadow (sampler2D shadow, vec2 uv, float compare ){\n\t\tfloat occlusion = 1.0;\n\t\tvec2 distribution = texture2DDistribution( shadow, uv );\n\t\tfloat hard_shadow = step( compare , distribution.x );\n\t\tif (hard_shadow != 1.0 ) {\n\t\t\tfloat distance = compare - distribution.x ;\n\t\t\tfloat variance = max( 0.00000, distribution.y * distribution.y );\n\t\t\tfloat softness_probability = variance / (variance + distance * distance );\t\t\tsoftness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );\t\t\tocclusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n\t\t}\n\t\treturn occlusion;\n\t}\n\tfloat getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n\t\tfloat shadow = 1.0;\n\t\tshadowCoord.xyz /= shadowCoord.w;\n\t\tshadowCoord.z += shadowBias;\n\t\tbool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n\t\tbool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n\t\tif ( frustumTest ) {\n\t\t#if defined( SHADOWMAP_TYPE_PCF )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx0 = - texelSize.x * shadowRadius;\n\t\t\tfloat dy0 = - texelSize.y * shadowRadius;\n\t\t\tfloat dx1 = + texelSize.x * shadowRadius;\n\t\t\tfloat dy1 = + texelSize.y * shadowRadius;\n\t\t\tfloat dx2 = dx0 / 2.0;\n\t\t\tfloat dy2 = dy0 / 2.0;\n\t\t\tfloat dx3 = dx1 / 2.0;\n\t\t\tfloat dy3 = dy1 / 2.0;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n\t\t\t) * ( 1.0 / 17.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx = texelSize.x;\n\t\t\tfloat dy = texelSize.y;\n\t\t\tvec2 uv = shadowCoord.xy;\n\t\t\tvec2 f = fract( uv * shadowMapSize + 0.5 );\n\t\t\tuv -= f * texelSize;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, uv, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t  f.x ),\n\t\t\t\t\t mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t  f.x ),\n\t\t\t\t\t f.y )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_VSM )\n\t\t\tshadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#else\n\t\t\tshadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#endif\n\t\t}\n\t\treturn shadow;\n\t}\n\tvec2 cubeToUV( vec3 v, float texelSizeY ) {\n\t\tvec3 absV = abs( v );\n\t\tfloat scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n\t\tabsV *= scaleToCube;\n\t\tv *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n\t\tvec2 planar = v.xy;\n\t\tfloat almostATexel = 1.5 * texelSizeY;\n\t\tfloat almostOne = 1.0 - almostATexel;\n\t\tif ( absV.z >= almostOne ) {\n\t\t\tif ( v.z > 0.0 )\n\t\t\t\tplanar.x = 4.0 - v.x;\n\t\t} else if ( absV.x >= almostOne ) {\n\t\t\tfloat signX = sign( v.x );\n\t\t\tplanar.x = v.z * signX + 2.0 * signX;\n\t\t} else if ( absV.y >= almostOne ) {\n\t\t\tfloat signY = sign( v.y );\n\t\t\tplanar.x = v.x + 2.0 * signY + 2.0;\n\t\t\tplanar.y = v.z * signY - 2.0;\n\t\t}\n\t\treturn vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n\t}\n\tfloat getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n\t\tvec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n\t\tvec3 lightToPosition = shadowCoord.xyz;\n\t\tfloat dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );\t\tdp += shadowBias;\n\t\tvec3 bd3D = normalize( lightToPosition );\n\t\t#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n\t\t\tvec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n\t\t\treturn (\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#else\n\t\t\treturn texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n\t\t#endif\n\t}\n#endif`, N_ = `#if NUM_SPOT_LIGHT_COORDS > 0\n\tuniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n\tvarying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n#endif`, F_ = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n\tvec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\tvec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n\t\t\tvDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n\t\t\tvPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n\t\tshadowWorldPosition = worldPosition;\n\t\t#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\t\tshadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n\t\t#endif\n\t\tvSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n\t}\n\t#pragma unroll_loop_end\n#endif`, O_ = `float getShadowMask() {\n\tfloat shadow = 1.0;\n\t#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\tdirectionalLight = directionalLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n\t\tspotLight = spotLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\tpointLight = pointLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#endif\n\treturn shadow;\n}`, B_ = `#ifdef USE_SKINNING\n\tmat4 boneMatX = getBoneMatrix( skinIndex.x );\n\tmat4 boneMatY = getBoneMatrix( skinIndex.y );\n\tmat4 boneMatZ = getBoneMatrix( skinIndex.z );\n\tmat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif`, z_ = `#ifdef USE_SKINNING\n\tuniform mat4 bindMatrix;\n\tuniform mat4 bindMatrixInverse;\n\tuniform highp sampler2D boneTexture;\n\tmat4 getBoneMatrix( const in float i ) {\n\t\tint size = textureSize( boneTexture, 0 ).x;\n\t\tint j = int( i ) * 4;\n\t\tint x = j % size;\n\t\tint y = j / size;\n\t\tvec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n\t\tvec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n\t\tvec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n\t\tvec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n\t\treturn mat4( v1, v2, v3, v4 );\n\t}\n#endif`, V_ = `#ifdef USE_SKINNING\n\tvec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n\tvec4 skinned = vec4( 0.0 );\n\tskinned += boneMatX * skinVertex * skinWeight.x;\n\tskinned += boneMatY * skinVertex * skinWeight.y;\n\tskinned += boneMatZ * skinVertex * skinWeight.z;\n\tskinned += boneMatW * skinVertex * skinWeight.w;\n\ttransformed = ( bindMatrixInverse * skinned ).xyz;\n#endif`, k_ = `#ifdef USE_SKINNING\n\tmat4 skinMatrix = mat4( 0.0 );\n\tskinMatrix += skinWeight.x * boneMatX;\n\tskinMatrix += skinWeight.y * boneMatY;\n\tskinMatrix += skinWeight.z * boneMatZ;\n\tskinMatrix += skinWeight.w * boneMatW;\n\tskinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n\tobjectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n\t#ifdef USE_TANGENT\n\t\tobjectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n\t#endif\n#endif`, H_ = `float specularStrength;\n#ifdef USE_SPECULARMAP\n\tvec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n\tspecularStrength = texelSpecular.r;\n#else\n\tspecularStrength = 1.0;\n#endif`, G_ = `#ifdef USE_SPECULARMAP\n\tuniform sampler2D specularMap;\n#endif`, W_ = `#if defined( TONE_MAPPING )\n\tgl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif`, X_ = `#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n\treturn saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\treturn saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 OptimizedCineonToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\tcolor = max( vec3( 0.0 ), color - 0.004 );\n\treturn pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n\tvec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n\tvec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n\treturn a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n\tconst mat3 ACESInputMat = mat3(\n\t\tvec3( 0.59719, 0.07600, 0.02840 ),\t\tvec3( 0.35458, 0.90834, 0.13383 ),\n\t\tvec3( 0.04823, 0.01566, 0.83777 )\n\t);\n\tconst mat3 ACESOutputMat = mat3(\n\t\tvec3(  1.60475, -0.10208, -0.00327 ),\t\tvec3( -0.53108,  1.10813, -0.07276 ),\n\t\tvec3( -0.07367, -0.00605,  1.07602 )\n\t);\n\tcolor *= toneMappingExposure / 0.6;\n\tcolor = ACESInputMat * color;\n\tcolor = RRTAndODTFit( color );\n\tcolor = ACESOutputMat * color;\n\treturn saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n\tvec3( 1.6605, - 0.1246, - 0.0182 ),\n\tvec3( - 0.5876, 1.1329, - 0.1006 ),\n\tvec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n\tvec3( 0.6274, 0.0691, 0.0164 ),\n\tvec3( 0.3293, 0.9195, 0.0880 ),\n\tvec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n\tvec3 x2 = x * x;\n\tvec3 x4 = x2 * x2;\n\treturn + 15.5 * x4 * x2\n\t\t- 40.14 * x4 * x\n\t\t+ 31.96 * x4\n\t\t- 6.868 * x2 * x\n\t\t+ 0.4298 * x2\n\t\t+ 0.1191 * x\n\t\t- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n\tconst mat3 AgXInsetMatrix = mat3(\n\t\tvec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n\t\tvec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n\t\tvec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n\t);\n\tconst mat3 AgXOutsetMatrix = mat3(\n\t\tvec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n\t\tvec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n\t\tvec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n\t);\n\tconst float AgxMinEv = - 12.47393;\tconst float AgxMaxEv = 4.026069;\n\tcolor = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n\tcolor *= toneMappingExposure;\n\tcolor = AgXInsetMatrix * color;\n\tcolor = max( color, 1e-10 );\tcolor = log2( color );\n\tcolor = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n\tcolor = clamp( color, 0.0, 1.0 );\n\tcolor = agxDefaultContrastApprox( color );\n\tcolor = AgXOutsetMatrix * color;\n\tcolor = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n\tcolor = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n\treturn color;\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }`, q_ = `#ifdef USE_TRANSMISSION\n\tmaterial.transmission = transmission;\n\tmaterial.transmissionAlpha = 1.0;\n\tmaterial.thickness = thickness;\n\tmaterial.attenuationDistance = attenuationDistance;\n\tmaterial.attenuationColor = attenuationColor;\n\t#ifdef USE_TRANSMISSIONMAP\n\t\tmaterial.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n\t#endif\n\t#ifdef USE_THICKNESSMAP\n\t\tmaterial.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n\t#endif\n\tvec3 pos = vWorldPosition;\n\tvec3 v = normalize( cameraPosition - pos );\n\tvec3 n = inverseTransformDirection( normal, viewMatrix );\n\tvec4 transmitted = getIBLVolumeRefraction(\n\t\tn, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,\n\t\tpos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,\n\t\tmaterial.attenuationColor, material.attenuationDistance );\n\tmaterial.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n\ttotalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif`, Y_ = `#ifdef USE_TRANSMISSION\n\tuniform float transmission;\n\tuniform float thickness;\n\tuniform float attenuationDistance;\n\tuniform vec3 attenuationColor;\n\t#ifdef USE_TRANSMISSIONMAP\n\t\tuniform sampler2D transmissionMap;\n\t#endif\n\t#ifdef USE_THICKNESSMAP\n\t\tuniform sampler2D thicknessMap;\n\t#endif\n\tuniform vec2 transmissionSamplerSize;\n\tuniform sampler2D transmissionSamplerMap;\n\tuniform mat4 modelMatrix;\n\tuniform mat4 projectionMatrix;\n\tvarying vec3 vWorldPosition;\n\tfloat w0( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n\t}\n\tfloat w1( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n\t}\n\tfloat w2( float a ){\n\t\treturn ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n\t}\n\tfloat w3( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a * a * a );\n\t}\n\tfloat g0( float a ) {\n\t\treturn w0( a ) + w1( a );\n\t}\n\tfloat g1( float a ) {\n\t\treturn w2( a ) + w3( a );\n\t}\n\tfloat h0( float a ) {\n\t\treturn - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n\t}\n\tfloat h1( float a ) {\n\t\treturn 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n\t}\n\tvec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n\t\tuv = uv * texelSize.zw + 0.5;\n\t\tvec2 iuv = floor( uv );\n\t\tvec2 fuv = fract( uv );\n\t\tfloat g0x = g0( fuv.x );\n\t\tfloat g1x = g1( fuv.x );\n\t\tfloat h0x = h0( fuv.x );\n\t\tfloat h1x = h1( fuv.x );\n\t\tfloat h0y = h0( fuv.y );\n\t\tfloat h1y = h1( fuv.y );\n\t\tvec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n\t\treturn g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n\t\t\tg1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n\t}\n\tvec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n\t\tvec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n\t\tvec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n\t\tvec2 fLodSizeInv = 1.0 / fLodSize;\n\t\tvec2 cLodSizeInv = 1.0 / cLodSize;\n\t\tvec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n\t\tvec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n\t\treturn mix( fSample, cSample, fract( lod ) );\n\t}\n\tvec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n\t\tvec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n\t\tvec3 modelScale;\n\t\tmodelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n\t\tmodelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n\t\tmodelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n\t\treturn normalize( refractionVector ) * thickness * modelScale;\n\t}\n\tfloat applyIorToRoughness( const in float roughness, const in float ior ) {\n\t\treturn roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n\t}\n\tvec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n\t\tfloat lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n\t\treturn textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n\t}\n\tvec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n\t\tif ( isinf( attenuationDistance ) ) {\n\t\t\treturn vec3( 1.0 );\n\t\t} else {\n\t\t\tvec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n\t\t\tvec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );\t\t\treturn transmittance;\n\t\t}\n\t}\n\tvec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n\t\tconst in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n\t\tconst in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,\n\t\tconst in vec3 attenuationColor, const in float attenuationDistance ) {\n\t\tvec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n\t\tvec3 refractedRayExit = position + transmissionRay;\n\t\tvec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n\t\tvec2 refractionCoords = ndcPos.xy / ndcPos.w;\n\t\trefractionCoords += 1.0;\n\t\trefractionCoords /= 2.0;\n\t\tvec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n\t\tvec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n\t\tvec3 attenuatedColor = transmittance * transmittedLight.rgb;\n\t\tvec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n\t\tfloat transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n\t\treturn vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n\t}\n#endif`, Z_ = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvarying vec2 vUv;\n#endif\n#ifdef USE_MAP\n\tvarying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n\tvarying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n\tvarying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n\tvarying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n\tvarying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n\tvarying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tvarying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n\tvarying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tvarying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tvarying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tvarying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tvarying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tvarying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tvarying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tvarying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tvarying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tvarying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n\tvarying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tvarying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tvarying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tuniform mat3 transmissionMapTransform;\n\tvarying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n\tuniform mat3 thicknessMapTransform;\n\tvarying vec2 vThicknessMapUv;\n#endif`, J_ = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvarying vec2 vUv;\n#endif\n#ifdef USE_MAP\n\tuniform mat3 mapTransform;\n\tvarying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform mat3 alphaMapTransform;\n\tvarying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n\tuniform mat3 lightMapTransform;\n\tvarying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n\tuniform mat3 aoMapTransform;\n\tvarying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n\tuniform mat3 bumpMapTransform;\n\tvarying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n\tuniform mat3 normalMapTransform;\n\tvarying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n\tuniform mat3 displacementMapTransform;\n\tvarying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tuniform mat3 emissiveMapTransform;\n\tvarying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n\tuniform mat3 metalnessMapTransform;\n\tvarying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tuniform mat3 roughnessMapTransform;\n\tvarying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tuniform mat3 anisotropyMapTransform;\n\tvarying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tuniform mat3 clearcoatMapTransform;\n\tvarying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform mat3 clearcoatNormalMapTransform;\n\tvarying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform mat3 clearcoatRoughnessMapTransform;\n\tvarying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tuniform mat3 sheenColorMapTransform;\n\tvarying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tuniform mat3 sheenRoughnessMapTransform;\n\tvarying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tuniform mat3 iridescenceMapTransform;\n\tvarying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tuniform mat3 iridescenceThicknessMapTransform;\n\tvarying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n\tuniform mat3 specularMapTransform;\n\tvarying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tuniform mat3 specularColorMapTransform;\n\tvarying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tuniform mat3 specularIntensityMapTransform;\n\tvarying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tuniform mat3 transmissionMapTransform;\n\tvarying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n\tuniform mat3 thicknessMapTransform;\n\tvarying vec2 vThicknessMapUv;\n#endif`, $_ = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n\tvMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n\tvAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n\tvLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n\tvAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n\tvBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n\tvNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n\tvDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tvEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n\tvMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tvRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tvAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tvClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tvClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tvClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tvIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tvIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tvSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tvSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n\tvSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tvSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tvSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tvTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n\tvThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif`, K_ = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n\tvec4 worldPosition = vec4( transformed, 1.0 );\n\t#ifdef USE_BATCHING\n\t\tworldPosition = batchingMatrix * worldPosition;\n\t#endif\n\t#ifdef USE_INSTANCING\n\t\tworldPosition = instanceMatrix * worldPosition;\n\t#endif\n\tworldPosition = modelMatrix * worldPosition;\n#endif`, Q_ = `varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\tgl_Position = vec4( position.xy, 1.0, 1.0 );\n}`, j_ = `uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n\tvec4 texColor = texture2D( t2D, vUv );\n\t#ifdef DECODE_VIDEO_TEXTURE\n\t\ttexColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n\t#endif\n\ttexColor.rgb *= backgroundIntensity;\n\tgl_FragColor = texColor;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}`, t0 = `varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}`, e0 = `#ifdef ENVMAP_TYPE_CUBE\n\tuniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n\tuniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n\t#elif defined( ENVMAP_TYPE_CUBE_UV )\n\t\tvec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );\n\t#else\n\t\tvec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t#endif\n\ttexColor.rgb *= backgroundIntensity;\n\tgl_FragColor = texColor;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}`, n0 = `varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}`, i0 = `uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n\tvec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n\tgl_FragColor = texColor;\n\tgl_FragColor.a *= opacity;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}`, s0 = `#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvHighPrecisionZW = gl_Position.zw;\n}`, r0 = `#if DEPTH_PACKING == 3200\n\tuniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#if DEPTH_PACKING == 3200\n\t\tdiffuseColor.a = opacity;\n\t#endif\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <logdepthbuf_fragment>\n\tfloat fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n\t#if DEPTH_PACKING == 3200\n\t\tgl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n\t#elif DEPTH_PACKING == 3201\n\t\tgl_FragColor = packDepthToRGBA( fragCoordZ );\n\t#endif\n}`, a0 = `#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <worldpos_vertex>\n\t#include <clipping_planes_vertex>\n\tvWorldPosition = worldPosition.xyz;\n}`, o0 = `#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\tfloat dist = length( vWorldPosition - referencePosition );\n\tdist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n\tdist = saturate( dist );\n\tgl_FragColor = packDepthToRGBA( dist );\n}`, l0 = `varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n}`, c0 = `uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvec3 direction = normalize( vWorldDirection );\n\tvec2 sampleUV = equirectUv( direction );\n\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}`, h0 = `uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\tvLineDistance = scale * lineDistance;\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}`, u0 = `uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tif ( mod( vLineDistance, totalSize ) > dashSize ) {\n\t\tdiscard;\n\t}\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}`, d0 = `#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinbase_vertex>\n\t\t#include <skinnormal_vertex>\n\t\t#include <defaultnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <fog_vertex>\n}`, f0 = `uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\t\treflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n\t#else\n\t\treflectedLight.indirectDiffuse += vec3( 1.0 );\n\t#endif\n\t#include <aomap_fragment>\n\treflectedLight.indirectDiffuse *= diffuseColor.rgb;\n\tvec3 outgoingLight = reflectedLight.indirectDiffuse;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}`, p0 = `#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}`, m0 = `#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_lambert_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}`, g0 = `#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n\tvViewPosition = - mvPosition.xyz;\n}`, _0 = `#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tvec3 viewDir = normalize( vViewPosition );\n\tvec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n\tvec3 y = cross( viewDir, x );\n\tvec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n\t#ifdef USE_MATCAP\n\t\tvec4 matcapColor = texture2D( matcap, uv );\n\t#else\n\t\tvec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n\t#endif\n\tvec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}`, x0 = `#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvarying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvViewPosition = - mvPosition.xyz;\n#endif\n}`, v0 = `#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvarying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\t#include <logdepthbuf_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tgl_FragColor = vec4( packNormalToRGB( normal ), opacity );\n\t#ifdef OPAQUE\n\t\tgl_FragColor.a = 1.0;\n\t#endif\n}`, y0 = `#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}`, M0 = `#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_phong_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}`, S0 = `#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n\tvarying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n\tvWorldPosition = worldPosition.xyz;\n#endif\n}`, b0 = `#define STANDARD\n#ifdef PHYSICAL\n\t#define IOR\n\t#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n\tuniform float ior;\n#endif\n#ifdef USE_SPECULAR\n\tuniform float specularIntensity;\n\tuniform vec3 specularColor;\n\t#ifdef USE_SPECULAR_COLORMAP\n\t\tuniform sampler2D specularColorMap;\n\t#endif\n\t#ifdef USE_SPECULAR_INTENSITYMAP\n\t\tuniform sampler2D specularIntensityMap;\n\t#endif\n#endif\n#ifdef USE_CLEARCOAT\n\tuniform float clearcoat;\n\tuniform float clearcoatRoughness;\n#endif\n#ifdef USE_IRIDESCENCE\n\tuniform float iridescence;\n\tuniform float iridescenceIOR;\n\tuniform float iridescenceThicknessMinimum;\n\tuniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n\tuniform vec3 sheenColor;\n\tuniform float sheenRoughness;\n\t#ifdef USE_SHEEN_COLORMAP\n\t\tuniform sampler2D sheenColorMap;\n\t#endif\n\t#ifdef USE_SHEEN_ROUGHNESSMAP\n\t\tuniform sampler2D sheenRoughnessMap;\n\t#endif\n#endif\n#ifdef USE_ANISOTROPY\n\tuniform vec2 anisotropyVector;\n\t#ifdef USE_ANISOTROPYMAP\n\t\tuniform sampler2D anisotropyMap;\n\t#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <roughnessmap_fragment>\n\t#include <metalnessmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <clearcoat_normal_fragment_begin>\n\t#include <clearcoat_normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_physical_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n\tvec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n\t#include <transmission_fragment>\n\tvec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n\t#ifdef USE_SHEEN\n\t\tfloat sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n\t\toutgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;\n\t#endif\n\t#ifdef USE_CLEARCOAT\n\t\tfloat dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n\t\tvec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n\t\toutgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n\t#endif\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}`, E0 = `#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}`, T0 = `#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_toon_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}`, w0 = `uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n\tvarying vec2 vUv;\n\tuniform mat3 uvTransform;\n#endif\nvoid main() {\n\t#ifdef USE_POINTS_UV\n\t\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\t#endif\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\tgl_PointSize = size;\n\t#ifdef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n\t#endif\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <fog_vertex>\n}`, A0 = `uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_particle_fragment>\n\t#include <color_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}`, R0 = `#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}`, C0 = `uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n\t#include <logdepthbuf_fragment>\n\tgl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n}`, P0 = `uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\tvec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );\n\tvec2 scale;\n\tscale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );\n\tscale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );\n\t#ifndef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) scale *= - mvPosition.z;\n\t#endif\n\tvec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n\tvec2 rotatedPosition;\n\trotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n\trotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n\tmvPosition.xy += rotatedPosition;\n\tgl_Position = projectionMatrix * mvPosition;\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}`, L0 = `uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n}`, Vt = {
    alphahash_fragment: jm,
    alphahash_pars_fragment: tg,
    alphamap_fragment: eg,
    alphamap_pars_fragment: ng,
    alphatest_fragment: ig,
    alphatest_pars_fragment: sg,
    aomap_fragment: rg,
    aomap_pars_fragment: ag,
    batching_pars_vertex: og,
    batching_vertex: lg,
    begin_vertex: cg,
    beginnormal_vertex: hg,
    bsdfs: ug,
    iridescence_fragment: dg,
    bumpmap_pars_fragment: fg,
    clipping_planes_fragment: pg,
    clipping_planes_pars_fragment: mg,
    clipping_planes_pars_vertex: gg,
    clipping_planes_vertex: _g,
    color_fragment: xg,
    color_pars_fragment: vg,
    color_pars_vertex: yg,
    color_vertex: Mg,
    common: Sg,
    cube_uv_reflection_fragment: bg,
    defaultnormal_vertex: Eg,
    displacementmap_pars_vertex: Tg,
    displacementmap_vertex: wg,
    emissivemap_fragment: Ag,
    emissivemap_pars_fragment: Rg,
    colorspace_fragment: Cg,
    colorspace_pars_fragment: Pg,
    envmap_fragment: Lg,
    envmap_common_pars_fragment: Ig,
    envmap_pars_fragment: Ug,
    envmap_pars_vertex: Dg,
    envmap_physical_pars_fragment: qg,
    envmap_vertex: Ng,
    fog_vertex: Fg,
    fog_pars_vertex: Og,
    fog_fragment: Bg,
    fog_pars_fragment: zg,
    gradientmap_pars_fragment: Vg,
    lightmap_fragment: kg,
    lightmap_pars_fragment: Hg,
    lights_lambert_fragment: Gg,
    lights_lambert_pars_fragment: Wg,
    lights_pars_begin: Xg,
    lights_toon_fragment: Yg,
    lights_toon_pars_fragment: Zg,
    lights_phong_fragment: Jg,
    lights_phong_pars_fragment: $g,
    lights_physical_fragment: Kg,
    lights_physical_pars_fragment: Qg,
    lights_fragment_begin: jg,
    lights_fragment_maps: t_,
    lights_fragment_end: e_,
    logdepthbuf_fragment: n_,
    logdepthbuf_pars_fragment: i_,
    logdepthbuf_pars_vertex: s_,
    logdepthbuf_vertex: r_,
    map_fragment: a_,
    map_pars_fragment: o_,
    map_particle_fragment: l_,
    map_particle_pars_fragment: c_,
    metalnessmap_fragment: h_,
    metalnessmap_pars_fragment: u_,
    morphcolor_vertex: d_,
    morphnormal_vertex: f_,
    morphtarget_pars_vertex: p_,
    morphtarget_vertex: m_,
    normal_fragment_begin: g_,
    normal_fragment_maps: __,
    normal_pars_fragment: x_,
    normal_pars_vertex: v_,
    normal_vertex: y_,
    normalmap_pars_fragment: M_,
    clearcoat_normal_fragment_begin: S_,
    clearcoat_normal_fragment_maps: b_,
    clearcoat_pars_fragment: E_,
    iridescence_pars_fragment: T_,
    opaque_fragment: w_,
    packing: A_,
    premultiplied_alpha_fragment: R_,
    project_vertex: C_,
    dithering_fragment: P_,
    dithering_pars_fragment: L_,
    roughnessmap_fragment: I_,
    roughnessmap_pars_fragment: U_,
    shadowmap_pars_fragment: D_,
    shadowmap_pars_vertex: N_,
    shadowmap_vertex: F_,
    shadowmask_pars_fragment: O_,
    skinbase_vertex: B_,
    skinning_pars_vertex: z_,
    skinning_vertex: V_,
    skinnormal_vertex: k_,
    specularmap_fragment: H_,
    specularmap_pars_fragment: G_,
    tonemapping_fragment: W_,
    tonemapping_pars_fragment: X_,
    transmission_fragment: q_,
    transmission_pars_fragment: Y_,
    uv_pars_fragment: Z_,
    uv_pars_vertex: J_,
    uv_vertex: $_,
    worldpos_vertex: K_,
    background_vert: Q_,
    background_frag: j_,
    backgroundCube_vert: t0,
    backgroundCube_frag: e0,
    cube_vert: n0,
    cube_frag: i0,
    depth_vert: s0,
    depth_frag: r0,
    distanceRGBA_vert: a0,
    distanceRGBA_frag: o0,
    equirect_vert: l0,
    equirect_frag: c0,
    linedashed_vert: h0,
    linedashed_frag: u0,
    meshbasic_vert: d0,
    meshbasic_frag: f0,
    meshlambert_vert: p0,
    meshlambert_frag: m0,
    meshmatcap_vert: g0,
    meshmatcap_frag: _0,
    meshnormal_vert: x0,
    meshnormal_frag: v0,
    meshphong_vert: y0,
    meshphong_frag: M0,
    meshphysical_vert: S0,
    meshphysical_frag: b0,
    meshtoon_vert: E0,
    meshtoon_frag: T0,
    points_vert: w0,
    points_frag: A0,
    shadow_vert: R0,
    shadow_frag: C0,
    sprite_vert: P0,
    sprite_frag: L0
  }, ot = {
    common: {
      diffuse: {
        value: new ct(16777215)
      },
      opacity: {
        value: 1
      },
      map: {
        value: null
      },
      mapTransform: {
        value: new Gt
      },
      alphaMap: {
        value: null
      },
      alphaMapTransform: {
        value: new Gt
      },
      alphaTest: {
        value: 0
      }
    },
    specularmap: {
      specularMap: {
        value: null
      },
      specularMapTransform: {
        value: new Gt
      }
    },
    envmap: {
      envMap: {
        value: null
      },
      flipEnvMap: {
        value: -1
      },
      reflectivity: {
        value: 1
      },
      ior: {
        value: 1.5
      },
      refractionRatio: {
        value: .98
      }
    },
    aomap: {
      aoMap: {
        value: null
      },
      aoMapIntensity: {
        value: 1
      },
      aoMapTransform: {
        value: new Gt
      }
    },
    lightmap: {
      lightMap: {
        value: null
      },
      lightMapIntensity: {
        value: 1
      },
      lightMapTransform: {
        value: new Gt
      }
    },
    bumpmap: {
      bumpMap: {
        value: null
      },
      bumpMapTransform: {
        value: new Gt
      },
      bumpScale: {
        value: 1
      }
    },
    normalmap: {
      normalMap: {
        value: null
      },
      normalMapTransform: {
        value: new Gt
      },
      normalScale: {
        value: new X(1, 1)
      }
    },
    displacementmap: {
      displacementMap: {
        value: null
      },
      displacementMapTransform: {
        value: new Gt
      },
      displacementScale: {
        value: 1
      },
      displacementBias: {
        value: 0
      }
    },
    emissivemap: {
      emissiveMap: {
        value: null
      },
      emissiveMapTransform: {
        value: new Gt
      }
    },
    metalnessmap: {
      metalnessMap: {
        value: null
      },
      metalnessMapTransform: {
        value: new Gt
      }
    },
    roughnessmap: {
      roughnessMap: {
        value: null
      },
      roughnessMapTransform: {
        value: new Gt
      }
    },
    gradientmap: {
      gradientMap: {
        value: null
      }
    },
    fog: {
      fogDensity: {
        value: 25e-5
      },
      fogNear: {
        value: 1
      },
      fogFar: {
        value: 2e3
      },
      fogColor: {
        value: new ct(16777215)
      }
    },
    lights: {
      ambientLightColor: {
        value: []
      },
      lightProbe: {
        value: []
      },
      directionalLights: {
        value: [],
        properties: {
          direction: {},
          color: {}
        }
      },
      directionalLightShadows: {
        value: [],
        properties: {
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {}
        }
      },
      directionalShadowMap: {
        value: []
      },
      directionalShadowMatrix: {
        value: []
      },
      spotLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          direction: {},
          distance: {},
          coneCos: {},
          penumbraCos: {},
          decay: {}
        }
      },
      spotLightShadows: {
        value: [],
        properties: {
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {}
        }
      },
      spotLightMap: {
        value: []
      },
      spotShadowMap: {
        value: []
      },
      spotLightMatrix: {
        value: []
      },
      pointLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          decay: {},
          distance: {}
        }
      },
      pointLightShadows: {
        value: [],
        properties: {
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
          shadowCameraNear: {},
          shadowCameraFar: {}
        }
      },
      pointShadowMap: {
        value: []
      },
      pointShadowMatrix: {
        value: []
      },
      hemisphereLights: {
        value: [],
        properties: {
          direction: {},
          skyColor: {},
          groundColor: {}
        }
      },
      rectAreaLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          width: {},
          height: {}
        }
      },
      ltc_1: {
        value: null
      },
      ltc_2: {
        value: null
      }
    },
    points: {
      diffuse: {
        value: new ct(16777215)
      },
      opacity: {
        value: 1
      },
      size: {
        value: 1
      },
      scale: {
        value: 1
      },
      map: {
        value: null
      },
      alphaMap: {
        value: null
      },
      alphaMapTransform: {
        value: new Gt
      },
      alphaTest: {
        value: 0
      },
      uvTransform: {
        value: new Gt
      }
    },
    sprite: {
      diffuse: {
        value: new ct(16777215)
      },
      opacity: {
        value: 1
      },
      center: {
        value: new X(.5, .5)
      },
      rotation: {
        value: 0
      },
      map: {
        value: null
      },
      mapTransform: {
        value: new Gt
      },
      alphaMap: {
        value: null
      },
      alphaMapTransform: {
        value: new Gt
      },
      alphaTest: {
        value: 0
      }
    }
  }, un = {
    basic: {
      uniforms: Ge([ ot.common, ot.specularmap, ot.envmap, ot.aomap, ot.lightmap, ot.fog ]),
      vertexShader: Vt.meshbasic_vert,
      fragmentShader: Vt.meshbasic_frag
    },
    lambert: {
      uniforms: Ge([ ot.common, ot.specularmap, ot.envmap, ot.aomap, ot.lightmap, ot.emissivemap, ot.bumpmap, ot.normalmap, ot.displacementmap, ot.fog, ot.lights, {
        emissive: {
          value: new ct(0)
        }
      } ]),
      vertexShader: Vt.meshlambert_vert,
      fragmentShader: Vt.meshlambert_frag
    },
    phong: {
      uniforms: Ge([ ot.common, ot.specularmap, ot.envmap, ot.aomap, ot.lightmap, ot.emissivemap, ot.bumpmap, ot.normalmap, ot.displacementmap, ot.fog, ot.lights, {
        emissive: {
          value: new ct(0)
        },
        specular: {
          value: new ct(1118481)
        },
        shininess: {
          value: 30
        }
      } ]),
      vertexShader: Vt.meshphong_vert,
      fragmentShader: Vt.meshphong_frag
    },
    standard: {
      uniforms: Ge([ ot.common, ot.envmap, ot.aomap, ot.lightmap, ot.emissivemap, ot.bumpmap, ot.normalmap, ot.displacementmap, ot.roughnessmap, ot.metalnessmap, ot.fog, ot.lights, {
        emissive: {
          value: new ct(0)
        },
        roughness: {
          value: 1
        },
        metalness: {
          value: 0
        },
        envMapIntensity: {
          value: 1
        }
      } ]),
      vertexShader: Vt.meshphysical_vert,
      fragmentShader: Vt.meshphysical_frag
    },
    toon: {
      uniforms: Ge([ ot.common, ot.aomap, ot.lightmap, ot.emissivemap, ot.bumpmap, ot.normalmap, ot.displacementmap, ot.gradientmap, ot.fog, ot.lights, {
        emissive: {
          value: new ct(0)
        }
      } ]),
      vertexShader: Vt.meshtoon_vert,
      fragmentShader: Vt.meshtoon_frag
    },
    matcap: {
      uniforms: Ge([ ot.common, ot.bumpmap, ot.normalmap, ot.displacementmap, ot.fog, {
        matcap: {
          value: null
        }
      } ]),
      vertexShader: Vt.meshmatcap_vert,
      fragmentShader: Vt.meshmatcap_frag
    },
    points: {
      uniforms: Ge([ ot.points, ot.fog ]),
      vertexShader: Vt.points_vert,
      fragmentShader: Vt.points_frag
    },
    dashed: {
      uniforms: Ge([ ot.common, ot.fog, {
        scale: {
          value: 1
        },
        dashSize: {
          value: 1
        },
        totalSize: {
          value: 2
        }
      } ]),
      vertexShader: Vt.linedashed_vert,
      fragmentShader: Vt.linedashed_frag
    },
    depth: {
      uniforms: Ge([ ot.common, ot.displacementmap ]),
      vertexShader: Vt.depth_vert,
      fragmentShader: Vt.depth_frag
    },
    normal: {
      uniforms: Ge([ ot.common, ot.bumpmap, ot.normalmap, ot.displacementmap, {
        opacity: {
          value: 1
        }
      } ]),
      vertexShader: Vt.meshnormal_vert,
      fragmentShader: Vt.meshnormal_frag
    },
    sprite: {
      uniforms: Ge([ ot.sprite, ot.fog ]),
      vertexShader: Vt.sprite_vert,
      fragmentShader: Vt.sprite_frag
    },
    background: {
      uniforms: {
        uvTransform: {
          value: new Gt
        },
        t2D: {
          value: null
        },
        backgroundIntensity: {
          value: 1
        }
      },
      vertexShader: Vt.background_vert,
      fragmentShader: Vt.background_frag
    },
    backgroundCube: {
      uniforms: {
        envMap: {
          value: null
        },
        flipEnvMap: {
          value: -1
        },
        backgroundBlurriness: {
          value: 0
        },
        backgroundIntensity: {
          value: 1
        }
      },
      vertexShader: Vt.backgroundCube_vert,
      fragmentShader: Vt.backgroundCube_frag
    },
    cube: {
      uniforms: {
        tCube: {
          value: null
        },
        tFlip: {
          value: -1
        },
        opacity: {
          value: 1
        }
      },
      vertexShader: Vt.cube_vert,
      fragmentShader: Vt.cube_frag
    },
    equirect: {
      uniforms: {
        tEquirect: {
          value: null
        }
      },
      vertexShader: Vt.equirect_vert,
      fragmentShader: Vt.equirect_frag
    },
    distanceRGBA: {
      uniforms: Ge([ ot.common, ot.displacementmap, {
        referencePosition: {
          value: new A
        },
        nearDistance: {
          value: 1
        },
        farDistance: {
          value: 1e3
        }
      } ]),
      vertexShader: Vt.distanceRGBA_vert,
      fragmentShader: Vt.distanceRGBA_frag
    },
    shadow: {
      uniforms: Ge([ ot.lights, ot.fog, {
        color: {
          value: new ct(0)
        },
        opacity: {
          value: 1
        }
      } ]),
      vertexShader: Vt.shadow_vert,
      fragmentShader: Vt.shadow_frag
    }
  };
  un.physical = {
    uniforms: Ge([ un.standard.uniforms, {
      clearcoat: {
        value: 0
      },
      clearcoatMap: {
        value: null
      },
      clearcoatMapTransform: {
        value: new Gt
      },
      clearcoatNormalMap: {
        value: null
      },
      clearcoatNormalMapTransform: {
        value: new Gt
      },
      clearcoatNormalScale: {
        value: new X(1, 1)
      },
      clearcoatRoughness: {
        value: 0
      },
      clearcoatRoughnessMap: {
        value: null
      },
      clearcoatRoughnessMapTransform: {
        value: new Gt
      },
      iridescence: {
        value: 0
      },
      iridescenceMap: {
        value: null
      },
      iridescenceMapTransform: {
        value: new Gt
      },
      iridescenceIOR: {
        value: 1.3
      },
      iridescenceThicknessMinimum: {
        value: 100
      },
      iridescenceThicknessMaximum: {
        value: 400
      },
      iridescenceThicknessMap: {
        value: null
      },
      iridescenceThicknessMapTransform: {
        value: new Gt
      },
      sheen: {
        value: 0
      },
      sheenColor: {
        value: new ct(0)
      },
      sheenColorMap: {
        value: null
      },
      sheenColorMapTransform: {
        value: new Gt
      },
      sheenRoughness: {
        value: 1
      },
      sheenRoughnessMap: {
        value: null
      },
      sheenRoughnessMapTransform: {
        value: new Gt
      },
      transmission: {
        value: 0
      },
      transmissionMap: {
        value: null
      },
      transmissionMapTransform: {
        value: new Gt
      },
      transmissionSamplerSize: {
        value: new X
      },
      transmissionSamplerMap: {
        value: null
      },
      thickness: {
        value: 0
      },
      thicknessMap: {
        value: null
      },
      thicknessMapTransform: {
        value: new Gt
      },
      attenuationDistance: {
        value: 0
      },
      attenuationColor: {
        value: new ct(0)
      },
      specularColor: {
        value: new ct(1, 1, 1)
      },
      specularColorMap: {
        value: null
      },
      specularColorMapTransform: {
        value: new Gt
      },
      specularIntensity: {
        value: 1
      },
      specularIntensityMap: {
        value: null
      },
      specularIntensityMapTransform: {
        value: new Gt
      },
      anisotropyVector: {
        value: new X
      },
      anisotropyMap: {
        value: null
      },
      anisotropyMapTransform: {
        value: new Gt
      }
    } ]),
    vertexShader: Vt.meshphysical_vert,
    fragmentShader: Vt.meshphysical_frag
  };
  var xa = {
    r: 0,
    b: 0,
    g: 0
  };
  function I0(r, t, e, n, i, s, a) {
    let o = new ct(0), l = s === !0 ? 0 : 1, c, h, u = null, d = 0, f = null;
    function m(g, p) {
      let v = !1, x = p.isScene === !0 ? p.background : null;
      x && x.isTexture && (x = (p.backgroundBlurriness > 0 ? e : t).get(x)), x === null ? _(o, l) : x && x.isColor && (_(x, 1), 
      v = !0);
      let M = r.xr.getEnvironmentBlendMode();
      M === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : M === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), 
      (r.autoClear || v) && r.clear(r.autoClearColor, r.autoClearDepth, r.autoClearStencil), 
      x && (x.isCubeTexture || x.mapping === Ls) ? (h === void 0 && (h = new Zt(new kn(1, 1, 1), new _e({
        name: "BackgroundCubeMaterial",
        uniforms: Ms(un.backgroundCube.uniforms),
        vertexShader: un.backgroundCube.vertexShader,
        fragmentShader: un.backgroundCube.fragmentShader,
        side: Ce,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(C, w, R) {
        this.matrixWorld.copyPosition(R.matrixWorld);
      }, Object.defineProperty(h.material, "envMap", {
        get: function() {
          return this.uniforms.envMap.value;
        }
      }), i.update(h)), h.material.uniforms.envMap.value = x, h.material.uniforms.flipEnvMap.value = x.isCubeTexture && x.isRenderTargetTexture === !1 ? -1 : 1, 
      h.material.uniforms.backgroundBlurriness.value = p.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = p.backgroundIntensity, 
      h.material.toneMapped = $t.getTransfer(x.colorSpace) !== ne, (u !== x || d !== x.version || f !== r.toneMapping) && (h.material.needsUpdate = !0, 
      u = x, d = x.version, f = r.toneMapping), h.layers.enableAll(), g.unshift(h, h.geometry, h.material, 0, 0, null)) : x && x.isTexture && (c === void 0 && (c = new Zt(new Mr(2, 2), new _e({
        name: "BackgroundMaterial",
        uniforms: Ms(un.background.uniforms),
        vertexShader: un.background.vertexShader,
        fragmentShader: un.background.fragmentShader,
        side: zn,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", {
        get: function() {
          return this.uniforms.t2D.value;
        }
      }), i.update(c)), c.material.uniforms.t2D.value = x, c.material.uniforms.backgroundIntensity.value = p.backgroundIntensity, 
      c.material.toneMapped = $t.getTransfer(x.colorSpace) !== ne, x.matrixAutoUpdate === !0 && x.updateMatrix(), 
      c.material.uniforms.uvTransform.value.copy(x.matrix), (u !== x || d !== x.version || f !== r.toneMapping) && (c.material.needsUpdate = !0, 
      u = x, d = x.version, f = r.toneMapping), c.layers.enableAll(), g.unshift(c, c.geometry, c.material, 0, 0, null));
    }
    function _(g, p) {
      g.getRGB(xa, hp(r)), n.buffers.color.setClear(xa.r, xa.g, xa.b, p, a);
    }
    return {
      getClearColor: function() {
        return o;
      },
      setClearColor: function(g, p = 1) {
        o.set(g), l = p, _(o, l);
      },
      getClearAlpha: function() {
        return l;
      },
      setClearAlpha: function(g) {
        l = g, _(o, l);
      },
      render: m
    };
  }
  function U0(r, t, e, n) {
    let i = r.getParameter(r.MAX_VERTEX_ATTRIBS), s = n.isWebGL2 ? null : t.get("OES_vertex_array_object"), a = n.isWebGL2 || s !== null, o = {}, l = g(null), c = l, h = !1;
    function u(P, N, B, $, J) {
      let W = !1;
      if (a) {
        let K = _($, B, N);
        c !== K && (c = K, f(c.object)), W = p(P, $, B, J), W && v(P, $, B, J);
      } else {
        let K = N.wireframe === !0;
        (c.geometry !== $.id || c.program !== B.id || c.wireframe !== K) && (c.geometry = $.id, 
        c.program = B.id, c.wireframe = K, W = !0);
      }
      J !== null && e.update(J, r.ELEMENT_ARRAY_BUFFER), (W || h) && (h = !1, L(P, N, B, $), 
      J !== null && r.bindBuffer(r.ELEMENT_ARRAY_BUFFER, e.get(J).buffer));
    }
    function d() {
      return n.isWebGL2 ? r.createVertexArray() : s.createVertexArrayOES();
    }
    function f(P) {
      return n.isWebGL2 ? r.bindVertexArray(P) : s.bindVertexArrayOES(P);
    }
    function m(P) {
      return n.isWebGL2 ? r.deleteVertexArray(P) : s.deleteVertexArrayOES(P);
    }
    function _(P, N, B) {
      let $ = B.wireframe === !0, J = o[P.id];
      J === void 0 && (J = {}, o[P.id] = J);
      let W = J[N.id];
      W === void 0 && (W = {}, J[N.id] = W);
      let K = W[$];
      return K === void 0 && (K = g(d()), W[$] = K), K;
    }
    function g(P) {
      let N = [], B = [], $ = [];
      for (let J = 0; J < i; J++) N[J] = 0, B[J] = 0, $[J] = 0;
      return {
        geometry: null,
        program: null,
        wireframe: !1,
        newAttributes: N,
        enabledAttributes: B,
        attributeDivisors: $,
        object: P,
        attributes: {},
        index: null
      };
    }
    function p(P, N, B, $) {
      let J = c.attributes, W = N.attributes, K = 0, tt = B.getAttributes();
      for (let rt in tt) if (tt[rt].location >= 0) {
        let Q = J[rt], ft = W[rt];
        if (ft === void 0 && (rt === "instanceMatrix" && P.instanceMatrix && (ft = P.instanceMatrix), 
        rt === "instanceColor" && P.instanceColor && (ft = P.instanceColor)), Q === void 0 || Q.attribute !== ft || ft && Q.data !== ft.data) return !0;
        K++;
      }
      return c.attributesNum !== K || c.index !== $;
    }
    function v(P, N, B, $) {
      let J = {}, W = N.attributes, K = 0, tt = B.getAttributes();
      for (let rt in tt) if (tt[rt].location >= 0) {
        let Q = W[rt];
        Q === void 0 && (rt === "instanceMatrix" && P.instanceMatrix && (Q = P.instanceMatrix), 
        rt === "instanceColor" && P.instanceColor && (Q = P.instanceColor));
        let ft = {};
        ft.attribute = Q, Q && Q.data && (ft.data = Q.data), J[rt] = ft, K++;
      }
      c.attributes = J, c.attributesNum = K, c.index = $;
    }
    function x() {
      let P = c.newAttributes;
      for (let N = 0, B = P.length; N < B; N++) P[N] = 0;
    }
    function M(P) {
      C(P, 0);
    }
    function C(P, N) {
      let B = c.newAttributes, $ = c.enabledAttributes, J = c.attributeDivisors;
      B[P] = 1, $[P] === 0 && (r.enableVertexAttribArray(P), $[P] = 1), J[P] !== N && ((n.isWebGL2 ? r : t.get("ANGLE_instanced_arrays"))[n.isWebGL2 ? "vertexAttribDivisor" : "vertexAttribDivisorANGLE"](P, N), 
      J[P] = N);
    }
    function w() {
      let P = c.newAttributes, N = c.enabledAttributes;
      for (let B = 0, $ = N.length; B < $; B++) N[B] !== P[B] && (r.disableVertexAttribArray(B), 
      N[B] = 0);
    }
    function R(P, N, B, $, J, W, K) {
      K === !0 ? r.vertexAttribIPointer(P, N, B, J, W) : r.vertexAttribPointer(P, N, B, $, J, W);
    }
    function L(P, N, B, $) {
      if (n.isWebGL2 === !1 && (P.isInstancedMesh || $.isInstancedBufferGeometry) && t.get("ANGLE_instanced_arrays") === null) return;
      x();
      let J = $.attributes, W = B.getAttributes(), K = N.defaultAttributeValues;
      for (let tt in W) {
        let rt = W[tt];
        if (rt.location >= 0) {
          let H = J[tt];
          if (H === void 0 && (tt === "instanceMatrix" && P.instanceMatrix && (H = P.instanceMatrix), 
          tt === "instanceColor" && P.instanceColor && (H = P.instanceColor)), H !== void 0) {
            let Q = H.normalized, ft = H.itemSize, Mt = e.get(H);
            if (Mt === void 0) continue;
            let _t = Mt.buffer, Ct = Mt.type, Nt = Mt.bytesPerElement, St = n.isWebGL2 === !0 && (Ct === r.INT || Ct === r.UNSIGNED_INT || H.gpuType === hu);
            if (H.isInterleavedBufferAttribute) {
              let Ut = H.data, I = Ut.stride, at = H.offset;
              if (Ut.isInstancedInterleavedBuffer) {
                for (let Y = 0; Y < rt.locationSize; Y++) C(rt.location + Y, Ut.meshPerAttribute);
                P.isInstancedMesh !== !0 && $._maxInstanceCount === void 0 && ($._maxInstanceCount = Ut.meshPerAttribute * Ut.count);
              } else for (let Y = 0; Y < rt.locationSize; Y++) M(rt.location + Y);
              r.bindBuffer(r.ARRAY_BUFFER, _t);
              for (let Y = 0; Y < rt.locationSize; Y++) R(rt.location + Y, ft / rt.locationSize, Ct, Q, I * Nt, (at + ft / rt.locationSize * Y) * Nt, St);
            } else {
              if (H.isInstancedBufferAttribute) {
                for (let Ut = 0; Ut < rt.locationSize; Ut++) C(rt.location + Ut, H.meshPerAttribute);
                P.isInstancedMesh !== !0 && $._maxInstanceCount === void 0 && ($._maxInstanceCount = H.meshPerAttribute * H.count);
              } else for (let Ut = 0; Ut < rt.locationSize; Ut++) M(rt.location + Ut);
              r.bindBuffer(r.ARRAY_BUFFER, _t);
              for (let Ut = 0; Ut < rt.locationSize; Ut++) R(rt.location + Ut, ft / rt.locationSize, Ct, Q, ft * Nt, ft / rt.locationSize * Ut * Nt, St);
            }
          } else if (K !== void 0) {
            let Q = K[tt];
            if (Q !== void 0) switch (Q.length) {
             case 2:
              r.vertexAttrib2fv(rt.location, Q);
              break;

             case 3:
              r.vertexAttrib3fv(rt.location, Q);
              break;

             case 4:
              r.vertexAttrib4fv(rt.location, Q);
              break;

             default:
              r.vertexAttrib1fv(rt.location, Q);
            }
          }
        }
      }
      w();
    }
    function y() {
      V();
      for (let P in o) {
        let N = o[P];
        for (let B in N) {
          let $ = N[B];
          for (let J in $) m($[J].object), delete $[J];
          delete N[B];
        }
        delete o[P];
      }
    }
    function b(P) {
      if (o[P.id] === void 0) return;
      let N = o[P.id];
      for (let B in N) {
        let $ = N[B];
        for (let J in $) m($[J].object), delete $[J];
        delete N[B];
      }
      delete o[P.id];
    }
    function D(P) {
      for (let N in o) {
        let B = o[N];
        if (B[P.id] === void 0) continue;
        let $ = B[P.id];
        for (let J in $) m($[J].object), delete $[J];
        delete B[P.id];
      }
    }
    function V() {
      Z(), h = !0, c !== l && (c = l, f(c.object));
    }
    function Z() {
      l.geometry = null, l.program = null, l.wireframe = !1;
    }
    return {
      setup: u,
      reset: V,
      resetDefaultState: Z,
      dispose: y,
      releaseStatesOfGeometry: b,
      releaseStatesOfProgram: D,
      initAttributes: x,
      enableAttribute: M,
      disableUnusedAttributes: w
    };
  }
  function D0(r, t, e, n) {
    let i = n.isWebGL2, s;
    function a(h) {
      s = h;
    }
    function o(h, u) {
      r.drawArrays(s, h, u), e.update(u, s, 1);
    }
    function l(h, u, d) {
      if (d === 0) return;
      let f, m;
      if (i) f = r, m = "drawArraysInstanced"; else if (f = t.get("ANGLE_instanced_arrays"), 
      m = "drawArraysInstancedANGLE", f === null) {
        console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");
        return;
      }
      f[m](s, h, u, d), e.update(u, s, d);
    }
    function c(h, u, d) {
      if (d === 0) return;
      let f = t.get("WEBGL_multi_draw");
      if (f === null) for (let m = 0; m < d; m++) this.render(h[m], u[m]); else {
        f.multiDrawArraysWEBGL(s, h, 0, u, 0, d);
        let m = 0;
        for (let _ = 0; _ < d; _++) m += u[_];
        e.update(m, s, 1);
      }
    }
    this.setMode = a, this.render = o, this.renderInstances = l, this.renderMultiDraw = c;
  }
  function N0(r, t, e) {
    let n;
    function i() {
      if (n !== void 0) return n;
      if (t.has("EXT_texture_filter_anisotropic") === !0) {
        let R = t.get("EXT_texture_filter_anisotropic");
        n = r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      } else n = 0;
      return n;
    }
    function s(R) {
      if (R === "highp") {
        if (r.getShaderPrecisionFormat(r.VERTEX_SHADER, r.HIGH_FLOAT).precision > 0 && r.getShaderPrecisionFormat(r.FRAGMENT_SHADER, r.HIGH_FLOAT).precision > 0) return "highp";
        R = "mediump";
      }
      return R === "mediump" && r.getShaderPrecisionFormat(r.VERTEX_SHADER, r.MEDIUM_FLOAT).precision > 0 && r.getShaderPrecisionFormat(r.FRAGMENT_SHADER, r.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
    }
    let a = typeof WebGL2RenderingContext < "u" && r.constructor.name === "WebGL2RenderingContext", o = e.precision !== void 0 ? e.precision : "highp", l = s(o);
    l !== o && (console.warn("THREE.WebGLRenderer:", o, "not supported, using", l, "instead."), 
    o = l);
    let c = a || t.has("WEBGL_draw_buffers"), h = e.logarithmicDepthBuffer === !0, u = r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS), d = r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS), f = r.getParameter(r.MAX_TEXTURE_SIZE), m = r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE), _ = r.getParameter(r.MAX_VERTEX_ATTRIBS), g = r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS), p = r.getParameter(r.MAX_VARYING_VECTORS), v = r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS), x = d > 0, M = a || t.has("OES_texture_float"), C = x && M, w = a ? r.getParameter(r.MAX_SAMPLES) : 0;
    return {
      isWebGL2: a,
      drawBuffers: c,
      getMaxAnisotropy: i,
      getMaxPrecision: s,
      precision: o,
      logarithmicDepthBuffer: h,
      maxTextures: u,
      maxVertexTextures: d,
      maxTextureSize: f,
      maxCubemapSize: m,
      maxAttributes: _,
      maxVertexUniforms: g,
      maxVaryings: p,
      maxFragmentUniforms: v,
      vertexTextures: x,
      floatFragmentTextures: M,
      floatVertexTextures: C,
      maxSamples: w
    };
  }
  function F0(r) {
    let t = this, e = null, n = 0, i = !1, s = !1, a = new xn, o = new Gt, l = {
      value: null,
      needsUpdate: !1
    };
    this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, d) {
      let f = u.length !== 0 || d || n !== 0 || i;
      return i = d, n = u.length, f;
    }, this.beginShadows = function() {
      s = !0, h(null);
    }, this.endShadows = function() {
      s = !1;
    }, this.setGlobalState = function(u, d) {
      e = h(u, d, 0);
    }, this.setState = function(u, d, f) {
      let m = u.clippingPlanes, _ = u.clipIntersection, g = u.clipShadows, p = r.get(u);
      if (!i || m === null || m.length === 0 || s && !g) s ? h(null) : c(); else {
        let v = s ? 0 : n, x = v * 4, M = p.clippingState || null;
        l.value = M, M = h(m, d, x, f);
        for (let C = 0; C !== x; ++C) M[C] = e[C];
        p.clippingState = M, this.numIntersection = _ ? this.numPlanes : 0, this.numPlanes += v;
      }
    };
    function c() {
      l.value !== e && (l.value = e, l.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
    }
    function h(u, d, f, m) {
      let _ = u !== null ? u.length : 0, g = null;
      if (_ !== 0) {
        if (g = l.value, m !== !0 || g === null) {
          let p = f + _ * 4, v = d.matrixWorldInverse;
          o.getNormalMatrix(v), (g === null || g.length < p) && (g = new Float32Array(p));
          for (let x = 0, M = f; x !== _; ++x, M += 4) a.copy(u[x]).applyMatrix4(v, o), a.normal.toArray(g, M), 
          g[M + 3] = a.constant;
        }
        l.value = g, l.needsUpdate = !0;
      }
      return t.numPlanes = _, t.numIntersection = 0, g;
    }
  }
  function O0(r) {
    let t = new WeakMap;
    function e(a, o) {
      return o === sr ? a.mapping = Vn : o === rr && (a.mapping = ii), a;
    }
    function n(a) {
      if (a && a.isTexture) {
        let o = a.mapping;
        if (o === sr || o === rr) if (t.has(a)) {
          let l = t.get(a).texture;
          return e(l, a.mapping);
        } else {
          let l = a.image;
          if (l && l.height > 0) {
            let c = new io(l.height / 2);
            return c.fromEquirectangularTexture(r, a), t.set(a, c), a.addEventListener("dispose", i), 
            e(c.texture, a.mapping);
          } else return null;
        }
      }
      return a;
    }
    function i(a) {
      let o = a.target;
      o.removeEventListener("dispose", i);
      let l = t.get(o);
      l !== void 0 && (t.delete(o), l.dispose());
    }
    function s() {
      t = new WeakMap;
    }
    return {
      get: n,
      dispose: s
    };
  }
  var aQz = class extends Ss {
    constructor(t = -1, e = 1, n = 1, i = -1, s = .1, a = 2e3) {
      super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, 
      this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = i, 
      this.near = s, this.far = a, this.updateProjectionMatrix();
    }
    copy(t, e) {
      return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, 
      this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, 
      this.view = t.view === null ? null : Object.assign({}, t.view), this;
    }
    setViewOffset(t, e, n, i, s, a) {
      this.view === null && (this.view = {
        enabled: !0,
        fullWidth: 1,
        fullHeight: 1,
        offsetX: 0,
        offsetY: 0,
        width: 1,
        height: 1
      }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, 
      this.view.offsetY = i, this.view.width = s, this.view.height = a, this.updateProjectionMatrix();
    }
    clearViewOffset() {
      this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      let t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, i = (this.top + this.bottom) / 2, s = n - t, a = n + t, o = i + e, l = i - e;
      if (this.view !== null && this.view.enabled) {
        let c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
        s += c * this.view.offsetX, a = s + c * this.view.width, o -= h * this.view.offsetY, 
        l = o - h * this.view.height;
      }
      this.projectionMatrix.makeOrthographic(s, a, o, l, this.near, this.far, this.coordinateSystem), 
      this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, 
      e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, 
      e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), 
      e;
    }
  }, ds = 4, Ku = [ .125, .215, .35, .446, .526, .582 ], AQz = 20, Zl = new aQz, Qu = new ct, Jl = null, $l = 0, Kl = 0, wi = (1 + Math.sqrt(5)) / 2, ss = 1 / wi, ju = [ new A(1, 1, 1), new A(-1, 1, 1), new A(1, 1, -1), new A(-1, 1, -1), new A(0, wi, ss), new A(0, wi, -ss), new A(ss, 0, wi), new A(-ss, 0, wi), new A(wi, ss, 0), new A(-wi, ss, 0) ], Sr = class {
    constructor(t) {
      this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, 
      this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, 
      this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
    }
    fromScene(t, e = 0, n = .1, i = 100) {
      Jl = this._renderer.getRenderTarget(), $l = this._renderer.getActiveCubeFace(), 
      Kl = this._renderer.getActiveMipmapLevel(), this._setSize(256);
      let s = this._allocateTargets();
      return s.depthBuffer = !0, this._sceneToCubeUV(t, n, i, s), e > 0 && this._blur(s, 0, 0, e), 
      this._applyPMREM(s), this._cleanup(s), s;
    }
    fromEquirectangular(t, e = null) {
      return this._fromTexture(t, e);
    }
    fromCubemap(t, e = null) {
      return this._fromTexture(t, e);
    }
    compileCubemapShader() {
      this._cubemapMaterial === null && (this._cubemapMaterial = nd(), this._compileMaterial(this._cubemapMaterial));
    }
    compileEquirectangularShader() {
      this._equirectMaterial === null && (this._equirectMaterial = ed(), this._compileMaterial(this._equirectMaterial));
    }
    dispose() {
      this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), 
      this._equirectMaterial !== null && this._equirectMaterial.dispose();
    }
    _setSize(t) {
      this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax);
    }
    _dispose() {
      this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
      for (let t = 0; t < this._lodPlanes.length; t++) this._lodPlanes[t].dispose();
    }
    _cleanup(t) {
      this._renderer.setRenderTarget(Jl, $l, Kl), t.scissorTest = !1, va(t, 0, 0, t.width, t.height);
    }
    _fromTexture(t, e) {
      t.mapping === Vn || t.mapping === ii ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), 
      Jl = this._renderer.getRenderTarget(), $l = this._renderer.getActiveCubeFace(), 
      Kl = this._renderer.getActiveMipmapLevel();
      let n = e || this._allocateTargets();
      return this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n;
    }
    _allocateTargets() {
      let t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, n = {
        magFilter: ae,
        minFilter: ae,
        generateMipmaps: !1,
        type: Le,
        format: qe,
        colorSpace: an,
        depthBuffer: !1
      }, i = td(t, e, n);
      if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
        this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = td(t, e, n);
        let {_lodMax: s} = this;
        ({sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas} = B0(s)), 
        this._blurMaterial = z0(s, t, e);
      }
      return i;
    }
    _compileMaterial(t) {
      let e = new Zt(this._lodPlanes[0], t);
      this._renderer.compile(e, Zl);
    }
    _sceneToCubeUV(t, e, n, i) {
      let o = new ve(90, 1, e, n), l = [ 1, -1, 1, 1, 1, 1 ], c = [ 1, 1, 1, -1, -1, -1 ], h = this._renderer, u = h.autoClear, d = h.toneMapping;
      h.getClearColor(Qu), h.toneMapping = Nn, h.autoClear = !1;
      let f = new Ze({
        name: "PMREM.Background",
        side: Ce,
        depthWrite: !1,
        depthTest: !1
      }), m = new Zt(new kn, f), _ = !1, g = t.background;
      g ? g.isColor && (f.color.copy(g), t.background = null, _ = !0) : (f.color.copy(Qu), 
      _ = !0);
      for (let p = 0; p < 6; p++) {
        let v = p % 3;
        v === 0 ? (o.up.set(0, l[p], 0), o.lookAt(c[p], 0, 0)) : v === 1 ? (o.up.set(0, 0, l[p]), 
        o.lookAt(0, c[p], 0)) : (o.up.set(0, l[p], 0), o.lookAt(0, 0, c[p]));
        let x = this._cubeSize;
        va(i, v * x, p > 2 ? x : 0, x, x), h.setRenderTarget(i), _ && h.render(m, o), h.render(t, o);
      }
      m.geometry.dispose(), m.material.dispose(), h.toneMapping = d, h.autoClear = u, 
      t.background = g;
    }
    _textureToCubeUV(t, e) {
      let n = this._renderer, i = t.mapping === Vn || t.mapping === ii;
      i ? (this._cubemapMaterial === null && (this._cubemapMaterial = nd()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = ed());
      let s = i ? this._cubemapMaterial : this._equirectMaterial, a = new Zt(this._lodPlanes[0], s), o = s.uniforms;
      o.envMap.value = t;
      let l = this._cubeSize;
      va(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(a, Zl);
    }
    _applyPMREM(t) {
      let e = this._renderer, n = e.autoClear;
      e.autoClear = !1;
      for (let i = 1; i < this._lodPlanes.length; i++) {
        let s = Math.sqrt(this._sigmas[i] * this._sigmas[i] - this._sigmas[i - 1] * this._sigmas[i - 1]), a = ju[(i - 1) % ju.length];
        this._blur(t, i - 1, i, s, a);
      }
      e.autoClear = n;
    }
    _blur(t, e, n, i, s) {
      let a = this._pingPongRenderTarget;
      this._halfBlur(t, a, e, n, i, "latitudinal", s), this._halfBlur(a, t, n, n, i, "longitudinal", s);
    }
    _halfBlur(t, e, n, i, s, a, o) {
      let l = this._renderer, c = this._blurMaterial;
      a !== "latitudinal" && a !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
      let h = 3, u = new Zt(this._lodPlanes[i], c), d = c.uniforms, f = this._sizeLods[n] - 1, m = isFinite(s) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * AQz - 1), _ = s / m, g = isFinite(s) ? 1 + Math.floor(h * _) : AQz;
      g > AQz && console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${AQz}`);
      let p = [], v = 0;
      for (let R = 0; R < AQz; ++R) {
        let L = R / _, y = Math.exp(-L * L / 2);
        p.push(y), R === 0 ? v += y : R < g && (v += 2 * y);
      }
      for (let R = 0; R < p.length; R++) p[R] = p[R] / v;
      d.envMap.value = t.texture, d.samples.value = g, d.weights.value = p, d.latitudinal.value = a === "latitudinal", 
      o && (d.poleAxis.value = o);
      let {_lodMax: x} = this;
      d.dTheta.value = m, d.mipInt.value = x - n;
      let M = this._sizeLods[i], C = 3 * M * (i > x - ds ? i - x + ds : 0), w = 4 * (this._cubeSize - M);
      va(e, C, w, 3 * M, 2 * M), l.setRenderTarget(e), l.render(u, Zl);
    }
  };
  function B0(r) {
    let t = [], e = [], n = [], i = r, s = r - ds + 1 + Ku.length;
    for (let a = 0; a < s; a++) {
      let o = Math.pow(2, i);
      e.push(o);
      let l = 1 / o;
      a > r - ds ? l = Ku[a - r + ds - 1] : a === 0 && (l = 0), n.push(l);
      let c = 1 / (o - 2), h = -c, u = 1 + c, d = [ h, h, u, h, u, u, h, h, u, u, h, u ], f = 6, m = 6, _ = 3, g = 2, p = 1, v = new Float32Array(_ * m * f), x = new Float32Array(g * m * f), M = new Float32Array(p * m * f);
      for (let w = 0; w < f; w++) {
        let R = w % 3 * 2 / 3 - 1, L = w > 2 ? 0 : -1, y = [ R, L, 0, R + 2 / 3, L, 0, R + 2 / 3, L + 1, 0, R, L, 0, R + 2 / 3, L + 1, 0, R, L + 1, 0 ];
        v.set(y, _ * m * w), x.set(d, g * m * w);
        let b = [ w, w, w, w, w, w ];
        M.set(b, p * m * w);
      }
      let C = new Ot;
      C.setAttribute("position", new Kt(v, _)), C.setAttribute("uv", new Kt(x, g)), C.setAttribute("faceIndex", new Kt(M, p)), 
      t.push(C), i > ds && i--;
    }
    return {
      lodPlanes: t,
      sizeLods: e,
      sigmas: n
    };
  }
  function td(r, t, e) {
    let n = new Me(r, t, e);
    return n.texture.mapping = Ls, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, 
    n;
  }
  function va(r, t, e, n, i) {
    r.viewport.set(t, e, n, i), r.scissor.set(t, e, n, i);
  }
  function z0(r, t, e) {
    let n = new Float32Array(AQz), i = new A(0, 1, 0);
    return new _e({
      name: "SphericalGaussianBlur",
      defines: {
        n: AQz,
        CUBEUV_TEXEL_WIDTH: 1 / t,
        CUBEUV_TEXEL_HEIGHT: 1 / e,
        CUBEUV_MAX_MIP: `${r}.0`
      },
      uniforms: {
        envMap: {
          value: null
        },
        samples: {
          value: 1
        },
        weights: {
          value: n
        },
        latitudinal: {
          value: !1
        },
        dTheta: {
          value: 0
        },
        mipInt: {
          value: 0
        },
        poleAxis: {
          value: i
        }
      },
      vertexShader: Mu(),
      fragmentShader: `\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\t\t\tuniform int samples;\n\t\t\tuniform float weights[ n ];\n\t\t\tuniform bool latitudinal;\n\t\t\tuniform float dTheta;\n\t\t\tuniform float mipInt;\n\t\t\tuniform vec3 poleAxis;\n\n\t\t\t#define ENVMAP_TYPE_CUBE_UV\n\t\t\t#include <cube_uv_reflection_fragment>\n\n\t\t\tvec3 getSample( float theta, vec3 axis ) {\n\n\t\t\t\tfloat cosTheta = cos( theta );\n\t\t\t\t// Rodrigues' axis-angle rotation\n\t\t\t\tvec3 sampleDirection = vOutputDirection * cosTheta\n\t\t\t\t\t+ cross( axis, vOutputDirection ) * sin( theta )\n\t\t\t\t\t+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );\n\n\t\t\t\treturn bilinearCubeUV( envMap, sampleDirection, mipInt );\n\n\t\t\t}\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );\n\n\t\t\t\tif ( all( equal( axis, vec3( 0.0 ) ) ) ) {\n\n\t\t\t\t\taxis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );\n\n\t\t\t\t}\n\n\t\t\t\taxis = normalize( axis );\n\n\t\t\t\tgl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t\t\t\tgl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );\n\n\t\t\t\tfor ( int i = 1; i < n; i++ ) {\n\n\t\t\t\t\tif ( i >= samples ) {\n\n\t\t\t\t\t\tbreak;\n\n\t\t\t\t\t}\n\n\t\t\t\t\tfloat theta = dTheta * float( i );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( theta, axis );\n\n\t\t\t\t}\n\n\t\t\t}\n\t\t`,
      blending: fn,
      depthTest: !1,
      depthWrite: !1
    });
  }
  function ed() {
    return new _e({
      name: "EquirectangularToCubeUV",
      uniforms: {
        envMap: {
          value: null
        }
      },
      vertexShader: Mu(),
      fragmentShader: `\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\n\t\t\t#include <common>\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 outputDirection = normalize( vOutputDirection );\n\t\t\t\tvec2 uv = equirectUv( outputDirection );\n\n\t\t\t\tgl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );\n\n\t\t\t}\n\t\t`,
      blending: fn,
      depthTest: !1,
      depthWrite: !1
    });
  }
  function nd() {
    return new _e({
      name: "CubemapToCubeUV",
      uniforms: {
        envMap: {
          value: null
        },
        flipEnvMap: {
          value: -1
        }
      },
      vertexShader: Mu(),
      fragmentShader: `\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tuniform float flipEnvMap;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform samplerCube envMap;\n\n\t\t\tvoid main() {\n\n\t\t\t\tgl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );\n\n\t\t\t}\n\t\t`,
      blending: fn,
      depthTest: !1,
      depthWrite: !1
    });
  }
  function Mu() {
    return `\n\n\t\tprecision mediump float;\n\t\tprecision mediump int;\n\n\t\tattribute float faceIndex;\n\n\t\tvarying vec3 vOutputDirection;\n\n\t\t// RH coordinate system; PMREM face-indexing convention\n\t\tvec3 getDirection( vec2 uv, float face ) {\n\n\t\t\tuv = 2.0 * uv - 1.0;\n\n\t\t\tvec3 direction = vec3( uv, 1.0 );\n\n\t\t\tif ( face == 0.0 ) {\n\n\t\t\t\tdirection = direction.zyx; // ( 1, v, u ) pos x\n\n\t\t\t} else if ( face == 1.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n\t\t\t} else if ( face == 2.0 ) {\n\n\t\t\t\tdirection.x *= -1.0; // ( -u, v, 1 ) pos z\n\n\t\t\t} else if ( face == 3.0 ) {\n\n\t\t\t\tdirection = direction.zyx;\n\t\t\t\tdirection.xz *= -1.0; // ( -1, v, -u ) neg x\n\n\t\t\t} else if ( face == 4.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xy *= -1.0; // ( -u, -1, v ) neg y\n\n\t\t\t} else if ( face == 5.0 ) {\n\n\t\t\t\tdirection.z *= -1.0; // ( u, v, -1 ) neg z\n\n\t\t\t}\n\n\t\t\treturn direction;\n\n\t\t}\n\n\t\tvoid main() {\n\n\t\t\tvOutputDirection = getDirection( uv, faceIndex );\n\t\t\tgl_Position = vec4( position, 1.0 );\n\n\t\t}\n\t`;
  }
  function V0(r) {
    let t = new WeakMap, e = null;
    function n(o) {
      if (o && o.isTexture) {
        let l = o.mapping, c = l === sr || l === rr, h = l === Vn || l === ii;
        if (c || h) if (o.isRenderTargetTexture && o.needsPMREMUpdate === !0) {
          o.needsPMREMUpdate = !1;
          let u = t.get(o);
          return e === null && (e = new Sr(r)), u = c ? e.fromEquirectangular(o, u) : e.fromCubemap(o, u), 
          t.set(o, u), u.texture;
        } else {
          if (t.has(o)) return t.get(o).texture;
          {
            let u = o.image;
            if (c && u && u.height > 0 || h && u && i(u)) {
              e === null && (e = new Sr(r));
              let d = c ? e.fromEquirectangular(o) : e.fromCubemap(o);
              return t.set(o, d), o.addEventListener("dispose", s), d.texture;
            } else return null;
          }
        }
      }
      return o;
    }
    function i(o) {
      let l = 0, c = 6;
      for (let h = 0; h < c; h++) o[h] !== void 0 && l++;
      return l === c;
    }
    function s(o) {
      let l = o.target;
      l.removeEventListener("dispose", s);
      let c = t.get(l);
      c !== void 0 && (t.delete(l), c.dispose());
    }
    function a() {
      t = new WeakMap, e !== null && (e.dispose(), e = null);
    }
    return {
      get: n,
      dispose: a
    };
  }
  function k0(r) {
    let t = {};
    function e(n) {
      if (t[n] !== void 0) return t[n];
      let i;
      switch (n) {
       case "WEBGL_depth_texture":
        i = r.getExtension("WEBGL_depth_texture") || r.getExtension("MOZ_WEBGL_depth_texture") || r.getExtension("WEBKIT_WEBGL_depth_texture");
        break;

       case "EXT_texture_filter_anisotropic":
        i = r.getExtension("EXT_texture_filter_anisotropic") || r.getExtension("MOZ_EXT_texture_filter_anisotropic") || r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;

       case "WEBGL_compressed_texture_s3tc":
        i = r.getExtension("WEBGL_compressed_texture_s3tc") || r.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;

       case "WEBGL_compressed_texture_pvrtc":
        i = r.getExtension("WEBGL_compressed_texture_pvrtc") || r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;

       default:
        i = r.getExtension(n);
      }
      return t[n] = i, i;
    }
    return {
      has: function(n) {
        return e(n) !== null;
      },
      init: function(n) {
        n.isWebGL2 ? (e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance")) : (e("WEBGL_depth_texture"), 
        e("OES_texture_float"), e("OES_texture_half_float"), e("OES_texture_half_float_linear"), 
        e("OES_standard_derivatives"), e("OES_element_index_uint"), e("OES_vertex_array_object"), 
        e("ANGLE_instanced_arrays")), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), 
        e("WEBGL_multisampled_render_to_texture");
      },
      get: function(n) {
        let i = e(n);
        return i === null && console.warn("THREE.WebGLRenderer: " + n + " extension not supported."), 
        i;
      }
    };
  }
  function H0(r, t, e, n) {
    let i = {}, s = new WeakMap;
    function a(u) {
      let d = u.target;
      d.index !== null && t.remove(d.index);
      for (let m in d.attributes) t.remove(d.attributes[m]);
      for (let m in d.morphAttributes) {
        let _ = d.morphAttributes[m];
        for (let g = 0, p = _.length; g < p; g++) t.remove(_[g]);
      }
      d.removeEventListener("dispose", a), delete i[d.id];
      let f = s.get(d);
      f && (t.remove(f), s.delete(d)), n.releaseStatesOfGeometry(d), d.isInstancedBufferGeometry === !0 && delete d._maxInstanceCount, 
      e.memory.geometries--;
    }
    function o(u, d) {
      return i[d.id] === !0 || (d.addEventListener("dispose", a), i[d.id] = !0, e.memory.geometries++), 
      d;
    }
    function l(u) {
      let d = u.attributes;
      for (let m in d) t.update(d[m], r.ARRAY_BUFFER);
      let f = u.morphAttributes;
      for (let m in f) {
        let _ = f[m];
        for (let g = 0, p = _.length; g < p; g++) t.update(_[g], r.ARRAY_BUFFER);
      }
    }
    function c(u) {
      let d = [], f = u.index, m = u.attributes.position, _ = 0;
      if (f !== null) {
        let v = f.array;
        _ = f.version;
        for (let x = 0, M = v.length; x < M; x += 3) {
          let C = v[x + 0], w = v[x + 1], R = v[x + 2];
          d.push(C, w, w, R, R, C);
        }
      } else if (m !== void 0) {
        let v = m.array;
        _ = m.version;
        for (let x = 0, M = v.length / 3 - 1; x < M; x += 3) {
          let C = x + 0, w = x + 1, R = x + 2;
          d.push(C, w, w, R, R, C);
        }
      } else return;
      let g = new (op(d) ? yr : vr)(d, 1);
      g.version = _;
      let p = s.get(u);
      p && t.remove(p), s.set(u, g);
    }
    function h(u) {
      let d = s.get(u);
      if (d) {
        let f = u.index;
        f !== null && d.version < f.version && c(u);
      } else c(u);
      return s.get(u);
    }
    return {
      get: o,
      update: l,
      getWireframeAttribute: h
    };
  }
  function G0(r, t, e, n) {
    let i = n.isWebGL2, s;
    function a(f) {
      s = f;
    }
    let o, l;
    function c(f) {
      o = f.type, l = f.bytesPerElement;
    }
    function h(f, m) {
      r.drawElements(s, m, o, f * l), e.update(m, s, 1);
    }
    function u(f, m, _) {
      if (_ === 0) return;
      let g, p;
      if (i) g = r, p = "drawElementsInstanced"; else if (g = t.get("ANGLE_instanced_arrays"), 
      p = "drawElementsInstancedANGLE", g === null) {
        console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");
        return;
      }
      g[p](s, m, o, f * l, _), e.update(m, s, _);
    }
    function d(f, m, _) {
      if (_ === 0) return;
      let g = t.get("WEBGL_multi_draw");
      if (g === null) for (let p = 0; p < _; p++) this.render(f[p] / l, m[p]); else {
        g.multiDrawElementsWEBGL(s, m, 0, o, f, 0, _);
        let p = 0;
        for (let v = 0; v < _; v++) p += m[v];
        e.update(p, s, 1);
      }
    }
    this.setMode = a, this.setIndex = c, this.render = h, this.renderInstances = u, 
    this.renderMultiDraw = d;
  }
  function W0(r) {
    let t = {
      geometries: 0,
      textures: 0
    }, e = {
      frame: 0,
      calls: 0,
      triangles: 0,
      points: 0,
      lines: 0
    };
    function n(s, a, o) {
      switch (e.calls++, a) {
       case r.TRIANGLES:
        e.triangles += o * (s / 3);
        break;

       case r.LINES:
        e.lines += o * (s / 2);
        break;

       case r.LINE_STRIP:
        e.lines += o * (s - 1);
        break;

       case r.LINE_LOOP:
        e.lines += o * s;
        break;

       case r.POINTS:
        e.points += o * s;
        break;

       default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", a);
        break;
      }
    }
    function i() {
      e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
    }
    return {
      memory: t,
      render: e,
      programs: null,
      autoReset: !0,
      reset: i,
      update: n
    };
  }
  function X0(r, t) {
    return r[0] - t[0];
  }
  function q0(r, t) {
    return Math.abs(t[1]) - Math.abs(r[1]);
  }
  function Y0(r, t, e) {
    let n = {}, i = new Float32Array(8), s = new WeakMap, a = new ee, o = [];
    for (let c = 0; c < 8; c++) o[c] = [ c, 0 ];
    function l(c, h, u) {
      let d = c.morphTargetInfluences;
      if (t.isWebGL2 === !0) {
        let f = h.morphAttributes.position || h.morphAttributes.normal || h.morphAttributes.color, m = f !== void 0 ? f.length : 0, _ = s.get(h);
        if (_ === void 0 || _.count !== m) {
          let P = function() {
            V.dispose(), s.delete(h), h.removeEventListener("dispose", P);
          };
          _ !== void 0 && _.texture.dispose();
          let v = h.morphAttributes.position !== void 0, x = h.morphAttributes.normal !== void 0, M = h.morphAttributes.color !== void 0, C = h.morphAttributes.position || [], w = h.morphAttributes.normal || [], R = h.morphAttributes.color || [], L = 0;
          v === !0 && (L = 1), x === !0 && (L = 2), M === !0 && (L = 3);
          let y = h.attributes.position.count * L, b = 1;
          y > t.maxTextureSize && (b = Math.ceil(y / t.maxTextureSize), y = t.maxTextureSize);
          let D = new Float32Array(y * b * 4 * m), V = new vs(D, y, b, m);
          V.type = We, V.needsUpdate = !0;
          let Z = L * 4;
          for (let N = 0; N < m; N++) {
            let B = C[N], $ = w[N], J = R[N], W = y * b * 4 * N;
            for (let K = 0; K < B.count; K++) {
              let tt = K * Z;
              v === !0 && (a.fromBufferAttribute(B, K), D[W + tt + 0] = a.x, D[W + tt + 1] = a.y, 
              D[W + tt + 2] = a.z, D[W + tt + 3] = 0), x === !0 && (a.fromBufferAttribute($, K), 
              D[W + tt + 4] = a.x, D[W + tt + 5] = a.y, D[W + tt + 6] = a.z, D[W + tt + 7] = 0), 
              M === !0 && (a.fromBufferAttribute(J, K), D[W + tt + 8] = a.x, D[W + tt + 9] = a.y, 
              D[W + tt + 10] = a.z, D[W + tt + 11] = J.itemSize === 4 ? a.w : 1);
            }
          }
          _ = {
            count: m,
            texture: V,
            size: new X(y, b)
          }, s.set(h, _), h.addEventListener("dispose", P);
        }
        let g = 0;
        for (let v = 0; v < d.length; v++) g += d[v];
        let p = h.morphTargetsRelative ? 1 : 1 - g;
        u.getUniforms().setValue(r, "morphTargetBaseInfluence", p), u.getUniforms().setValue(r, "morphTargetInfluences", d), 
        u.getUniforms().setValue(r, "morphTargetsTexture", _.texture, e), u.getUniforms().setValue(r, "morphTargetsTextureSize", _.size);
      } else {
        let f = d === void 0 ? 0 : d.length, m = n[h.id];
        if (m === void 0 || m.length !== f) {
          m = [];
          for (let x = 0; x < f; x++) m[x] = [ x, 0 ];
          n[h.id] = m;
        }
        for (let x = 0; x < f; x++) {
          let M = m[x];
          M[0] = x, M[1] = d[x];
        }
        m.sort(q0);
        for (let x = 0; x < 8; x++) x < f && m[x][1] ? (o[x][0] = m[x][0], o[x][1] = m[x][1]) : (o[x][0] = Number.MAX_SAFE_INTEGER, 
        o[x][1] = 0);
        o.sort(X0);
        let _ = h.morphAttributes.position, g = h.morphAttributes.normal, p = 0;
        for (let x = 0; x < 8; x++) {
          let M = o[x], C = M[0], w = M[1];
          C !== Number.MAX_SAFE_INTEGER && w ? (_ && h.getAttribute("morphTarget" + x) !== _[C] && h.setAttribute("morphTarget" + x, _[C]), 
          g && h.getAttribute("morphNormal" + x) !== g[C] && h.setAttribute("morphNormal" + x, g[C]), 
          i[x] = w, p += w) : (_ && h.hasAttribute("morphTarget" + x) === !0 && h.deleteAttribute("morphTarget" + x), 
          g && h.hasAttribute("morphNormal" + x) === !0 && h.deleteAttribute("morphNormal" + x), 
          i[x] = 0);
        }
        let v = h.morphTargetsRelative ? 1 : 1 - p;
        u.getUniforms().setValue(r, "morphTargetBaseInfluence", v), u.getUniforms().setValue(r, "morphTargetInfluences", i);
      }
    }
    return {
      update: l
    };
  }
  function Z0(r, t, e, n) {
    let i = new WeakMap;
    function s(l) {
      let c = n.render.frame, h = l.geometry, u = t.get(l, h);
      if (i.get(u) !== c && (t.update(u), i.set(u, c)), l.isInstancedMesh && (l.hasEventListener("dispose", o) === !1 && l.addEventListener("dispose", o), 
      i.get(l) !== c && (e.update(l.instanceMatrix, r.ARRAY_BUFFER), l.instanceColor !== null && e.update(l.instanceColor, r.ARRAY_BUFFER), 
      i.set(l, c))), l.isSkinnedMesh) {
        let d = l.skeleton;
        i.get(d) !== c && (d.update(), i.set(d, c));
      }
      return u;
    }
    function a() {
      i = new WeakMap;
    }
    function o(l) {
      let c = l.target;
      c.removeEventListener("dispose", o), e.remove(c.instanceMatrix), c.instanceColor !== null && e.remove(c.instanceColor);
    }
    return {
      update: s,
      dispose: a
    };
  }
  var br = class extends ye {
    constructor(t, e, n, i, s, a, o, l, c, h) {
      if (h = h !== void 0 ? h : ei, h !== ei && h !== Ui) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
      n === void 0 && h === ei && (n = Ln), n === void 0 && h === Ui && (n = ti), super(null, i, s, a, o, l, h, n, c), 
      this.isDepthTexture = !0, this.image = {
        width: t,
        height: e
      }, this.magFilter = o !== void 0 ? o : me, this.minFilter = l !== void 0 ? l : me, 
      this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
    }
    copy(t) {
      return super.copy(t), this.compareFunction = t.compareFunction, this;
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return this.compareFunction !== null && (e.compareFunction = this.compareFunction), 
      e;
    }
  }, dp = new ye, fp = new br(1, 1);
  fp.compareFunction = vu;
  var pp = new vs, mp = new _r, gp = new Di, id = [], sd = [], rd = new Float32Array(16), ad = new Float32Array(9), od = new Float32Array(4);
  function Us(r, t, e) {
    let n = r[0];
    if (n <= 0 || n > 0) return r;
    let i = t * e, s = id[i];
    if (s === void 0 && (s = new Float32Array(i), id[i] = s), t !== 0) {
      n.toArray(s, 0);
      for (let a = 1, o = 0; a !== t; ++a) o += e, r[a].toArray(s, o);
    }
    return s;
  }
  function Se(r, t) {
    if (r.length !== t.length) return !1;
    for (let e = 0, n = r.length; e < n; e++) if (r[e] !== t[e]) return !1;
    return !0;
  }
  function be(r, t) {
    for (let e = 0, n = t.length; e < n; e++) r[e] = t[e];
  }
  function xl(r, t) {
    let e = sd[t];
    e === void 0 && (e = new Int32Array(t), sd[t] = e);
    for (let n = 0; n !== t; ++n) e[n] = r.allocateTextureUnit();
    return e;
  }
  function J0(r, t) {
    let e = this.cache;
    e[0] !== t && (r.uniform1f(this.addr, t), e[0] = t);
  }
  function $0(r, t) {
    let e = this.cache;
    if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (r.uniform2f(this.addr, t.x, t.y), 
    e[0] = t.x, e[1] = t.y); else {
      if (Se(e, t)) return;
      r.uniform2fv(this.addr, t), be(e, t);
    }
  }
  function K0(r, t) {
    let e = this.cache;
    if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (r.uniform3f(this.addr, t.x, t.y, t.z), 
    e[0] = t.x, e[1] = t.y, e[2] = t.z); else if (t.r !== void 0) (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (r.uniform3f(this.addr, t.r, t.g, t.b), 
    e[0] = t.r, e[1] = t.g, e[2] = t.b); else {
      if (Se(e, t)) return;
      r.uniform3fv(this.addr, t), be(e, t);
    }
  }
  function Q0(r, t) {
    let e = this.cache;
    if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (r.uniform4f(this.addr, t.x, t.y, t.z, t.w), 
    e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w); else {
      if (Se(e, t)) return;
      r.uniform4fv(this.addr, t), be(e, t);
    }
  }
  function j0(r, t) {
    let e = this.cache, n = t.elements;
    if (n === void 0) {
      if (Se(e, t)) return;
      r.uniformMatrix2fv(this.addr, !1, t), be(e, t);
    } else {
      if (Se(e, n)) return;
      od.set(n), r.uniformMatrix2fv(this.addr, !1, od), be(e, n);
    }
  }
  function tx(r, t) {
    let e = this.cache, n = t.elements;
    if (n === void 0) {
      if (Se(e, t)) return;
      r.uniformMatrix3fv(this.addr, !1, t), be(e, t);
    } else {
      if (Se(e, n)) return;
      ad.set(n), r.uniformMatrix3fv(this.addr, !1, ad), be(e, n);
    }
  }
  function ex(r, t) {
    let e = this.cache, n = t.elements;
    if (n === void 0) {
      if (Se(e, t)) return;
      r.uniformMatrix4fv(this.addr, !1, t), be(e, t);
    } else {
      if (Se(e, n)) return;
      rd.set(n), r.uniformMatrix4fv(this.addr, !1, rd), be(e, n);
    }
  }
  function nx(r, t) {
    let e = this.cache;
    e[0] !== t && (r.uniform1i(this.addr, t), e[0] = t);
  }
  function ix(r, t) {
    let e = this.cache;
    if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (r.uniform2i(this.addr, t.x, t.y), 
    e[0] = t.x, e[1] = t.y); else {
      if (Se(e, t)) return;
      r.uniform2iv(this.addr, t), be(e, t);
    }
  }
  function sx(r, t) {
    let e = this.cache;
    if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (r.uniform3i(this.addr, t.x, t.y, t.z), 
    e[0] = t.x, e[1] = t.y, e[2] = t.z); else {
      if (Se(e, t)) return;
      r.uniform3iv(this.addr, t), be(e, t);
    }
  }
  function rx(r, t) {
    let e = this.cache;
    if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (r.uniform4i(this.addr, t.x, t.y, t.z, t.w), 
    e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w); else {
      if (Se(e, t)) return;
      r.uniform4iv(this.addr, t), be(e, t);
    }
  }
  function ax(r, t) {
    let e = this.cache;
    e[0] !== t && (r.uniform1ui(this.addr, t), e[0] = t);
  }
  function ox(r, t) {
    let e = this.cache;
    if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (r.uniform2ui(this.addr, t.x, t.y), 
    e[0] = t.x, e[1] = t.y); else {
      if (Se(e, t)) return;
      r.uniform2uiv(this.addr, t), be(e, t);
    }
  }
  function lx(r, t) {
    let e = this.cache;
    if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (r.uniform3ui(this.addr, t.x, t.y, t.z), 
    e[0] = t.x, e[1] = t.y, e[2] = t.z); else {
      if (Se(e, t)) return;
      r.uniform3uiv(this.addr, t), be(e, t);
    }
  }
  function cx(r, t) {
    let e = this.cache;
    if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (r.uniform4ui(this.addr, t.x, t.y, t.z, t.w), 
    e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w); else {
      if (Se(e, t)) return;
      r.uniform4uiv(this.addr, t), be(e, t);
    }
  }
  function hx(r, t, e) {
    let n = this.cache, i = e.allocateTextureUnit();
    n[0] !== i && (r.uniform1i(this.addr, i), n[0] = i);
    let s = this.type === r.SAMPLER_2D_SHADOW ? fp : dp;
    e.setTexture2D(t || s, i);
  }
  function ux(r, t, e) {
    let n = this.cache, i = e.allocateTextureUnit();
    n[0] !== i && (r.uniform1i(this.addr, i), n[0] = i), e.setTexture3D(t || mp, i);
  }
  function dx(r, t, e) {
    let n = this.cache, i = e.allocateTextureUnit();
    n[0] !== i && (r.uniform1i(this.addr, i), n[0] = i), e.setTextureCube(t || gp, i);
  }
  function fx(r, t, e) {
    let n = this.cache, i = e.allocateTextureUnit();
    n[0] !== i && (r.uniform1i(this.addr, i), n[0] = i), e.setTexture2DArray(t || pp, i);
  }
  function px(r) {
    switch (r) {
     case 5126:
      return J0;

     case 35664:
      return $0;

     case 35665:
      return K0;

     case 35666:
      return Q0;

     case 35674:
      return j0;

     case 35675:
      return tx;

     case 35676:
      return ex;

     case 5124:
     case 35670:
      return nx;

     case 35667:
     case 35671:
      return ix;

     case 35668:
     case 35672:
      return sx;

     case 35669:
     case 35673:
      return rx;

     case 5125:
      return ax;

     case 36294:
      return ox;

     case 36295:
      return lx;

     case 36296:
      return cx;

     case 35678:
     case 36198:
     case 36298:
     case 36306:
     case 35682:
      return hx;

     case 35679:
     case 36299:
     case 36307:
      return ux;

     case 35680:
     case 36300:
     case 36308:
     case 36293:
      return dx;

     case 36289:
     case 36303:
     case 36311:
     case 36292:
      return fx;
    }
  }
  function mx(r, t) {
    r.uniform1fv(this.addr, t);
  }
  function gx(r, t) {
    let e = Us(t, this.size, 2);
    r.uniform2fv(this.addr, e);
  }
  function _x(r, t) {
    let e = Us(t, this.size, 3);
    r.uniform3fv(this.addr, e);
  }
  function xx(r, t) {
    let e = Us(t, this.size, 4);
    r.uniform4fv(this.addr, e);
  }
  function vx(r, t) {
    let e = Us(t, this.size, 4);
    r.uniformMatrix2fv(this.addr, !1, e);
  }
  function yx(r, t) {
    let e = Us(t, this.size, 9);
    r.uniformMatrix3fv(this.addr, !1, e);
  }
  function Mx(r, t) {
    let e = Us(t, this.size, 16);
    r.uniformMatrix4fv(this.addr, !1, e);
  }
  function Sx(r, t) {
    r.uniform1iv(this.addr, t);
  }
  function bx(r, t) {
    r.uniform2iv(this.addr, t);
  }
  function Ex(r, t) {
    r.uniform3iv(this.addr, t);
  }
  function Tx(r, t) {
    r.uniform4iv(this.addr, t);
  }
  function wx(r, t) {
    r.uniform1uiv(this.addr, t);
  }
  function Ax(r, t) {
    r.uniform2uiv(this.addr, t);
  }
  function Rx(r, t) {
    r.uniform3uiv(this.addr, t);
  }
  function Cx(r, t) {
    r.uniform4uiv(this.addr, t);
  }
  function Px(r, t, e) {
    let n = this.cache, i = t.length, s = xl(e, i);
    Se(n, s) || (r.uniform1iv(this.addr, s), be(n, s));
    for (let a = 0; a !== i; ++a) e.setTexture2D(t[a] || dp, s[a]);
  }
  function Lx(r, t, e) {
    let n = this.cache, i = t.length, s = xl(e, i);
    Se(n, s) || (r.uniform1iv(this.addr, s), be(n, s));
    for (let a = 0; a !== i; ++a) e.setTexture3D(t[a] || mp, s[a]);
  }
  function Ix(r, t, e) {
    let n = this.cache, i = t.length, s = xl(e, i);
    Se(n, s) || (r.uniform1iv(this.addr, s), be(n, s));
    for (let a = 0; a !== i; ++a) e.setTextureCube(t[a] || gp, s[a]);
  }
  function Ux(r, t, e) {
    let n = this.cache, i = t.length, s = xl(e, i);
    Se(n, s) || (r.uniform1iv(this.addr, s), be(n, s));
    for (let a = 0; a !== i; ++a) e.setTexture2DArray(t[a] || pp, s[a]);
  }
  function Dx(r) {
    switch (r) {
     case 5126:
      return mx;

     case 35664:
      return gx;

     case 35665:
      return _x;

     case 35666:
      return xx;

     case 35674:
      return vx;

     case 35675:
      return yx;

     case 35676:
      return Mx;

     case 5124:
     case 35670:
      return Sx;

     case 35667:
     case 35671:
      return bx;

     case 35668:
     case 35672:
      return Ex;

     case 35669:
     case 35673:
      return Tx;

     case 5125:
      return wx;

     case 36294:
      return Ax;

     case 36295:
      return Rx;

     case 36296:
      return Cx;

     case 35678:
     case 36198:
     case 36298:
     case 36306:
     case 35682:
      return Px;

     case 35679:
     case 36299:
     case 36307:
      return Lx;

     case 35680:
     case 36300:
     case 36308:
     case 36293:
      return Ix;

     case 36289:
     case 36303:
     case 36311:
     case 36292:
      return Ux;
    }
  }
  var ih = class {
    constructor(t, e, n) {
      this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = px(e.type);
    }
  }, sh = class {
    constructor(t, e, n) {
      this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, 
      this.setValue = Dx(e.type);
    }
  }, rh = class {
    constructor(t) {
      this.id = t, this.seq = [], this.map = {};
    }
    setValue(t, e, n) {
      let i = this.seq;
      for (let s = 0, a = i.length; s !== a; ++s) {
        let o = i[s];
        o.setValue(t, e[o.id], n);
      }
    }
  }, Ql = /(\w+)(\])?(\[|\.)?/g;
  function ld(r, t) {
    r.seq.push(t), r.map[t.id] = t;
  }
  function Nx(r, t, e) {
    let n = r.name, i = n.length;
    for (Ql.lastIndex = 0; ;) {
      let s = Ql.exec(n), a = Ql.lastIndex, o = s[1], l = s[2] === "]", c = s[3];
      if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === i) {
        ld(e, c === void 0 ? new ih(o, r, t) : new sh(o, r, t));
        break;
      } else {
        let u = e.map[o];
        u === void 0 && (u = new rh(o), ld(e, u)), e = u;
      }
    }
  }
  var gs = class {
    constructor(t, e) {
      this.seq = [], this.map = {};
      let n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; ++i) {
        let s = t.getActiveUniform(e, i), a = t.getUniformLocation(e, s.name);
        Nx(s, a, this);
      }
    }
    setValue(t, e, n, i) {
      let s = this.map[e];
      s !== void 0 && s.setValue(t, n, i);
    }
    setOptional(t, e, n) {
      let i = e[n];
      i !== void 0 && this.setValue(t, n, i);
    }
    static upload(t, e, n, i) {
      for (let s = 0, a = e.length; s !== a; ++s) {
        let o = e[s], l = n[o.id];
        l.needsUpdate !== !1 && o.setValue(t, l.value, i);
      }
    }
    static seqWithValue(t, e) {
      let n = [];
      for (let i = 0, s = t.length; i !== s; ++i) {
        let a = t[i];
        a.id in e && n.push(a);
      }
      return n;
    }
  };
  function cd(r, t, e) {
    let n = r.createShader(t);
    return r.shaderSource(n, e), r.compileShader(n), n;
  }
  var Fx = 37297, Ox = 0;
  function Bx(r, t) {
    let e = r.split(`\n`), n = [], i = Math.max(t - 6, 0), s = Math.min(t + 6, e.length);
    for (let a = i; a < s; a++) {
      let o = a + 1;
      n.push(`${o === t ? ">" : " "} ${o}: ${e[a]}`);
    }
    return n.join(`\n`);
  }
  function zx(r) {
    let t = $t.getPrimaries($t.workingColorSpace), e = $t.getPrimaries(r), n;
    switch (t === e ? n = "" : t === fr && e === dr ? n = "LinearDisplayP3ToLinearSRGB" : t === dr && e === fr && (n = "LinearSRGBToLinearDisplayP3"), 
    r) {
     case an:
     case Zr:
      return [ n, "LinearTransferOETF" ];

     case xe:
     case _l:
      return [ n, "sRGBTransferOETF" ];

     default:
      return console.warn("THREE.WebGLProgram: Unsupported color space:", r), [ n, "LinearTransferOETF" ];
    }
  }
  function hd(r, t, e) {
    let n = r.getShaderParameter(t, r.COMPILE_STATUS), i = r.getShaderInfoLog(t).trim();
    if (n && i === "") return "";
    let s = /ERROR: 0:(\d+)/.exec(i);
    if (s) {
      let a = parseInt(s[1]);
      return e.toUpperCase() + `\n\n` + i + `\n\n` + Bx(r.getShaderSource(t), a);
    } else return i;
  }
  function Vx(r, t) {
    let e = zx(t);
    return `vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`;
  }
  function kx(r, t) {
    let e;
    switch (t) {
     case cl:
      e = "Linear";
      break;

     case hl:
      e = "Reinhard";
      break;

     case ul:
      e = "OptimizedCineon";
      break;

     case dl:
      e = "ACESFilmic";
      break;

     case fl:
      e = "AgX";
      break;

     case Bf:
      e = "Custom";
      break;

     default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear";
    }
    return "vec3 " + r + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
  }
  function Hx(r) {
    return [ r.extensionDerivatives || r.envMapCubeUVHeight || r.bumpMap || r.normalMapTangentSpace || r.clearcoatNormalMap || r.flatShading || r.shaderID === "physical" ? "#extension GL_OES_standard_derivatives : enable" : "", (r.extensionFragDepth || r.logarithmicDepthBuffer) && r.rendererExtensionFragDepth ? "#extension GL_EXT_frag_depth : enable" : "", r.extensionDrawBuffers && r.rendererExtensionDrawBuffers ? "#extension GL_EXT_draw_buffers : require" : "", (r.extensionShaderTextureLOD || r.envMap || r.transmission) && r.rendererExtensionShaderTextureLod ? "#extension GL_EXT_shader_texture_lod : enable" : "" ].filter(fs).join(`\n`);
  }
  function Gx(r) {
    return [ r.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "" ].filter(fs).join(`\n`);
  }
  function Wx(r) {
    let t = [];
    for (let e in r) {
      let n = r[e];
      n !== !1 && t.push("#define " + e + " " + n);
    }
    return t.join(`\n`);
  }
  function Xx(r, t) {
    let e = {}, n = r.getProgramParameter(t, r.ACTIVE_ATTRIBUTES);
    for (let i = 0; i < n; i++) {
      let s = r.getActiveAttrib(t, i), a = s.name, o = 1;
      s.type === r.FLOAT_MAT2 && (o = 2), s.type === r.FLOAT_MAT3 && (o = 3), s.type === r.FLOAT_MAT4 && (o = 4), 
      e[a] = {
        type: s.type,
        location: r.getAttribLocation(t, a),
        locationSize: o
      };
    }
    return e;
  }
  function fs(r) {
    return r !== "";
  }
  function ud(r, t) {
    let e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
    return r.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
  }
  function dd(r, t) {
    return r.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
  }
  var qx = /^[ \t]*#include +<([\w\d./]+)>/gm;
  function ah(r) {
    return r.replace(qx, Zx);
  }
  var Yx = new Map([ [ "encodings_fragment", "colorspace_fragment" ], [ "encodings_pars_fragment", "colorspace_pars_fragment" ], [ "output_fragment", "opaque_fragment" ] ]);
  function Zx(r, t) {
    let e = Vt[t];
    if (e === void 0) {
      let n = Yx.get(t);
      if (n !== void 0) e = Vt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n); else throw new Error("Can not resolve #include <" + t + ">");
    }
    return ah(e);
  }
  var Jx = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
  function fd(r) {
    return r.replace(Jx, $x);
  }
  function $x(r, t, e, n) {
    let i = "";
    for (let s = parseInt(t); s < parseInt(e); s++) i += n.replace(/\[\s*i\s*\]/g, "[ " + s + " ]").replace(/UNROLLED_LOOP_INDEX/g, s);
    return i;
  }
  function pd(r) {
    let t = "precision " + r.precision + ` float;\nprecision ` + r.precision + " int;";
    return r.precision === "highp" ? t += `\n#define HIGH_PRECISION` : r.precision === "mediump" ? t += `\n#define MEDIUM_PRECISION` : r.precision === "lowp" && (t += `\n#define LOW_PRECISION`), 
    t;
  }
  function Kx(r) {
    let t = "SHADOWMAP_TYPE_BASIC";
    return r.shadowMapType === lu ? t = "SHADOWMAP_TYPE_PCF" : r.shadowMapType === df ? t = "SHADOWMAP_TYPE_PCF_SOFT" : r.shadowMapType === _n && (t = "SHADOWMAP_TYPE_VSM"), 
    t;
  }
  function Qx(r) {
    let t = "ENVMAP_TYPE_CUBE";
    if (r.envMap) switch (r.envMapMode) {
     case Vn:
     case ii:
      t = "ENVMAP_TYPE_CUBE";
      break;

     case Ls:
      t = "ENVMAP_TYPE_CUBE_UV";
      break;
    }
    return t;
  }
  function jx(r) {
    let t = "ENVMAP_MODE_REFLECTION";
    if (r.envMap) switch (r.envMapMode) {
     case ii:
      t = "ENVMAP_MODE_REFRACTION";
      break;
    }
    return t;
  }
  function tv(r) {
    let t = "ENVMAP_BLENDING_NONE";
    if (r.envMap) switch (r.combine) {
     case Yr:
      t = "ENVMAP_BLENDING_MULTIPLY";
      break;

     case Ff:
      t = "ENVMAP_BLENDING_MIX";
      break;

     case Of:
      t = "ENVMAP_BLENDING_ADD";
      break;
    }
    return t;
  }
  function ev(r) {
    let t = r.envMapCubeUVHeight;
    if (t === null) return null;
    let e = Math.log2(t) - 2, n = 1 / t;
    return {
      texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 7 * 16)),
      texelHeight: n,
      maxMip: e
    };
  }
  function nv(r, t, e, n) {
    let i = r.getContext(), s = e.defines, a = e.vertexShader, o = e.fragmentShader, l = Kx(e), c = Qx(e), h = jx(e), u = tv(e), d = ev(e), f = e.isWebGL2 ? "" : Hx(e), m = Gx(e), _ = Wx(s), g = i.createProgram(), p, v, x = e.glslVersion ? "#version " + e.glslVersion + `\n` : "";
    e.isRawShaderMaterial ? (p = [ "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, _ ].filter(fs).join(`\n`), 
    p.length > 0 && (p += `\n`), v = [ f, "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, _ ].filter(fs).join(`\n`), 
    v.length > 0 && (v += `\n`)) : (p = [ pd(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, _, e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", e.batching ? "#define USE_BATCHING" : "", e.instancing ? "#define USE_INSTANCING" : "", e.instancingColor ? "#define USE_INSTANCING_COLOR" : "", e.useFog && e.fog ? "#define USE_FOG" : "", e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.map ? "#define USE_MAP" : "", e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + h : "", e.lightMap ? "#define USE_LIGHTMAP" : "", e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "", e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "", e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", e.specularMap ? "#define USE_SPECULARMAP" : "", e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.transmission ? "#define USE_TRANSMISSION" : "", e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.mapUv ? "#define MAP_UV " + e.mapUv : "", e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "", e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "", e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "", e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "", e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "", e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "", e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "", e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "", e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "", e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "", e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "", e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "", e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "", e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "", e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "", e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "", e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "", e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "", e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "", e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "", e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "", e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "", e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "", e.vertexColors ? "#define USE_COLOR" : "", e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "", e.vertexUv3s ? "#define USE_UV3" : "", e.pointsUvs ? "#define USE_POINTS_UV" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.skinning ? "#define USE_SKINNING" : "", e.morphTargets ? "#define USE_MORPHTARGETS" : "", e.morphNormals && e.flatShading === !1 ? "#define USE_MORPHNORMALS" : "", e.morphColors && e.isWebGL2 ? "#define USE_MORPHCOLORS" : "", e.morphTargetsCount > 0 && e.isWebGL2 ? "#define MORPHTARGETS_TEXTURE" : "", e.morphTargetsCount > 0 && e.isWebGL2 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "", e.morphTargetsCount > 0 && e.isWebGL2 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "", e.doubleSided ? "#define DOUBLE_SIDED" : "", e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + l : "", e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.useLegacyLights ? "#define LEGACY_LIGHTS" : "", e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", e.logarithmicDepthBuffer && e.rendererExtensionFragDepth ? "#define USE_LOGDEPTHBUF_EXT" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "\tattribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "\tattribute vec3 instanceColor;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "\tattribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "\tattribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "\tattribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "\tattribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "\tattribute vec4 color;", "#elif defined( USE_COLOR )", "\tattribute vec3 color;", "#endif", "#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )", "\tattribute vec3 morphTarget0;", "\tattribute vec3 morphTarget1;", "\tattribute vec3 morphTarget2;", "\tattribute vec3 morphTarget3;", "\t#ifdef USE_MORPHNORMALS", "\t\tattribute vec3 morphNormal0;", "\t\tattribute vec3 morphNormal1;", "\t\tattribute vec3 morphNormal2;", "\t\tattribute vec3 morphNormal3;", "\t#else", "\t\tattribute vec3 morphTarget4;", "\t\tattribute vec3 morphTarget5;", "\t\tattribute vec3 morphTarget6;", "\t\tattribute vec3 morphTarget7;", "\t#endif", "#endif", "#ifdef USE_SKINNING", "\tattribute vec4 skinIndex;", "\tattribute vec4 skinWeight;", "#endif", `\n` ].filter(fs).join(`\n`), 
    v = [ f, pd(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, _, e.useFog && e.fog ? "#define USE_FOG" : "", e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.map ? "#define USE_MAP" : "", e.matcap ? "#define USE_MATCAP" : "", e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + c : "", e.envMap ? "#define " + h : "", e.envMap ? "#define " + u : "", d ? "#define CUBEUV_TEXEL_WIDTH " + d.texelWidth : "", d ? "#define CUBEUV_TEXEL_HEIGHT " + d.texelHeight : "", d ? "#define CUBEUV_MAX_MIP " + d.maxMip + ".0" : "", e.lightMap ? "#define USE_LIGHTMAP" : "", e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "", e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "", e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", e.clearcoat ? "#define USE_CLEARCOAT" : "", e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", e.iridescence ? "#define USE_IRIDESCENCE" : "", e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", e.specularMap ? "#define USE_SPECULARMAP" : "", e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "", e.alphaTest ? "#define USE_ALPHATEST" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.sheen ? "#define USE_SHEEN" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.transmission ? "#define USE_TRANSMISSION" : "", e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "", e.vertexColors || e.instancingColor ? "#define USE_COLOR" : "", e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "", e.vertexUv3s ? "#define USE_UV3" : "", e.pointsUvs ? "#define USE_POINTS_UV" : "", e.gradientMap ? "#define USE_GRADIENTMAP" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.doubleSided ? "#define DOUBLE_SIDED" : "", e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + l : "", e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.useLegacyLights ? "#define LEGACY_LIGHTS" : "", e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", e.logarithmicDepthBuffer && e.rendererExtensionFragDepth ? "#define USE_LOGDEPTHBUF_EXT" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", e.toneMapping !== Nn ? "#define TONE_MAPPING" : "", e.toneMapping !== Nn ? Vt.tonemapping_pars_fragment : "", e.toneMapping !== Nn ? kx("toneMapping", e.toneMapping) : "", e.dithering ? "#define DITHERING" : "", e.opaque ? "#define OPAQUE" : "", Vt.colorspace_pars_fragment, Vx("linearToOutputTexel", e.outputColorSpace), e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "", `\n` ].filter(fs).join(`\n`)), 
    a = ah(a), a = ud(a, e), a = dd(a, e), o = ah(o), o = ud(o, e), o = dd(o, e), a = fd(a), 
    o = fd(o), e.isWebGL2 && e.isRawShaderMaterial !== !0 && (x = `#version 300 es\n`, 
    p = [ m, "precision mediump sampler2DArray;", "#define attribute in", "#define varying out", "#define texture2D texture" ].join(`\n`) + `\n` + p, 
    v = [ "precision mediump sampler2DArray;", "#define varying in", e.glslVersion === Xc ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", e.glslVersion === Xc ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad" ].join(`\n`) + `\n` + v);
    let M = x + p + a, C = x + v + o, w = cd(i, i.VERTEX_SHADER, M), R = cd(i, i.FRAGMENT_SHADER, C);
    i.attachShader(g, w), i.attachShader(g, R), e.index0AttributeName !== void 0 ? i.bindAttribLocation(g, 0, e.index0AttributeName) : e.morphTargets === !0 && i.bindAttribLocation(g, 0, "position"), 
    i.linkProgram(g);
    function L(V) {
      if (r.debug.checkShaderErrors) {
        let Z = i.getProgramInfoLog(g).trim(), P = i.getShaderInfoLog(w).trim(), N = i.getShaderInfoLog(R).trim(), B = !0, $ = !0;
        if (i.getProgramParameter(g, i.LINK_STATUS) === !1) if (B = !1, typeof r.debug.onShaderError == "function") r.debug.onShaderError(i, g, w, R); else {
          let J = hd(i, w, "vertex"), W = hd(i, R, "fragment");
          console.error("THREE.WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(g, i.VALIDATE_STATUS) + `\n\nProgram Info Log: ` + Z + `\n` + J + `\n` + W);
        } else Z !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", Z) : (P === "" || N === "") && ($ = !1);
        $ && (V.diagnostics = {
          runnable: B,
          programLog: Z,
          vertexShader: {
            log: P,
            prefix: p
          },
          fragmentShader: {
            log: N,
            prefix: v
          }
        });
      }
      i.deleteShader(w), i.deleteShader(R), y = new gs(i, g), b = Xx(i, g);
    }
    let y;
    this.getUniforms = function() {
      return y === void 0 && L(this), y;
    };
    let b;
    this.getAttributes = function() {
      return b === void 0 && L(this), b;
    };
    let D = e.rendererExtensionParallelShaderCompile === !1;
    return this.isReady = function() {
      return D === !1 && (D = i.getProgramParameter(g, Fx)), D;
    }, this.destroy = function() {
      n.releaseStatesOfProgram(this), i.deleteProgram(g), this.program = void 0;
    }, this.type = e.shaderType, this.name = e.shaderName, this.id = Ox++, this.cacheKey = t, 
    this.usedTimes = 1, this.program = g, this.vertexShader = w, this.fragmentShader = R, 
    this;
  }
  var iv = 0, oh = class {
    constructor() {
      this.shaderCache = new Map, this.materialCache = new Map;
    }
    update(t) {
      let e = t.vertexShader, n = t.fragmentShader, i = this._getShaderStage(e), s = this._getShaderStage(n), a = this._getShaderCacheForMaterial(t);
      return a.has(i) === !1 && (a.add(i), i.usedTimes++), a.has(s) === !1 && (a.add(s), 
      s.usedTimes++), this;
    }
    remove(t) {
      let e = this.materialCache.get(t);
      for (let n of e) n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
      return this.materialCache.delete(t), this;
    }
    getVertexShaderID(t) {
      return this._getShaderStage(t.vertexShader).id;
    }
    getFragmentShaderID(t) {
      return this._getShaderStage(t.fragmentShader).id;
    }
    dispose() {
      this.shaderCache.clear(), this.materialCache.clear();
    }
    _getShaderCacheForMaterial(t) {
      let e = this.materialCache, n = e.get(t);
      return n === void 0 && (n = new Set, e.set(t, n)), n;
    }
    _getShaderStage(t) {
      let e = this.shaderCache, n = e.get(t);
      return n === void 0 && (n = new lh(t), e.set(t, n)), n;
    }
  }, lh = class {
    constructor(t) {
      this.id = iv++, this.code = t, this.usedTimes = 0;
    }
  };
  function sv(r, t, e, n, i, s, a) {
    let o = new ys, l = new oh, c = [], h = i.isWebGL2, u = i.logarithmicDepthBuffer, d = i.vertexTextures, f = i.precision, m = {
      MeshDepthMaterial: "depth",
      MeshDistanceMaterial: "distanceRGBA",
      MeshNormalMaterial: "normal",
      MeshBasicMaterial: "basic",
      MeshLambertMaterial: "lambert",
      MeshPhongMaterial: "phong",
      MeshToonMaterial: "toon",
      MeshStandardMaterial: "physical",
      MeshPhysicalMaterial: "physical",
      MeshMatcapMaterial: "matcap",
      LineBasicMaterial: "basic",
      LineDashedMaterial: "dashed",
      PointsMaterial: "points",
      ShadowMaterial: "shadow",
      SpriteMaterial: "sprite"
    };
    function _(y) {
      return y === 0 ? "uv" : `uv${y}`;
    }
    function g(y, b, D, V, Z) {
      let P = V.fog, N = Z.geometry, B = y.isMeshStandardMaterial ? V.environment : null, $ = (y.isMeshStandardMaterial ? e : t).get(y.envMap || B), J = $ && $.mapping === Ls ? $.image.height : null, W = m[y.type];
      y.precision !== null && (f = i.getMaxPrecision(y.precision), f !== y.precision && console.warn("THREE.WebGLProgram.getParameters:", y.precision, "not supported, using", f, "instead."));
      let K = N.morphAttributes.position || N.morphAttributes.normal || N.morphAttributes.color, tt = K !== void 0 ? K.length : 0, rt = 0;
      N.morphAttributes.position !== void 0 && (rt = 1), N.morphAttributes.normal !== void 0 && (rt = 2), 
      N.morphAttributes.color !== void 0 && (rt = 3);
      let H, Q, ft, Mt;
      if (W) {
        let Ve = un[W];
        H = Ve.vertexShader, Q = Ve.fragmentShader;
      } else H = y.vertexShader, Q = y.fragmentShader, l.update(y), ft = l.getVertexShaderID(y), 
      Mt = l.getFragmentShaderID(y);
      let _t = r.getRenderTarget(), Ct = Z.isInstancedMesh === !0, Nt = Z.isBatchedMesh === !0, St = !!y.map, Ut = !!y.matcap, I = !!$, at = !!y.aoMap, Y = !!y.lightMap, st = !!y.bumpMap, q = !!y.normalMap, Et = !!y.displacementMap, pt = !!y.emissiveMap, E = !!y.metalnessMap, S = !!y.roughnessMap, O = y.anisotropy > 0, it = y.clearcoat > 0, et = y.iridescence > 0, j = y.sheen > 0, yt = y.transmission > 0, ht = O && !!y.anisotropyMap, xt = it && !!y.clearcoatMap, wt = it && !!y.clearcoatNormalMap, Bt = it && !!y.clearcoatRoughnessMap, nt = et && !!y.iridescenceMap, Jt = et && !!y.iridescenceThicknessMap, Yt = j && !!y.sheenColorMap, Dt = j && !!y.sheenRoughnessMap, Tt = !!y.specularMap, vt = !!y.specularColorMap, Ht = !!y.specularIntensityMap, jt = yt && !!y.transmissionMap, ce = yt && !!y.thicknessMap, Xt = !!y.gradientMap, lt = !!y.alphaMap, U = y.alphaTest > 0, ut = !!y.alphaHash, dt = !!y.extensions, Pt = !!N.attributes.uv1, At = !!N.attributes.uv2, ie = !!N.attributes.uv3, se = Nn;
      return y.toneMapped && (_t === null || _t.isXRRenderTarget === !0) && (se = r.toneMapping), 
      {
        isWebGL2: h,
        shaderID: W,
        shaderType: y.type,
        shaderName: y.name,
        vertexShader: H,
        fragmentShader: Q,
        defines: y.defines,
        customVertexShaderID: ft,
        customFragmentShaderID: Mt,
        isRawShaderMaterial: y.isRawShaderMaterial === !0,
        glslVersion: y.glslVersion,
        precision: f,
        batching: Nt,
        instancing: Ct,
        instancingColor: Ct && Z.instanceColor !== null,
        supportsVertexTextures: d,
        outputColorSpace: _t === null ? r.outputColorSpace : _t.isXRRenderTarget === !0 ? _t.texture.colorSpace : an,
        map: St,
        matcap: Ut,
        envMap: I,
        envMapMode: I && $.mapping,
        envMapCubeUVHeight: J,
        aoMap: at,
        lightMap: Y,
        bumpMap: st,
        normalMap: q,
        displacementMap: d && Et,
        emissiveMap: pt,
        normalMapObjectSpace: q && y.normalMapType === jf,
        normalMapTangentSpace: q && y.normalMapType === ui,
        metalnessMap: E,
        roughnessMap: S,
        anisotropy: O,
        anisotropyMap: ht,
        clearcoat: it,
        clearcoatMap: xt,
        clearcoatNormalMap: wt,
        clearcoatRoughnessMap: Bt,
        iridescence: et,
        iridescenceMap: nt,
        iridescenceThicknessMap: Jt,
        sheen: j,
        sheenColorMap: Yt,
        sheenRoughnessMap: Dt,
        specularMap: Tt,
        specularColorMap: vt,
        specularIntensityMap: Ht,
        transmission: yt,
        transmissionMap: jt,
        thicknessMap: ce,
        gradientMap: Xt,
        opaque: y.transparent === !1 && y.blending === Li,
        alphaMap: lt,
        alphaTest: U,
        alphaHash: ut,
        combine: y.combine,
        mapUv: St && _(y.map.channel),
        aoMapUv: at && _(y.aoMap.channel),
        lightMapUv: Y && _(y.lightMap.channel),
        bumpMapUv: st && _(y.bumpMap.channel),
        normalMapUv: q && _(y.normalMap.channel),
        displacementMapUv: Et && _(y.displacementMap.channel),
        emissiveMapUv: pt && _(y.emissiveMap.channel),
        metalnessMapUv: E && _(y.metalnessMap.channel),
        roughnessMapUv: S && _(y.roughnessMap.channel),
        anisotropyMapUv: ht && _(y.anisotropyMap.channel),
        clearcoatMapUv: xt && _(y.clearcoatMap.channel),
        clearcoatNormalMapUv: wt && _(y.clearcoatNormalMap.channel),
        clearcoatRoughnessMapUv: Bt && _(y.clearcoatRoughnessMap.channel),
        iridescenceMapUv: nt && _(y.iridescenceMap.channel),
        iridescenceThicknessMapUv: Jt && _(y.iridescenceThicknessMap.channel),
        sheenColorMapUv: Yt && _(y.sheenColorMap.channel),
        sheenRoughnessMapUv: Dt && _(y.sheenRoughnessMap.channel),
        specularMapUv: Tt && _(y.specularMap.channel),
        specularColorMapUv: vt && _(y.specularColorMap.channel),
        specularIntensityMapUv: Ht && _(y.specularIntensityMap.channel),
        transmissionMapUv: jt && _(y.transmissionMap.channel),
        thicknessMapUv: ce && _(y.thicknessMap.channel),
        alphaMapUv: lt && _(y.alphaMap.channel),
        vertexTangents: !!N.attributes.tangent && (q || O),
        vertexColors: y.vertexColors,
        vertexAlphas: y.vertexColors === !0 && !!N.attributes.color && N.attributes.color.itemSize === 4,
        vertexUv1s: Pt,
        vertexUv2s: At,
        vertexUv3s: ie,
        pointsUvs: Z.isPoints === !0 && !!N.attributes.uv && (St || lt),
        fog: !!P,
        useFog: y.fog === !0,
        fogExp2: P && P.isFogExp2,
        flatShading: y.flatShading === !0,
        sizeAttenuation: y.sizeAttenuation === !0,
        logarithmicDepthBuffer: u,
        skinning: Z.isSkinnedMesh === !0,
        morphTargets: N.morphAttributes.position !== void 0,
        morphNormals: N.morphAttributes.normal !== void 0,
        morphColors: N.morphAttributes.color !== void 0,
        morphTargetsCount: tt,
        morphTextureStride: rt,
        numDirLights: b.directional.length,
        numPointLights: b.point.length,
        numSpotLights: b.spot.length,
        numSpotLightMaps: b.spotLightMap.length,
        numRectAreaLights: b.rectArea.length,
        numHemiLights: b.hemi.length,
        numDirLightShadows: b.directionalShadowMap.length,
        numPointLightShadows: b.pointShadowMap.length,
        numSpotLightShadows: b.spotShadowMap.length,
        numSpotLightShadowsWithMaps: b.numSpotLightShadowsWithMaps,
        numLightProbes: b.numLightProbes,
        numClippingPlanes: a.numPlanes,
        numClipIntersection: a.numIntersection,
        dithering: y.dithering,
        shadowMapEnabled: r.shadowMap.enabled && D.length > 0,
        shadowMapType: r.shadowMap.type,
        toneMapping: se,
        useLegacyLights: r._useLegacyLights,
        decodeVideoTexture: St && y.map.isVideoTexture === !0 && $t.getTransfer(y.map.colorSpace) === ne,
        premultipliedAlpha: y.premultipliedAlpha,
        doubleSided: y.side === vn,
        flipSided: y.side === Ce,
        useDepthPacking: y.depthPacking >= 0,
        depthPacking: y.depthPacking || 0,
        index0AttributeName: y.index0AttributeName,
        extensionDerivatives: dt && y.extensions.derivatives === !0,
        extensionFragDepth: dt && y.extensions.fragDepth === !0,
        extensionDrawBuffers: dt && y.extensions.drawBuffers === !0,
        extensionShaderTextureLOD: dt && y.extensions.shaderTextureLOD === !0,
        extensionClipCullDistance: dt && y.extensions.clipCullDistance && n.has("WEBGL_clip_cull_distance"),
        rendererExtensionFragDepth: h || n.has("EXT_frag_depth"),
        rendererExtensionDrawBuffers: h || n.has("WEBGL_draw_buffers"),
        rendererExtensionShaderTextureLod: h || n.has("EXT_shader_texture_lod"),
        rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
        customProgramCacheKey: y.customProgramCacheKey()
      };
    }
    function p(y) {
      let b = [];
      if (y.shaderID ? b.push(y.shaderID) : (b.push(y.customVertexShaderID), b.push(y.customFragmentShaderID)), 
      y.defines !== void 0) for (let D in y.defines) b.push(D), b.push(y.defines[D]);
      return y.isRawShaderMaterial === !1 && (v(b, y), x(b, y), b.push(r.outputColorSpace)), 
      b.push(y.customProgramCacheKey), b.join();
    }
    function v(y, b) {
      y.push(b.precision), y.push(b.outputColorSpace), y.push(b.envMapMode), y.push(b.envMapCubeUVHeight), 
      y.push(b.mapUv), y.push(b.alphaMapUv), y.push(b.lightMapUv), y.push(b.aoMapUv), 
      y.push(b.bumpMapUv), y.push(b.normalMapUv), y.push(b.displacementMapUv), y.push(b.emissiveMapUv), 
      y.push(b.metalnessMapUv), y.push(b.roughnessMapUv), y.push(b.anisotropyMapUv), y.push(b.clearcoatMapUv), 
      y.push(b.clearcoatNormalMapUv), y.push(b.clearcoatRoughnessMapUv), y.push(b.iridescenceMapUv), 
      y.push(b.iridescenceThicknessMapUv), y.push(b.sheenColorMapUv), y.push(b.sheenRoughnessMapUv), 
      y.push(b.specularMapUv), y.push(b.specularColorMapUv), y.push(b.specularIntensityMapUv), 
      y.push(b.transmissionMapUv), y.push(b.thicknessMapUv), y.push(b.combine), y.push(b.fogExp2), 
      y.push(b.sizeAttenuation), y.push(b.morphTargetsCount), y.push(b.morphAttributeCount), 
      y.push(b.numDirLights), y.push(b.numPointLights), y.push(b.numSpotLights), y.push(b.numSpotLightMaps), 
      y.push(b.numHemiLights), y.push(b.numRectAreaLights), y.push(b.numDirLightShadows), 
      y.push(b.numPointLightShadows), y.push(b.numSpotLightShadows), y.push(b.numSpotLightShadowsWithMaps), 
      y.push(b.numLightProbes), y.push(b.shadowMapType), y.push(b.toneMapping), y.push(b.numClippingPlanes), 
      y.push(b.numClipIntersection), y.push(b.depthPacking);
    }
    function x(y, b) {
      o.disableAll(), b.isWebGL2 && o.enable(0), b.supportsVertexTextures && o.enable(1), 
      b.instancing && o.enable(2), b.instancingColor && o.enable(3), b.matcap && o.enable(4), 
      b.envMap && o.enable(5), b.normalMapObjectSpace && o.enable(6), b.normalMapTangentSpace && o.enable(7), 
      b.clearcoat && o.enable(8), b.iridescence && o.enable(9), b.alphaTest && o.enable(10), 
      b.vertexColors && o.enable(11), b.vertexAlphas && o.enable(12), b.vertexUv1s && o.enable(13), 
      b.vertexUv2s && o.enable(14), b.vertexUv3s && o.enable(15), b.vertexTangents && o.enable(16), 
      b.anisotropy && o.enable(17), b.alphaHash && o.enable(18), b.batching && o.enable(19), 
      y.push(o.mask), o.disableAll(), b.fog && o.enable(0), b.useFog && o.enable(1), b.flatShading && o.enable(2), 
      b.logarithmicDepthBuffer && o.enable(3), b.skinning && o.enable(4), b.morphTargets && o.enable(5), 
      b.morphNormals && o.enable(6), b.morphColors && o.enable(7), b.premultipliedAlpha && o.enable(8), 
      b.shadowMapEnabled && o.enable(9), b.useLegacyLights && o.enable(10), b.doubleSided && o.enable(11), 
      b.flipSided && o.enable(12), b.useDepthPacking && o.enable(13), b.dithering && o.enable(14), 
      b.transmission && o.enable(15), b.sheen && o.enable(16), b.opaque && o.enable(17), 
      b.pointsUvs && o.enable(18), b.decodeVideoTexture && o.enable(19), y.push(o.mask);
    }
    function M(y) {
      let b = m[y.type], D;
      if (b) {
        let V = un[b];
        D = Wn.clone(V.uniforms);
      } else D = y.uniforms;
      return D;
    }
    function C(y, b) {
      let D;
      for (let V = 0, Z = c.length; V < Z; V++) {
        let P = c[V];
        if (P.cacheKey === b) {
          D = P, ++D.usedTimes;
          break;
        }
      }
      return D === void 0 && (D = new nv(r, b, y, s), c.push(D)), D;
    }
    function w(y) {
      if (--y.usedTimes === 0) {
        let b = c.indexOf(y);
        c[b] = c[c.length - 1], c.pop(), y.destroy();
      }
    }
    function R(y) {
      l.remove(y);
    }
    function L() {
      l.dispose();
    }
    return {
      getParameters: g,
      getProgramCacheKey: p,
      getUniforms: M,
      acquireProgram: C,
      releaseProgram: w,
      releaseShaderCache: R,
      programs: c,
      dispose: L
    };
  }
  function rv() {
    let r = new WeakMap;
    function t(s) {
      let a = r.get(s);
      return a === void 0 && (a = {}, r.set(s, a)), a;
    }
    function e(s) {
      r.delete(s);
    }
    function n(s, a, o) {
      r.get(s)[a] = o;
    }
    function i() {
      r = new WeakMap;
    }
    return {
      get: t,
      remove: e,
      update: n,
      dispose: i
    };
  }
  function av(r, t) {
    return r.groupOrder !== t.groupOrder ? r.groupOrder - t.groupOrder : r.renderOrder !== t.renderOrder ? r.renderOrder - t.renderOrder : r.material.id !== t.material.id ? r.material.id - t.material.id : r.z !== t.z ? r.z - t.z : r.id - t.id;
  }
  function md(r, t) {
    return r.groupOrder !== t.groupOrder ? r.groupOrder - t.groupOrder : r.renderOrder !== t.renderOrder ? r.renderOrder - t.renderOrder : r.z !== t.z ? t.z - r.z : r.id - t.id;
  }
  function gd() {
    let r = [], t = 0, e = [], n = [], i = [];
    function s() {
      t = 0, e.length = 0, n.length = 0, i.length = 0;
    }
    function a(u, d, f, m, _, g) {
      let p = r[t];
      return p === void 0 ? (p = {
        id: u.id,
        object: u,
        geometry: d,
        material: f,
        groupOrder: m,
        renderOrder: u.renderOrder,
        z: _,
        group: g
      }, r[t] = p) : (p.id = u.id, p.object = u, p.geometry = d, p.material = f, p.groupOrder = m, 
      p.renderOrder = u.renderOrder, p.z = _, p.group = g), t++, p;
    }
    function o(u, d, f, m, _, g) {
      let p = a(u, d, f, m, _, g);
      f.transmission > 0 ? n.push(p) : f.transparent === !0 ? i.push(p) : e.push(p);
    }
    function l(u, d, f, m, _, g) {
      let p = a(u, d, f, m, _, g);
      f.transmission > 0 ? n.unshift(p) : f.transparent === !0 ? i.unshift(p) : e.unshift(p);
    }
    function c(u, d) {
      e.length > 1 && e.sort(u || av), n.length > 1 && n.sort(d || md), i.length > 1 && i.sort(d || md);
    }
    function h() {
      for (let u = t, d = r.length; u < d; u++) {
        let f = r[u];
        if (f.id === null) break;
        f.id = null, f.object = null, f.geometry = null, f.material = null, f.group = null;
      }
    }
    return {
      opaque: e,
      transmissive: n,
      transparent: i,
      init: s,
      push: o,
      unshift: l,
      finish: h,
      sort: c
    };
  }
  function ov() {
    let r = new WeakMap;
    function t(n, i) {
      let s = r.get(n), a;
      return s === void 0 ? (a = new gd, r.set(n, [ a ])) : i >= s.length ? (a = new gd, 
      s.push(a)) : a = s[i], a;
    }
    function e() {
      r = new WeakMap;
    }
    return {
      get: t,
      dispose: e
    };
  }
  function lv() {
    let r = {};
    return {
      get: function(t) {
        if (r[t.id] !== void 0) return r[t.id];
        let e;
        switch (t.type) {
         case "DirectionalLight":
          e = {
            direction: new A,
            color: new ct
          };
          break;

         case "SpotLight":
          e = {
            position: new A,
            direction: new A,
            color: new ct,
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;

         case "PointLight":
          e = {
            position: new A,
            color: new ct,
            distance: 0,
            decay: 0
          };
          break;

         case "HemisphereLight":
          e = {
            direction: new A,
            skyColor: new ct,
            groundColor: new ct
          };
          break;

         case "RectAreaLight":
          e = {
            color: new ct,
            position: new A,
            halfWidth: new A,
            halfHeight: new A
          };
          break;
        }
        return r[t.id] = e, e;
      }
    };
  }
  function cv() {
    let r = {};
    return {
      get: function(t) {
        if (r[t.id] !== void 0) return r[t.id];
        let e;
        switch (t.type) {
         case "DirectionalLight":
          e = {
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new X
          };
          break;

         case "SpotLight":
          e = {
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new X
          };
          break;

         case "PointLight":
          e = {
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new X,
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
        }
        return r[t.id] = e, e;
      }
    };
  }
  var hv = 0;
  function uv(r, t) {
    return (t.castShadow ? 2 : 0) - (r.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (r.map ? 1 : 0);
  }
  function dv(r, t) {
    let e = new lv, n = cv(), i = {
      version: 0,
      hash: {
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1,
        numSpotMaps: -1,
        numLightProbes: -1
      },
      ambient: [ 0, 0, 0 ],
      probe: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotLightMap: [],
      spotShadow: [],
      spotShadowMap: [],
      spotLightMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: [],
      numSpotLightShadowsWithMaps: 0,
      numLightProbes: 0
    };
    for (let h = 0; h < 9; h++) i.probe.push(new A);
    let s = new A, a = new Lt, o = new Lt;
    function l(h, u) {
      let d = 0, f = 0, m = 0;
      for (let V = 0; V < 9; V++) i.probe[V].set(0, 0, 0);
      let _ = 0, g = 0, p = 0, v = 0, x = 0, M = 0, C = 0, w = 0, R = 0, L = 0, y = 0;
      h.sort(uv);
      let b = u === !0 ? Math.PI : 1;
      for (let V = 0, Z = h.length; V < Z; V++) {
        let P = h[V], N = P.color, B = P.intensity, $ = P.distance, J = P.shadow && P.shadow.map ? P.shadow.map.texture : null;
        if (P.isAmbientLight) d += N.r * B * b, f += N.g * B * b, m += N.b * B * b; else if (P.isLightProbe) {
          for (let W = 0; W < 9; W++) i.probe[W].addScaledVector(P.sh.coefficients[W], B);
          y++;
        } else if (P.isDirectionalLight) {
          let W = e.get(P);
          if (W.color.copy(P.color).multiplyScalar(P.intensity * b), P.castShadow) {
            let K = P.shadow, tt = n.get(P);
            tt.shadowBias = K.bias, tt.shadowNormalBias = K.normalBias, tt.shadowRadius = K.radius, 
            tt.shadowMapSize = K.mapSize, i.directionalShadow[_] = tt, i.directionalShadowMap[_] = J, 
            i.directionalShadowMatrix[_] = P.shadow.matrix, M++;
          }
          i.directional[_] = W, _++;
        } else if (P.isSpotLight) {
          let W = e.get(P);
          W.position.setFromMatrixPosition(P.matrixWorld), W.color.copy(N).multiplyScalar(B * b), 
          W.distance = $, W.coneCos = Math.cos(P.angle), W.penumbraCos = Math.cos(P.angle * (1 - P.penumbra)), 
          W.decay = P.decay, i.spot[p] = W;
          let K = P.shadow;
          if (P.map && (i.spotLightMap[R] = P.map, R++, K.updateMatrices(P), P.castShadow && L++), 
          i.spotLightMatrix[p] = K.matrix, P.castShadow) {
            let tt = n.get(P);
            tt.shadowBias = K.bias, tt.shadowNormalBias = K.normalBias, tt.shadowRadius = K.radius, 
            tt.shadowMapSize = K.mapSize, i.spotShadow[p] = tt, i.spotShadowMap[p] = J, w++;
          }
          p++;
        } else if (P.isRectAreaLight) {
          let W = e.get(P);
          W.color.copy(N).multiplyScalar(B), W.halfWidth.set(P.width * .5, 0, 0), W.halfHeight.set(0, P.height * .5, 0), 
          i.rectArea[v] = W, v++;
        } else if (P.isPointLight) {
          let W = e.get(P);
          if (W.color.copy(P.color).multiplyScalar(P.intensity * b), W.distance = P.distance, 
          W.decay = P.decay, P.castShadow) {
            let K = P.shadow, tt = n.get(P);
            tt.shadowBias = K.bias, tt.shadowNormalBias = K.normalBias, tt.shadowRadius = K.radius, 
            tt.shadowMapSize = K.mapSize, tt.shadowCameraNear = K.camera.near, tt.shadowCameraFar = K.camera.far, 
            i.pointShadow[g] = tt, i.pointShadowMap[g] = J, i.pointShadowMatrix[g] = P.shadow.matrix, 
            C++;
          }
          i.point[g] = W, g++;
        } else if (P.isHemisphereLight) {
          let W = e.get(P);
          W.skyColor.copy(P.color).multiplyScalar(B * b), W.groundColor.copy(P.groundColor).multiplyScalar(B * b), 
          i.hemi[x] = W, x++;
        }
      }
      v > 0 && (t.isWebGL2 ? r.has("OES_texture_float_linear") === !0 ? (i.rectAreaLTC1 = ot.LTC_FLOAT_1, 
      i.rectAreaLTC2 = ot.LTC_FLOAT_2) : (i.rectAreaLTC1 = ot.LTC_HALF_1, i.rectAreaLTC2 = ot.LTC_HALF_2) : r.has("OES_texture_float_linear") === !0 ? (i.rectAreaLTC1 = ot.LTC_FLOAT_1, 
      i.rectAreaLTC2 = ot.LTC_FLOAT_2) : r.has("OES_texture_half_float_linear") === !0 ? (i.rectAreaLTC1 = ot.LTC_HALF_1, 
      i.rectAreaLTC2 = ot.LTC_HALF_2) : console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")), 
      i.ambient[0] = d, i.ambient[1] = f, i.ambient[2] = m;
      let D = i.hash;
      (D.directionalLength !== _ || D.pointLength !== g || D.spotLength !== p || D.rectAreaLength !== v || D.hemiLength !== x || D.numDirectionalShadows !== M || D.numPointShadows !== C || D.numSpotShadows !== w || D.numSpotMaps !== R || D.numLightProbes !== y) && (i.directional.length = _, 
      i.spot.length = p, i.rectArea.length = v, i.point.length = g, i.hemi.length = x, 
      i.directionalShadow.length = M, i.directionalShadowMap.length = M, i.pointShadow.length = C, 
      i.pointShadowMap.length = C, i.spotShadow.length = w, i.spotShadowMap.length = w, 
      i.directionalShadowMatrix.length = M, i.pointShadowMatrix.length = C, i.spotLightMatrix.length = w + R - L, 
      i.spotLightMap.length = R, i.numSpotLightShadowsWithMaps = L, i.numLightProbes = y, 
      D.directionalLength = _, D.pointLength = g, D.spotLength = p, D.rectAreaLength = v, 
      D.hemiLength = x, D.numDirectionalShadows = M, D.numPointShadows = C, D.numSpotShadows = w, 
      D.numSpotMaps = R, D.numLightProbes = y, i.version = hv++);
    }
    function c(h, u) {
      let d = 0, f = 0, m = 0, _ = 0, g = 0, p = u.matrixWorldInverse;
      for (let v = 0, x = h.length; v < x; v++) {
        let M = h[v];
        if (M.isDirectionalLight) {
          let C = i.directional[d];
          C.direction.setFromMatrixPosition(M.matrixWorld), s.setFromMatrixPosition(M.target.matrixWorld), 
          C.direction.sub(s), C.direction.transformDirection(p), d++;
        } else if (M.isSpotLight) {
          let C = i.spot[m];
          C.position.setFromMatrixPosition(M.matrixWorld), C.position.applyMatrix4(p), C.direction.setFromMatrixPosition(M.matrixWorld), 
          s.setFromMatrixPosition(M.target.matrixWorld), C.direction.sub(s), C.direction.transformDirection(p), 
          m++;
        } else if (M.isRectAreaLight) {
          let C = i.rectArea[_];
          C.position.setFromMatrixPosition(M.matrixWorld), C.position.applyMatrix4(p), o.identity(), 
          a.copy(M.matrixWorld), a.premultiply(p), o.extractRotation(a), C.halfWidth.set(M.width * .5, 0, 0), 
          C.halfHeight.set(0, M.height * .5, 0), C.halfWidth.applyMatrix4(o), C.halfHeight.applyMatrix4(o), 
          _++;
        } else if (M.isPointLight) {
          let C = i.point[f];
          C.position.setFromMatrixPosition(M.matrixWorld), C.position.applyMatrix4(p), f++;
        } else if (M.isHemisphereLight) {
          let C = i.hemi[g];
          C.direction.setFromMatrixPosition(M.matrixWorld), C.direction.transformDirection(p), 
          g++;
        }
      }
    }
    return {
      setup: l,
      setupView: c,
      state: i
    };
  }
  function _d(r, t) {
    let e = new dv(r, t), n = [], i = [];
    function s() {
      n.length = 0, i.length = 0;
    }
    function a(u) {
      n.push(u);
    }
    function o(u) {
      i.push(u);
    }
    function l(u) {
      e.setup(n, u);
    }
    function c(u) {
      e.setupView(n, u);
    }
    return {
      init: s,
      state: {
        lightsArray: n,
        shadowsArray: i,
        lights: e
      },
      setupLights: l,
      setupLightsView: c,
      pushLight: a,
      pushShadow: o
    };
  }
  function fv(r, t) {
    let e = new WeakMap;
    function n(s, a = 0) {
      let o = e.get(s), l;
      return o === void 0 ? (l = new _d(r, t), e.set(s, [ l ])) : a >= o.length ? (l = new _d(r, t), 
      o.push(l)) : l = o[a], l;
    }
    function i() {
      e = new WeakMap;
    }
    return {
      get: n,
      dispose: i
    };
  }
  var Er = class extends Re {
    constructor(t) {
      super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = Kf, 
      this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, 
      this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, 
      this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, 
      this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, 
      this;
    }
  }, Tr = class extends Re {
    constructor(t) {
      super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, 
      this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, 
      this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, 
      this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, 
      this;
    }
  }, pv = `void main() {\n\tgl_Position = vec4( position, 1.0 );\n}`, mv = `uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n\tconst float samples = float( VSM_SAMPLES );\n\tfloat mean = 0.0;\n\tfloat squared_mean = 0.0;\n\tfloat uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );\n\tfloat uvStart = samples <= 1.0 ? 0.0 : - 1.0;\n\tfor ( float i = 0.0; i < samples; i ++ ) {\n\t\tfloat uvOffset = uvStart + i * uvStride;\n\t\t#ifdef HORIZONTAL_PASS\n\t\t\tvec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );\n\t\t\tmean += distribution.x;\n\t\t\tsquared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n\t\t#else\n\t\t\tfloat depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );\n\t\t\tmean += depth;\n\t\t\tsquared_mean += depth * depth;\n\t\t#endif\n\t}\n\tmean = mean / samples;\n\tsquared_mean = squared_mean / samples;\n\tfloat std_dev = sqrt( squared_mean - mean * mean );\n\tgl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );\n}`;
  function gv(r, t, e) {
    let n = new Ni, i = new X, s = new X, a = new ee, o = new Er({
      depthPacking: Qf
    }), l = new Tr, c = {}, h = e.maxTextureSize, u = {
      [zn]: Ce,
      [Ce]: zn,
      [vn]: vn
    }, d = new _e({
      defines: {
        VSM_SAMPLES: 8
      },
      uniforms: {
        shadow_pass: {
          value: null
        },
        resolution: {
          value: new X
        },
        radius: {
          value: 4
        }
      },
      vertexShader: pv,
      fragmentShader: mv
    }), f = d.clone();
    f.defines.HORIZONTAL_PASS = 1;
    let m = new Ot;
    m.setAttribute("position", new Kt(new Float32Array([ -1, -1, .5, 3, -1, .5, -1, 3, .5 ]), 3));
    let _ = new Zt(m, d), g = this;
    this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = lu;
    let p = this.type;
    this.render = function(w, R, L) {
      if (g.enabled === !1 || g.autoUpdate === !1 && g.needsUpdate === !1 || w.length === 0) return;
      let y = r.getRenderTarget(), b = r.getActiveCubeFace(), D = r.getActiveMipmapLevel(), V = r.state;
      V.setBlending(fn), V.buffers.color.setClear(1, 1, 1, 1), V.buffers.depth.setTest(!0), 
      V.setScissorTest(!1);
      let Z = p !== _n && this.type === _n, P = p === _n && this.type !== _n;
      for (let N = 0, B = w.length; N < B; N++) {
        let $ = w[N], J = $.shadow;
        if (J === void 0) {
          console.warn("THREE.WebGLShadowMap:", $, "has no shadow.");
          continue;
        }
        if (J.autoUpdate === !1 && J.needsUpdate === !1) continue;
        i.copy(J.mapSize);
        let W = J.getFrameExtents();
        if (i.multiply(W), s.copy(J.mapSize), (i.x > h || i.y > h) && (i.x > h && (s.x = Math.floor(h / W.x), 
        i.x = s.x * W.x, J.mapSize.x = s.x), i.y > h && (s.y = Math.floor(h / W.y), i.y = s.y * W.y, 
        J.mapSize.y = s.y)), J.map === null || Z === !0 || P === !0) {
          let tt = this.type !== _n ? {
            minFilter: me,
            magFilter: me
          } : {};
          J.map !== null && J.map.dispose(), J.map = new Me(i.x, i.y, tt), J.map.texture.name = $.name + ".shadowMap", 
          J.camera.updateProjectionMatrix();
        }
        r.setRenderTarget(J.map), r.clear();
        let K = J.getViewportCount();
        for (let tt = 0; tt < K; tt++) {
          let rt = J.getViewport(tt);
          a.set(s.x * rt.x, s.y * rt.y, s.x * rt.z, s.y * rt.w), V.viewport(a), J.updateMatrices($, tt), 
          n = J.getFrustum(), M(R, L, J.camera, $, this.type);
        }
        J.isPointLightShadow !== !0 && this.type === _n && v(J, L), J.needsUpdate = !1;
      }
      p = this.type, g.needsUpdate = !1, r.setRenderTarget(y, b, D);
    };
    function v(w, R) {
      let L = t.update(_);
      d.defines.VSM_SAMPLES !== w.blurSamples && (d.defines.VSM_SAMPLES = w.blurSamples, 
      f.defines.VSM_SAMPLES = w.blurSamples, d.needsUpdate = !0, f.needsUpdate = !0), 
      w.mapPass === null && (w.mapPass = new Me(i.x, i.y)), d.uniforms.shadow_pass.value = w.map.texture, 
      d.uniforms.resolution.value = w.mapSize, d.uniforms.radius.value = w.radius, r.setRenderTarget(w.mapPass), 
      r.clear(), r.renderBufferDirect(R, null, L, d, _, null), f.uniforms.shadow_pass.value = w.mapPass.texture, 
      f.uniforms.resolution.value = w.mapSize, f.uniforms.radius.value = w.radius, r.setRenderTarget(w.map), 
      r.clear(), r.renderBufferDirect(R, null, L, f, _, null);
    }
    function x(w, R, L, y) {
      let b = null, D = L.isPointLight === !0 ? w.customDistanceMaterial : w.customDepthMaterial;
      if (D !== void 0) b = D; else if (b = L.isPointLight === !0 ? l : o, r.localClippingEnabled && R.clipShadows === !0 && Array.isArray(R.clippingPlanes) && R.clippingPlanes.length !== 0 || R.displacementMap && R.displacementScale !== 0 || R.alphaMap && R.alphaTest > 0 || R.map && R.alphaTest > 0) {
        let V = b.uuid, Z = R.uuid, P = c[V];
        P === void 0 && (P = {}, c[V] = P);
        let N = P[Z];
        N === void 0 && (N = b.clone(), P[Z] = N, R.addEventListener("dispose", C)), b = N;
      }
      if (b.visible = R.visible, b.wireframe = R.wireframe, y === _n ? b.side = R.shadowSide !== null ? R.shadowSide : R.side : b.side = R.shadowSide !== null ? R.shadowSide : u[R.side], 
      b.alphaMap = R.alphaMap, b.alphaTest = R.alphaTest, b.map = R.map, b.clipShadows = R.clipShadows, 
      b.clippingPlanes = R.clippingPlanes, b.clipIntersection = R.clipIntersection, b.displacementMap = R.displacementMap, 
      b.displacementScale = R.displacementScale, b.displacementBias = R.displacementBias, 
      b.wireframeLinewidth = R.wireframeLinewidth, b.linewidth = R.linewidth, L.isPointLight === !0 && b.isMeshDistanceMaterial === !0) {
        let V = r.properties.get(b);
        V.light = L;
      }
      return b;
    }
    function M(w, R, L, y, b) {
      if (w.visible === !1) return;
      if (w.layers.test(R.layers) && (w.isMesh || w.isLine || w.isPoints) && (w.castShadow || w.receiveShadow && b === _n) && (!w.frustumCulled || n.intersectsObject(w))) {
        w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse, w.matrixWorld);
        let Z = t.update(w), P = w.material;
        if (Array.isArray(P)) {
          let N = Z.groups;
          for (let B = 0, $ = N.length; B < $; B++) {
            let J = N[B], W = P[J.materialIndex];
            if (W && W.visible) {
              let K = x(w, W, y, b);
              w.onBeforeShadow(r, w, R, L, Z, K, J), r.renderBufferDirect(L, null, Z, K, w, J), 
              w.onAfterShadow(r, w, R, L, Z, K, J);
            }
          }
        } else if (P.visible) {
          let N = x(w, P, y, b);
          w.onBeforeShadow(r, w, R, L, Z, N, null), r.renderBufferDirect(L, null, Z, N, w, null), 
          w.onAfterShadow(r, w, R, L, Z, N, null);
        }
      }
      let V = w.children;
      for (let Z = 0, P = V.length; Z < P; Z++) M(V[Z], R, L, y, b);
    }
    function C(w) {
      w.target.removeEventListener("dispose", C);
      for (let L in c) {
        let y = c[L], b = w.target.uuid;
        b in y && (y[b].dispose(), delete y[b]);
      }
    }
  }
  function _v(r, t, e) {
    let n = e.isWebGL2;
    function i() {
      let U = !1, ut = new ee, dt = null, Pt = new ee(0, 0, 0, 0);
      return {
        setMask: function(At) {
          dt !== At && !U && (r.colorMask(At, At, At, At), dt = At);
        },
        setLocked: function(At) {
          U = At;
        },
        setClear: function(At, ie, se, Ee, Ve) {
          Ve === !0 && (At *= Ee, ie *= Ee, se *= Ee), ut.set(At, ie, se, Ee), Pt.equals(ut) === !1 && (r.clearColor(At, ie, se, Ee), 
          Pt.copy(ut));
        },
        reset: function() {
          U = !1, dt = null, Pt.set(-1, 0, 0, 0);
        }
      };
    }
    function s() {
      let U = !1, ut = null, dt = null, Pt = null;
      return {
        setTest: function(At) {
          At ? Nt(r.DEPTH_TEST) : St(r.DEPTH_TEST);
        },
        setMask: function(At) {
          ut !== At && !U && (r.depthMask(At), ut = At);
        },
        setFunc: function(At) {
          if (dt !== At) {
            switch (At) {
             case Cf:
              r.depthFunc(r.NEVER);
              break;

             case Pf:
              r.depthFunc(r.ALWAYS);
              break;

             case Lf:
              r.depthFunc(r.LESS);
              break;

             case ir:
              r.depthFunc(r.LEQUAL);
              break;

             case If:
              r.depthFunc(r.EQUAL);
              break;

             case Uf:
              r.depthFunc(r.GEQUAL);
              break;

             case Df:
              r.depthFunc(r.GREATER);
              break;

             case Nf:
              r.depthFunc(r.NOTEQUAL);
              break;

             default:
              r.depthFunc(r.LEQUAL);
            }
            dt = At;
          }
        },
        setLocked: function(At) {
          U = At;
        },
        setClear: function(At) {
          Pt !== At && (r.clearDepth(At), Pt = At);
        },
        reset: function() {
          U = !1, ut = null, dt = null, Pt = null;
        }
      };
    }
    function a() {
      let U = !1, ut = null, dt = null, Pt = null, At = null, ie = null, se = null, Ee = null, Ve = null;
      return {
        setTest: function(re) {
          U || (re ? Nt(r.STENCIL_TEST) : St(r.STENCIL_TEST));
        },
        setMask: function(re) {
          ut !== re && !U && (r.stencilMask(re), ut = re);
        },
        setFunc: function(re, ke, gn) {
          (dt !== re || Pt !== ke || At !== gn) && (r.stencilFunc(re, ke, gn), dt = re, Pt = ke, 
          At = gn);
        },
        setOp: function(re, ke, gn) {
          (ie !== re || se !== ke || Ee !== gn) && (r.stencilOp(re, ke, gn), ie = re, se = ke, 
          Ee = gn);
        },
        setLocked: function(re) {
          U = re;
        },
        setClear: function(re) {
          Ve !== re && (r.clearStencil(re), Ve = re);
        },
        reset: function() {
          U = !1, ut = null, dt = null, Pt = null, At = null, ie = null, se = null, Ee = null, 
          Ve = null;
        }
      };
    }
    let o = new i, l = new s, c = new a, h = new WeakMap, u = new WeakMap, d = {}, f = {}, m = new WeakMap, _ = [], g = null, p = !1, v = null, x = null, M = null, C = null, w = null, R = null, L = null, y = new ct(0, 0, 0), b = 0, D = !1, V = null, Z = null, P = null, N = null, B = null, $ = r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS), J = !1, W = 0, K = r.getParameter(r.VERSION);
    K.indexOf("WebGL") !== -1 ? (W = parseFloat(/^WebGL (\d)/.exec(K)[1]), J = W >= 1) : K.indexOf("OpenGL ES") !== -1 && (W = parseFloat(/^OpenGL ES (\d)/.exec(K)[1]), 
    J = W >= 2);
    let tt = null, rt = {}, H = r.getParameter(r.SCISSOR_BOX), Q = r.getParameter(r.VIEWPORT), ft = (new ee).fromArray(H), Mt = (new ee).fromArray(Q);
    function _t(U, ut, dt, Pt) {
      let At = new Uint8Array(4), ie = r.createTexture();
      r.bindTexture(U, ie), r.texParameteri(U, r.TEXTURE_MIN_FILTER, r.NEAREST), r.texParameteri(U, r.TEXTURE_MAG_FILTER, r.NEAREST);
      for (let se = 0; se < dt; se++) n && (U === r.TEXTURE_3D || U === r.TEXTURE_2D_ARRAY) ? r.texImage3D(ut, 0, r.RGBA, 1, 1, Pt, 0, r.RGBA, r.UNSIGNED_BYTE, At) : r.texImage2D(ut + se, 0, r.RGBA, 1, 1, 0, r.RGBA, r.UNSIGNED_BYTE, At);
      return ie;
    }
    let Ct = {};
    Ct[r.TEXTURE_2D] = _t(r.TEXTURE_2D, r.TEXTURE_2D, 1), Ct[r.TEXTURE_CUBE_MAP] = _t(r.TEXTURE_CUBE_MAP, r.TEXTURE_CUBE_MAP_POSITIVE_X, 6), 
    n && (Ct[r.TEXTURE_2D_ARRAY] = _t(r.TEXTURE_2D_ARRAY, r.TEXTURE_2D_ARRAY, 1, 1), 
    Ct[r.TEXTURE_3D] = _t(r.TEXTURE_3D, r.TEXTURE_3D, 1, 1)), o.setClear(0, 0, 0, 1), 
    l.setClear(1), c.setClear(0), Nt(r.DEPTH_TEST), l.setFunc(ir), pt(!1), E(fc), Nt(r.CULL_FACE), 
    q(fn);
    function Nt(U) {
      d[U] !== !0 && (r.enable(U), d[U] = !0);
    }
    function St(U) {
      d[U] !== !1 && (r.disable(U), d[U] = !1);
    }
    function Ut(U, ut) {
      return f[U] !== ut ? (r.bindFramebuffer(U, ut), f[U] = ut, n && (U === r.DRAW_FRAMEBUFFER && (f[r.FRAMEBUFFER] = ut), 
      U === r.FRAMEBUFFER && (f[r.DRAW_FRAMEBUFFER] = ut)), !0) : !1;
    }
    function I(U, ut) {
      let dt = _, Pt = !1;
      if (U) if (dt = m.get(ut), dt === void 0 && (dt = [], m.set(ut, dt)), U.isWebGLMultipleRenderTargets) {
        let At = U.texture;
        if (dt.length !== At.length || dt[0] !== r.COLOR_ATTACHMENT0) {
          for (let ie = 0, se = At.length; ie < se; ie++) dt[ie] = r.COLOR_ATTACHMENT0 + ie;
          dt.length = At.length, Pt = !0;
        }
      } else dt[0] !== r.COLOR_ATTACHMENT0 && (dt[0] = r.COLOR_ATTACHMENT0, Pt = !0); else dt[0] !== r.BACK && (dt[0] = r.BACK, 
      Pt = !0);
      Pt && (e.isWebGL2 ? r.drawBuffers(dt) : t.get("WEBGL_draw_buffers").drawBuffersWEBGL(dt));
    }
    function at(U) {
      return g !== U ? (r.useProgram(U), g = U, !0) : !1;
    }
    let Y = {
      [Qn]: r.FUNC_ADD,
      [pf]: r.FUNC_SUBTRACT,
      [mf]: r.FUNC_REVERSE_SUBTRACT
    };
    if (n) Y[gc] = r.MIN, Y[_c] = r.MAX; else {
      let U = t.get("EXT_blend_minmax");
      U !== null && (Y[gc] = U.MIN_EXT, Y[_c] = U.MAX_EXT);
    }
    let st = {
      [gf]: r.ZERO,
      [_f]: r.ONE,
      [xf]: r.SRC_COLOR,
      [$a]: r.SRC_ALPHA,
      [Ef]: r.SRC_ALPHA_SATURATE,
      [Sf]: r.DST_COLOR,
      [yf]: r.DST_ALPHA,
      [vf]: r.ONE_MINUS_SRC_COLOR,
      [Ka]: r.ONE_MINUS_SRC_ALPHA,
      [bf]: r.ONE_MINUS_DST_COLOR,
      [Mf]: r.ONE_MINUS_DST_ALPHA,
      [Tf]: r.CONSTANT_COLOR,
      [wf]: r.ONE_MINUS_CONSTANT_COLOR,
      [Af]: r.CONSTANT_ALPHA,
      [Rf]: r.ONE_MINUS_CONSTANT_ALPHA
    };
    function q(U, ut, dt, Pt, At, ie, se, Ee, Ve, re) {
      if (U === fn) {
        p === !0 && (St(r.BLEND), p = !1);
        return;
      }
      if (p === !1 && (Nt(r.BLEND), p = !0), U !== ff) {
        if (U !== v || re !== D) {
          if ((x !== Qn || w !== Qn) && (r.blendEquation(r.FUNC_ADD), x = Qn, w = Qn), re) switch (U) {
           case Li:
            r.blendFuncSeparate(r.ONE, r.ONE_MINUS_SRC_ALPHA, r.ONE, r.ONE_MINUS_SRC_ALPHA);
            break;

           case nr:
            r.blendFunc(r.ONE, r.ONE);
            break;

           case pc:
            r.blendFuncSeparate(r.ZERO, r.ONE_MINUS_SRC_COLOR, r.ZERO, r.ONE);
            break;

           case mc:
            r.blendFuncSeparate(r.ZERO, r.SRC_COLOR, r.ZERO, r.SRC_ALPHA);
            break;

           default:
            console.error("THREE.WebGLState: Invalid blending: ", U);
            break;
          } else switch (U) {
           case Li:
            r.blendFuncSeparate(r.SRC_ALPHA, r.ONE_MINUS_SRC_ALPHA, r.ONE, r.ONE_MINUS_SRC_ALPHA);
            break;

           case nr:
            r.blendFunc(r.SRC_ALPHA, r.ONE);
            break;

           case pc:
            r.blendFuncSeparate(r.ZERO, r.ONE_MINUS_SRC_COLOR, r.ZERO, r.ONE);
            break;

           case mc:
            r.blendFunc(r.ZERO, r.SRC_COLOR);
            break;

           default:
            console.error("THREE.WebGLState: Invalid blending: ", U);
            break;
          }
          M = null, C = null, R = null, L = null, y.set(0, 0, 0), b = 0, v = U, D = re;
        }
        return;
      }
      At = At || ut, ie = ie || dt, se = se || Pt, (ut !== x || At !== w) && (r.blendEquationSeparate(Y[ut], Y[At]), 
      x = ut, w = At), (dt !== M || Pt !== C || ie !== R || se !== L) && (r.blendFuncSeparate(st[dt], st[Pt], st[ie], st[se]), 
      M = dt, C = Pt, R = ie, L = se), (Ee.equals(y) === !1 || Ve !== b) && (r.blendColor(Ee.r, Ee.g, Ee.b, Ve), 
      y.copy(Ee), b = Ve), v = U, D = !1;
    }
    function Et(U, ut) {
      U.side === vn ? St(r.CULL_FACE) : Nt(r.CULL_FACE);
      let dt = U.side === Ce;
      ut && (dt = !dt), pt(dt), U.blending === Li && U.transparent === !1 ? q(fn) : q(U.blending, U.blendEquation, U.blendSrc, U.blendDst, U.blendEquationAlpha, U.blendSrcAlpha, U.blendDstAlpha, U.blendColor, U.blendAlpha, U.premultipliedAlpha), 
      l.setFunc(U.depthFunc), l.setTest(U.depthTest), l.setMask(U.depthWrite), o.setMask(U.colorWrite);
      let Pt = U.stencilWrite;
      c.setTest(Pt), Pt && (c.setMask(U.stencilWriteMask), c.setFunc(U.stencilFunc, U.stencilRef, U.stencilFuncMask), 
      c.setOp(U.stencilFail, U.stencilZFail, U.stencilZPass)), O(U.polygonOffset, U.polygonOffsetFactor, U.polygonOffsetUnits), 
      U.alphaToCoverage === !0 ? Nt(r.SAMPLE_ALPHA_TO_COVERAGE) : St(r.SAMPLE_ALPHA_TO_COVERAGE);
    }
    function pt(U) {
      V !== U && (U ? r.frontFace(r.CW) : r.frontFace(r.CCW), V = U);
    }
    function E(U) {
      U !== hf ? (Nt(r.CULL_FACE), U !== Z && (U === fc ? r.cullFace(r.BACK) : U === uf ? r.cullFace(r.FRONT) : r.cullFace(r.FRONT_AND_BACK))) : St(r.CULL_FACE), 
      Z = U;
    }
    function S(U) {
      U !== P && (J && r.lineWidth(U), P = U);
    }
    function O(U, ut, dt) {
      U ? (Nt(r.POLYGON_OFFSET_FILL), (N !== ut || B !== dt) && (r.polygonOffset(ut, dt), 
      N = ut, B = dt)) : St(r.POLYGON_OFFSET_FILL);
    }
    function it(U) {
      U ? Nt(r.SCISSOR_TEST) : St(r.SCISSOR_TEST);
    }
    function et(U) {
      U === void 0 && (U = r.TEXTURE0 + $ - 1), tt !== U && (r.activeTexture(U), tt = U);
    }
    function j(U, ut, dt) {
      dt === void 0 && (tt === null ? dt = r.TEXTURE0 + $ - 1 : dt = tt);
      let Pt = rt[dt];
      Pt === void 0 && (Pt = {
        type: void 0,
        texture: void 0
      }, rt[dt] = Pt), (Pt.type !== U || Pt.texture !== ut) && (tt !== dt && (r.activeTexture(dt), 
      tt = dt), r.bindTexture(U, ut || Ct[U]), Pt.type = U, Pt.texture = ut);
    }
    function yt() {
      let U = rt[tt];
      U !== void 0 && U.type !== void 0 && (r.bindTexture(U.type, null), U.type = void 0, 
      U.texture = void 0);
    }
    function ht() {
      try {
        r.compressedTexImage2D.apply(r, arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function xt() {
      try {
        r.compressedTexImage3D.apply(r, arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function wt() {
      try {
        r.texSubImage2D.apply(r, arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function Bt() {
      try {
        r.texSubImage3D.apply(r, arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function nt() {
      try {
        r.compressedTexSubImage2D.apply(r, arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function Jt() {
      try {
        r.compressedTexSubImage3D.apply(r, arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function Yt() {
      try {
        r.texStorage2D.apply(r, arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function Dt() {
      try {
        r.texStorage3D.apply(r, arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function Tt() {
      try {
        r.texImage2D.apply(r, arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function vt() {
      try {
        r.texImage3D.apply(r, arguments);
      } catch (U) {
        console.error("THREE.WebGLState:", U);
      }
    }
    function Ht(U) {
      ft.equals(U) === !1 && (r.scissor(U.x, U.y, U.z, U.w), ft.copy(U));
    }
    function jt(U) {
      Mt.equals(U) === !1 && (r.viewport(U.x, U.y, U.z, U.w), Mt.copy(U));
    }
    function ce(U, ut) {
      let dt = u.get(ut);
      dt === void 0 && (dt = new WeakMap, u.set(ut, dt));
      let Pt = dt.get(U);
      Pt === void 0 && (Pt = r.getUniformBlockIndex(ut, U.name), dt.set(U, Pt));
    }
    function Xt(U, ut) {
      let Pt = u.get(ut).get(U);
      h.get(ut) !== Pt && (r.uniformBlockBinding(ut, Pt, U.__bindingPointIndex), h.set(ut, Pt));
    }
    function lt() {
      r.disable(r.BLEND), r.disable(r.CULL_FACE), r.disable(r.DEPTH_TEST), r.disable(r.POLYGON_OFFSET_FILL), 
      r.disable(r.SCISSOR_TEST), r.disable(r.STENCIL_TEST), r.disable(r.SAMPLE_ALPHA_TO_COVERAGE), 
      r.blendEquation(r.FUNC_ADD), r.blendFunc(r.ONE, r.ZERO), r.blendFuncSeparate(r.ONE, r.ZERO, r.ONE, r.ZERO), 
      r.blendColor(0, 0, 0, 0), r.colorMask(!0, !0, !0, !0), r.clearColor(0, 0, 0, 0), 
      r.depthMask(!0), r.depthFunc(r.LESS), r.clearDepth(1), r.stencilMask(4294967295), 
      r.stencilFunc(r.ALWAYS, 0, 4294967295), r.stencilOp(r.KEEP, r.KEEP, r.KEEP), r.clearStencil(0), 
      r.cullFace(r.BACK), r.frontFace(r.CCW), r.polygonOffset(0, 0), r.activeTexture(r.TEXTURE0), 
      r.bindFramebuffer(r.FRAMEBUFFER, null), n === !0 && (r.bindFramebuffer(r.DRAW_FRAMEBUFFER, null), 
      r.bindFramebuffer(r.READ_FRAMEBUFFER, null)), r.useProgram(null), r.lineWidth(1), 
      r.scissor(0, 0, r.canvas.width, r.canvas.height), r.viewport(0, 0, r.canvas.width, r.canvas.height), 
      d = {}, tt = null, rt = {}, f = {}, m = new WeakMap, _ = [], g = null, p = !1, v = null, 
      x = null, M = null, C = null, w = null, R = null, L = null, y = new ct(0, 0, 0), 
      b = 0, D = !1, V = null, Z = null, P = null, N = null, B = null, ft.set(0, 0, r.canvas.width, r.canvas.height), 
      Mt.set(0, 0, r.canvas.width, r.canvas.height), o.reset(), l.reset(), c.reset();
    }
    return {
      buffers: {
        color: o,
        depth: l,
        stencil: c
      },
      enable: Nt,
      disable: St,
      bindFramebuffer: Ut,
      drawBuffers: I,
      useProgram: at,
      setBlending: q,
      setMaterial: Et,
      setFlipSided: pt,
      setCullFace: E,
      setLineWidth: S,
      setPolygonOffset: O,
      setScissorTest: it,
      activeTexture: et,
      bindTexture: j,
      unbindTexture: yt,
      compressedTexImage2D: ht,
      compressedTexImage3D: xt,
      texImage2D: Tt,
      texImage3D: vt,
      updateUBOMapping: ce,
      uniformBlockBinding: Xt,
      texStorage2D: Yt,
      texStorage3D: Dt,
      texSubImage2D: wt,
      texSubImage3D: Bt,
      compressedTexSubImage2D: nt,
      compressedTexSubImage3D: Jt,
      scissor: Ht,
      viewport: jt,
      reset: lt
    };
  }
  function xv(r, t, e, n, i, s, a) {
    let o = i.isWebGL2, l = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), h = new WeakMap, u, d = new WeakMap, f = !1;
    try {
      f = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
    } catch {}
    function m(E, S) {
      return f ? new OffscreenCanvas(E, S) : mr("canvas");
    }
    function _(E, S, O, it) {
      let et = 1;
      if ((E.width > it || E.height > it) && (et = it / Math.max(E.width, E.height)), 
      et < 1 || S === !0) if (typeof HTMLImageElement < "u" && E instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && E instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && E instanceof ImageBitmap) {
        let j = S ? to : Math.floor, yt = j(et * E.width), ht = j(et * E.height);
        u === void 0 && (u = m(yt, ht));
        let xt = O ? m(yt, ht) : u;
        return xt.width = yt, xt.height = ht, xt.getContext("2d").drawImage(E, 0, 0, yt, ht), 
        console.warn("THREE.WebGLRenderer: Texture has been resized from (" + E.width + "x" + E.height + ") to (" + yt + "x" + ht + ")."), 
        xt;
      } else return "data" in E && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + E.width + "x" + E.height + ")."), 
      E;
      return E;
    }
    function g(E) {
      return qc(E.width) && qc(E.height);
    }
    function p(E) {
      return o ? !1 : E.wrapS !== Oe || E.wrapT !== Oe || E.minFilter !== me && E.minFilter !== ae;
    }
    function v(E, S) {
      return E.generateMipmaps && S && E.minFilter !== me && E.minFilter !== ae;
    }
    function x(E) {
      r.generateMipmap(E);
    }
    function M(E, S, O, it, et = !1) {
      if (o === !1) return S;
      if (E !== null) {
        if (r[E] !== void 0) return r[E];
        console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + E + "'");
      }
      let j = S;
      if (S === r.RED && (O === r.FLOAT && (j = r.R32F), O === r.HALF_FLOAT && (j = r.R16F), 
      O === r.UNSIGNED_BYTE && (j = r.R8)), S === r.RED_INTEGER && (O === r.UNSIGNED_BYTE && (j = r.R8UI), 
      O === r.UNSIGNED_SHORT && (j = r.R16UI), O === r.UNSIGNED_INT && (j = r.R32UI), 
      O === r.BYTE && (j = r.R8I), O === r.SHORT && (j = r.R16I), O === r.INT && (j = r.R32I)), 
      S === r.RG && (O === r.FLOAT && (j = r.RG32F), O === r.HALF_FLOAT && (j = r.RG16F), 
      O === r.UNSIGNED_BYTE && (j = r.RG8)), S === r.RGBA) {
        let yt = et ? ur : $t.getTransfer(it);
        O === r.FLOAT && (j = r.RGBA32F), O === r.HALF_FLOAT && (j = r.RGBA16F), O === r.UNSIGNED_BYTE && (j = yt === ne ? r.SRGB8_ALPHA8 : r.RGBA8), 
        O === r.UNSIGNED_SHORT_4_4_4_4 && (j = r.RGBA4), O === r.UNSIGNED_SHORT_5_5_5_1 && (j = r.RGB5_A1);
      }
      return (j === r.R16F || j === r.R32F || j === r.RG16F || j === r.RG32F || j === r.RGBA16F || j === r.RGBA32F) && t.get("EXT_color_buffer_float"), 
      j;
    }
    function C(E, S, O) {
      return v(E, O) === !0 || E.isFramebufferTexture && E.minFilter !== me && E.minFilter !== ae ? Math.log2(Math.max(S.width, S.height)) + 1 : E.mipmaps !== void 0 && E.mipmaps.length > 0 ? E.mipmaps.length : E.isCompressedTexture && Array.isArray(E.image) ? S.mipmaps.length : 1;
    }
    function w(E) {
      return E === me || E === Qa || E === $s ? r.NEAREST : r.LINEAR;
    }
    function R(E) {
      let S = E.target;
      S.removeEventListener("dispose", R), y(S), S.isVideoTexture && h.delete(S);
    }
    function L(E) {
      let S = E.target;
      S.removeEventListener("dispose", L), D(S);
    }
    function y(E) {
      let S = n.get(E);
      if (S.__webglInit === void 0) return;
      let O = E.source, it = d.get(O);
      if (it) {
        let et = it[S.__cacheKey];
        et.usedTimes--, et.usedTimes === 0 && b(E), Object.keys(it).length === 0 && d.delete(O);
      }
      n.remove(E);
    }
    function b(E) {
      let S = n.get(E);
      r.deleteTexture(S.__webglTexture);
      let O = E.source, it = d.get(O);
      delete it[S.__cacheKey], a.memory.textures--;
    }
    function D(E) {
      let S = E.texture, O = n.get(E), it = n.get(S);
      if (it.__webglTexture !== void 0 && (r.deleteTexture(it.__webglTexture), a.memory.textures--), 
      E.depthTexture && E.depthTexture.dispose(), E.isWebGLCubeRenderTarget) for (let et = 0; et < 6; et++) {
        if (Array.isArray(O.__webglFramebuffer[et])) for (let j = 0; j < O.__webglFramebuffer[et].length; j++) r.deleteFramebuffer(O.__webglFramebuffer[et][j]); else r.deleteFramebuffer(O.__webglFramebuffer[et]);
        O.__webglDepthbuffer && r.deleteRenderbuffer(O.__webglDepthbuffer[et]);
      } else {
        if (Array.isArray(O.__webglFramebuffer)) for (let et = 0; et < O.__webglFramebuffer.length; et++) r.deleteFramebuffer(O.__webglFramebuffer[et]); else r.deleteFramebuffer(O.__webglFramebuffer);
        if (O.__webglDepthbuffer && r.deleteRenderbuffer(O.__webglDepthbuffer), O.__webglMultisampledFramebuffer && r.deleteFramebuffer(O.__webglMultisampledFramebuffer), 
        O.__webglColorRenderbuffer) for (let et = 0; et < O.__webglColorRenderbuffer.length; et++) O.__webglColorRenderbuffer[et] && r.deleteRenderbuffer(O.__webglColorRenderbuffer[et]);
        O.__webglDepthRenderbuffer && r.deleteRenderbuffer(O.__webglDepthRenderbuffer);
      }
      if (E.isWebGLMultipleRenderTargets) for (let et = 0, j = S.length; et < j; et++) {
        let yt = n.get(S[et]);
        yt.__webglTexture && (r.deleteTexture(yt.__webglTexture), a.memory.textures--), 
        n.remove(S[et]);
      }
      n.remove(S), n.remove(E);
    }
    let V = 0;
    function Z() {
      V = 0;
    }
    function P() {
      let E = V;
      return E >= i.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + E + " texture units while this GPU supports only " + i.maxTextures), 
      V += 1, E;
    }
    function N(E) {
      let S = [];
      return S.push(E.wrapS), S.push(E.wrapT), S.push(E.wrapR || 0), S.push(E.magFilter), 
      S.push(E.minFilter), S.push(E.anisotropy), S.push(E.internalFormat), S.push(E.format), 
      S.push(E.type), S.push(E.generateMipmaps), S.push(E.premultiplyAlpha), S.push(E.flipY), 
      S.push(E.unpackAlignment), S.push(E.colorSpace), S.join();
    }
    function B(E, S) {
      let O = n.get(E);
      if (E.isVideoTexture && Et(E), E.isRenderTargetTexture === !1 && E.version > 0 && O.__version !== E.version) {
        let it = E.image;
        if (it === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found."); else if (it.complete === !1) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete"); else {
          ft(O, E, S);
          return;
        }
      }
      e.bindTexture(r.TEXTURE_2D, O.__webglTexture, r.TEXTURE0 + S);
    }
    function $(E, S) {
      let O = n.get(E);
      if (E.version > 0 && O.__version !== E.version) {
        ft(O, E, S);
        return;
      }
      e.bindTexture(r.TEXTURE_2D_ARRAY, O.__webglTexture, r.TEXTURE0 + S);
    }
    function J(E, S) {
      let O = n.get(E);
      if (E.version > 0 && O.__version !== E.version) {
        ft(O, E, S);
        return;
      }
      e.bindTexture(r.TEXTURE_3D, O.__webglTexture, r.TEXTURE0 + S);
    }
    function W(E, S) {
      let O = n.get(E);
      if (E.version > 0 && O.__version !== E.version) {
        Mt(O, E, S);
        return;
      }
      e.bindTexture(r.TEXTURE_CUBE_MAP, O.__webglTexture, r.TEXTURE0 + S);
    }
    let K = {
      [ar]: r.REPEAT,
      [Oe]: r.CLAMP_TO_EDGE,
      [or]: r.MIRRORED_REPEAT
    }, tt = {
      [me]: r.NEAREST,
      [Qa]: r.NEAREST_MIPMAP_NEAREST,
      [$s]: r.NEAREST_MIPMAP_LINEAR,
      [ae]: r.LINEAR,
      [cu]: r.LINEAR_MIPMAP_NEAREST,
      [si]: r.LINEAR_MIPMAP_LINEAR
    }, rt = {
      [tp]: r.NEVER,
      [ap]: r.ALWAYS,
      [ep]: r.LESS,
      [vu]: r.LEQUAL,
      [np]: r.EQUAL,
      [rp]: r.GEQUAL,
      [ip]: r.GREATER,
      [sp]: r.NOTEQUAL
    };
    function H(E, S, O) {
      if (O ? (r.texParameteri(E, r.TEXTURE_WRAP_S, K[S.wrapS]), r.texParameteri(E, r.TEXTURE_WRAP_T, K[S.wrapT]), 
      (E === r.TEXTURE_3D || E === r.TEXTURE_2D_ARRAY) && r.texParameteri(E, r.TEXTURE_WRAP_R, K[S.wrapR]), 
      r.texParameteri(E, r.TEXTURE_MAG_FILTER, tt[S.magFilter]), r.texParameteri(E, r.TEXTURE_MIN_FILTER, tt[S.minFilter])) : (r.texParameteri(E, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), 
      r.texParameteri(E, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), (E === r.TEXTURE_3D || E === r.TEXTURE_2D_ARRAY) && r.texParameteri(E, r.TEXTURE_WRAP_R, r.CLAMP_TO_EDGE), 
      (S.wrapS !== Oe || S.wrapT !== Oe) && console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."), 
      r.texParameteri(E, r.TEXTURE_MAG_FILTER, w(S.magFilter)), r.texParameteri(E, r.TEXTURE_MIN_FILTER, w(S.minFilter)), 
      S.minFilter !== me && S.minFilter !== ae && console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")), 
      S.compareFunction && (r.texParameteri(E, r.TEXTURE_COMPARE_MODE, r.COMPARE_REF_TO_TEXTURE), 
      r.texParameteri(E, r.TEXTURE_COMPARE_FUNC, rt[S.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
        let it = t.get("EXT_texture_filter_anisotropic");
        if (S.magFilter === me || S.minFilter !== $s && S.minFilter !== si || S.type === We && t.has("OES_texture_float_linear") === !1 || o === !1 && S.type === Le && t.has("OES_texture_half_float_linear") === !1) return;
        (S.anisotropy > 1 || n.get(S).__currentAnisotropy) && (r.texParameterf(E, it.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(S.anisotropy, i.getMaxAnisotropy())), 
        n.get(S).__currentAnisotropy = S.anisotropy);
      }
    }
    function Q(E, S) {
      let O = !1;
      E.__webglInit === void 0 && (E.__webglInit = !0, S.addEventListener("dispose", R));
      let it = S.source, et = d.get(it);
      et === void 0 && (et = {}, d.set(it, et));
      let j = N(S);
      if (j !== E.__cacheKey) {
        et[j] === void 0 && (et[j] = {
          texture: r.createTexture(),
          usedTimes: 0
        }, a.memory.textures++, O = !0), et[j].usedTimes++;
        let yt = et[E.__cacheKey];
        yt !== void 0 && (et[E.__cacheKey].usedTimes--, yt.usedTimes === 0 && b(S)), E.__cacheKey = j, 
        E.__webglTexture = et[j].texture;
      }
      return O;
    }
    function ft(E, S, O) {
      let it = r.TEXTURE_2D;
      (S.isDataArrayTexture || S.isCompressedArrayTexture) && (it = r.TEXTURE_2D_ARRAY), 
      S.isData3DTexture && (it = r.TEXTURE_3D);
      let et = Q(E, S), j = S.source;
      e.bindTexture(it, E.__webglTexture, r.TEXTURE0 + O);
      let yt = n.get(j);
      if (j.version !== yt.__version || et === !0) {
        e.activeTexture(r.TEXTURE0 + O);
        let ht = $t.getPrimaries($t.workingColorSpace), xt = S.colorSpace === Qe ? null : $t.getPrimaries(S.colorSpace), wt = S.colorSpace === Qe || ht === xt ? r.NONE : r.BROWSER_DEFAULT_WEBGL;
        r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL, S.flipY), r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL, S.premultiplyAlpha), 
        r.pixelStorei(r.UNPACK_ALIGNMENT, S.unpackAlignment), r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL, wt);
        let Bt = p(S) && g(S.image) === !1, nt = _(S.image, Bt, !1, i.maxTextureSize);
        nt = pt(S, nt);
        let Jt = g(nt) || o, Yt = s.convert(S.format, S.colorSpace), Dt = s.convert(S.type), Tt = M(S.internalFormat, Yt, Dt, S.colorSpace, S.isVideoTexture);
        H(it, S, Jt);
        let vt, Ht = S.mipmaps, jt = o && S.isVideoTexture !== !0 && Tt !== gu, ce = yt.__version === void 0 || et === !0, Xt = C(S, nt, Jt);
        if (S.isDepthTexture) Tt = r.DEPTH_COMPONENT, o ? S.type === We ? Tt = r.DEPTH_COMPONENT32F : S.type === Ln ? Tt = r.DEPTH_COMPONENT24 : S.type === ti ? Tt = r.DEPTH24_STENCIL8 : Tt = r.DEPTH_COMPONENT16 : S.type === We && console.error("WebGLRenderer: Floating point depth texture requires WebGL2."), 
        S.format === ei && Tt === r.DEPTH_COMPONENT && S.type !== ml && S.type !== Ln && (console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."), 
        S.type = Ln, Dt = s.convert(S.type)), S.format === Ui && Tt === r.DEPTH_COMPONENT && (Tt = r.DEPTH_STENCIL, 
        S.type !== ti && (console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."), 
        S.type = ti, Dt = s.convert(S.type))), ce && (jt ? e.texStorage2D(r.TEXTURE_2D, 1, Tt, nt.width, nt.height) : e.texImage2D(r.TEXTURE_2D, 0, Tt, nt.width, nt.height, 0, Yt, Dt, null)); else if (S.isDataTexture) if (Ht.length > 0 && Jt) {
          jt && ce && e.texStorage2D(r.TEXTURE_2D, Xt, Tt, Ht[0].width, Ht[0].height);
          for (let lt = 0, U = Ht.length; lt < U; lt++) vt = Ht[lt], jt ? e.texSubImage2D(r.TEXTURE_2D, lt, 0, 0, vt.width, vt.height, Yt, Dt, vt.data) : e.texImage2D(r.TEXTURE_2D, lt, Tt, vt.width, vt.height, 0, Yt, Dt, vt.data);
          S.generateMipmaps = !1;
        } else jt ? (ce && e.texStorage2D(r.TEXTURE_2D, Xt, Tt, nt.width, nt.height), e.texSubImage2D(r.TEXTURE_2D, 0, 0, 0, nt.width, nt.height, Yt, Dt, nt.data)) : e.texImage2D(r.TEXTURE_2D, 0, Tt, nt.width, nt.height, 0, Yt, Dt, nt.data); else if (S.isCompressedTexture) if (S.isCompressedArrayTexture) {
          jt && ce && e.texStorage3D(r.TEXTURE_2D_ARRAY, Xt, Tt, Ht[0].width, Ht[0].height, nt.depth);
          for (let lt = 0, U = Ht.length; lt < U; lt++) vt = Ht[lt], S.format !== qe ? Yt !== null ? jt ? e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY, lt, 0, 0, 0, vt.width, vt.height, nt.depth, Yt, vt.data, 0, 0) : e.compressedTexImage3D(r.TEXTURE_2D_ARRAY, lt, Tt, vt.width, vt.height, nt.depth, 0, vt.data, 0, 0) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : jt ? e.texSubImage3D(r.TEXTURE_2D_ARRAY, lt, 0, 0, 0, vt.width, vt.height, nt.depth, Yt, Dt, vt.data) : e.texImage3D(r.TEXTURE_2D_ARRAY, lt, Tt, vt.width, vt.height, nt.depth, 0, Yt, Dt, vt.data);
        } else {
          jt && ce && e.texStorage2D(r.TEXTURE_2D, Xt, Tt, Ht[0].width, Ht[0].height);
          for (let lt = 0, U = Ht.length; lt < U; lt++) vt = Ht[lt], S.format !== qe ? Yt !== null ? jt ? e.compressedTexSubImage2D(r.TEXTURE_2D, lt, 0, 0, vt.width, vt.height, Yt, vt.data) : e.compressedTexImage2D(r.TEXTURE_2D, lt, Tt, vt.width, vt.height, 0, vt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : jt ? e.texSubImage2D(r.TEXTURE_2D, lt, 0, 0, vt.width, vt.height, Yt, Dt, vt.data) : e.texImage2D(r.TEXTURE_2D, lt, Tt, vt.width, vt.height, 0, Yt, Dt, vt.data);
        } else if (S.isDataArrayTexture) jt ? (ce && e.texStorage3D(r.TEXTURE_2D_ARRAY, Xt, Tt, nt.width, nt.height, nt.depth), 
        e.texSubImage3D(r.TEXTURE_2D_ARRAY, 0, 0, 0, 0, nt.width, nt.height, nt.depth, Yt, Dt, nt.data)) : e.texImage3D(r.TEXTURE_2D_ARRAY, 0, Tt, nt.width, nt.height, nt.depth, 0, Yt, Dt, nt.data); else if (S.isData3DTexture) jt ? (ce && e.texStorage3D(r.TEXTURE_3D, Xt, Tt, nt.width, nt.height, nt.depth), 
        e.texSubImage3D(r.TEXTURE_3D, 0, 0, 0, 0, nt.width, nt.height, nt.depth, Yt, Dt, nt.data)) : e.texImage3D(r.TEXTURE_3D, 0, Tt, nt.width, nt.height, nt.depth, 0, Yt, Dt, nt.data); else if (S.isFramebufferTexture) {
          if (ce) if (jt) e.texStorage2D(r.TEXTURE_2D, Xt, Tt, nt.width, nt.height); else {
            let lt = nt.width, U = nt.height;
            for (let ut = 0; ut < Xt; ut++) e.texImage2D(r.TEXTURE_2D, ut, Tt, lt, U, 0, Yt, Dt, null), 
            lt >>= 1, U >>= 1;
          }
        } else if (Ht.length > 0 && Jt) {
          jt && ce && e.texStorage2D(r.TEXTURE_2D, Xt, Tt, Ht[0].width, Ht[0].height);
          for (let lt = 0, U = Ht.length; lt < U; lt++) vt = Ht[lt], jt ? e.texSubImage2D(r.TEXTURE_2D, lt, 0, 0, Yt, Dt, vt) : e.texImage2D(r.TEXTURE_2D, lt, Tt, Yt, Dt, vt);
          S.generateMipmaps = !1;
        } else jt ? (ce && e.texStorage2D(r.TEXTURE_2D, Xt, Tt, nt.width, nt.height), e.texSubImage2D(r.TEXTURE_2D, 0, 0, 0, Yt, Dt, nt)) : e.texImage2D(r.TEXTURE_2D, 0, Tt, Yt, Dt, nt);
        v(S, Jt) && x(it), yt.__version = j.version, S.onUpdate && S.onUpdate(S);
      }
      E.__version = S.version;
    }
    function Mt(E, S, O) {
      if (S.image.length !== 6) return;
      let it = Q(E, S), et = S.source;
      e.bindTexture(r.TEXTURE_CUBE_MAP, E.__webglTexture, r.TEXTURE0 + O);
      let j = n.get(et);
      if (et.version !== j.__version || it === !0) {
        e.activeTexture(r.TEXTURE0 + O);
        let yt = $t.getPrimaries($t.workingColorSpace), ht = S.colorSpace === Qe ? null : $t.getPrimaries(S.colorSpace), xt = S.colorSpace === Qe || yt === ht ? r.NONE : r.BROWSER_DEFAULT_WEBGL;
        r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL, S.flipY), r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL, S.premultiplyAlpha), 
        r.pixelStorei(r.UNPACK_ALIGNMENT, S.unpackAlignment), r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL, xt);
        let wt = S.isCompressedTexture || S.image[0].isCompressedTexture, Bt = S.image[0] && S.image[0].isDataTexture, nt = [];
        for (let lt = 0; lt < 6; lt++) !wt && !Bt ? nt[lt] = _(S.image[lt], !1, !0, i.maxCubemapSize) : nt[lt] = Bt ? S.image[lt].image : S.image[lt], 
        nt[lt] = pt(S, nt[lt]);
        let Jt = nt[0], Yt = g(Jt) || o, Dt = s.convert(S.format, S.colorSpace), Tt = s.convert(S.type), vt = M(S.internalFormat, Dt, Tt, S.colorSpace), Ht = o && S.isVideoTexture !== !0, jt = j.__version === void 0 || it === !0, ce = C(S, Jt, Yt);
        H(r.TEXTURE_CUBE_MAP, S, Yt);
        let Xt;
        if (wt) {
          Ht && jt && e.texStorage2D(r.TEXTURE_CUBE_MAP, ce, vt, Jt.width, Jt.height);
          for (let lt = 0; lt < 6; lt++) {
            Xt = nt[lt].mipmaps;
            for (let U = 0; U < Xt.length; U++) {
              let ut = Xt[U];
              S.format !== qe ? Dt !== null ? Ht ? e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + lt, U, 0, 0, ut.width, ut.height, Dt, ut.data) : e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + lt, U, vt, ut.width, ut.height, 0, ut.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Ht ? e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + lt, U, 0, 0, ut.width, ut.height, Dt, Tt, ut.data) : e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + lt, U, vt, ut.width, ut.height, 0, Dt, Tt, ut.data);
            }
          }
        } else {
          Xt = S.mipmaps, Ht && jt && (Xt.length > 0 && ce++, e.texStorage2D(r.TEXTURE_CUBE_MAP, ce, vt, nt[0].width, nt[0].height));
          for (let lt = 0; lt < 6; lt++) if (Bt) {
            Ht ? e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + lt, 0, 0, 0, nt[lt].width, nt[lt].height, Dt, Tt, nt[lt].data) : e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + lt, 0, vt, nt[lt].width, nt[lt].height, 0, Dt, Tt, nt[lt].data);
            for (let U = 0; U < Xt.length; U++) {
              let dt = Xt[U].image[lt].image;
              Ht ? e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + lt, U + 1, 0, 0, dt.width, dt.height, Dt, Tt, dt.data) : e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + lt, U + 1, vt, dt.width, dt.height, 0, Dt, Tt, dt.data);
            }
          } else {
            Ht ? e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + lt, 0, 0, 0, Dt, Tt, nt[lt]) : e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + lt, 0, vt, Dt, Tt, nt[lt]);
            for (let U = 0; U < Xt.length; U++) {
              let ut = Xt[U];
              Ht ? e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + lt, U + 1, 0, 0, Dt, Tt, ut.image[lt]) : e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X + lt, U + 1, vt, Dt, Tt, ut.image[lt]);
            }
          }
        }
        v(S, Yt) && x(r.TEXTURE_CUBE_MAP), j.__version = et.version, S.onUpdate && S.onUpdate(S);
      }
      E.__version = S.version;
    }
    function _t(E, S, O, it, et, j) {
      let yt = s.convert(O.format, O.colorSpace), ht = s.convert(O.type), xt = M(O.internalFormat, yt, ht, O.colorSpace);
      if (!n.get(S).__hasExternalTextures) {
        let Bt = Math.max(1, S.width >> j), nt = Math.max(1, S.height >> j);
        et === r.TEXTURE_3D || et === r.TEXTURE_2D_ARRAY ? e.texImage3D(et, j, xt, Bt, nt, S.depth, 0, yt, ht, null) : e.texImage2D(et, j, xt, Bt, nt, 0, yt, ht, null);
      }
      e.bindFramebuffer(r.FRAMEBUFFER, E), q(S) ? l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER, it, et, n.get(O).__webglTexture, 0, st(S)) : (et === r.TEXTURE_2D || et >= r.TEXTURE_CUBE_MAP_POSITIVE_X && et <= r.TEXTURE_CUBE_MAP_NEGATIVE_Z) && r.framebufferTexture2D(r.FRAMEBUFFER, it, et, n.get(O).__webglTexture, j), 
      e.bindFramebuffer(r.FRAMEBUFFER, null);
    }
    function Ct(E, S, O) {
      if (r.bindRenderbuffer(r.RENDERBUFFER, E), S.depthBuffer && !S.stencilBuffer) {
        let it = o === !0 ? r.DEPTH_COMPONENT24 : r.DEPTH_COMPONENT16;
        if (O || q(S)) {
          let et = S.depthTexture;
          et && et.isDepthTexture && (et.type === We ? it = r.DEPTH_COMPONENT32F : et.type === Ln && (it = r.DEPTH_COMPONENT24));
          let j = st(S);
          q(S) ? l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER, j, it, S.width, S.height) : r.renderbufferStorageMultisample(r.RENDERBUFFER, j, it, S.width, S.height);
        } else r.renderbufferStorage(r.RENDERBUFFER, it, S.width, S.height);
        r.framebufferRenderbuffer(r.FRAMEBUFFER, r.DEPTH_ATTACHMENT, r.RENDERBUFFER, E);
      } else if (S.depthBuffer && S.stencilBuffer) {
        let it = st(S);
        O && q(S) === !1 ? r.renderbufferStorageMultisample(r.RENDERBUFFER, it, r.DEPTH24_STENCIL8, S.width, S.height) : q(S) ? l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER, it, r.DEPTH24_STENCIL8, S.width, S.height) : r.renderbufferStorage(r.RENDERBUFFER, r.DEPTH_STENCIL, S.width, S.height), 
        r.framebufferRenderbuffer(r.FRAMEBUFFER, r.DEPTH_STENCIL_ATTACHMENT, r.RENDERBUFFER, E);
      } else {
        let it = S.isWebGLMultipleRenderTargets === !0 ? S.texture : [ S.texture ];
        for (let et = 0; et < it.length; et++) {
          let j = it[et], yt = s.convert(j.format, j.colorSpace), ht = s.convert(j.type), xt = M(j.internalFormat, yt, ht, j.colorSpace), wt = st(S);
          O && q(S) === !1 ? r.renderbufferStorageMultisample(r.RENDERBUFFER, wt, xt, S.width, S.height) : q(S) ? l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER, wt, xt, S.width, S.height) : r.renderbufferStorage(r.RENDERBUFFER, xt, S.width, S.height);
        }
      }
      r.bindRenderbuffer(r.RENDERBUFFER, null);
    }
    function Nt(E, S) {
      if (S && S.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
      if (e.bindFramebuffer(r.FRAMEBUFFER, E), !(S.depthTexture && S.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
      (!n.get(S.depthTexture).__webglTexture || S.depthTexture.image.width !== S.width || S.depthTexture.image.height !== S.height) && (S.depthTexture.image.width = S.width, 
      S.depthTexture.image.height = S.height, S.depthTexture.needsUpdate = !0), B(S.depthTexture, 0);
      let it = n.get(S.depthTexture).__webglTexture, et = st(S);
      if (S.depthTexture.format === ei) q(S) ? l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER, r.DEPTH_ATTACHMENT, r.TEXTURE_2D, it, 0, et) : r.framebufferTexture2D(r.FRAMEBUFFER, r.DEPTH_ATTACHMENT, r.TEXTURE_2D, it, 0); else if (S.depthTexture.format === Ui) q(S) ? l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER, r.DEPTH_STENCIL_ATTACHMENT, r.TEXTURE_2D, it, 0, et) : r.framebufferTexture2D(r.FRAMEBUFFER, r.DEPTH_STENCIL_ATTACHMENT, r.TEXTURE_2D, it, 0); else throw new Error("Unknown depthTexture format");
    }
    function St(E) {
      let S = n.get(E), O = E.isWebGLCubeRenderTarget === !0;
      if (E.depthTexture && !S.__autoAllocateDepthBuffer) {
        if (O) throw new Error("target.depthTexture not supported in Cube render targets");
        Nt(S.__webglFramebuffer, E);
      } else if (O) {
        S.__webglDepthbuffer = [];
        for (let it = 0; it < 6; it++) e.bindFramebuffer(r.FRAMEBUFFER, S.__webglFramebuffer[it]), 
        S.__webglDepthbuffer[it] = r.createRenderbuffer(), Ct(S.__webglDepthbuffer[it], E, !1);
      } else e.bindFramebuffer(r.FRAMEBUFFER, S.__webglFramebuffer), S.__webglDepthbuffer = r.createRenderbuffer(), 
      Ct(S.__webglDepthbuffer, E, !1);
      e.bindFramebuffer(r.FRAMEBUFFER, null);
    }
    function Ut(E, S, O) {
      let it = n.get(E);
      S !== void 0 && _t(it.__webglFramebuffer, E, E.texture, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, 0), 
      O !== void 0 && St(E);
    }
    function I(E) {
      let S = E.texture, O = n.get(E), it = n.get(S);
      E.addEventListener("dispose", L), E.isWebGLMultipleRenderTargets !== !0 && (it.__webglTexture === void 0 && (it.__webglTexture = r.createTexture()), 
      it.__version = S.version, a.memory.textures++);
      let et = E.isWebGLCubeRenderTarget === !0, j = E.isWebGLMultipleRenderTargets === !0, yt = g(E) || o;
      if (et) {
        O.__webglFramebuffer = [];
        for (let ht = 0; ht < 6; ht++) if (o && S.mipmaps && S.mipmaps.length > 0) {
          O.__webglFramebuffer[ht] = [];
          for (let xt = 0; xt < S.mipmaps.length; xt++) O.__webglFramebuffer[ht][xt] = r.createFramebuffer();
        } else O.__webglFramebuffer[ht] = r.createFramebuffer();
      } else {
        if (o && S.mipmaps && S.mipmaps.length > 0) {
          O.__webglFramebuffer = [];
          for (let ht = 0; ht < S.mipmaps.length; ht++) O.__webglFramebuffer[ht] = r.createFramebuffer();
        } else O.__webglFramebuffer = r.createFramebuffer();
        if (j) if (i.drawBuffers) {
          let ht = E.texture;
          for (let xt = 0, wt = ht.length; xt < wt; xt++) {
            let Bt = n.get(ht[xt]);
            Bt.__webglTexture === void 0 && (Bt.__webglTexture = r.createTexture(), a.memory.textures++);
          }
        } else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");
        if (o && E.samples > 0 && q(E) === !1) {
          let ht = j ? S : [ S ];
          O.__webglMultisampledFramebuffer = r.createFramebuffer(), O.__webglColorRenderbuffer = [], 
          e.bindFramebuffer(r.FRAMEBUFFER, O.__webglMultisampledFramebuffer);
          for (let xt = 0; xt < ht.length; xt++) {
            let wt = ht[xt];
            O.__webglColorRenderbuffer[xt] = r.createRenderbuffer(), r.bindRenderbuffer(r.RENDERBUFFER, O.__webglColorRenderbuffer[xt]);
            let Bt = s.convert(wt.format, wt.colorSpace), nt = s.convert(wt.type), Jt = M(wt.internalFormat, Bt, nt, wt.colorSpace, E.isXRRenderTarget === !0), Yt = st(E);
            r.renderbufferStorageMultisample(r.RENDERBUFFER, Yt, Jt, E.width, E.height), r.framebufferRenderbuffer(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0 + xt, r.RENDERBUFFER, O.__webglColorRenderbuffer[xt]);
          }
          r.bindRenderbuffer(r.RENDERBUFFER, null), E.depthBuffer && (O.__webglDepthRenderbuffer = r.createRenderbuffer(), 
          Ct(O.__webglDepthRenderbuffer, E, !0)), e.bindFramebuffer(r.FRAMEBUFFER, null);
        }
      }
      if (et) {
        e.bindTexture(r.TEXTURE_CUBE_MAP, it.__webglTexture), H(r.TEXTURE_CUBE_MAP, S, yt);
        for (let ht = 0; ht < 6; ht++) if (o && S.mipmaps && S.mipmaps.length > 0) for (let xt = 0; xt < S.mipmaps.length; xt++) _t(O.__webglFramebuffer[ht][xt], E, S, r.COLOR_ATTACHMENT0, r.TEXTURE_CUBE_MAP_POSITIVE_X + ht, xt); else _t(O.__webglFramebuffer[ht], E, S, r.COLOR_ATTACHMENT0, r.TEXTURE_CUBE_MAP_POSITIVE_X + ht, 0);
        v(S, yt) && x(r.TEXTURE_CUBE_MAP), e.unbindTexture();
      } else if (j) {
        let ht = E.texture;
        for (let xt = 0, wt = ht.length; xt < wt; xt++) {
          let Bt = ht[xt], nt = n.get(Bt);
          e.bindTexture(r.TEXTURE_2D, nt.__webglTexture), H(r.TEXTURE_2D, Bt, yt), _t(O.__webglFramebuffer, E, Bt, r.COLOR_ATTACHMENT0 + xt, r.TEXTURE_2D, 0), 
          v(Bt, yt) && x(r.TEXTURE_2D);
        }
        e.unbindTexture();
      } else {
        let ht = r.TEXTURE_2D;
        if ((E.isWebGL3DRenderTarget || E.isWebGLArrayRenderTarget) && (o ? ht = E.isWebGL3DRenderTarget ? r.TEXTURE_3D : r.TEXTURE_2D_ARRAY : console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")), 
        e.bindTexture(ht, it.__webglTexture), H(ht, S, yt), o && S.mipmaps && S.mipmaps.length > 0) for (let xt = 0; xt < S.mipmaps.length; xt++) _t(O.__webglFramebuffer[xt], E, S, r.COLOR_ATTACHMENT0, ht, xt); else _t(O.__webglFramebuffer, E, S, r.COLOR_ATTACHMENT0, ht, 0);
        v(S, yt) && x(ht), e.unbindTexture();
      }
      E.depthBuffer && St(E);
    }
    function at(E) {
      let S = g(E) || o, O = E.isWebGLMultipleRenderTargets === !0 ? E.texture : [ E.texture ];
      for (let it = 0, et = O.length; it < et; it++) {
        let j = O[it];
        if (v(j, S)) {
          let yt = E.isWebGLCubeRenderTarget ? r.TEXTURE_CUBE_MAP : r.TEXTURE_2D, ht = n.get(j).__webglTexture;
          e.bindTexture(yt, ht), x(yt), e.unbindTexture();
        }
      }
    }
    function Y(E) {
      if (o && E.samples > 0 && q(E) === !1) {
        let S = E.isWebGLMultipleRenderTargets ? E.texture : [ E.texture ], O = E.width, it = E.height, et = r.COLOR_BUFFER_BIT, j = [], yt = E.stencilBuffer ? r.DEPTH_STENCIL_ATTACHMENT : r.DEPTH_ATTACHMENT, ht = n.get(E), xt = E.isWebGLMultipleRenderTargets === !0;
        if (xt) for (let wt = 0; wt < S.length; wt++) e.bindFramebuffer(r.FRAMEBUFFER, ht.__webglMultisampledFramebuffer), 
        r.framebufferRenderbuffer(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0 + wt, r.RENDERBUFFER, null), 
        e.bindFramebuffer(r.FRAMEBUFFER, ht.__webglFramebuffer), r.framebufferTexture2D(r.DRAW_FRAMEBUFFER, r.COLOR_ATTACHMENT0 + wt, r.TEXTURE_2D, null, 0);
        e.bindFramebuffer(r.READ_FRAMEBUFFER, ht.__webglMultisampledFramebuffer), e.bindFramebuffer(r.DRAW_FRAMEBUFFER, ht.__webglFramebuffer);
        for (let wt = 0; wt < S.length; wt++) {
          j.push(r.COLOR_ATTACHMENT0 + wt), E.depthBuffer && j.push(yt);
          let Bt = ht.__ignoreDepthValues !== void 0 ? ht.__ignoreDepthValues : !1;
          if (Bt === !1 && (E.depthBuffer && (et |= r.DEPTH_BUFFER_BIT), E.stencilBuffer && (et |= r.STENCIL_BUFFER_BIT)), 
          xt && r.framebufferRenderbuffer(r.READ_FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.RENDERBUFFER, ht.__webglColorRenderbuffer[wt]), 
          Bt === !0 && (r.invalidateFramebuffer(r.READ_FRAMEBUFFER, [ yt ]), r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER, [ yt ])), 
          xt) {
            let nt = n.get(S[wt]).__webglTexture;
            r.framebufferTexture2D(r.DRAW_FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, nt, 0);
          }
          r.blitFramebuffer(0, 0, O, it, 0, 0, O, it, et, r.NEAREST), c && r.invalidateFramebuffer(r.READ_FRAMEBUFFER, j);
        }
        if (e.bindFramebuffer(r.READ_FRAMEBUFFER, null), e.bindFramebuffer(r.DRAW_FRAMEBUFFER, null), 
        xt) for (let wt = 0; wt < S.length; wt++) {
          e.bindFramebuffer(r.FRAMEBUFFER, ht.__webglMultisampledFramebuffer), r.framebufferRenderbuffer(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0 + wt, r.RENDERBUFFER, ht.__webglColorRenderbuffer[wt]);
          let Bt = n.get(S[wt]).__webglTexture;
          e.bindFramebuffer(r.FRAMEBUFFER, ht.__webglFramebuffer), r.framebufferTexture2D(r.DRAW_FRAMEBUFFER, r.COLOR_ATTACHMENT0 + wt, r.TEXTURE_2D, Bt, 0);
        }
        e.bindFramebuffer(r.DRAW_FRAMEBUFFER, ht.__webglMultisampledFramebuffer);
      }
    }
    function st(E) {
      return Math.min(i.maxSamples, E.samples);
    }
    function q(E) {
      let S = n.get(E);
      return o && E.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && S.__useRenderToTexture !== !1;
    }
    function Et(E) {
      let S = a.render.frame;
      h.get(E) !== S && (h.set(E, S), E.update());
    }
    function pt(E, S) {
      let O = E.colorSpace, it = E.format, et = E.type;
      return E.isCompressedTexture === !0 || E.isVideoTexture === !0 || E.format === ja || O !== an && O !== Qe && ($t.getTransfer(O) === ne ? o === !1 ? t.has("EXT_sRGB") === !0 && it === qe ? (E.format = ja, 
      E.minFilter = ae, E.generateMipmaps = !1) : S = gr.sRGBToLinear(S) : (it !== qe || et !== Fn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", O)), 
      S;
    }
    this.allocateTextureUnit = P, this.resetTextureUnits = Z, this.setTexture2D = B, 
    this.setTexture2DArray = $, this.setTexture3D = J, this.setTextureCube = W, this.rebindTextures = Ut, 
    this.setupRenderTarget = I, this.updateRenderTargetMipmap = at, this.updateMultisampleRenderTarget = Y, 
    this.setupDepthRenderbuffer = St, this.setupFrameBufferTexture = _t, this.useMultisampledRTT = q;
  }
  function _p(r, t, e) {
    let n = e.isWebGL2;
    function i(s, a = Qe) {
      let o, l = $t.getTransfer(a);
      if (s === Fn) return r.UNSIGNED_BYTE;
      if (s === uu) return r.UNSIGNED_SHORT_4_4_4_4;
      if (s === du) return r.UNSIGNED_SHORT_5_5_5_1;
      if (s === Vf) return r.BYTE;
      if (s === kf) return r.SHORT;
      if (s === ml) return r.UNSIGNED_SHORT;
      if (s === hu) return r.INT;
      if (s === Ln) return r.UNSIGNED_INT;
      if (s === We) return r.FLOAT;
      if (s === Le) return n ? r.HALF_FLOAT : (o = t.get("OES_texture_half_float"), o !== null ? o.HALF_FLOAT_OES : null);
      if (s === Hf) return r.ALPHA;
      if (s === qe) return r.RGBA;
      if (s === Gf) return r.LUMINANCE;
      if (s === Wf) return r.LUMINANCE_ALPHA;
      if (s === ei) return r.DEPTH_COMPONENT;
      if (s === Ui) return r.DEPTH_STENCIL;
      if (s === ja) return o = t.get("EXT_sRGB"), o !== null ? o.SRGB_ALPHA_EXT : null;
      if (s === Xf) return r.RED;
      if (s === fu) return r.RED_INTEGER;
      if (s === qf) return r.RG;
      if (s === pu) return r.RG_INTEGER;
      if (s === mu) return r.RGBA_INTEGER;
      if (s === Wa || s === Xa || s === qa || s === Ya) if (l === ne) if (o = t.get("WEBGL_compressed_texture_s3tc_srgb"), 
      o !== null) {
        if (s === Wa) return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;
        if (s === Xa) return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
        if (s === qa) return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
        if (s === Ya) return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
      } else return null; else if (o = t.get("WEBGL_compressed_texture_s3tc"), o !== null) {
        if (s === Wa) return o.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (s === Xa) return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (s === qa) return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (s === Ya) return o.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
      if (s === vc || s === yc || s === Mc || s === Sc) if (o = t.get("WEBGL_compressed_texture_pvrtc"), 
      o !== null) {
        if (s === vc) return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (s === yc) return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (s === Mc) return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (s === Sc) return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
      if (s === gu) return o = t.get("WEBGL_compressed_texture_etc1"), o !== null ? o.COMPRESSED_RGB_ETC1_WEBGL : null;
      if (s === bc || s === Ec) if (o = t.get("WEBGL_compressed_texture_etc"), o !== null) {
        if (s === bc) return l === ne ? o.COMPRESSED_SRGB8_ETC2 : o.COMPRESSED_RGB8_ETC2;
        if (s === Ec) return l === ne ? o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : o.COMPRESSED_RGBA8_ETC2_EAC;
      } else return null;
      if (s === Tc || s === wc || s === Ac || s === Rc || s === Cc || s === Pc || s === Lc || s === Ic || s === Uc || s === Dc || s === Nc || s === Fc || s === Oc || s === Bc) if (o = t.get("WEBGL_compressed_texture_astc"), 
      o !== null) {
        if (s === Tc) return l === ne ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : o.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (s === wc) return l === ne ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : o.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (s === Ac) return l === ne ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : o.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (s === Rc) return l === ne ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : o.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (s === Cc) return l === ne ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : o.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (s === Pc) return l === ne ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : o.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (s === Lc) return l === ne ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : o.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (s === Ic) return l === ne ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : o.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (s === Uc) return l === ne ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : o.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (s === Dc) return l === ne ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : o.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (s === Nc) return l === ne ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : o.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (s === Fc) return l === ne ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : o.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (s === Oc) return l === ne ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : o.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (s === Bc) return l === ne ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : o.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
      if (s === Za || s === zc || s === Vc) if (o = t.get("EXT_texture_compression_bptc"), 
      o !== null) {
        if (s === Za) return l === ne ? o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : o.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (s === zc) return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (s === Vc) return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
      if (s === Yf || s === kc || s === Hc || s === Gc) if (o = t.get("EXT_texture_compression_rgtc"), 
      o !== null) {
        if (s === Za) return o.COMPRESSED_RED_RGTC1_EXT;
        if (s === kc) return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (s === Hc) return o.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (s === Gc) return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
      return s === ti ? n ? r.UNSIGNED_INT_24_8 : (o = t.get("WEBGL_depth_texture"), o !== null ? o.UNSIGNED_INT_24_8_WEBGL : null) : r[s] !== void 0 ? r[s] : null;
    }
    return {
      convert: i
    };
  }
  var so = class extends ve {
    constructor(t = []) {
      super(), this.isArrayCamera = !0, this.cameras = t;
    }
  }, jn = class extends Qt {
    constructor() {
      super(), this.isGroup = !0, this.type = "Group";
    }
  }, vv = {
    type: "move"
  }, js = class {
    constructor() {
      this._targetRay = null, this._grip = null, this._hand = null;
    }
    getHandSpace() {
      return this._hand === null && (this._hand = new jn, this._hand.matrixAutoUpdate = !1, 
      this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = {
        pinching: !1
      }), this._hand;
    }
    getTargetRaySpace() {
      return this._targetRay === null && (this._targetRay = new jn, this._targetRay.matrixAutoUpdate = !1, 
      this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new A, 
      this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new A), 
      this._targetRay;
    }
    getGripSpace() {
      return this._grip === null && (this._grip = new jn, this._grip.matrixAutoUpdate = !1, 
      this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new A, 
      this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new A), this._grip;
    }
    dispatchEvent(t) {
      return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), 
      this._hand !== null && this._hand.dispatchEvent(t), this;
    }
    connect(t) {
      if (t && t.hand) {
        let e = this._hand;
        if (e) for (let n of t.hand.values()) this._getHandJoint(e, n);
      }
      return this.dispatchEvent({
        type: "connected",
        data: t
      }), this;
    }
    disconnect(t) {
      return this.dispatchEvent({
        type: "disconnected",
        data: t
      }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), 
      this._hand !== null && (this._hand.visible = !1), this;
    }
    update(t, e, n) {
      let i = null, s = null, a = null, o = this._targetRay, l = this._grip, c = this._hand;
      if (t && e.session.visibilityState !== "visible-blurred") {
        if (c && t.hand) {
          a = !0;
          for (let _ of t.hand.values()) {
            let g = e.getJointPose(_, n), p = this._getHandJoint(c, _);
            g !== null && (p.matrix.fromArray(g.transform.matrix), p.matrix.decompose(p.position, p.rotation, p.scale), 
            p.matrixWorldNeedsUpdate = !0, p.jointRadius = g.radius), p.visible = g !== null;
          }
          let h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], d = h.position.distanceTo(u.position), f = .02, m = .005;
          c.inputState.pinching && d > f + m ? (c.inputState.pinching = !1, this.dispatchEvent({
            type: "pinchend",
            handedness: t.handedness,
            target: this
          })) : !c.inputState.pinching && d <= f - m && (c.inputState.pinching = !0, this.dispatchEvent({
            type: "pinchstart",
            handedness: t.handedness,
            target: this
          }));
        } else l !== null && t.gripSpace && (s = e.getPose(t.gripSpace, n), s !== null && (l.matrix.fromArray(s.transform.matrix), 
        l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, 
        s.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(s.linearVelocity)) : l.hasLinearVelocity = !1, 
        s.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(s.angularVelocity)) : l.hasAngularVelocity = !1));
        o !== null && (i = e.getPose(t.targetRaySpace, n), i === null && s !== null && (i = s), 
        i !== null && (o.matrix.fromArray(i.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), 
        o.matrixWorldNeedsUpdate = !0, i.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(i.linearVelocity)) : o.hasLinearVelocity = !1, 
        i.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(i.angularVelocity)) : o.hasAngularVelocity = !1, 
        this.dispatchEvent(vv)));
      }
      return o !== null && (o.visible = i !== null), l !== null && (l.visible = s !== null), 
      c !== null && (c.visible = a !== null), this;
    }
    _getHandJoint(t, e) {
      if (t.joints[e.jointName] === void 0) {
        let n = new jn;
        n.matrixAutoUpdate = !1, n.visible = !1, t.joints[e.jointName] = n, t.add(n);
      }
      return t.joints[e.jointName];
    }
  }, ch = class extends pn {
    constructor(t, e) {
      super();
      let n = this, i = null, s = 1, a = null, o = "local-floor", l = 1, c = null, h = null, u = null, d = null, f = null, m = null, _ = e.getContextAttributes(), g = null, p = null, v = [], x = [], M = new X, C = null, w = new ve;
      w.layers.enable(1), w.viewport = new ee;
      let R = new ve;
      R.layers.enable(2), R.viewport = new ee;
      let L = [ w, R ], y = new so;
      y.layers.enable(1), y.layers.enable(2);
      let b = null, D = null;
      this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(H) {
        let Q = v[H];
        return Q === void 0 && (Q = new js, v[H] = Q), Q.getTargetRaySpace();
      }, this.getControllerGrip = function(H) {
        let Q = v[H];
        return Q === void 0 && (Q = new js, v[H] = Q), Q.getGripSpace();
      }, this.getHand = function(H) {
        let Q = v[H];
        return Q === void 0 && (Q = new js, v[H] = Q), Q.getHandSpace();
      };
      function V(H) {
        let Q = x.indexOf(H.inputSource);
        if (Q === -1) return;
        let ft = v[Q];
        ft !== void 0 && (ft.update(H.inputSource, H.frame, c || a), ft.dispatchEvent({
          type: H.type,
          data: H.inputSource
        }));
      }
      function Z() {
        i.removeEventListener("select", V), i.removeEventListener("selectstart", V), i.removeEventListener("selectend", V), 
        i.removeEventListener("squeeze", V), i.removeEventListener("squeezestart", V), i.removeEventListener("squeezeend", V), 
        i.removeEventListener("end", Z), i.removeEventListener("inputsourceschange", P);
        for (let H = 0; H < v.length; H++) {
          let Q = x[H];
          Q !== null && (x[H] = null, v[H].disconnect(Q));
        }
        b = null, D = null, t.setRenderTarget(g), f = null, d = null, u = null, i = null, 
        p = null, rt.stop(), n.isPresenting = !1, t.setPixelRatio(C), t.setSize(M.width, M.height, !1), 
        n.dispatchEvent({
          type: "sessionend"
        });
      }
      this.setFramebufferScaleFactor = function(H) {
        s = H, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
      }, this.setReferenceSpaceType = function(H) {
        o = H, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
      }, this.getReferenceSpace = function() {
        return c || a;
      }, this.setReferenceSpace = function(H) {
        c = H;
      }, this.getBaseLayer = function() {
        return d !== null ? d : f;
      }, this.getBinding = function() {
        return u;
      }, this.getFrame = function() {
        return m;
      }, this.getSession = function() {
        return i;
      }, this.setSession = async function(H) {
        if (i = H, i !== null) {
          if (g = t.getRenderTarget(), i.addEventListener("select", V), i.addEventListener("selectstart", V), 
          i.addEventListener("selectend", V), i.addEventListener("squeeze", V), i.addEventListener("squeezestart", V), 
          i.addEventListener("squeezeend", V), i.addEventListener("end", Z), i.addEventListener("inputsourceschange", P), 
          _.xrCompatible !== !0 && await e.makeXRCompatible(), C = t.getPixelRatio(), t.getSize(M), 
          i.renderState.layers === void 0 || t.capabilities.isWebGL2 === !1) {
            let Q = {
              antialias: i.renderState.layers === void 0 ? _.antialias : !0,
              alpha: !0,
              depth: _.depth,
              stencil: _.stencil,
              framebufferScaleFactor: s
            };
            f = new XRWebGLLayer(i, e, Q), i.updateRenderState({
              baseLayer: f
            }), t.setPixelRatio(1), t.setSize(f.framebufferWidth, f.framebufferHeight, !1), 
            p = new Me(f.framebufferWidth, f.framebufferHeight, {
              format: qe,
              type: Fn,
              colorSpace: t.outputColorSpace,
              stencilBuffer: _.stencil
            });
          } else {
            let Q = null, ft = null, Mt = null;
            _.depth && (Mt = _.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, Q = _.stencil ? Ui : ei, 
            ft = _.stencil ? ti : Ln);
            let _t = {
              colorFormat: e.RGBA8,
              depthFormat: Mt,
              scaleFactor: s
            };
            u = new XRWebGLBinding(i, e), d = u.createProjectionLayer(_t), i.updateRenderState({
              layers: [ d ]
            }), t.setPixelRatio(1), t.setSize(d.textureWidth, d.textureHeight, !1), p = new Me(d.textureWidth, d.textureHeight, {
              format: qe,
              type: Fn,
              depthTexture: new br(d.textureWidth, d.textureHeight, ft, void 0, void 0, void 0, void 0, void 0, void 0, Q),
              stencilBuffer: _.stencil,
              colorSpace: t.outputColorSpace,
              samples: _.antialias ? 4 : 0
            });
            let Ct = t.properties.get(p);
            Ct.__ignoreDepthValues = d.ignoreDepthValues;
          }
          p.isXRRenderTarget = !0, this.setFoveation(l), c = null, a = await i.requestReferenceSpace(o), 
          rt.setContext(i), rt.start(), n.isPresenting = !0, n.dispatchEvent({
            type: "sessionstart"
          });
        }
      }, this.getEnvironmentBlendMode = function() {
        if (i !== null) return i.environmentBlendMode;
      };
      function P(H) {
        for (let Q = 0; Q < H.removed.length; Q++) {
          let ft = H.removed[Q], Mt = x.indexOf(ft);
          Mt >= 0 && (x[Mt] = null, v[Mt].disconnect(ft));
        }
        for (let Q = 0; Q < H.added.length; Q++) {
          let ft = H.added[Q], Mt = x.indexOf(ft);
          if (Mt === -1) {
            for (let Ct = 0; Ct < v.length; Ct++) if (Ct >= x.length) {
              x.push(ft), Mt = Ct;
              break;
            } else if (x[Ct] === null) {
              x[Ct] = ft, Mt = Ct;
              break;
            }
            if (Mt === -1) break;
          }
          let _t = v[Mt];
          _t && _t.connect(ft);
        }
      }
      let N = new A, B = new A;
      function $(H, Q, ft) {
        N.setFromMatrixPosition(Q.matrixWorld), B.setFromMatrixPosition(ft.matrixWorld);
        let Mt = N.distanceTo(B), _t = Q.projectionMatrix.elements, Ct = ft.projectionMatrix.elements, Nt = _t[14] / (_t[10] - 1), St = _t[14] / (_t[10] + 1), Ut = (_t[9] + 1) / _t[5], I = (_t[9] - 1) / _t[5], at = (_t[8] - 1) / _t[0], Y = (Ct[8] + 1) / Ct[0], st = Nt * at, q = Nt * Y, Et = Mt / (-at + Y), pt = Et * -at;
        Q.matrixWorld.decompose(H.position, H.quaternion, H.scale), H.translateX(pt), H.translateZ(Et), 
        H.matrixWorld.compose(H.position, H.quaternion, H.scale), H.matrixWorldInverse.copy(H.matrixWorld).invert();
        let E = Nt + Et, S = St + Et, O = st - pt, it = q + (Mt - pt), et = Ut * St / S * E, j = I * St / S * E;
        H.projectionMatrix.makePerspective(O, it, et, j, E, S), H.projectionMatrixInverse.copy(H.projectionMatrix).invert();
      }
      function J(H, Q) {
        Q === null ? H.matrixWorld.copy(H.matrix) : H.matrixWorld.multiplyMatrices(Q.matrixWorld, H.matrix), 
        H.matrixWorldInverse.copy(H.matrixWorld).invert();
      }
      this.updateCamera = function(H) {
        if (i === null) return;
        y.near = R.near = w.near = H.near, y.far = R.far = w.far = H.far, (b !== y.near || D !== y.far) && (i.updateRenderState({
          depthNear: y.near,
          depthFar: y.far
        }), b = y.near, D = y.far);
        let Q = H.parent, ft = y.cameras;
        J(y, Q);
        for (let Mt = 0; Mt < ft.length; Mt++) J(ft[Mt], Q);
        ft.length === 2 ? $(y, w, R) : y.projectionMatrix.copy(w.projectionMatrix), W(H, y, Q);
      };
      function W(H, Q, ft) {
        ft === null ? H.matrix.copy(Q.matrixWorld) : (H.matrix.copy(ft.matrixWorld), H.matrix.invert(), 
        H.matrix.multiply(Q.matrixWorld)), H.matrix.decompose(H.position, H.quaternion, H.scale), 
        H.updateMatrixWorld(!0), H.projectionMatrix.copy(Q.projectionMatrix), H.projectionMatrixInverse.copy(Q.projectionMatrixInverse), 
        H.isPerspectiveCamera && (H.fov = xs * 2 * Math.atan(1 / H.projectionMatrix.elements[5]), 
        H.zoom = 1);
      }
      this.getCamera = function() {
        return y;
      }, this.getFoveation = function() {
        if (!(d === null && f === null)) return l;
      }, this.setFoveation = function(H) {
        l = H, d !== null && (d.fixedFoveation = H), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = H);
      };
      let K = null;
      function tt(H, Q) {
        if (h = Q.getViewerPose(c || a), m = Q, h !== null) {
          let ft = h.views;
          f !== null && (t.setRenderTargetFramebuffer(p, f.framebuffer), t.setRenderTarget(p));
          let Mt = !1;
          ft.length !== y.cameras.length && (y.cameras.length = 0, Mt = !0);
          for (let _t = 0; _t < ft.length; _t++) {
            let Ct = ft[_t], Nt = null;
            if (f !== null) Nt = f.getViewport(Ct); else {
              let Ut = u.getViewSubImage(d, Ct);
              Nt = Ut.viewport, _t === 0 && (t.setRenderTargetTextures(p, Ut.colorTexture, d.ignoreDepthValues ? void 0 : Ut.depthStencilTexture), 
              t.setRenderTarget(p));
            }
            let St = L[_t];
            St === void 0 && (St = new ve, St.layers.enable(_t), St.viewport = new ee, L[_t] = St), 
            St.matrix.fromArray(Ct.transform.matrix), St.matrix.decompose(St.position, St.quaternion, St.scale), 
            St.projectionMatrix.fromArray(Ct.projectionMatrix), St.projectionMatrixInverse.copy(St.projectionMatrix).invert(), 
            St.viewport.set(Nt.x, Nt.y, Nt.width, Nt.height), _t === 0 && (y.matrix.copy(St.matrix), 
            y.matrix.decompose(y.position, y.quaternion, y.scale)), Mt === !0 && y.cameras.push(St);
          }
        }
        for (let ft = 0; ft < v.length; ft++) {
          let Mt = x[ft], _t = v[ft];
          Mt !== null && _t !== void 0 && _t.update(Mt, Q, c || a);
        }
        K && K(H, Q), Q.detectedPlanes && n.dispatchEvent({
          type: "planesdetected",
          data: Q
        }), m = null;
      }
      let rt = new up;
      rt.setAnimationLoop(tt), this.setAnimationLoop = function(H) {
        K = H;
      }, this.dispose = function() {};
    }
  };
  function yv(r, t) {
    function e(g, p) {
      g.matrixAutoUpdate === !0 && g.updateMatrix(), p.value.copy(g.matrix);
    }
    function n(g, p) {
      p.color.getRGB(g.fogColor.value, hp(r)), p.isFog ? (g.fogNear.value = p.near, g.fogFar.value = p.far) : p.isFogExp2 && (g.fogDensity.value = p.density);
    }
    function i(g, p, v, x, M) {
      p.isMeshBasicMaterial || p.isMeshLambertMaterial ? s(g, p) : p.isMeshToonMaterial ? (s(g, p), 
      u(g, p)) : p.isMeshPhongMaterial ? (s(g, p), h(g, p)) : p.isMeshStandardMaterial ? (s(g, p), 
      d(g, p), p.isMeshPhysicalMaterial && f(g, p, M)) : p.isMeshMatcapMaterial ? (s(g, p), 
      m(g, p)) : p.isMeshDepthMaterial ? s(g, p) : p.isMeshDistanceMaterial ? (s(g, p), 
      _(g, p)) : p.isMeshNormalMaterial ? s(g, p) : p.isLineBasicMaterial ? (a(g, p), 
      p.isLineDashedMaterial && o(g, p)) : p.isPointsMaterial ? l(g, p, v, x) : p.isSpriteMaterial ? c(g, p) : p.isShadowMaterial ? (g.color.value.copy(p.color), 
      g.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = !1);
    }
    function s(g, p) {
      g.opacity.value = p.opacity, p.color && g.diffuse.value.copy(p.color), p.emissive && g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity), 
      p.map && (g.map.value = p.map, e(p.map, g.mapTransform)), p.alphaMap && (g.alphaMap.value = p.alphaMap, 
      e(p.alphaMap, g.alphaMapTransform)), p.bumpMap && (g.bumpMap.value = p.bumpMap, 
      e(p.bumpMap, g.bumpMapTransform), g.bumpScale.value = p.bumpScale, p.side === Ce && (g.bumpScale.value *= -1)), 
      p.normalMap && (g.normalMap.value = p.normalMap, e(p.normalMap, g.normalMapTransform), 
      g.normalScale.value.copy(p.normalScale), p.side === Ce && g.normalScale.value.negate()), 
      p.displacementMap && (g.displacementMap.value = p.displacementMap, e(p.displacementMap, g.displacementMapTransform), 
      g.displacementScale.value = p.displacementScale, g.displacementBias.value = p.displacementBias), 
      p.emissiveMap && (g.emissiveMap.value = p.emissiveMap, e(p.emissiveMap, g.emissiveMapTransform)), 
      p.specularMap && (g.specularMap.value = p.specularMap, e(p.specularMap, g.specularMapTransform)), 
      p.alphaTest > 0 && (g.alphaTest.value = p.alphaTest);
      let v = t.get(p).envMap;
      if (v && (g.envMap.value = v, g.flipEnvMap.value = v.isCubeTexture && v.isRenderTargetTexture === !1 ? -1 : 1, 
      g.reflectivity.value = p.reflectivity, g.ior.value = p.ior, g.refractionRatio.value = p.refractionRatio), 
      p.lightMap) {
        g.lightMap.value = p.lightMap;
        let x = r._useLegacyLights === !0 ? Math.PI : 1;
        g.lightMapIntensity.value = p.lightMapIntensity * x, e(p.lightMap, g.lightMapTransform);
      }
      p.aoMap && (g.aoMap.value = p.aoMap, g.aoMapIntensity.value = p.aoMapIntensity, 
      e(p.aoMap, g.aoMapTransform));
    }
    function a(g, p) {
      g.diffuse.value.copy(p.color), g.opacity.value = p.opacity, p.map && (g.map.value = p.map, 
      e(p.map, g.mapTransform));
    }
    function o(g, p) {
      g.dashSize.value = p.dashSize, g.totalSize.value = p.dashSize + p.gapSize, g.scale.value = p.scale;
    }
    function l(g, p, v, x) {
      g.diffuse.value.copy(p.color), g.opacity.value = p.opacity, g.size.value = p.size * v, 
      g.scale.value = x * .5, p.map && (g.map.value = p.map, e(p.map, g.uvTransform)), 
      p.alphaMap && (g.alphaMap.value = p.alphaMap, e(p.alphaMap, g.alphaMapTransform)), 
      p.alphaTest > 0 && (g.alphaTest.value = p.alphaTest);
    }
    function c(g, p) {
      g.diffuse.value.copy(p.color), g.opacity.value = p.opacity, g.rotation.value = p.rotation, 
      p.map && (g.map.value = p.map, e(p.map, g.mapTransform)), p.alphaMap && (g.alphaMap.value = p.alphaMap, 
      e(p.alphaMap, g.alphaMapTransform)), p.alphaTest > 0 && (g.alphaTest.value = p.alphaTest);
    }
    function h(g, p) {
      g.specular.value.copy(p.specular), g.shininess.value = Math.max(p.shininess, 1e-4);
    }
    function u(g, p) {
      p.gradientMap && (g.gradientMap.value = p.gradientMap);
    }
    function d(g, p) {
      g.metalness.value = p.metalness, p.metalnessMap && (g.metalnessMap.value = p.metalnessMap, 
      e(p.metalnessMap, g.metalnessMapTransform)), g.roughness.value = p.roughness, p.roughnessMap && (g.roughnessMap.value = p.roughnessMap, 
      e(p.roughnessMap, g.roughnessMapTransform)), t.get(p).envMap && (g.envMapIntensity.value = p.envMapIntensity);
    }
    function f(g, p, v) {
      g.ior.value = p.ior, p.sheen > 0 && (g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen), 
      g.sheenRoughness.value = p.sheenRoughness, p.sheenColorMap && (g.sheenColorMap.value = p.sheenColorMap, 
      e(p.sheenColorMap, g.sheenColorMapTransform)), p.sheenRoughnessMap && (g.sheenRoughnessMap.value = p.sheenRoughnessMap, 
      e(p.sheenRoughnessMap, g.sheenRoughnessMapTransform))), p.clearcoat > 0 && (g.clearcoat.value = p.clearcoat, 
      g.clearcoatRoughness.value = p.clearcoatRoughness, p.clearcoatMap && (g.clearcoatMap.value = p.clearcoatMap, 
      e(p.clearcoatMap, g.clearcoatMapTransform)), p.clearcoatRoughnessMap && (g.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap, 
      e(p.clearcoatRoughnessMap, g.clearcoatRoughnessMapTransform)), p.clearcoatNormalMap && (g.clearcoatNormalMap.value = p.clearcoatNormalMap, 
      e(p.clearcoatNormalMap, g.clearcoatNormalMapTransform), g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), 
      p.side === Ce && g.clearcoatNormalScale.value.negate())), p.iridescence > 0 && (g.iridescence.value = p.iridescence, 
      g.iridescenceIOR.value = p.iridescenceIOR, g.iridescenceThicknessMinimum.value = p.iridescenceThicknessRange[0], 
      g.iridescenceThicknessMaximum.value = p.iridescenceThicknessRange[1], p.iridescenceMap && (g.iridescenceMap.value = p.iridescenceMap, 
      e(p.iridescenceMap, g.iridescenceMapTransform)), p.iridescenceThicknessMap && (g.iridescenceThicknessMap.value = p.iridescenceThicknessMap, 
      e(p.iridescenceThicknessMap, g.iridescenceThicknessMapTransform))), p.transmission > 0 && (g.transmission.value = p.transmission, 
      g.transmissionSamplerMap.value = v.texture, g.transmissionSamplerSize.value.set(v.width, v.height), 
      p.transmissionMap && (g.transmissionMap.value = p.transmissionMap, e(p.transmissionMap, g.transmissionMapTransform)), 
      g.thickness.value = p.thickness, p.thicknessMap && (g.thicknessMap.value = p.thicknessMap, 
      e(p.thicknessMap, g.thicknessMapTransform)), g.attenuationDistance.value = p.attenuationDistance, 
      g.attenuationColor.value.copy(p.attenuationColor)), p.anisotropy > 0 && (g.anisotropyVector.value.set(p.anisotropy * Math.cos(p.anisotropyRotation), p.anisotropy * Math.sin(p.anisotropyRotation)), 
      p.anisotropyMap && (g.anisotropyMap.value = p.anisotropyMap, e(p.anisotropyMap, g.anisotropyMapTransform))), 
      g.specularIntensity.value = p.specularIntensity, g.specularColor.value.copy(p.specularColor), 
      p.specularColorMap && (g.specularColorMap.value = p.specularColorMap, e(p.specularColorMap, g.specularColorMapTransform)), 
      p.specularIntensityMap && (g.specularIntensityMap.value = p.specularIntensityMap, 
      e(p.specularIntensityMap, g.specularIntensityMapTransform));
    }
    function m(g, p) {
      p.matcap && (g.matcap.value = p.matcap);
    }
    function _(g, p) {
      let v = t.get(p).light;
      g.referencePosition.value.setFromMatrixPosition(v.matrixWorld), g.nearDistance.value = v.shadow.camera.near, 
      g.farDistance.value = v.shadow.camera.far;
    }
    return {
      refreshFogUniforms: n,
      refreshMaterialUniforms: i
    };
  }
  function Mv(r, t, e, n) {
    let i = {}, s = {}, a = [], o = e.isWebGL2 ? r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS) : 0;
    function l(v, x) {
      let M = x.program;
      n.uniformBlockBinding(v, M);
    }
    function c(v, x) {
      let M = i[v.id];
      M === void 0 && (m(v), M = h(v), i[v.id] = M, v.addEventListener("dispose", g));
      let C = x.program;
      n.updateUBOMapping(v, C);
      let w = t.render.frame;
      s[v.id] !== w && (d(v), s[v.id] = w);
    }
    function h(v) {
      let x = u();
      v.__bindingPointIndex = x;
      let M = r.createBuffer(), C = v.__size, w = v.usage;
      return r.bindBuffer(r.UNIFORM_BUFFER, M), r.bufferData(r.UNIFORM_BUFFER, C, w), 
      r.bindBuffer(r.UNIFORM_BUFFER, null), r.bindBufferBase(r.UNIFORM_BUFFER, x, M), 
      M;
    }
    function u() {
      for (let v = 0; v < o; v++) if (a.indexOf(v) === -1) return a.push(v), v;
      return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 
      0;
    }
    function d(v) {
      let x = i[v.id], M = v.uniforms, C = v.__cache;
      r.bindBuffer(r.UNIFORM_BUFFER, x);
      for (let w = 0, R = M.length; w < R; w++) {
        let L = Array.isArray(M[w]) ? M[w] : [ M[w] ];
        for (let y = 0, b = L.length; y < b; y++) {
          let D = L[y];
          if (f(D, w, y, C) === !0) {
            let V = D.__offset, Z = Array.isArray(D.value) ? D.value : [ D.value ], P = 0;
            for (let N = 0; N < Z.length; N++) {
              let B = Z[N], $ = _(B);
              typeof B == "number" || typeof B == "boolean" ? (D.__data[0] = B, r.bufferSubData(r.UNIFORM_BUFFER, V + P, D.__data)) : B.isMatrix3 ? (D.__data[0] = B.elements[0], 
              D.__data[1] = B.elements[1], D.__data[2] = B.elements[2], D.__data[3] = 0, D.__data[4] = B.elements[3], 
              D.__data[5] = B.elements[4], D.__data[6] = B.elements[5], D.__data[7] = 0, D.__data[8] = B.elements[6], 
              D.__data[9] = B.elements[7], D.__data[10] = B.elements[8], D.__data[11] = 0) : (B.toArray(D.__data, P), 
              P += $.storage / Float32Array.BYTES_PER_ELEMENT);
            }
            r.bufferSubData(r.UNIFORM_BUFFER, V, D.__data);
          }
        }
      }
      r.bindBuffer(r.UNIFORM_BUFFER, null);
    }
    function f(v, x, M, C) {
      let w = v.value, R = x + "_" + M;
      if (C[R] === void 0) return typeof w == "number" || typeof w == "boolean" ? C[R] = w : C[R] = w.clone(), 
      !0;
      {
        let L = C[R];
        if (typeof w == "number" || typeof w == "boolean") {
          if (L !== w) return C[R] = w, !0;
        } else if (L.equals(w) === !1) return L.copy(w), !0;
      }
      return !1;
    }
    function m(v) {
      let x = v.uniforms, M = 0, C = 16;
      for (let R = 0, L = x.length; R < L; R++) {
        let y = Array.isArray(x[R]) ? x[R] : [ x[R] ];
        for (let b = 0, D = y.length; b < D; b++) {
          let V = y[b], Z = Array.isArray(V.value) ? V.value : [ V.value ];
          for (let P = 0, N = Z.length; P < N; P++) {
            let B = Z[P], $ = _(B), J = M % C;
            J !== 0 && C - J < $.boundary && (M += C - J), V.__data = new Float32Array($.storage / Float32Array.BYTES_PER_ELEMENT), 
            V.__offset = M, M += $.storage;
          }
        }
      }
      let w = M % C;
      return w > 0 && (M += C - w), v.__size = M, v.__cache = {}, this;
    }
    function _(v) {
      let x = {
        boundary: 0,
        storage: 0
      };
      return typeof v == "number" || typeof v == "boolean" ? (x.boundary = 4, x.storage = 4) : v.isVector2 ? (x.boundary = 8, 
      x.storage = 8) : v.isVector3 || v.isColor ? (x.boundary = 16, x.storage = 12) : v.isVector4 ? (x.boundary = 16, 
      x.storage = 16) : v.isMatrix3 ? (x.boundary = 48, x.storage = 48) : v.isMatrix4 ? (x.boundary = 64, 
      x.storage = 64) : v.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", v), 
      x;
    }
    function g(v) {
      let x = v.target;
      x.removeEventListener("dispose", g);
      let M = a.indexOf(x.__bindingPointIndex);
      a.splice(M, 1), r.deleteBuffer(i[x.id]), delete i[x.id], delete s[x.id];
    }
    function p() {
      for (let v in i) r.deleteBuffer(i[v]);
      a = [], i = {}, s = {};
    }
    return {
      bind: l,
      update: c,
      dispose: p
    };
  }
  var ro = class {
    constructor(t = {}) {
      let {canvas: e = lp(), context: n = null, depth: i = !0, stencil: s = !0, alpha: a = !1, antialias: o = !1, premultipliedAlpha: l = !0, preserveDrawingBuffer: c = !1, powerPreference: h = "default", failIfMajorPerformanceCaveat: u = !1} = t;
      this.isWebGLRenderer = !0;
      let d;
      n !== null ? d = n.getContextAttributes().alpha : d = a;
      let f = new Uint32Array(4), m = new Int32Array(4), _ = null, g = null, p = [], v = [];
      this.domElement = e, this.debug = {
        checkShaderErrors: !0,
        onShaderError: null
      }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, 
      this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, 
      this._outputColorSpace = xe, this._useLegacyLights = !1, this.toneMapping = Nn, 
      this.toneMappingExposure = 1;
      let x = this, M = !1, C = 0, w = 0, R = null, L = -1, y = null, b = new ee, D = new ee, V = null, Z = new ct(0), P = 0, N = e.width, B = e.height, $ = 1, J = null, W = null, K = new ee(0, 0, N, B), tt = new ee(0, 0, N, B), rt = !1, H = new Ni, Q = !1, ft = !1, Mt = null, _t = new Lt, Ct = new X, Nt = new A, St = {
        background: null,
        fog: null,
        environment: null,
        overrideMaterial: null,
        isScene: !0
      };
      function Ut() {
        return R === null ? $ : 1;
      }
      let I = n;
      function at(T, F) {
        for (let k = 0; k < T.length; k++) {
          let G = T[k], z = e.getContext(G, F);
          if (z !== null) return z;
        }
        return null;
      }
      try {
        let T = {
          alpha: !0,
          depth: i,
          stencil: s,
          antialias: o,
          premultipliedAlpha: l,
          preserveDrawingBuffer: c,
          powerPreference: h,
          failIfMajorPerformanceCaveat: u
        };
        if ("setAttribute" in e && e.setAttribute("data-engine", `three.js r${ll}`), e.addEventListener("webglcontextlost", lt, !1), 
        e.addEventListener("webglcontextrestored", U, !1), e.addEventListener("webglcontextcreationerror", ut, !1), 
        I === null) {
          let F = [ "webgl2", "webgl", "experimental-webgl" ];
          if (x.isWebGL1Renderer === !0 && F.shift(), I = at(F, T), I === null) throw at(F) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
        }
        typeof WebGLRenderingContext < "u" && I instanceof WebGLRenderingContext && console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."), 
        I.getShaderPrecisionFormat === void 0 && (I.getShaderPrecisionFormat = function() {
          return {
            rangeMin: 1,
            rangeMax: 1,
            precision: 1
          };
        });
      } catch (T) {
        throw console.error("THREE.WebGLRenderer: " + T.message), T;
      }
      let Y, st, q, Et, pt, E, S, O, it, et, j, yt, ht, xt, wt, Bt, nt, Jt, Yt, Dt, Tt, vt, Ht, jt;
      function ce() {
        Y = new k0(I), st = new N0(I, Y, t), Y.init(st), vt = new _p(I, Y, st), q = new _v(I, Y, st), 
        Et = new W0(I), pt = new rv, E = new xv(I, Y, q, pt, st, vt, Et), S = new O0(x), 
        O = new V0(x), it = new Qm(I, st), Ht = new U0(I, Y, it, st), et = new H0(I, it, Et, Ht), 
        j = new Z0(I, et, it, Et), Yt = new Y0(I, st, E), Bt = new F0(pt), yt = new sv(x, S, O, Y, st, Ht, Bt), 
        ht = new yv(x, pt), xt = new ov, wt = new fv(Y, st), Jt = new I0(x, S, O, q, j, d, l), 
        nt = new gv(x, j, st), jt = new Mv(I, Et, st, q), Dt = new D0(I, Y, Et, st), Tt = new G0(I, Y, Et, st), 
        Et.programs = yt.programs, x.capabilities = st, x.extensions = Y, x.properties = pt, 
        x.renderLists = xt, x.shadowMap = nt, x.state = q, x.info = Et;
      }
      ce();
      let Xt = new ch(x, I);
      this.xr = Xt, this.getContext = function() {
        return I;
      }, this.getContextAttributes = function() {
        return I.getContextAttributes();
      }, this.forceContextLoss = function() {
        let T = Y.get("WEBGL_lose_context");
        T && T.loseContext();
      }, this.forceContextRestore = function() {
        let T = Y.get("WEBGL_lose_context");
        T && T.restoreContext();
      }, this.getPixelRatio = function() {
        return $;
      }, this.setPixelRatio = function(T) {
        T !== void 0 && ($ = T, this.setSize(N, B, !1));
      }, this.getSize = function(T) {
        return T.set(N, B);
      }, this.setSize = function(T, F, k = !0) {
        if (Xt.isPresenting) {
          console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
          return;
        }
        N = T, B = F, e.width = Math.floor(T * $), e.height = Math.floor(F * $), k === !0 && (e.style.width = T + "px", 
        e.style.height = F + "px"), this.setViewport(0, 0, T, F);
      }, this.getDrawingBufferSize = function(T) {
        return T.set(N * $, B * $).floor();
      }, this.setDrawingBufferSize = function(T, F, k) {
        N = T, B = F, $ = k, e.width = Math.floor(T * k), e.height = Math.floor(F * k), 
        this.setViewport(0, 0, T, F);
      }, this.getCurrentViewport = function(T) {
        return T.copy(b);
      }, this.getViewport = function(T) {
        return T.copy(K);
      }, this.setViewport = function(T, F, k, G) {
        T.isVector4 ? K.set(T.x, T.y, T.z, T.w) : K.set(T, F, k, G), q.viewport(b.copy(K).multiplyScalar($).floor());
      }, this.getScissor = function(T) {
        return T.copy(tt);
      }, this.setScissor = function(T, F, k, G) {
        T.isVector4 ? tt.set(T.x, T.y, T.z, T.w) : tt.set(T, F, k, G), q.scissor(D.copy(tt).multiplyScalar($).floor());
      }, this.getScissorTest = function() {
        return rt;
      }, this.setScissorTest = function(T) {
        q.setScissorTest(rt = T);
      }, this.setOpaqueSort = function(T) {
        J = T;
      }, this.setTransparentSort = function(T) {
        W = T;
      }, this.getClearColor = function(T) {
        return T.copy(Jt.getClearColor());
      }, this.setClearColor = function() {
        Jt.setClearColor.apply(Jt, arguments);
      }, this.getClearAlpha = function() {
        return Jt.getClearAlpha();
      }, this.setClearAlpha = function() {
        Jt.setClearAlpha.apply(Jt, arguments);
      }, this.clear = function(T = !0, F = !0, k = !0) {
        let G = 0;
        if (T) {
          let z = !1;
          if (R !== null) {
            let mt = R.texture.format;
            z = mt === mu || mt === pu || mt === fu;
          }
          if (z) {
            let mt = R.texture.type, bt = mt === Fn || mt === Ln || mt === ml || mt === ti || mt === uu || mt === du, Rt = Jt.getClearColor(), It = Jt.getClearAlpha(), Wt = Rt.r, Ft = Rt.g, zt = Rt.b;
            bt ? (f[0] = Wt, f[1] = Ft, f[2] = zt, f[3] = It, I.clearBufferuiv(I.COLOR, 0, f)) : (m[0] = Wt, 
            m[1] = Ft, m[2] = zt, m[3] = It, I.clearBufferiv(I.COLOR, 0, m));
          } else G |= I.COLOR_BUFFER_BIT;
        }
        F && (G |= I.DEPTH_BUFFER_BIT), k && (G |= I.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), 
        I.clear(G);
      }, this.clearColor = function() {
        this.clear(!0, !1, !1);
      }, this.clearDepth = function() {
        this.clear(!1, !0, !1);
      }, this.clearStencil = function() {
        this.clear(!1, !1, !0);
      }, this.dispose = function() {
        e.removeEventListener("webglcontextlost", lt, !1), e.removeEventListener("webglcontextrestored", U, !1), 
        e.removeEventListener("webglcontextcreationerror", ut, !1), xt.dispose(), wt.dispose(), 
        pt.dispose(), S.dispose(), O.dispose(), j.dispose(), Ht.dispose(), jt.dispose(), 
        yt.dispose(), Xt.dispose(), Xt.removeEventListener("sessionstart", Ve), Xt.removeEventListener("sessionend", re), 
        Mt && (Mt.dispose(), Mt = null), ke.stop();
      };
      function lt(T) {
        T.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), M = !0;
      }
      function U() {
        console.log("THREE.WebGLRenderer: Context Restored."), M = !1;
        let T = Et.autoReset, F = nt.enabled, k = nt.autoUpdate, G = nt.needsUpdate, z = nt.type;
        ce(), Et.autoReset = T, nt.enabled = F, nt.autoUpdate = k, nt.needsUpdate = G, nt.type = z;
      }
      function ut(T) {
        console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", T.statusMessage);
      }
      function dt(T) {
        let F = T.target;
        F.removeEventListener("dispose", dt), Pt(F);
      }
      function Pt(T) {
        At(T), pt.remove(T);
      }
      function At(T) {
        let F = pt.get(T).programs;
        F !== void 0 && (F.forEach(function(k) {
          yt.releaseProgram(k);
        }), T.isShaderMaterial && yt.releaseShaderCache(T));
      }
      this.renderBufferDirect = function(T, F, k, G, z, mt) {
        F === null && (F = St);
        let bt = z.isMesh && z.matrixWorld.determinant() < 0, Rt = Cp(T, F, k, G, z);
        q.setMaterial(G, bt);
        let It = k.index, Wt = 1;
        if (G.wireframe === !0) {
          if (It = et.getWireframeAttribute(k), It === void 0) return;
          Wt = 2;
        }
        let Ft = k.drawRange, zt = k.attributes.position, fe = Ft.start * Wt, Je = (Ft.start + Ft.count) * Wt;
        mt !== null && (fe = Math.max(fe, mt.start * Wt), Je = Math.min(Je, (mt.start + mt.count) * Wt)), 
        It !== null ? (fe = Math.max(fe, 0), Je = Math.min(Je, It.count)) : zt != null && (fe = Math.max(fe, 0), 
        Je = Math.min(Je, zt.count));
        let Te = Je - fe;
        if (Te < 0 || Te === 1 / 0) return;
        Ht.setup(z, G, Rt, k, It);
        let bn, oe = Dt;
        if (It !== null && (bn = it.get(It), oe = Tt, oe.setIndex(bn)), z.isMesh) G.wireframe === !0 ? (q.setLineWidth(G.wireframeLinewidth * Ut()), 
        oe.setMode(I.LINES)) : oe.setMode(I.TRIANGLES); else if (z.isLine) {
          let qt = G.linewidth;
          qt === void 0 && (qt = 1), q.setLineWidth(qt * Ut()), z.isLineSegments ? oe.setMode(I.LINES) : z.isLineLoop ? oe.setMode(I.LINE_LOOP) : oe.setMode(I.LINE_STRIP);
        } else z.isPoints ? oe.setMode(I.POINTS) : z.isSprite && oe.setMode(I.TRIANGLES);
        if (z.isBatchedMesh) oe.renderMultiDraw(z._multiDrawStarts, z._multiDrawCounts, z._multiDrawCount); else if (z.isInstancedMesh) oe.renderInstances(fe, Te, z.count); else if (k.isInstancedBufferGeometry) {
          let qt = k._maxInstanceCount !== void 0 ? k._maxInstanceCount : 1 / 0, Al = Math.min(k.instanceCount, qt);
          oe.renderInstances(fe, Te, Al);
        } else oe.render(fe, Te);
      };
      function ie(T, F, k) {
        T.transparent === !0 && T.side === vn && T.forceSinglePass === !1 ? (T.side = Ce, 
        T.needsUpdate = !0, Kr(T, F, k), T.side = zn, T.needsUpdate = !0, Kr(T, F, k), T.side = vn) : Kr(T, F, k);
      }
      this.compile = function(T, F, k = null) {
        k === null && (k = T), g = wt.get(k), g.init(), v.push(g), k.traverseVisible(function(z) {
          z.isLight && z.layers.test(F.layers) && (g.pushLight(z), z.castShadow && g.pushShadow(z));
        }), T !== k && T.traverseVisible(function(z) {
          z.isLight && z.layers.test(F.layers) && (g.pushLight(z), z.castShadow && g.pushShadow(z));
        }), g.setupLights(x._useLegacyLights);
        let G = new Set;
        return T.traverse(function(z) {
          let mt = z.material;
          if (mt) if (Array.isArray(mt)) for (let bt = 0; bt < mt.length; bt++) {
            let Rt = mt[bt];
            ie(Rt, k, z), G.add(Rt);
          } else ie(mt, k, z), G.add(mt);
        }), v.pop(), g = null, G;
      }, this.compileAsync = function(T, F, k = null) {
        let G = this.compile(T, F, k);
        return new Promise(z => {
          function mt() {
            if (G.forEach(function(bt) {
              pt.get(bt).currentProgram.isReady() && G.delete(bt);
            }), G.size === 0) {
              z(T);
              return;
            }
            setTimeout(mt, 10);
          }
          Y.get("KHR_parallel_shader_compile") !== null ? mt() : setTimeout(mt, 10);
        });
      };
      let se = null;
      function Ee(T) {
        se && se(T);
      }
      function Ve() {
        ke.stop();
      }
      function re() {
        ke.start();
      }
      let ke = new up;
      ke.setAnimationLoop(Ee), typeof self < "u" && ke.setContext(self), this.setAnimationLoop = function(T) {
        se = T, Xt.setAnimationLoop(T), T === null ? ke.stop() : ke.start();
      }, Xt.addEventListener("sessionstart", Ve), Xt.addEventListener("sessionend", re), 
      this.render = function(T, F) {
        if (F !== void 0 && F.isCamera !== !0) {
          console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
          return;
        }
        if (M === !0) return;
        T.matrixWorldAutoUpdate === !0 && T.updateMatrixWorld(), F.parent === null && F.matrixWorldAutoUpdate === !0 && F.updateMatrixWorld(), 
        Xt.enabled === !0 && Xt.isPresenting === !0 && (Xt.cameraAutoUpdate === !0 && Xt.updateCamera(F), 
        F = Xt.getCamera()), T.isScene === !0 && T.onBeforeRender(x, T, F, R), g = wt.get(T, v.length), 
        g.init(), v.push(g), _t.multiplyMatrices(F.projectionMatrix, F.matrixWorldInverse), 
        H.setFromProjectionMatrix(_t), ft = this.localClippingEnabled, Q = Bt.init(this.clippingPlanes, ft), 
        _ = xt.get(T, p.length), _.init(), p.push(_), gn(T, F, 0, x.sortObjects), _.finish(), 
        x.sortObjects === !0 && _.sort(J, W), this.info.render.frame++, Q === !0 && Bt.beginShadows();
        let k = g.state.shadowsArray;
        if (nt.render(k, T, F), Q === !0 && Bt.endShadows(), this.info.autoReset === !0 && this.info.reset(), 
        Jt.render(_, T), g.setupLights(x._useLegacyLights), F.isArrayCamera) {
          let G = F.cameras;
          for (let z = 0, mt = G.length; z < mt; z++) {
            let bt = G[z];
            Ru(_, T, bt, bt.viewport);
          }
        } else Ru(_, T, F);
        R !== null && (E.updateMultisampleRenderTarget(R), E.updateRenderTargetMipmap(R)), 
        T.isScene === !0 && T.onAfterRender(x, T, F), Ht.resetDefaultState(), L = -1, y = null, 
        v.pop(), v.length > 0 ? g = v[v.length - 1] : g = null, p.pop(), p.length > 0 ? _ = p[p.length - 1] : _ = null;
      };
      function gn(T, F, k, G) {
        if (T.visible === !1) return;
        if (T.layers.test(F.layers)) {
          if (T.isGroup) k = T.renderOrder; else if (T.isLOD) T.autoUpdate === !0 && T.update(F); else if (T.isLight) g.pushLight(T), 
          T.castShadow && g.pushShadow(T); else if (T.isSprite) {
            if (!T.frustumCulled || H.intersectsSprite(T)) {
              G && Nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_t);
              let bt = j.update(T), Rt = T.material;
              Rt.visible && _.push(T, bt, Rt, k, Nt.z, null);
            }
          } else if ((T.isMesh || T.isLine || T.isPoints) && (!T.frustumCulled || H.intersectsObject(T))) {
            let bt = j.update(T), Rt = T.material;
            if (G && (T.boundingSphere !== void 0 ? (T.boundingSphere === null && T.computeBoundingSphere(), 
            Nt.copy(T.boundingSphere.center)) : (bt.boundingSphere === null && bt.computeBoundingSphere(), 
            Nt.copy(bt.boundingSphere.center)), Nt.applyMatrix4(T.matrixWorld).applyMatrix4(_t)), 
            Array.isArray(Rt)) {
              let It = bt.groups;
              for (let Wt = 0, Ft = It.length; Wt < Ft; Wt++) {
                let zt = It[Wt], fe = Rt[zt.materialIndex];
                fe && fe.visible && _.push(T, bt, fe, k, Nt.z, zt);
              }
            } else Rt.visible && _.push(T, bt, Rt, k, Nt.z, null);
          }
        }
        let mt = T.children;
        for (let bt = 0, Rt = mt.length; bt < Rt; bt++) gn(mt[bt], F, k, G);
      }
      function Ru(T, F, k, G) {
        let z = T.opaque, mt = T.transmissive, bt = T.transparent;
        g.setupLightsView(k), Q === !0 && Bt.setGlobalState(x.clippingPlanes, k), mt.length > 0 && Rp(z, mt, F, k), 
        G && q.viewport(b.copy(G)), z.length > 0 && $r(z, F, k), mt.length > 0 && $r(mt, F, k), 
        bt.length > 0 && $r(bt, F, k), q.buffers.depth.setTest(!0), q.buffers.depth.setMask(!0), 
        q.buffers.color.setMask(!0), q.setPolygonOffset(!1);
      }
      function Rp(T, F, k, G) {
        if ((k.isScene === !0 ? k.overrideMaterial : null) !== null) return;
        let mt = st.isWebGL2;
        Mt === null && (Mt = new Me(1, 1, {
          generateMipmaps: !0,
          type: Y.has("EXT_color_buffer_half_float") ? Le : Fn,
          minFilter: si,
          samples: mt ? 4 : 0
        })), x.getDrawingBufferSize(Ct), mt ? Mt.setSize(Ct.x, Ct.y) : Mt.setSize(to(Ct.x), to(Ct.y));
        let bt = x.getRenderTarget();
        x.setRenderTarget(Mt), x.getClearColor(Z), P = x.getClearAlpha(), P < 1 && x.setClearColor(16777215, .5), 
        x.clear();
        let Rt = x.toneMapping;
        x.toneMapping = Nn, $r(T, k, G), E.updateMultisampleRenderTarget(Mt), E.updateRenderTargetMipmap(Mt);
        let It = !1;
        for (let Wt = 0, Ft = F.length; Wt < Ft; Wt++) {
          let zt = F[Wt], fe = zt.object, Je = zt.geometry, Te = zt.material, bn = zt.group;
          if (Te.side === vn && fe.layers.test(G.layers)) {
            let oe = Te.side;
            Te.side = Ce, Te.needsUpdate = !0, Cu(fe, k, G, Je, Te, bn), Te.side = oe, Te.needsUpdate = !0, 
            It = !0;
          }
        }
        It === !0 && (E.updateMultisampleRenderTarget(Mt), E.updateRenderTargetMipmap(Mt)), 
        x.setRenderTarget(bt), x.setClearColor(Z, P), x.toneMapping = Rt;
      }
      function $r(T, F, k) {
        let G = F.isScene === !0 ? F.overrideMaterial : null;
        for (let z = 0, mt = T.length; z < mt; z++) {
          let bt = T[z], Rt = bt.object, It = bt.geometry, Wt = G === null ? bt.material : G, Ft = bt.group;
          Rt.layers.test(k.layers) && Cu(Rt, F, k, It, Wt, Ft);
        }
      }
      function Cu(T, F, k, G, z, mt) {
        T.onBeforeRender(x, F, k, G, z, mt), T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse, T.matrixWorld), 
        T.normalMatrix.getNormalMatrix(T.modelViewMatrix), z.onBeforeRender(x, F, k, G, T, mt), 
        z.transparent === !0 && z.side === vn && z.forceSinglePass === !1 ? (z.side = Ce, 
        z.needsUpdate = !0, x.renderBufferDirect(k, F, G, z, T, mt), z.side = zn, z.needsUpdate = !0, 
        x.renderBufferDirect(k, F, G, z, T, mt), z.side = vn) : x.renderBufferDirect(k, F, G, z, T, mt), 
        T.onAfterRender(x, F, k, G, z, mt);
      }
      function Kr(T, F, k) {
        F.isScene !== !0 && (F = St);
        let G = pt.get(T), z = g.state.lights, mt = g.state.shadowsArray, bt = z.state.version, Rt = yt.getParameters(T, z.state, mt, F, k), It = yt.getProgramCacheKey(Rt), Wt = G.programs;
        G.environment = T.isMeshStandardMaterial ? F.environment : null, G.fog = F.fog, 
        G.envMap = (T.isMeshStandardMaterial ? O : S).get(T.envMap || G.environment), Wt === void 0 && (T.addEventListener("dispose", dt), 
        Wt = new Map, G.programs = Wt);
        let Ft = Wt.get(It);
        if (Ft !== void 0) {
          if (G.currentProgram === Ft && G.lightsStateVersion === bt) return Lu(T, Rt), Ft;
        } else Rt.uniforms = yt.getUniforms(T), T.onBuild(k, Rt, x), T.onBeforeCompile(Rt, x), 
        Ft = yt.acquireProgram(Rt, It), Wt.set(It, Ft), G.uniforms = Rt.uniforms;
        let zt = G.uniforms;
        return (!T.isShaderMaterial && !T.isRawShaderMaterial || T.clipping === !0) && (zt.clippingPlanes = Bt.uniform), 
        Lu(T, Rt), G.needsLights = Lp(T), G.lightsStateVersion = bt, G.needsLights && (zt.ambientLightColor.value = z.state.ambient, 
        zt.lightProbe.value = z.state.probe, zt.directionalLights.value = z.state.directional, 
        zt.directionalLightShadows.value = z.state.directionalShadow, zt.spotLights.value = z.state.spot, 
        zt.spotLightShadows.value = z.state.spotShadow, zt.rectAreaLights.value = z.state.rectArea, 
        zt.ltc_1.value = z.state.rectAreaLTC1, zt.ltc_2.value = z.state.rectAreaLTC2, zt.pointLights.value = z.state.point, 
        zt.pointLightShadows.value = z.state.pointShadow, zt.hemisphereLights.value = z.state.hemi, 
        zt.directionalShadowMap.value = z.state.directionalShadowMap, zt.directionalShadowMatrix.value = z.state.directionalShadowMatrix, 
        zt.spotShadowMap.value = z.state.spotShadowMap, zt.spotLightMatrix.value = z.state.spotLightMatrix, 
        zt.spotLightMap.value = z.state.spotLightMap, zt.pointShadowMap.value = z.state.pointShadowMap, 
        zt.pointShadowMatrix.value = z.state.pointShadowMatrix), G.currentProgram = Ft, 
        G.uniformsList = null, Ft;
      }
      function Pu(T) {
        if (T.uniformsList === null) {
          let F = T.currentProgram.getUniforms();
          T.uniformsList = gs.seqWithValue(F.seq, T.uniforms);
        }
        return T.uniformsList;
      }
      function Lu(T, F) {
        let k = pt.get(T);
        k.outputColorSpace = F.outputColorSpace, k.batching = F.batching, k.instancing = F.instancing, 
        k.instancingColor = F.instancingColor, k.skinning = F.skinning, k.morphTargets = F.morphTargets, 
        k.morphNormals = F.morphNormals, k.morphColors = F.morphColors, k.morphTargetsCount = F.morphTargetsCount, 
        k.numClippingPlanes = F.numClippingPlanes, k.numIntersection = F.numClipIntersection, 
        k.vertexAlphas = F.vertexAlphas, k.vertexTangents = F.vertexTangents, k.toneMapping = F.toneMapping;
      }
      function Cp(T, F, k, G, z) {
        F.isScene !== !0 && (F = St), E.resetTextureUnits();
        let mt = F.fog, bt = G.isMeshStandardMaterial ? F.environment : null, Rt = R === null ? x.outputColorSpace : R.isXRRenderTarget === !0 ? R.texture.colorSpace : an, It = (G.isMeshStandardMaterial ? O : S).get(G.envMap || bt), Wt = G.vertexColors === !0 && !!k.attributes.color && k.attributes.color.itemSize === 4, Ft = !!k.attributes.tangent && (!!G.normalMap || G.anisotropy > 0), zt = !!k.morphAttributes.position, fe = !!k.morphAttributes.normal, Je = !!k.morphAttributes.color, Te = Nn;
        G.toneMapped && (R === null || R.isXRRenderTarget === !0) && (Te = x.toneMapping);
        let bn = k.morphAttributes.position || k.morphAttributes.normal || k.morphAttributes.color, oe = bn !== void 0 ? bn.length : 0, qt = pt.get(G), Al = g.state.lights;
        if (Q === !0 && (ft === !0 || T !== y)) {
          let sn = T === y && G.id === L;
          Bt.setState(G, T, sn);
        }
        let he = !1;
        G.version === qt.__version ? (qt.needsLights && qt.lightsStateVersion !== Al.state.version || qt.outputColorSpace !== Rt || z.isBatchedMesh && qt.batching === !1 || !z.isBatchedMesh && qt.batching === !0 || z.isInstancedMesh && qt.instancing === !1 || !z.isInstancedMesh && qt.instancing === !0 || z.isSkinnedMesh && qt.skinning === !1 || !z.isSkinnedMesh && qt.skinning === !0 || z.isInstancedMesh && qt.instancingColor === !0 && z.instanceColor === null || z.isInstancedMesh && qt.instancingColor === !1 && z.instanceColor !== null || qt.envMap !== It || G.fog === !0 && qt.fog !== mt || qt.numClippingPlanes !== void 0 && (qt.numClippingPlanes !== Bt.numPlanes || qt.numIntersection !== Bt.numIntersection) || qt.vertexAlphas !== Wt || qt.vertexTangents !== Ft || qt.morphTargets !== zt || qt.morphNormals !== fe || qt.morphColors !== Je || qt.toneMapping !== Te || st.isWebGL2 === !0 && qt.morphTargetsCount !== oe) && (he = !0) : (he = !0, 
        qt.__version = G.version);
        let fi = qt.currentProgram;
        he === !0 && (fi = Kr(G, F, z));
        let Iu = !1, Os = !1, Rl = !1, Ue = fi.getUniforms(), pi = qt.uniforms;
        if (q.useProgram(fi.program) && (Iu = !0, Os = !0, Rl = !0), G.id !== L && (L = G.id, 
        Os = !0), Iu || y !== T) {
          Ue.setValue(I, "projectionMatrix", T.projectionMatrix), Ue.setValue(I, "viewMatrix", T.matrixWorldInverse);
          let sn = Ue.map.cameraPosition;
          sn !== void 0 && sn.setValue(I, Nt.setFromMatrixPosition(T.matrixWorld)), st.logarithmicDepthBuffer && Ue.setValue(I, "logDepthBufFC", 2 / (Math.log(T.far + 1) / Math.LN2)), 
          (G.isMeshPhongMaterial || G.isMeshToonMaterial || G.isMeshLambertMaterial || G.isMeshBasicMaterial || G.isMeshStandardMaterial || G.isShaderMaterial) && Ue.setValue(I, "isOrthographic", T.isOrthographicCamera === !0), 
          y !== T && (y = T, Os = !0, Rl = !0);
        }
        if (z.isSkinnedMesh) {
          Ue.setOptional(I, z, "bindMatrix"), Ue.setOptional(I, z, "bindMatrixInverse");
          let sn = z.skeleton;
          sn && (st.floatVertexTextures ? (sn.boneTexture === null && sn.computeBoneTexture(), 
          Ue.setValue(I, "boneTexture", sn.boneTexture, E)) : console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."));
        }
        z.isBatchedMesh && (Ue.setOptional(I, z, "batchingTexture"), Ue.setValue(I, "batchingTexture", z._matricesTexture, E));
        let Cl = k.morphAttributes;
        if ((Cl.position !== void 0 || Cl.normal !== void 0 || Cl.color !== void 0 && st.isWebGL2 === !0) && Yt.update(z, k, fi), 
        (Os || qt.receiveShadow !== z.receiveShadow) && (qt.receiveShadow = z.receiveShadow, 
        Ue.setValue(I, "receiveShadow", z.receiveShadow)), G.isMeshGouraudMaterial && G.envMap !== null && (pi.envMap.value = It, 
        pi.flipEnvMap.value = It.isCubeTexture && It.isRenderTargetTexture === !1 ? -1 : 1), 
        Os && (Ue.setValue(I, "toneMappingExposure", x.toneMappingExposure), qt.needsLights && Pp(pi, Rl), 
        mt && G.fog === !0 && ht.refreshFogUniforms(pi, mt), ht.refreshMaterialUniforms(pi, G, $, B, Mt), 
        gs.upload(I, Pu(qt), pi, E)), G.isShaderMaterial && G.uniformsNeedUpdate === !0 && (gs.upload(I, Pu(qt), pi, E), 
        G.uniformsNeedUpdate = !1), G.isSpriteMaterial && Ue.setValue(I, "center", z.center), 
        Ue.setValue(I, "modelViewMatrix", z.modelViewMatrix), Ue.setValue(I, "normalMatrix", z.normalMatrix), 
        Ue.setValue(I, "modelMatrix", z.matrixWorld), G.isShaderMaterial || G.isRawShaderMaterial) {
          let sn = G.uniformsGroups;
          for (let Pl = 0, Ip = sn.length; Pl < Ip; Pl++) if (st.isWebGL2) {
            let Uu = sn[Pl];
            jt.update(Uu, fi), jt.bind(Uu, fi);
          } else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.");
        }
        return fi;
      }
      function Pp(T, F) {
        T.ambientLightColor.needsUpdate = F, T.lightProbe.needsUpdate = F, T.directionalLights.needsUpdate = F, 
        T.directionalLightShadows.needsUpdate = F, T.pointLights.needsUpdate = F, T.pointLightShadows.needsUpdate = F, 
        T.spotLights.needsUpdate = F, T.spotLightShadows.needsUpdate = F, T.rectAreaLights.needsUpdate = F, 
        T.hemisphereLights.needsUpdate = F;
      }
      function Lp(T) {
        return T.isMeshLambertMaterial || T.isMeshToonMaterial || T.isMeshPhongMaterial || T.isMeshStandardMaterial || T.isShadowMaterial || T.isShaderMaterial && T.lights === !0;
      }
      this.getActiveCubeFace = function() {
        return C;
      }, this.getActiveMipmapLevel = function() {
        return w;
      }, this.getRenderTarget = function() {
        return R;
      }, this.setRenderTargetTextures = function(T, F, k) {
        pt.get(T.texture).__webglTexture = F, pt.get(T.depthTexture).__webglTexture = k;
        let G = pt.get(T);
        G.__hasExternalTextures = !0, G.__hasExternalTextures && (G.__autoAllocateDepthBuffer = k === void 0, 
        G.__autoAllocateDepthBuffer || Y.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), 
        G.__useRenderToTexture = !1));
      }, this.setRenderTargetFramebuffer = function(T, F) {
        let k = pt.get(T);
        k.__webglFramebuffer = F, k.__useDefaultFramebuffer = F === void 0;
      }, this.setRenderTarget = function(T, F = 0, k = 0) {
        R = T, C = F, w = k;
        let G = !0, z = null, mt = !1, bt = !1;
        if (T) {
          let It = pt.get(T);
          It.__useDefaultFramebuffer !== void 0 ? (q.bindFramebuffer(I.FRAMEBUFFER, null), 
          G = !1) : It.__webglFramebuffer === void 0 ? E.setupRenderTarget(T) : It.__hasExternalTextures && E.rebindTextures(T, pt.get(T.texture).__webglTexture, pt.get(T.depthTexture).__webglTexture);
          let Wt = T.texture;
          (Wt.isData3DTexture || Wt.isDataArrayTexture || Wt.isCompressedArrayTexture) && (bt = !0);
          let Ft = pt.get(T).__webglFramebuffer;
          T.isWebGLCubeRenderTarget ? (Array.isArray(Ft[F]) ? z = Ft[F][k] : z = Ft[F], mt = !0) : st.isWebGL2 && T.samples > 0 && E.useMultisampledRTT(T) === !1 ? z = pt.get(T).__webglMultisampledFramebuffer : Array.isArray(Ft) ? z = Ft[k] : z = Ft, 
          b.copy(T.viewport), D.copy(T.scissor), V = T.scissorTest;
        } else b.copy(K).multiplyScalar($).floor(), D.copy(tt).multiplyScalar($).floor(), 
        V = rt;
        if (q.bindFramebuffer(I.FRAMEBUFFER, z) && st.drawBuffers && G && q.drawBuffers(T, z), 
        q.viewport(b), q.scissor(D), q.setScissorTest(V), mt) {
          let It = pt.get(T.texture);
          I.framebufferTexture2D(I.FRAMEBUFFER, I.COLOR_ATTACHMENT0, I.TEXTURE_CUBE_MAP_POSITIVE_X + F, It.__webglTexture, k);
        } else if (bt) {
          let It = pt.get(T.texture), Wt = F || 0;
          I.framebufferTextureLayer(I.FRAMEBUFFER, I.COLOR_ATTACHMENT0, It.__webglTexture, k || 0, Wt);
        }
        L = -1;
      }, this.readRenderTargetPixels = function(T, F, k, G, z, mt, bt) {
        if (!(T && T.isWebGLRenderTarget)) {
          console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
          return;
        }
        let Rt = pt.get(T).__webglFramebuffer;
        if (T.isWebGLCubeRenderTarget && bt !== void 0 && (Rt = Rt[bt]), Rt) {
          q.bindFramebuffer(I.FRAMEBUFFER, Rt);
          try {
            let It = T.texture, Wt = It.format, Ft = It.type;
            if (Wt !== qe && vt.convert(Wt) !== I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT)) {
              console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
              return;
            }
            let zt = Ft === Le && (Y.has("EXT_color_buffer_half_float") || st.isWebGL2 && Y.has("EXT_color_buffer_float"));
            if (Ft !== Fn && vt.convert(Ft) !== I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE) && !(Ft === We && (st.isWebGL2 || Y.has("OES_texture_float") || Y.has("WEBGL_color_buffer_float"))) && !zt) {
              console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
              return;
            }
            F >= 0 && F <= T.width - G && k >= 0 && k <= T.height - z && I.readPixels(F, k, G, z, vt.convert(Wt), vt.convert(Ft), mt);
          } finally {
            let It = R !== null ? pt.get(R).__webglFramebuffer : null;
            q.bindFramebuffer(I.FRAMEBUFFER, It);
          }
        }
      }, this.copyFramebufferToTexture = function(T, F, k = 0) {
        let G = Math.pow(2, -k), z = Math.floor(F.image.width * G), mt = Math.floor(F.image.height * G);
        E.setTexture2D(F, 0), I.copyTexSubImage2D(I.TEXTURE_2D, k, 0, 0, T.x, T.y, z, mt), 
        q.unbindTexture();
      }, this.copyTextureToTexture = function(T, F, k, G = 0) {
        let z = F.image.width, mt = F.image.height, bt = vt.convert(k.format), Rt = vt.convert(k.type);
        E.setTexture2D(k, 0), I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL, k.flipY), I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL, k.premultiplyAlpha), 
        I.pixelStorei(I.UNPACK_ALIGNMENT, k.unpackAlignment), F.isDataTexture ? I.texSubImage2D(I.TEXTURE_2D, G, T.x, T.y, z, mt, bt, Rt, F.image.data) : F.isCompressedTexture ? I.compressedTexSubImage2D(I.TEXTURE_2D, G, T.x, T.y, F.mipmaps[0].width, F.mipmaps[0].height, bt, F.mipmaps[0].data) : I.texSubImage2D(I.TEXTURE_2D, G, T.x, T.y, bt, Rt, F.image), 
        G === 0 && k.generateMipmaps && I.generateMipmap(I.TEXTURE_2D), q.unbindTexture();
      }, this.copyTextureToTexture3D = function(T, F, k, G, z = 0) {
        if (x.isWebGL1Renderer) {
          console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");
          return;
        }
        let mt = T.max.x - T.min.x + 1, bt = T.max.y - T.min.y + 1, Rt = T.max.z - T.min.z + 1, It = vt.convert(G.format), Wt = vt.convert(G.type), Ft;
        if (G.isData3DTexture) E.setTexture3D(G, 0), Ft = I.TEXTURE_3D; else if (G.isDataArrayTexture || G.isCompressedArrayTexture) E.setTexture2DArray(G, 0), 
        Ft = I.TEXTURE_2D_ARRAY; else {
          console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");
          return;
        }
        I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL, G.flipY), I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL, G.premultiplyAlpha), 
        I.pixelStorei(I.UNPACK_ALIGNMENT, G.unpackAlignment);
        let zt = I.getParameter(I.UNPACK_ROW_LENGTH), fe = I.getParameter(I.UNPACK_IMAGE_HEIGHT), Je = I.getParameter(I.UNPACK_SKIP_PIXELS), Te = I.getParameter(I.UNPACK_SKIP_ROWS), bn = I.getParameter(I.UNPACK_SKIP_IMAGES), oe = k.isCompressedTexture ? k.mipmaps[z] : k.image;
        I.pixelStorei(I.UNPACK_ROW_LENGTH, oe.width), I.pixelStorei(I.UNPACK_IMAGE_HEIGHT, oe.height), 
        I.pixelStorei(I.UNPACK_SKIP_PIXELS, T.min.x), I.pixelStorei(I.UNPACK_SKIP_ROWS, T.min.y), 
        I.pixelStorei(I.UNPACK_SKIP_IMAGES, T.min.z), k.isDataTexture || k.isData3DTexture ? I.texSubImage3D(Ft, z, F.x, F.y, F.z, mt, bt, Rt, It, Wt, oe.data) : k.isCompressedArrayTexture ? (console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."), 
        I.compressedTexSubImage3D(Ft, z, F.x, F.y, F.z, mt, bt, Rt, It, oe.data)) : I.texSubImage3D(Ft, z, F.x, F.y, F.z, mt, bt, Rt, It, Wt, oe), 
        I.pixelStorei(I.UNPACK_ROW_LENGTH, zt), I.pixelStorei(I.UNPACK_IMAGE_HEIGHT, fe), 
        I.pixelStorei(I.UNPACK_SKIP_PIXELS, Je), I.pixelStorei(I.UNPACK_SKIP_ROWS, Te), 
        I.pixelStorei(I.UNPACK_SKIP_IMAGES, bn), z === 0 && G.generateMipmaps && I.generateMipmap(Ft), 
        q.unbindTexture();
      }, this.initTexture = function(T) {
        T.isCubeTexture ? E.setTextureCube(T, 0) : T.isData3DTexture ? E.setTexture3D(T, 0) : T.isDataArrayTexture || T.isCompressedArrayTexture ? E.setTexture2DArray(T, 0) : E.setTexture2D(T, 0), 
        q.unbindTexture();
      }, this.resetState = function() {
        C = 0, w = 0, R = null, q.reset(), Ht.reset();
      }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
        detail: this
      }));
    }
    get coordinateSystem() {
      return dn;
    }
    get outputColorSpace() {
      return this._outputColorSpace;
    }
    set outputColorSpace(t) {
      this._outputColorSpace = t;
      let e = this.getContext();
      e.drawingBufferColorSpace = t === _l ? "display-p3" : "srgb", e.unpackColorSpace = $t.workingColorSpace === Zr ? "display-p3" : "srgb";
    }
    get outputEncoding() {
      return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."), 
      this.outputColorSpace === xe ? ni : xu;
    }
    set outputEncoding(t) {
      console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."), 
      this.outputColorSpace = t === ni ? xe : an;
    }
    get useLegacyLights() {
      return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."), 
      this._useLegacyLights;
    }
    set useLegacyLights(t) {
      console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."), 
      this._useLegacyLights = t;
    }
  }, ao = class extends ro {};
  ao.prototype.isWebGL1Renderer = !0;
  var oo = class r {
    constructor(t, e = 25e-5) {
      this.isFogExp2 = !0, this.name = "", this.color = new ct(t), this.density = e;
    }
    clone() {
      return new r(this.color, this.density);
    }
    toJSON() {
      return {
        type: "FogExp2",
        name: this.name,
        color: this.color.getHex(),
        density: this.density
      };
    }
  }, lo = class r {
    constructor(t, e = 1, n = 1e3) {
      this.isFog = !0, this.name = "", this.color = new ct(t), this.near = e, this.far = n;
    }
    clone() {
      return new r(this.color, this.near, this.far);
    }
    toJSON() {
      return {
        type: "Fog",
        name: this.name,
        color: this.color.getHex(),
        near: this.near,
        far: this.far
      };
    }
  }, bs = class extends Qt {
    constructor() {
      super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, 
      this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.overrideMaterial = null, 
      typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
        detail: this
      }));
    }
    copy(t, e) {
      return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), 
      t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), 
      this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, 
      t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), 
      this.matrixAutoUpdate = t.matrixAutoUpdate, this;
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), 
      this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), 
      e;
    }
  }, Es = class {
    constructor(t, e) {
      this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, 
      this.usage = pr, this._updateRange = {
        offset: 0,
        count: -1
      }, this.updateRanges = [], this.version = 0, this.uuid = je();
    }
    onUploadCallback() {}
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
    get updateRange() {
      return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."), 
      this._updateRange;
    }
    setUsage(t) {
      return this.usage = t, this;
    }
    addUpdateRange(t, e) {
      this.updateRanges.push({
        start: t,
        count: e
      });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(t) {
      return this.array = new t.array.constructor(t.array), this.count = t.count, this.stride = t.stride, 
      this.usage = t.usage, this;
    }
    copyAt(t, e, n) {
      t *= this.stride, n *= e.stride;
      for (let i = 0, s = this.stride; i < s; i++) this.array[t + i] = e.array[n + i];
      return this;
    }
    set(t, e = 0) {
      return this.array.set(t, e), this;
    }
    clone(t) {
      t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = je()), 
      t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
      let e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(e, this.stride);
      return n.setUsage(this.usage), n;
    }
    onUpload(t) {
      return this.onUploadCallback = t, this;
    }
    toJSON(t) {
      return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = je()), 
      t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), 
      {
        uuid: this.uuid,
        buffer: this.array.buffer._uuid,
        type: this.array.constructor.name,
        stride: this.stride
      };
    }
  }, He = new A, Fi = class r {
    constructor(t, e, n, i = !1) {
      this.isInterleavedBufferAttribute = !0, this.name = "", this.data = t, this.itemSize = e, 
      this.offset = n, this.normalized = i;
    }
    get count() {
      return this.data.count;
    }
    get array() {
      return this.data.array;
    }
    set needsUpdate(t) {
      this.data.needsUpdate = t;
    }
    applyMatrix4(t) {
      for (let e = 0, n = this.data.count; e < n; e++) He.fromBufferAttribute(this, e), 
      He.applyMatrix4(t), this.setXYZ(e, He.x, He.y, He.z);
      return this;
    }
    applyNormalMatrix(t) {
      for (let e = 0, n = this.count; e < n; e++) He.fromBufferAttribute(this, e), He.applyNormalMatrix(t), 
      this.setXYZ(e, He.x, He.y, He.z);
      return this;
    }
    transformDirection(t) {
      for (let e = 0, n = this.count; e < n; e++) He.fromBufferAttribute(this, e), He.transformDirection(t), 
      this.setXYZ(e, He.x, He.y, He.z);
      return this;
    }
    setX(t, e) {
      return this.normalized && (e = kt(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, 
      this;
    }
    setY(t, e) {
      return this.normalized && (e = kt(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, 
      this;
    }
    setZ(t, e) {
      return this.normalized && (e = kt(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, 
      this;
    }
    setW(t, e) {
      return this.normalized && (e = kt(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, 
      this;
    }
    getX(t) {
      let e = this.data.array[t * this.data.stride + this.offset];
      return this.normalized && (e = Ye(e, this.array)), e;
    }
    getY(t) {
      let e = this.data.array[t * this.data.stride + this.offset + 1];
      return this.normalized && (e = Ye(e, this.array)), e;
    }
    getZ(t) {
      let e = this.data.array[t * this.data.stride + this.offset + 2];
      return this.normalized && (e = Ye(e, this.array)), e;
    }
    getW(t) {
      let e = this.data.array[t * this.data.stride + this.offset + 3];
      return this.normalized && (e = Ye(e, this.array)), e;
    }
    setXY(t, e, n) {
      return t = t * this.data.stride + this.offset, this.normalized && (e = kt(e, this.array), 
      n = kt(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, 
      this;
    }
    setXYZ(t, e, n, i) {
      return t = t * this.data.stride + this.offset, this.normalized && (e = kt(e, this.array), 
      n = kt(n, this.array), i = kt(i, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, 
      this.data.array[t + 2] = i, this;
    }
    setXYZW(t, e, n, i, s) {
      return t = t * this.data.stride + this.offset, this.normalized && (e = kt(e, this.array), 
      n = kt(n, this.array), i = kt(i, this.array), s = kt(s, this.array)), this.data.array[t + 0] = e, 
      this.data.array[t + 1] = n, this.data.array[t + 2] = i, this.data.array[t + 3] = s, 
      this;
    }
    clone(t) {
      if (t === void 0) {
        console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
        let e = [];
        for (let n = 0; n < this.count; n++) {
          let i = n * this.data.stride + this.offset;
          for (let s = 0; s < this.itemSize; s++) e.push(this.data.array[i + s]);
        }
        return new Kt(new this.array.constructor(e), this.itemSize, this.normalized);
      } else return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), 
      new r(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
    }
    toJSON(t) {
      if (t === void 0) {
        console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
        let e = [];
        for (let n = 0; n < this.count; n++) {
          let i = n * this.data.stride + this.offset;
          for (let s = 0; s < this.itemSize; s++) e.push(this.data.array[i + s]);
        }
        return {
          itemSize: this.itemSize,
          type: this.array.constructor.name,
          array: e,
          normalized: this.normalized
        };
      } else return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)), 
      {
        isInterleavedBufferAttribute: !0,
        itemSize: this.itemSize,
        data: this.data.uuid,
        offset: this.offset,
        normalized: this.normalized
      };
    }
  }, wr = class extends Re {
    constructor(t) {
      super(), this.isSpriteMaterial = !0, this.type = "SpriteMaterial", this.color = new ct(16777215), 
      this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, 
      this.transparent = !0, this.fog = !0, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, 
      this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, 
      this;
    }
  }, rs, Hs = new A, as = new A, os = new A, ls = new X, Gs = new X, xp = new Lt, ya = new A, Ws = new A, Ma = new A, xd = new X, jl = new X, vd = new X, co = class extends Qt {
    constructor(t = new wr) {
      if (super(), this.isSprite = !0, this.type = "Sprite", rs === void 0) {
        rs = new Ot;
        let e = new Float32Array([ -.5, -.5, 0, 0, 0, .5, -.5, 0, 1, 0, .5, .5, 0, 1, 1, -.5, .5, 0, 0, 1 ]), n = new Es(e, 5);
        rs.setIndex([ 0, 1, 2, 0, 2, 3 ]), rs.setAttribute("position", new Fi(n, 3, 0, !1)), 
        rs.setAttribute("uv", new Fi(n, 2, 3, !1));
      }
      this.geometry = rs, this.material = t, this.center = new X(.5, .5);
    }
    raycast(t, e) {
      t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), 
      as.setFromMatrixScale(this.matrixWorld), xp.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), 
      os.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && as.multiplyScalar(-os.z);
      let n = this.material.rotation, i, s;
      n !== 0 && (s = Math.cos(n), i = Math.sin(n));
      let a = this.center;
      Sa(ya.set(-.5, -.5, 0), os, a, as, i, s), Sa(Ws.set(.5, -.5, 0), os, a, as, i, s), 
      Sa(Ma.set(.5, .5, 0), os, a, as, i, s), xd.set(0, 0), jl.set(1, 0), vd.set(1, 1);
      let o = t.ray.intersectTriangle(ya, Ws, Ma, !1, Hs);
      if (o === null && (Sa(Ws.set(-.5, .5, 0), os, a, as, i, s), jl.set(0, 1), o = t.ray.intersectTriangle(ya, Ma, Ws, !1, Hs), 
      o === null)) return;
      let l = t.ray.origin.distanceTo(Hs);
      l < t.near || l > t.far || e.push({
        distance: l,
        point: Hs.clone(),
        uv: Un.getInterpolation(Hs, ya, Ws, Ma, xd, jl, vd, new X),
        face: null,
        object: this
      });
    }
    copy(t, e) {
      return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, 
      this;
    }
  };
  function Sa(r, t, e, n, i, s) {
    ls.subVectors(r, e).addScalar(.5).multiply(n), i !== void 0 ? (Gs.x = s * ls.x - i * ls.y, 
    Gs.y = i * ls.x + s * ls.y) : Gs.copy(ls), r.copy(t), r.x += Gs.x, r.y += Gs.y, 
    r.applyMatrix4(xp);
  }
  var ba = new A, yd = new A, ho = class extends Qt {
    constructor() {
      super(), this._currentLevel = 0, this.type = "LOD", Object.defineProperties(this, {
        levels: {
          enumerable: !0,
          value: []
        },
        isLOD: {
          value: !0
        }
      }), this.autoUpdate = !0;
    }
    copy(t) {
      super.copy(t, !1);
      let e = t.levels;
      for (let n = 0, i = e.length; n < i; n++) {
        let s = e[n];
        this.addLevel(s.object.clone(), s.distance, s.hysteresis);
      }
      return this.autoUpdate = t.autoUpdate, this;
    }
    addLevel(t, e = 0, n = 0) {
      e = Math.abs(e);
      let i = this.levels, s;
      for (s = 0; s < i.length && !(e < i[s].distance); s++) ;
      return i.splice(s, 0, {
        distance: e,
        hysteresis: n,
        object: t
      }), this.add(t), this;
    }
    getCurrentLevel() {
      return this._currentLevel;
    }
    getObjectForDistance(t) {
      let e = this.levels;
      if (e.length > 0) {
        let n, i;
        for (n = 1, i = e.length; n < i; n++) {
          let s = e[n].distance;
          if (e[n].object.visible && (s -= s * e[n].hysteresis), t < s) break;
        }
        return e[n - 1].object;
      }
      return null;
    }
    raycast(t, e) {
      if (this.levels.length > 0) {
        ba.setFromMatrixPosition(this.matrixWorld);
        let i = t.ray.origin.distanceTo(ba);
        this.getObjectForDistance(i).raycast(t, e);
      }
    }
    update(t) {
      let e = this.levels;
      if (e.length > 1) {
        ba.setFromMatrixPosition(t.matrixWorld), yd.setFromMatrixPosition(this.matrixWorld);
        let n = ba.distanceTo(yd) / t.zoom;
        e[0].object.visible = !0;
        let i, s;
        for (i = 1, s = e.length; i < s; i++) {
          let a = e[i].distance;
          if (e[i].object.visible && (a -= a * e[i].hysteresis), n >= a) e[i - 1].object.visible = !1, 
          e[i].object.visible = !0; else break;
        }
        for (this._currentLevel = i - 1; i < s; i++) e[i].object.visible = !1;
      }
    }
    toJSON(t) {
      let e = super.toJSON(t);
      this.autoUpdate === !1 && (e.object.autoUpdate = !1), e.object.levels = [];
      let n = this.levels;
      for (let i = 0, s = n.length; i < s; i++) {
        let a = n[i];
        e.object.levels.push({
          object: a.object.uuid,
          distance: a.distance,
          hysteresis: a.hysteresis
        });
      }
      return e;
    }
  }, Md = new A, Sd = new ee, bd = new ee, Sv = new A, Ed = new Lt, Ea = new A, tc = new Ae, Td = new Lt, ec = new ri, uo = class extends Zt {
    constructor(t, e) {
      super(t, e), this.isSkinnedMesh = !0, this.type = "SkinnedMesh", this.bindMode = xc, 
      this.bindMatrix = new Lt, this.bindMatrixInverse = new Lt, this.boundingBox = null, 
      this.boundingSphere = null;
    }
    computeBoundingBox() {
      let t = this.geometry;
      this.boundingBox === null && (this.boundingBox = new Pe), this.boundingBox.makeEmpty();
      let e = t.getAttribute("position");
      for (let n = 0; n < e.count; n++) this.getVertexPosition(n, Ea), this.boundingBox.expandByPoint(Ea);
    }
    computeBoundingSphere() {
      let t = this.geometry;
      this.boundingSphere === null && (this.boundingSphere = new Ae), this.boundingSphere.makeEmpty();
      let e = t.getAttribute("position");
      for (let n = 0; n < e.count; n++) this.getVertexPosition(n, Ea), this.boundingSphere.expandByPoint(Ea);
    }
    copy(t, e) {
      return super.copy(t, e), this.bindMode = t.bindMode, this.bindMatrix.copy(t.bindMatrix), 
      this.bindMatrixInverse.copy(t.bindMatrixInverse), this.skeleton = t.skeleton, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), 
      t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
    }
    raycast(t, e) {
      let n = this.material, i = this.matrixWorld;
      n !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), tc.copy(this.boundingSphere), 
      tc.applyMatrix4(i), t.ray.intersectsSphere(tc) !== !1 && (Td.copy(i).invert(), ec.copy(t.ray).applyMatrix4(Td), 
      !(this.boundingBox !== null && ec.intersectsBox(this.boundingBox) === !1) && this._computeIntersections(t, e, ec)));
    }
    getVertexPosition(t, e) {
      return super.getVertexPosition(t, e), this.applyBoneTransform(t, e), e;
    }
    bind(t, e) {
      this.skeleton = t, e === void 0 && (this.updateMatrixWorld(!0), this.skeleton.calculateInverses(), 
      e = this.matrixWorld), this.bindMatrix.copy(e), this.bindMatrixInverse.copy(e).invert();
    }
    pose() {
      this.skeleton.pose();
    }
    normalizeSkinWeights() {
      let t = new ee, e = this.geometry.attributes.skinWeight;
      for (let n = 0, i = e.count; n < i; n++) {
        t.fromBufferAttribute(e, n);
        let s = 1 / t.manhattanLength();
        s !== 1 / 0 ? t.multiplyScalar(s) : t.set(1, 0, 0, 0), e.setXYZW(n, t.x, t.y, t.z, t.w);
      }
    }
    updateMatrixWorld(t) {
      super.updateMatrixWorld(t), this.bindMode === xc ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : this.bindMode === zf ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : console.warn("THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode);
    }
    applyBoneTransform(t, e) {
      let n = this.skeleton, i = this.geometry;
      Sd.fromBufferAttribute(i.attributes.skinIndex, t), bd.fromBufferAttribute(i.attributes.skinWeight, t), 
      Md.copy(e).applyMatrix4(this.bindMatrix), e.set(0, 0, 0);
      for (let s = 0; s < 4; s++) {
        let a = bd.getComponent(s);
        if (a !== 0) {
          let o = Sd.getComponent(s);
          Ed.multiplyMatrices(n.bones[o].matrixWorld, n.boneInverses[o]), e.addScaledVector(Sv.copy(Md).applyMatrix4(Ed), a);
        }
      }
      return e.applyMatrix4(this.bindMatrixInverse);
    }
    boneTransform(t, e) {
      return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."), 
      this.applyBoneTransform(t, e);
    }
  }, Ar = class extends Qt {
    constructor() {
      super(), this.isBone = !0, this.type = "Bone";
    }
  }, On = class extends ye {
    constructor(t = null, e = 1, n = 1, i, s, a, o, l, c = me, h = me, u, d) {
      super(null, a, o, l, c, h, i, s, u, d), this.isDataTexture = !0, this.image = {
        data: t,
        width: e,
        height: n
      }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
    }
  }, wd = new Lt, bv = new Lt, fo = class r {
    constructor(t = [], e = []) {
      this.uuid = je(), this.bones = t.slice(0), this.boneInverses = e, this.boneMatrices = null, 
      this.boneTexture = null, this.init();
    }
    init() {
      let t = this.bones, e = this.boneInverses;
      if (this.boneMatrices = new Float32Array(t.length * 16), e.length === 0) this.calculateInverses(); else if (t.length !== e.length) {
        console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."), 
        this.boneInverses = [];
        for (let n = 0, i = this.bones.length; n < i; n++) this.boneInverses.push(new Lt);
      }
    }
    calculateInverses() {
      this.boneInverses.length = 0;
      for (let t = 0, e = this.bones.length; t < e; t++) {
        let n = new Lt;
        this.bones[t] && n.copy(this.bones[t].matrixWorld).invert(), this.boneInverses.push(n);
      }
    }
    pose() {
      for (let t = 0, e = this.bones.length; t < e; t++) {
        let n = this.bones[t];
        n && n.matrixWorld.copy(this.boneInverses[t]).invert();
      }
      for (let t = 0, e = this.bones.length; t < e; t++) {
        let n = this.bones[t];
        n && (n.parent && n.parent.isBone ? (n.matrix.copy(n.parent.matrixWorld).invert(), 
        n.matrix.multiply(n.matrixWorld)) : n.matrix.copy(n.matrixWorld), n.matrix.decompose(n.position, n.quaternion, n.scale));
      }
    }
    update() {
      let t = this.bones, e = this.boneInverses, n = this.boneMatrices, i = this.boneTexture;
      for (let s = 0, a = t.length; s < a; s++) {
        let o = t[s] ? t[s].matrixWorld : bv;
        wd.multiplyMatrices(o, e[s]), wd.toArray(n, s * 16);
      }
      i !== null && (i.needsUpdate = !0);
    }
    clone() {
      return new r(this.bones, this.boneInverses);
    }
    computeBoneTexture() {
      let t = Math.sqrt(this.bones.length * 4);
      t = Math.ceil(t / 4) * 4, t = Math.max(t, 4);
      let e = new Float32Array(t * t * 4);
      e.set(this.boneMatrices);
      let n = new On(e, t, t, qe, We);
      return n.needsUpdate = !0, this.boneMatrices = e, this.boneTexture = n, this;
    }
    getBoneByName(t) {
      for (let e = 0, n = this.bones.length; e < n; e++) {
        let i = this.bones[e];
        if (i.name === t) return i;
      }
    }
    dispose() {
      this.boneTexture !== null && (this.boneTexture.dispose(), this.boneTexture = null);
    }
    fromJSON(t, e) {
      this.uuid = t.uuid;
      for (let n = 0, i = t.bones.length; n < i; n++) {
        let s = t.bones[n], a = e[s];
        a === void 0 && (console.warn("THREE.Skeleton: No bone found with UUID:", s), a = new Ar), 
        this.bones.push(a), this.boneInverses.push((new Lt).fromArray(t.boneInverses[n]));
      }
      return this.init(), this;
    }
    toJSON() {
      let t = {
        metadata: {
          version: 4.6,
          type: "Skeleton",
          generator: "Skeleton.toJSON"
        },
        bones: [],
        boneInverses: []
      };
      t.uuid = this.uuid;
      let e = this.bones, n = this.boneInverses;
      for (let i = 0, s = e.length; i < s; i++) {
        let a = e[i];
        t.bones.push(a.uuid);
        let o = n[i];
        t.boneInverses.push(o.toArray());
      }
      return t;
    }
  }, oi = class extends Kt {
    constructor(t, e, n, i = 1) {
      super(t, e, n), this.isInstancedBufferAttribute = !0, this.meshPerAttribute = i;
    }
    copy(t) {
      return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.meshPerAttribute = this.meshPerAttribute, t.isInstancedBufferAttribute = !0, 
      t;
    }
  }, cs = new Lt, Ad = new Lt, Ta = [], Rd = new Pe, Ev = new Lt, Xs = new Zt, qs = new Ae, po = class extends Zt {
    constructor(t, e, n) {
      super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new oi(new Float32Array(n * 16), 16), 
      this.instanceColor = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
      for (let i = 0; i < n; i++) this.setMatrixAt(i, Ev);
    }
    computeBoundingBox() {
      let t = this.geometry, e = this.count;
      this.boundingBox === null && (this.boundingBox = new Pe), t.boundingBox === null && t.computeBoundingBox(), 
      this.boundingBox.makeEmpty();
      for (let n = 0; n < e; n++) this.getMatrixAt(n, cs), Rd.copy(t.boundingBox).applyMatrix4(cs), 
      this.boundingBox.union(Rd);
    }
    computeBoundingSphere() {
      let t = this.geometry, e = this.count;
      this.boundingSphere === null && (this.boundingSphere = new Ae), t.boundingSphere === null && t.computeBoundingSphere(), 
      this.boundingSphere.makeEmpty();
      for (let n = 0; n < e; n++) this.getMatrixAt(n, cs), qs.copy(t.boundingSphere).applyMatrix4(cs), 
      this.boundingSphere.union(qs);
    }
    copy(t, e) {
      return super.copy(t, e), this.instanceMatrix.copy(t.instanceMatrix), t.instanceColor !== null && (this.instanceColor = t.instanceColor.clone()), 
      this.count = t.count, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), 
      t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
    }
    getColorAt(t, e) {
      e.fromArray(this.instanceColor.array, t * 3);
    }
    getMatrixAt(t, e) {
      e.fromArray(this.instanceMatrix.array, t * 16);
    }
    raycast(t, e) {
      let n = this.matrixWorld, i = this.count;
      if (Xs.geometry = this.geometry, Xs.material = this.material, Xs.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), 
      qs.copy(this.boundingSphere), qs.applyMatrix4(n), t.ray.intersectsSphere(qs) !== !1)) for (let s = 0; s < i; s++) {
        this.getMatrixAt(s, cs), Ad.multiplyMatrices(n, cs), Xs.matrixWorld = Ad, Xs.raycast(t, Ta);
        for (let a = 0, o = Ta.length; a < o; a++) {
          let l = Ta[a];
          l.instanceId = s, l.object = this, e.push(l);
        }
        Ta.length = 0;
      }
    }
    setColorAt(t, e) {
      this.instanceColor === null && (this.instanceColor = new oi(new Float32Array(this.instanceMatrix.count * 3), 3)), 
      e.toArray(this.instanceColor.array, t * 3);
    }
    setMatrixAt(t, e) {
      e.toArray(this.instanceMatrix.array, t * 16);
    }
    updateMorphTargets() {}
    dispose() {
      this.dispatchEvent({
        type: "dispose"
      });
    }
  };
  function Tv(r, t) {
    return r.z - t.z;
  }
  function wv(r, t) {
    return t.z - r.z;
  }
  var hh = class {
    constructor() {
      this.index = 0, this.pool = [], this.list = [];
    }
    push(t, e) {
      let n = this.pool, i = this.list;
      this.index >= n.length && n.push({
        start: -1,
        count: -1,
        z: -1
      });
      let s = n[this.index];
      i.push(s), this.index++, s.start = t.start, s.count = t.count, s.z = e;
    }
    reset() {
      this.list.length = 0, this.index = 0;
    }
  }, hs = "batchId", $n = new Lt, Cd = new Lt, Av = new Lt, Pd = new Lt, nc = new Ni, wa = new Pe, vi = new Ae, Ys = new A, ic = new hh, Fe = new Zt, Aa = [];
  function Rv(r, t, e = 0) {
    let n = t.itemSize;
    if (r.isInterleavedBufferAttribute || r.array.constructor !== t.array.constructor) {
      let i = r.count;
      for (let s = 0; s < i; s++) for (let a = 0; a < n; a++) t.setComponent(s + e, a, r.getComponent(s, a));
    } else t.array.set(r.array, e * n);
    t.needsUpdate = !0;
  }
  var mo = class extends Zt {
    get maxGeometryCount() {
      return this._maxGeometryCount;
    }
    constructor(t, e, n = e * 2, i) {
      super(new Ot, i), this.isBatchedMesh = !0, this.perObjectFrustumCulled = !0, this.sortObjects = !0, 
      this.boundingBox = null, this.boundingSphere = null, this.customSort = null, this._drawRanges = [], 
      this._reservedRanges = [], this._visibility = [], this._active = [], this._bounds = [], 
      this._maxGeometryCount = t, this._maxVertexCount = e, this._maxIndexCount = n, this._geometryInitialized = !1, 
      this._geometryCount = 0, this._multiDrawCounts = new Int32Array(t), this._multiDrawStarts = new Int32Array(t), 
      this._multiDrawCount = 0, this._visibilityChanged = !0, this._matricesTexture = null, 
      this._initMatricesTexture();
    }
    _initMatricesTexture() {
      let t = Math.sqrt(this._maxGeometryCount * 4);
      t = Math.ceil(t / 4) * 4, t = Math.max(t, 4);
      let e = new Float32Array(t * t * 4), n = new On(e, t, t, qe, We);
      this._matricesTexture = n;
    }
    _initializeGeometry(t) {
      let e = this.geometry, n = this._maxVertexCount, i = this._maxGeometryCount, s = this._maxIndexCount;
      if (this._geometryInitialized === !1) {
        for (let o in t.attributes) {
          let l = t.getAttribute(o), {array: c, itemSize: h, normalized: u} = l, d = new c.constructor(n * h), f = new l.constructor(d, h, u);
          f.setUsage(l.usage), e.setAttribute(o, f);
        }
        if (t.getIndex() !== null) {
          let o = n > 65536 ? new Uint32Array(s) : new Uint16Array(s);
          e.setIndex(new Kt(o, 1));
        }
        let a = i > 65536 ? new Uint32Array(n) : new Uint16Array(n);
        e.setAttribute(hs, new Kt(a, 1)), this._geometryInitialized = !0;
      }
    }
    _validateGeometry(t) {
      if (t.getAttribute(hs)) throw new Error(`BatchedMesh: Geometry cannot use attribute "${hs}"`);
      let e = this.geometry;
      if (!!t.getIndex() != !!e.getIndex()) throw new Error('BatchedMesh: All geometries must consistently have "index".');
      for (let n in e.attributes) {
        if (n === hs) continue;
        if (!t.hasAttribute(n)) throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);
        let i = t.getAttribute(n), s = e.getAttribute(n);
        if (i.itemSize !== s.itemSize || i.normalized !== s.normalized) throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.");
      }
    }
    setCustomSort(t) {
      return this.customSort = t, this;
    }
    computeBoundingBox() {
      this.boundingBox === null && (this.boundingBox = new Pe);
      let t = this._geometryCount, e = this.boundingBox, n = this._active;
      e.makeEmpty();
      for (let i = 0; i < t; i++) n[i] !== !1 && (this.getMatrixAt(i, $n), this.getBoundingBoxAt(i, wa).applyMatrix4($n), 
      e.union(wa));
    }
    computeBoundingSphere() {
      this.boundingSphere === null && (this.boundingSphere = new Ae);
      let t = this._geometryCount, e = this.boundingSphere, n = this._active;
      e.makeEmpty();
      for (let i = 0; i < t; i++) n[i] !== !1 && (this.getMatrixAt(i, $n), this.getBoundingSphereAt(i, vi).applyMatrix4($n), 
      e.union(vi));
    }
    addGeometry(t, e = -1, n = -1) {
      if (this._initializeGeometry(t), this._validateGeometry(t), this._geometryCount >= this._maxGeometryCount) throw new Error("BatchedMesh: Maximum geometry count reached.");
      let i = {
        vertexStart: -1,
        vertexCount: -1,
        indexStart: -1,
        indexCount: -1
      }, s = null, a = this._reservedRanges, o = this._drawRanges, l = this._bounds;
      this._geometryCount !== 0 && (s = a[a.length - 1]), e === -1 ? i.vertexCount = t.getAttribute("position").count : i.vertexCount = e, 
      s === null ? i.vertexStart = 0 : i.vertexStart = s.vertexStart + s.vertexCount;
      let c = t.getIndex(), h = c !== null;
      if (h && (n === -1 ? i.indexCount = c.count : i.indexCount = n, s === null ? i.indexStart = 0 : i.indexStart = s.indexStart + s.indexCount), 
      i.indexStart !== -1 && i.indexStart + i.indexCount > this._maxIndexCount || i.vertexStart + i.vertexCount > this._maxVertexCount) throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");
      let u = this._visibility, d = this._active, f = this._matricesTexture, m = this._matricesTexture.image.data;
      u.push(!0), d.push(!0);
      let _ = this._geometryCount;
      this._geometryCount++, Av.toArray(m, _ * 16), f.needsUpdate = !0, a.push(i), o.push({
        start: h ? i.indexStart : i.vertexStart,
        count: -1
      }), l.push({
        boxInitialized: !1,
        box: new Pe,
        sphereInitialized: !1,
        sphere: new Ae
      });
      let g = this.geometry.getAttribute(hs);
      for (let p = 0; p < i.vertexCount; p++) g.setX(i.vertexStart + p, _);
      return g.needsUpdate = !0, this.setGeometryAt(_, t), _;
    }
    setGeometryAt(t, e) {
      if (t >= this._geometryCount) throw new Error("BatchedMesh: Maximum geometry count reached.");
      this._validateGeometry(e);
      let n = this.geometry, i = n.getIndex() !== null, s = n.getIndex(), a = e.getIndex(), o = this._reservedRanges[t];
      if (i && a.count > o.indexCount || e.attributes.position.count > o.vertexCount) throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");
      let l = o.vertexStart, c = o.vertexCount;
      for (let f in n.attributes) {
        if (f === hs) continue;
        let m = e.getAttribute(f), _ = n.getAttribute(f);
        Rv(m, _, l);
        let g = m.itemSize;
        for (let p = m.count, v = c; p < v; p++) {
          let x = l + p;
          for (let M = 0; M < g; M++) _.setComponent(x, M, 0);
        }
        _.needsUpdate = !0;
      }
      if (i) {
        let f = o.indexStart;
        for (let m = 0; m < a.count; m++) s.setX(f + m, l + a.getX(m));
        for (let m = a.count, _ = o.indexCount; m < _; m++) s.setX(f + m, l);
        s.needsUpdate = !0;
      }
      let h = this._bounds[t];
      e.boundingBox !== null ? (h.box.copy(e.boundingBox), h.boxInitialized = !0) : h.boxInitialized = !1, 
      e.boundingSphere !== null ? (h.sphere.copy(e.boundingSphere), h.sphereInitialized = !0) : h.sphereInitialized = !1;
      let u = this._drawRanges[t], d = e.getAttribute("position");
      return u.count = i ? a.count : d.count, this._visibilityChanged = !0, t;
    }
    deleteGeometry(t) {
      let e = this._active;
      return t >= e.length || e[t] === !1 ? this : (e[t] = !1, this._visibilityChanged = !0, 
      this);
    }
    getBoundingBoxAt(t, e) {
      if (this._active[t] === !1) return this;
      let i = this._bounds[t], s = i.box, a = this.geometry;
      if (i.boxInitialized === !1) {
        s.makeEmpty();
        let o = a.index, l = a.attributes.position, c = this._drawRanges[t];
        for (let h = c.start, u = c.start + c.count; h < u; h++) {
          let d = h;
          o && (d = o.getX(d)), s.expandByPoint(Ys.fromBufferAttribute(l, d));
        }
        i.boxInitialized = !0;
      }
      return e.copy(s), e;
    }
    getBoundingSphereAt(t, e) {
      if (this._active[t] === !1) return this;
      let i = this._bounds[t], s = i.sphere, a = this.geometry;
      if (i.sphereInitialized === !1) {
        s.makeEmpty(), this.getBoundingBoxAt(t, wa), wa.getCenter(s.center);
        let o = a.index, l = a.attributes.position, c = this._drawRanges[t], h = 0;
        for (let u = c.start, d = c.start + c.count; u < d; u++) {
          let f = u;
          o && (f = o.getX(f)), Ys.fromBufferAttribute(l, f), h = Math.max(h, s.center.distanceToSquared(Ys));
        }
        s.radius = Math.sqrt(h), i.sphereInitialized = !0;
      }
      return e.copy(s), e;
    }
    setMatrixAt(t, e) {
      let n = this._active, i = this._matricesTexture, s = this._matricesTexture.image.data, a = this._geometryCount;
      return t >= a || n[t] === !1 ? this : (e.toArray(s, t * 16), i.needsUpdate = !0, 
      this);
    }
    getMatrixAt(t, e) {
      let n = this._active, i = this._matricesTexture.image.data, s = this._geometryCount;
      return t >= s || n[t] === !1 ? null : e.fromArray(i, t * 16);
    }
    setVisibleAt(t, e) {
      let n = this._visibility, i = this._active, s = this._geometryCount;
      return t >= s || i[t] === !1 || n[t] === e ? this : (n[t] = e, this._visibilityChanged = !0, 
      this);
    }
    getVisibleAt(t) {
      let e = this._visibility, n = this._active, i = this._geometryCount;
      return t >= i || n[t] === !1 ? !1 : e[t];
    }
    raycast(t, e) {
      let n = this._visibility, i = this._active, s = this._drawRanges, a = this._geometryCount, o = this.matrixWorld, l = this.geometry;
      Fe.material = this.material, Fe.geometry.index = l.index, Fe.geometry.attributes = l.attributes, 
      Fe.geometry.boundingBox === null && (Fe.geometry.boundingBox = new Pe), Fe.geometry.boundingSphere === null && (Fe.geometry.boundingSphere = new Ae);
      for (let c = 0; c < a; c++) {
        if (!n[c] || !i[c]) continue;
        let h = s[c];
        Fe.geometry.setDrawRange(h.start, h.count), this.getMatrixAt(c, Fe.matrixWorld).premultiply(o), 
        this.getBoundingBoxAt(c, Fe.geometry.boundingBox), this.getBoundingSphereAt(c, Fe.geometry.boundingSphere), 
        Fe.raycast(t, Aa);
        for (let u = 0, d = Aa.length; u < d; u++) {
          let f = Aa[u];
          f.object = this, f.batchId = c, e.push(f);
        }
        Aa.length = 0;
      }
      Fe.material = null, Fe.geometry.index = null, Fe.geometry.attributes = {}, Fe.geometry.setDrawRange(0, 1 / 0);
    }
    copy(t) {
      return super.copy(t), this.geometry = t.geometry.clone(), this.perObjectFrustumCulled = t.perObjectFrustumCulled, 
      this.sortObjects = t.sortObjects, this.boundingBox = t.boundingBox !== null ? t.boundingBox.clone() : null, 
      this.boundingSphere = t.boundingSphere !== null ? t.boundingSphere.clone() : null, 
      this._drawRanges = t._drawRanges.map(e => ({
        ...e
      })), this._reservedRanges = t._reservedRanges.map(e => ({
        ...e
      })), this._visibility = t._visibility.slice(), this._active = t._active.slice(), 
      this._bounds = t._bounds.map(e => ({
        boxInitialized: e.boxInitialized,
        box: e.box.clone(),
        sphereInitialized: e.sphereInitialized,
        sphere: e.sphere.clone()
      })), this._maxGeometryCount = t._maxGeometryCount, this._maxVertexCount = t._maxVertexCount, 
      this._maxIndexCount = t._maxIndexCount, this._geometryInitialized = t._geometryInitialized, 
      this._geometryCount = t._geometryCount, this._multiDrawCounts = t._multiDrawCounts.slice(), 
      this._multiDrawStarts = t._multiDrawStarts.slice(), this._matricesTexture = t._matricesTexture.clone(), 
      this._matricesTexture.image.data = this._matricesTexture.image.slice(), this;
    }
    dispose() {
      return this.geometry.dispose(), this._matricesTexture.dispose(), this._matricesTexture = null, 
      this;
    }
    onBeforeRender(t, e, n, i, s) {
      if (!this._visibilityChanged && !this.perObjectFrustumCulled && !this.sortObjects) return;
      let a = i.getIndex(), o = a === null ? 1 : a.array.BYTES_PER_ELEMENT, l = this._visibility, c = this._multiDrawStarts, h = this._multiDrawCounts, u = this._drawRanges, d = this.perObjectFrustumCulled;
      d && (Pd.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse).multiply(this.matrixWorld), 
      nc.setFromProjectionMatrix(Pd, t.isWebGPURenderer ? _s : dn));
      let f = 0;
      if (this.sortObjects) {
        Cd.copy(this.matrixWorld).invert(), Ys.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Cd);
        for (let g = 0, p = l.length; g < p; g++) if (l[g]) {
          this.getMatrixAt(g, $n), this.getBoundingSphereAt(g, vi).applyMatrix4($n);
          let v = !1;
          if (d && (v = !nc.intersectsSphere(vi)), !v) {
            let x = Ys.distanceTo(vi.center);
            ic.push(u[g], x);
          }
        }
        let m = ic.list, _ = this.customSort;
        _ === null ? m.sort(s.transparent ? wv : Tv) : _.call(this, m, n);
        for (let g = 0, p = m.length; g < p; g++) {
          let v = m[g];
          c[f] = v.start * o, h[f] = v.count, f++;
        }
        ic.reset();
      } else for (let m = 0, _ = l.length; m < _; m++) if (l[m]) {
        let g = !1;
        if (d && (this.getMatrixAt(m, $n), this.getBoundingSphereAt(m, vi).applyMatrix4($n), 
        g = !nc.intersectsSphere(vi)), !g) {
          let p = u[m];
          c[f] = p.start * o, h[f] = p.count, f++;
        }
      }
      this._multiDrawCount = f, this._visibilityChanged = !1;
    }
    onBeforeShadow(t, e, n, i, s, a) {
      this.onBeforeRender(t, null, i, s, a);
    }
  }, Ie = class extends Re {
    constructor(t) {
      super(), this.isLineBasicMaterial = !0, this.type = "LineBasicMaterial", this.color = new ct(16777215), 
      this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", 
      this.fog = !0, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.map = t.map, this.linewidth = t.linewidth, 
      this.linecap = t.linecap, this.linejoin = t.linejoin, this.fog = t.fog, this;
    }
  }, Ld = new A, Id = new A, Ud = new Lt, sc = new ri, Ra = new Ae, Mn = class extends Qt {
    constructor(t = new Ot, e = new Ie) {
      super(), this.isLine = !0, this.type = "Line", this.geometry = t, this.material = e, 
      this.updateMorphTargets();
    }
    copy(t, e) {
      return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, 
      this.geometry = t.geometry, this;
    }
    computeLineDistances() {
      let t = this.geometry;
      if (t.index === null) {
        let e = t.attributes.position, n = [ 0 ];
        for (let i = 1, s = e.count; i < s; i++) Ld.fromBufferAttribute(e, i - 1), Id.fromBufferAttribute(e, i), 
        n[i] = n[i - 1], n[i] += Ld.distanceTo(Id);
        t.setAttribute("lineDistance", new gt(n, 1));
      } else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
      return this;
    }
    raycast(t, e) {
      let n = this.geometry, i = this.matrixWorld, s = t.params.Line.threshold, a = n.drawRange;
      if (n.boundingSphere === null && n.computeBoundingSphere(), Ra.copy(n.boundingSphere), 
      Ra.applyMatrix4(i), Ra.radius += s, t.ray.intersectsSphere(Ra) === !1) return;
      Ud.copy(i).invert(), sc.copy(t.ray).applyMatrix4(Ud);
      let o = s / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = new A, h = new A, u = new A, d = new A, f = this.isLineSegments ? 2 : 1, m = n.index, g = n.attributes.position;
      if (m !== null) {
        let p = Math.max(0, a.start), v = Math.min(m.count, a.start + a.count);
        for (let x = p, M = v - 1; x < M; x += f) {
          let C = m.getX(x), w = m.getX(x + 1);
          if (c.fromBufferAttribute(g, C), h.fromBufferAttribute(g, w), sc.distanceSqToSegment(c, h, d, u) > l) continue;
          d.applyMatrix4(this.matrixWorld);
          let L = t.ray.origin.distanceTo(d);
          L < t.near || L > t.far || e.push({
            distance: L,
            point: u.clone().applyMatrix4(this.matrixWorld),
            index: x,
            face: null,
            faceIndex: null,
            object: this
          });
        }
      } else {
        let p = Math.max(0, a.start), v = Math.min(g.count, a.start + a.count);
        for (let x = p, M = v - 1; x < M; x += f) {
          if (c.fromBufferAttribute(g, x), h.fromBufferAttribute(g, x + 1), sc.distanceSqToSegment(c, h, d, u) > l) continue;
          d.applyMatrix4(this.matrixWorld);
          let w = t.ray.origin.distanceTo(d);
          w < t.near || w > t.far || e.push({
            distance: w,
            point: u.clone().applyMatrix4(this.matrixWorld),
            index: x,
            face: null,
            faceIndex: null,
            object: this
          });
        }
      }
    }
    updateMorphTargets() {
      let e = this.geometry.morphAttributes, n = Object.keys(e);
      if (n.length > 0) {
        let i = e[n[0]];
        if (i !== void 0) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let s = 0, a = i.length; s < a; s++) {
            let o = i[s].name || String(s);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = s;
          }
        }
      }
    }
  }, Dd = new A, Nd = new A, on = class extends Mn {
    constructor(t, e) {
      super(t, e), this.isLineSegments = !0, this.type = "LineSegments";
    }
    computeLineDistances() {
      let t = this.geometry;
      if (t.index === null) {
        let e = t.attributes.position, n = [];
        for (let i = 0, s = e.count; i < s; i += 2) Dd.fromBufferAttribute(e, i), Nd.fromBufferAttribute(e, i + 1), 
        n[i] = i === 0 ? 0 : n[i - 1], n[i + 1] = n[i] + Dd.distanceTo(Nd);
        t.setAttribute("lineDistance", new gt(n, 1));
      } else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
      return this;
    }
  }, go = class extends Mn {
    constructor(t, e) {
      super(t, e), this.isLineLoop = !0, this.type = "LineLoop";
    }
  }, Rr = class extends Re {
    constructor(t) {
      super(), this.isPointsMaterial = !0, this.type = "PointsMaterial", this.color = new ct(16777215), 
      this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, 
      this.fog = !0, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, 
      this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, 
      this;
    }
  }, Fd = new Lt, uh = new ri, Ca = new Ae, Pa = new A, _o = class extends Qt {
    constructor(t = new Ot, e = new Rr) {
      super(), this.isPoints = !0, this.type = "Points", this.geometry = t, this.material = e, 
      this.updateMorphTargets();
    }
    copy(t, e) {
      return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, 
      this.geometry = t.geometry, this;
    }
    raycast(t, e) {
      let n = this.geometry, i = this.matrixWorld, s = t.params.Points.threshold, a = n.drawRange;
      if (n.boundingSphere === null && n.computeBoundingSphere(), Ca.copy(n.boundingSphere), 
      Ca.applyMatrix4(i), Ca.radius += s, t.ray.intersectsSphere(Ca) === !1) return;
      Fd.copy(i).invert(), uh.copy(t.ray).applyMatrix4(Fd);
      let o = s / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = n.index, u = n.attributes.position;
      if (c !== null) {
        let d = Math.max(0, a.start), f = Math.min(c.count, a.start + a.count);
        for (let m = d, _ = f; m < _; m++) {
          let g = c.getX(m);
          Pa.fromBufferAttribute(u, g), Od(Pa, g, l, i, t, e, this);
        }
      } else {
        let d = Math.max(0, a.start), f = Math.min(u.count, a.start + a.count);
        for (let m = d, _ = f; m < _; m++) Pa.fromBufferAttribute(u, m), Od(Pa, m, l, i, t, e, this);
      }
    }
    updateMorphTargets() {
      let e = this.geometry.morphAttributes, n = Object.keys(e);
      if (n.length > 0) {
        let i = e[n[0]];
        if (i !== void 0) {
          this.morphTargetInfluences = [], this.morphTargetDictionary = {};
          for (let s = 0, a = i.length; s < a; s++) {
            let o = i[s].name || String(s);
            this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = s;
          }
        }
      }
    }
  };
  function Od(r, t, e, n, i, s, a) {
    let o = uh.distanceSqToPoint(r);
    if (o < e) {
      let l = new A;
      uh.closestPointToPoint(r, l), l.applyMatrix4(n);
      let c = i.ray.origin.distanceTo(l);
      if (c < i.near || c > i.far) return;
      s.push({
        distance: c,
        distanceToRay: Math.sqrt(o),
        point: l,
        index: t,
        face: null,
        object: a
      });
    }
  }
  var dh = class extends ye {
    constructor(t, e, n, i, s, a, o, l, c) {
      super(t, e, n, i, s, a, o, l, c), this.isVideoTexture = !0, this.minFilter = a !== void 0 ? a : ae, 
      this.magFilter = s !== void 0 ? s : ae, this.generateMipmaps = !1;
      let h = this;
      function u() {
        h.needsUpdate = !0, t.requestVideoFrameCallback(u);
      }
      "requestVideoFrameCallback" in t && t.requestVideoFrameCallback(u);
    }
    clone() {
      return new this.constructor(this.image).copy(this);
    }
    update() {
      let t = this.image;
      "requestVideoFrameCallback" in t === !1 && t.readyState >= t.HAVE_CURRENT_DATA && (this.needsUpdate = !0);
    }
  }, fh = class extends ye {
    constructor(t, e) {
      super({
        width: t,
        height: e
      }), this.isFramebufferTexture = !0, this.magFilter = me, this.minFilter = me, this.generateMipmaps = !1, 
      this.needsUpdate = !0;
    }
  }, Ts = class extends ye {
    constructor(t, e, n, i, s, a, o, l, c, h, u, d) {
      super(null, a, o, l, c, h, i, s, u, d), this.isCompressedTexture = !0, this.image = {
        width: e,
        height: n
      }, this.mipmaps = t, this.flipY = !1, this.generateMipmaps = !1;
    }
  }, ph = class extends Ts {
    constructor(t, e, n, i, s, a) {
      super(t, e, n, s, a), this.isCompressedArrayTexture = !0, this.image.depth = i, 
      this.wrapR = Oe;
    }
  }, mh = class extends Ts {
    constructor(t, e, n) {
      super(void 0, t[0].width, t[0].height, e, n, Vn), this.isCompressedCubeTexture = !0, 
      this.isCubeTexture = !0, this.image = t;
    }
  }, gh = class extends ye {
    constructor(t, e, n, i, s, a, o, l, c) {
      super(t, e, n, i, s, a, o, l, c), this.isCanvasTexture = !0, this.needsUpdate = !0;
    }
  }, tn = class {
    constructor() {
      this.type = "Curve", this.arcLengthDivisions = 200;
    }
    getPoint() {
      return console.warn("THREE.Curve: .getPoint() not implemented."), null;
    }
    getPointAt(t, e) {
      let n = this.getUtoTmapping(t);
      return this.getPoint(n, e);
    }
    getPoints(t = 5) {
      let e = [];
      for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
      return e;
    }
    getSpacedPoints(t = 5) {
      let e = [];
      for (let n = 0; n <= t; n++) e.push(this.getPointAt(n / t));
      return e;
    }
    getLength() {
      let t = this.getLengths();
      return t[t.length - 1];
    }
    getLengths(t = this.arcLengthDivisions) {
      if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate) return this.cacheArcLengths;
      this.needsUpdate = !1;
      let e = [], n, i = this.getPoint(0), s = 0;
      e.push(0);
      for (let a = 1; a <= t; a++) n = this.getPoint(a / t), s += n.distanceTo(i), e.push(s), 
      i = n;
      return this.cacheArcLengths = e, e;
    }
    updateArcLengths() {
      this.needsUpdate = !0, this.getLengths();
    }
    getUtoTmapping(t, e) {
      let n = this.getLengths(), i = 0, s = n.length, a;
      e ? a = e : a = t * n[s - 1];
      let o = 0, l = s - 1, c;
      for (;o <= l; ) if (i = Math.floor(o + (l - o) / 2), c = n[i] - a, c < 0) o = i + 1; else if (c > 0) l = i - 1; else {
        l = i;
        break;
      }
      if (i = l, n[i] === a) return i / (s - 1);
      let h = n[i], d = n[i + 1] - h, f = (a - h) / d;
      return (i + f) / (s - 1);
    }
    getTangent(t, e) {
      let i = t - 1e-4, s = t + 1e-4;
      i < 0 && (i = 0), s > 1 && (s = 1);
      let a = this.getPoint(i), o = this.getPoint(s), l = e || (a.isVector2 ? new X : new A);
      return l.copy(o).sub(a).normalize(), l;
    }
    getTangentAt(t, e) {
      let n = this.getUtoTmapping(t);
      return this.getTangent(n, e);
    }
    computeFrenetFrames(t, e) {
      let n = new A, i = [], s = [], a = [], o = new A, l = new Lt;
      for (let f = 0; f <= t; f++) {
        let m = f / t;
        i[f] = this.getTangentAt(m, new A);
      }
      s[0] = new A, a[0] = new A;
      let c = Number.MAX_VALUE, h = Math.abs(i[0].x), u = Math.abs(i[0].y), d = Math.abs(i[0].z);
      h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), d <= c && n.set(0, 0, 1), 
      o.crossVectors(i[0], n).normalize(), s[0].crossVectors(i[0], o), a[0].crossVectors(i[0], s[0]);
      for (let f = 1; f <= t; f++) {
        if (s[f] = s[f - 1].clone(), a[f] = a[f - 1].clone(), o.crossVectors(i[f - 1], i[f]), 
        o.length() > Number.EPSILON) {
          o.normalize();
          let m = Math.acos(de(i[f - 1].dot(i[f]), -1, 1));
          s[f].applyMatrix4(l.makeRotationAxis(o, m));
        }
        a[f].crossVectors(i[f], s[f]);
      }
      if (e === !0) {
        let f = Math.acos(de(s[0].dot(s[t]), -1, 1));
        f /= t, i[0].dot(o.crossVectors(s[0], s[t])) > 0 && (f = -f);
        for (let m = 1; m <= t; m++) s[m].applyMatrix4(l.makeRotationAxis(i[m], f * m)), 
        a[m].crossVectors(i[m], s[m]);
      }
      return {
        tangents: i,
        normals: s,
        binormals: a
      };
    }
    clone() {
      return (new this.constructor).copy(this);
    }
    copy(t) {
      return this.arcLengthDivisions = t.arcLengthDivisions, this;
    }
    toJSON() {
      let t = {
        metadata: {
          version: 4.6,
          type: "Curve",
          generator: "Curve.toJSON"
        }
      };
      return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t;
    }
    fromJSON(t) {
      return this.arcLengthDivisions = t.arcLengthDivisions, this;
    }
  }, ws = class extends tn {
    constructor(t = 0, e = 0, n = 1, i = 1, s = 0, a = Math.PI * 2, o = !1, l = 0) {
      super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, 
      this.xRadius = n, this.yRadius = i, this.aStartAngle = s, this.aEndAngle = a, this.aClockwise = o, 
      this.aRotation = l;
    }
    getPoint(t, e) {
      let n = e || new X, i = Math.PI * 2, s = this.aEndAngle - this.aStartAngle, a = Math.abs(s) < Number.EPSILON;
      for (;s < 0; ) s += i;
      for (;s > i; ) s -= i;
      s < Number.EPSILON && (a ? s = 0 : s = i), this.aClockwise === !0 && !a && (s === i ? s = -i : s = s - i);
      let o = this.aStartAngle + t * s, l = this.aX + this.xRadius * Math.cos(o), c = this.aY + this.yRadius * Math.sin(o);
      if (this.aRotation !== 0) {
        let h = Math.cos(this.aRotation), u = Math.sin(this.aRotation), d = l - this.aX, f = c - this.aY;
        l = d * h - f * u + this.aX, c = d * u + f * h + this.aY;
      }
      return n.set(l, c);
    }
    copy(t) {
      return super.copy(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, 
      this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, 
      this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.aX = this.aX, t.aY = this.aY, t.xRadius = this.xRadius, t.yRadius = this.yRadius, 
      t.aStartAngle = this.aStartAngle, t.aEndAngle = this.aEndAngle, t.aClockwise = this.aClockwise, 
      t.aRotation = this.aRotation, t;
    }
    fromJSON(t) {
      return super.fromJSON(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, 
      this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, 
      this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
    }
  }, xo = class extends ws {
    constructor(t, e, n, i, s, a) {
      super(t, e, n, n, i, s, a), this.isArcCurve = !0, this.type = "ArcCurve";
    }
  };
  function Su() {
    let r = 0, t = 0, e = 0, n = 0;
    function i(s, a, o, l) {
      r = s, t = o, e = -3 * s + 3 * a - 2 * o - l, n = 2 * s - 2 * a + o + l;
    }
    return {
      initCatmullRom: function(s, a, o, l, c) {
        i(a, o, c * (o - s), c * (l - a));
      },
      initNonuniformCatmullRom: function(s, a, o, l, c, h, u) {
        let d = (a - s) / c - (o - s) / (c + h) + (o - a) / h, f = (o - a) / h - (l - a) / (h + u) + (l - o) / u;
        d *= h, f *= h, i(a, o, d, f);
      },
      calc: function(s) {
        let a = s * s, o = a * s;
        return r + t * s + e * a + n * o;
      }
    };
  }
  var La = new A, rc = new Su, ac = new Su, oc = new Su, vo = class extends tn {
    constructor(t = [], e = !1, n = "centripetal", i = .5) {
      super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, 
      this.closed = e, this.curveType = n, this.tension = i;
    }
    getPoint(t, e = new A) {
      let n = e, i = this.points, s = i.length, a = (s - (this.closed ? 0 : 1)) * t, o = Math.floor(a), l = a - o;
      this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / s) + 1) * s : l === 0 && o === s - 1 && (o = s - 2, 
      l = 1);
      let c, h;
      this.closed || o > 0 ? c = i[(o - 1) % s] : (La.subVectors(i[0], i[1]).add(i[0]), 
      c = La);
      let u = i[o % s], d = i[(o + 1) % s];
      if (this.closed || o + 2 < s ? h = i[(o + 2) % s] : (La.subVectors(i[s - 1], i[s - 2]).add(i[s - 1]), 
      h = La), this.curveType === "centripetal" || this.curveType === "chordal") {
        let f = this.curveType === "chordal" ? .5 : .25, m = Math.pow(c.distanceToSquared(u), f), _ = Math.pow(u.distanceToSquared(d), f), g = Math.pow(d.distanceToSquared(h), f);
        _ < 1e-4 && (_ = 1), m < 1e-4 && (m = _), g < 1e-4 && (g = _), rc.initNonuniformCatmullRom(c.x, u.x, d.x, h.x, m, _, g), 
        ac.initNonuniformCatmullRom(c.y, u.y, d.y, h.y, m, _, g), oc.initNonuniformCatmullRom(c.z, u.z, d.z, h.z, m, _, g);
      } else this.curveType === "catmullrom" && (rc.initCatmullRom(c.x, u.x, d.x, h.x, this.tension), 
      ac.initCatmullRom(c.y, u.y, d.y, h.y, this.tension), oc.initCatmullRom(c.z, u.z, d.z, h.z, this.tension));
      return n.set(rc.calc(l), ac.calc(l), oc.calc(l)), n;
    }
    copy(t) {
      super.copy(t), this.points = [];
      for (let e = 0, n = t.points.length; e < n; e++) {
        let i = t.points[e];
        this.points.push(i.clone());
      }
      return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, 
      this;
    }
    toJSON() {
      let t = super.toJSON();
      t.points = [];
      for (let e = 0, n = this.points.length; e < n; e++) {
        let i = this.points[e];
        t.points.push(i.toArray());
      }
      return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, 
      t;
    }
    fromJSON(t) {
      super.fromJSON(t), this.points = [];
      for (let e = 0, n = t.points.length; e < n; e++) {
        let i = t.points[e];
        this.points.push((new A).fromArray(i));
      }
      return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, 
      this;
    }
  };
  function Bd(r, t, e, n, i) {
    let s = (n - t) * .5, a = (i - e) * .5, o = r * r, l = r * o;
    return (2 * e - 2 * n + s + a) * l + (-3 * e + 3 * n - 2 * s - a) * o + s * r + e;
  }
  function Cv(r, t) {
    let e = 1 - r;
    return e * e * t;
  }
  function Pv(r, t) {
    return 2 * (1 - r) * r * t;
  }
  function Lv(r, t) {
    return r * r * t;
  }
  function tr(r, t, e, n) {
    return Cv(r, t) + Pv(r, e) + Lv(r, n);
  }
  function Iv(r, t) {
    let e = 1 - r;
    return e * e * e * t;
  }
  function Uv(r, t) {
    let e = 1 - r;
    return 3 * e * e * r * t;
  }
  function Dv(r, t) {
    return 3 * (1 - r) * r * r * t;
  }
  function Nv(r, t) {
    return r * r * r * t;
  }
  function er(r, t, e, n, i) {
    return Iv(r, t) + Uv(r, e) + Dv(r, n) + Nv(r, i);
  }
  var Cr = class extends tn {
    constructor(t = new X, e = new X, n = new X, i = new X) {
      super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, 
      this.v1 = e, this.v2 = n, this.v3 = i;
    }
    getPoint(t, e = new X) {
      let n = e, i = this.v0, s = this.v1, a = this.v2, o = this.v3;
      return n.set(er(t, i.x, s.x, a.x, o.x), er(t, i.y, s.y, a.y, o.y)), n;
    }
    copy(t) {
      return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), 
      this.v3.copy(t.v3), this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), 
      t.v3 = this.v3.toArray(), t;
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), 
      this.v3.fromArray(t.v3), this;
    }
  }, yo = class extends tn {
    constructor(t = new A, e = new A, n = new A, i = new A) {
      super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, 
      this.v1 = e, this.v2 = n, this.v3 = i;
    }
    getPoint(t, e = new A) {
      let n = e, i = this.v0, s = this.v1, a = this.v2, o = this.v3;
      return n.set(er(t, i.x, s.x, a.x, o.x), er(t, i.y, s.y, a.y, o.y), er(t, i.z, s.z, a.z, o.z)), 
      n;
    }
    copy(t) {
      return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), 
      this.v3.copy(t.v3), this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), 
      t.v3 = this.v3.toArray(), t;
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), 
      this.v3.fromArray(t.v3), this;
    }
  }, Pr = class extends tn {
    constructor(t = new X, e = new X) {
      super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e;
    }
    getPoint(t, e = new X) {
      let n = e;
      return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), 
      n;
    }
    getPointAt(t, e) {
      return this.getPoint(t, e);
    }
    getTangent(t, e = new X) {
      return e.subVectors(this.v2, this.v1).normalize();
    }
    getTangentAt(t, e) {
      return this.getTangent(t, e);
    }
    copy(t) {
      return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
    }
  }, Mo = class extends tn {
    constructor(t = new A, e = new A) {
      super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = t, this.v2 = e;
    }
    getPoint(t, e = new A) {
      let n = e;
      return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), 
      n;
    }
    getPointAt(t, e) {
      return this.getPoint(t, e);
    }
    getTangent(t, e = new A) {
      return e.subVectors(this.v2, this.v1).normalize();
    }
    getTangentAt(t, e) {
      return this.getTangent(t, e);
    }
    copy(t) {
      return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
    }
  }, Lr = class extends tn {
    constructor(t = new X, e = new X, n = new X) {
      super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, 
      this.v1 = e, this.v2 = n;
    }
    getPoint(t, e = new X) {
      let n = e, i = this.v0, s = this.v1, a = this.v2;
      return n.set(tr(t, i.x, s.x, a.x), tr(t, i.y, s.y, a.y)), n;
    }
    copy(t) {
      return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), 
      this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), 
      t;
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), 
      this;
    }
  }, Ir = class extends tn {
    constructor(t = new A, e = new A, n = new A) {
      super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", 
      this.v0 = t, this.v1 = e, this.v2 = n;
    }
    getPoint(t, e = new A) {
      let n = e, i = this.v0, s = this.v1, a = this.v2;
      return n.set(tr(t, i.x, s.x, a.x), tr(t, i.y, s.y, a.y), tr(t, i.z, s.z, a.z)), 
      n;
    }
    copy(t) {
      return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), 
      this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), 
      t;
    }
    fromJSON(t) {
      return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), 
      this;
    }
  }, Ur = class extends tn {
    constructor(t = []) {
      super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t;
    }
    getPoint(t, e = new X) {
      let n = e, i = this.points, s = (i.length - 1) * t, a = Math.floor(s), o = s - a, l = i[a === 0 ? a : a - 1], c = i[a], h = i[a > i.length - 2 ? i.length - 1 : a + 1], u = i[a > i.length - 3 ? i.length - 1 : a + 2];
      return n.set(Bd(o, l.x, c.x, h.x, u.x), Bd(o, l.y, c.y, h.y, u.y)), n;
    }
    copy(t) {
      super.copy(t), this.points = [];
      for (let e = 0, n = t.points.length; e < n; e++) {
        let i = t.points[e];
        this.points.push(i.clone());
      }
      return this;
    }
    toJSON() {
      let t = super.toJSON();
      t.points = [];
      for (let e = 0, n = this.points.length; e < n; e++) {
        let i = this.points[e];
        t.points.push(i.toArray());
      }
      return t;
    }
    fromJSON(t) {
      super.fromJSON(t), this.points = [];
      for (let e = 0, n = t.points.length; e < n; e++) {
        let i = t.points[e];
        this.points.push((new X).fromArray(i));
      }
      return this;
    }
  }, So = Object.freeze({
    __proto__: null,
    ArcCurve: xo,
    CatmullRomCurve3: vo,
    CubicBezierCurve: Cr,
    CubicBezierCurve3: yo,
    EllipseCurve: ws,
    LineCurve: Pr,
    LineCurve3: Mo,
    QuadraticBezierCurve: Lr,
    QuadraticBezierCurve3: Ir,
    SplineCurve: Ur
  }), bo = class extends tn {
    constructor() {
      super(), this.type = "CurvePath", this.curves = [], this.autoClose = !1;
    }
    add(t) {
      this.curves.push(t);
    }
    closePath() {
      let t = this.curves[0].getPoint(0), e = this.curves[this.curves.length - 1].getPoint(1);
      if (!t.equals(e)) {
        let n = t.isVector2 === !0 ? "LineCurve" : "LineCurve3";
        this.curves.push(new So[n](e, t));
      }
      return this;
    }
    getPoint(t, e) {
      let n = t * this.getLength(), i = this.getCurveLengths(), s = 0;
      for (;s < i.length; ) {
        if (i[s] >= n) {
          let a = i[s] - n, o = this.curves[s], l = o.getLength(), c = l === 0 ? 0 : 1 - a / l;
          return o.getPointAt(c, e);
        }
        s++;
      }
      return null;
    }
    getLength() {
      let t = this.getCurveLengths();
      return t[t.length - 1];
    }
    updateArcLengths() {
      this.needsUpdate = !0, this.cacheLengths = null, this.getCurveLengths();
    }
    getCurveLengths() {
      if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
      let t = [], e = 0;
      for (let n = 0, i = this.curves.length; n < i; n++) e += this.curves[n].getLength(), 
      t.push(e);
      return this.cacheLengths = t, t;
    }
    getSpacedPoints(t = 40) {
      let e = [];
      for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
      return this.autoClose && e.push(e[0]), e;
    }
    getPoints(t = 12) {
      let e = [], n;
      for (let i = 0, s = this.curves; i < s.length; i++) {
        let a = s[i], o = a.isEllipseCurve ? t * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? t * a.points.length : t, l = a.getPoints(o);
        for (let c = 0; c < l.length; c++) {
          let h = l[c];
          n && n.equals(h) || (e.push(h), n = h);
        }
      }
      return this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0]) && e.push(e[0]), 
      e;
    }
    copy(t) {
      super.copy(t), this.curves = [];
      for (let e = 0, n = t.curves.length; e < n; e++) {
        let i = t.curves[e];
        this.curves.push(i.clone());
      }
      return this.autoClose = t.autoClose, this;
    }
    toJSON() {
      let t = super.toJSON();
      t.autoClose = this.autoClose, t.curves = [];
      for (let e = 0, n = this.curves.length; e < n; e++) {
        let i = this.curves[e];
        t.curves.push(i.toJSON());
      }
      return t;
    }
    fromJSON(t) {
      super.fromJSON(t), this.autoClose = t.autoClose, this.curves = [];
      for (let e = 0, n = t.curves.length; e < n; e++) {
        let i = t.curves[e];
        this.curves.push((new So[i.type]).fromJSON(i));
      }
      return this;
    }
  }, Oi = class extends bo {
    constructor(t) {
      super(), this.type = "Path", this.currentPoint = new X, t && this.setFromPoints(t);
    }
    setFromPoints(t) {
      this.moveTo(t[0].x, t[0].y);
      for (let e = 1, n = t.length; e < n; e++) this.lineTo(t[e].x, t[e].y);
      return this;
    }
    moveTo(t, e) {
      return this.currentPoint.set(t, e), this;
    }
    lineTo(t, e) {
      let n = new Pr(this.currentPoint.clone(), new X(t, e));
      return this.curves.push(n), this.currentPoint.set(t, e), this;
    }
    quadraticCurveTo(t, e, n, i) {
      let s = new Lr(this.currentPoint.clone(), new X(t, e), new X(n, i));
      return this.curves.push(s), this.currentPoint.set(n, i), this;
    }
    bezierCurveTo(t, e, n, i, s, a) {
      let o = new Cr(this.currentPoint.clone(), new X(t, e), new X(n, i), new X(s, a));
      return this.curves.push(o), this.currentPoint.set(s, a), this;
    }
    splineThru(t) {
      let e = [ this.currentPoint.clone() ].concat(t), n = new Ur(e);
      return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this;
    }
    arc(t, e, n, i, s, a) {
      let o = this.currentPoint.x, l = this.currentPoint.y;
      return this.absarc(t + o, e + l, n, i, s, a), this;
    }
    absarc(t, e, n, i, s, a) {
      return this.absellipse(t, e, n, n, i, s, a), this;
    }
    ellipse(t, e, n, i, s, a, o, l) {
      let c = this.currentPoint.x, h = this.currentPoint.y;
      return this.absellipse(t + c, e + h, n, i, s, a, o, l), this;
    }
    absellipse(t, e, n, i, s, a, o, l) {
      let c = new ws(t, e, n, i, s, a, o, l);
      if (this.curves.length > 0) {
        let u = c.getPoint(0);
        u.equals(this.currentPoint) || this.lineTo(u.x, u.y);
      }
      this.curves.push(c);
      let h = c.getPoint(1);
      return this.currentPoint.copy(h), this;
    }
    copy(t) {
      return super.copy(t), this.currentPoint.copy(t.currentPoint), this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.currentPoint = this.currentPoint.toArray(), t;
    }
    fromJSON(t) {
      return super.fromJSON(t), this.currentPoint.fromArray(t.currentPoint), this;
    }
  }, Dr = class r extends Ot {
    constructor(t = [ new X(0, -.5), new X(.5, 0), new X(0, .5) ], e = 12, n = 0, i = Math.PI * 2) {
      super(), this.type = "LatheGeometry", this.parameters = {
        points: t,
        segments: e,
        phiStart: n,
        phiLength: i
      }, e = Math.floor(e), i = de(i, 0, Math.PI * 2);
      let s = [], a = [], o = [], l = [], c = [], h = 1 / e, u = new A, d = new X, f = new A, m = new A, _ = new A, g = 0, p = 0;
      for (let v = 0; v <= t.length - 1; v++) switch (v) {
       case 0:
        g = t[v + 1].x - t[v].x, p = t[v + 1].y - t[v].y, f.x = p * 1, f.y = -g, f.z = p * 0, 
        _.copy(f), f.normalize(), l.push(f.x, f.y, f.z);
        break;

       case t.length - 1:
        l.push(_.x, _.y, _.z);
        break;

       default:
        g = t[v + 1].x - t[v].x, p = t[v + 1].y - t[v].y, f.x = p * 1, f.y = -g, f.z = p * 0, 
        m.copy(f), f.x += _.x, f.y += _.y, f.z += _.z, f.normalize(), l.push(f.x, f.y, f.z), 
        _.copy(m);
      }
      for (let v = 0; v <= e; v++) {
        let x = n + v * h * i, M = Math.sin(x), C = Math.cos(x);
        for (let w = 0; w <= t.length - 1; w++) {
          u.x = t[w].x * M, u.y = t[w].y, u.z = t[w].x * C, a.push(u.x, u.y, u.z), d.x = v / e, 
          d.y = w / (t.length - 1), o.push(d.x, d.y);
          let R = l[3 * w + 0] * M, L = l[3 * w + 1], y = l[3 * w + 0] * C;
          c.push(R, L, y);
        }
      }
      for (let v = 0; v < e; v++) for (let x = 0; x < t.length - 1; x++) {
        let M = x + v * t.length, C = M, w = M + t.length, R = M + t.length + 1, L = M + 1;
        s.push(C, w, L), s.push(R, L, w);
      }
      this.setIndex(s), this.setAttribute("position", new gt(a, 3)), this.setAttribute("uv", new gt(o, 2)), 
      this.setAttribute("normal", new gt(c, 3));
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
    }
    static fromJSON(t) {
      return new r(t.points, t.segments, t.phiStart, t.phiLength);
    }
  }, Eo = class r extends Dr {
    constructor(t = 1, e = 1, n = 4, i = 8) {
      let s = new Oi;
      s.absarc(0, -e / 2, t, Math.PI * 1.5, 0), s.absarc(0, e / 2, t, 0, Math.PI * .5), 
      super(s.getPoints(n), i), this.type = "CapsuleGeometry", this.parameters = {
        radius: t,
        length: e,
        capSegments: n,
        radialSegments: i
      };
    }
    static fromJSON(t) {
      return new r(t.radius, t.length, t.capSegments, t.radialSegments);
    }
  }, To = class r extends Ot {
    constructor(t = 1, e = 32, n = 0, i = Math.PI * 2) {
      super(), this.type = "CircleGeometry", this.parameters = {
        radius: t,
        segments: e,
        thetaStart: n,
        thetaLength: i
      }, e = Math.max(3, e);
      let s = [], a = [], o = [], l = [], c = new A, h = new X;
      a.push(0, 0, 0), o.push(0, 0, 1), l.push(.5, .5);
      for (let u = 0, d = 3; u <= e; u++, d += 3) {
        let f = n + u / e * i;
        c.x = t * Math.cos(f), c.y = t * Math.sin(f), a.push(c.x, c.y, c.z), o.push(0, 0, 1), 
        h.x = (a[d] / t + 1) / 2, h.y = (a[d + 1] / t + 1) / 2, l.push(h.x, h.y);
      }
      for (let u = 1; u <= e; u++) s.push(u, u + 1, 0);
      this.setIndex(s), this.setAttribute("position", new gt(a, 3)), this.setAttribute("normal", new gt(o, 3)), 
      this.setAttribute("uv", new gt(l, 2));
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
    }
    static fromJSON(t) {
      return new r(t.radius, t.segments, t.thetaStart, t.thetaLength);
    }
  }, As = class r extends Ot {
    constructor(t = 1, e = 1, n = 1, i = 32, s = 1, a = !1, o = 0, l = Math.PI * 2) {
      super(), this.type = "CylinderGeometry", this.parameters = {
        radiusTop: t,
        radiusBottom: e,
        height: n,
        radialSegments: i,
        heightSegments: s,
        openEnded: a,
        thetaStart: o,
        thetaLength: l
      };
      let c = this;
      i = Math.floor(i), s = Math.floor(s);
      let h = [], u = [], d = [], f = [], m = 0, _ = [], g = n / 2, p = 0;
      v(), a === !1 && (t > 0 && x(!0), e > 0 && x(!1)), this.setIndex(h), this.setAttribute("position", new gt(u, 3)), 
      this.setAttribute("normal", new gt(d, 3)), this.setAttribute("uv", new gt(f, 2));
      function v() {
        let M = new A, C = new A, w = 0, R = (e - t) / n;
        for (let L = 0; L <= s; L++) {
          let y = [], b = L / s, D = b * (e - t) + t;
          for (let V = 0; V <= i; V++) {
            let Z = V / i, P = Z * l + o, N = Math.sin(P), B = Math.cos(P);
            C.x = D * N, C.y = -b * n + g, C.z = D * B, u.push(C.x, C.y, C.z), M.set(N, R, B).normalize(), 
            d.push(M.x, M.y, M.z), f.push(Z, 1 - b), y.push(m++);
          }
          _.push(y);
        }
        for (let L = 0; L < i; L++) for (let y = 0; y < s; y++) {
          let b = _[y][L], D = _[y + 1][L], V = _[y + 1][L + 1], Z = _[y][L + 1];
          h.push(b, D, Z), h.push(D, V, Z), w += 6;
        }
        c.addGroup(p, w, 0), p += w;
      }
      function x(M) {
        let C = m, w = new X, R = new A, L = 0, y = M === !0 ? t : e, b = M === !0 ? 1 : -1;
        for (let V = 1; V <= i; V++) u.push(0, g * b, 0), d.push(0, b, 0), f.push(.5, .5), 
        m++;
        let D = m;
        for (let V = 0; V <= i; V++) {
          let P = V / i * l + o, N = Math.cos(P), B = Math.sin(P);
          R.x = y * B, R.y = g * b, R.z = y * N, u.push(R.x, R.y, R.z), d.push(0, b, 0), w.x = N * .5 + .5, 
          w.y = B * .5 * b + .5, f.push(w.x, w.y), m++;
        }
        for (let V = 0; V < i; V++) {
          let Z = C + V, P = D + V;
          M === !0 ? h.push(P, P + 1, Z) : h.push(P + 1, P, Z), L += 3;
        }
        c.addGroup(p, L, M === !0 ? 1 : 2), p += L;
      }
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
    }
    static fromJSON(t) {
      return new r(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
    }
  }, wo = class r extends As {
    constructor(t = 1, e = 1, n = 32, i = 1, s = !1, a = 0, o = Math.PI * 2) {
      super(0, t, e, n, i, s, a, o), this.type = "ConeGeometry", this.parameters = {
        radius: t,
        height: e,
        radialSegments: n,
        heightSegments: i,
        openEnded: s,
        thetaStart: a,
        thetaLength: o
      };
    }
    static fromJSON(t) {
      return new r(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
    }
  }, li = class r extends Ot {
    constructor(t = [], e = [], n = 1, i = 0) {
      super(), this.type = "PolyhedronGeometry", this.parameters = {
        vertices: t,
        indices: e,
        radius: n,
        detail: i
      };
      let s = [], a = [];
      o(i), c(n), h(), this.setAttribute("position", new gt(s, 3)), this.setAttribute("normal", new gt(s.slice(), 3)), 
      this.setAttribute("uv", new gt(a, 2)), i === 0 ? this.computeVertexNormals() : this.normalizeNormals();
      function o(v) {
        let x = new A, M = new A, C = new A;
        for (let w = 0; w < e.length; w += 3) f(e[w + 0], x), f(e[w + 1], M), f(e[w + 2], C), 
        l(x, M, C, v);
      }
      function l(v, x, M, C) {
        let w = C + 1, R = [];
        for (let L = 0; L <= w; L++) {
          R[L] = [];
          let y = v.clone().lerp(M, L / w), b = x.clone().lerp(M, L / w), D = w - L;
          for (let V = 0; V <= D; V++) V === 0 && L === w ? R[L][V] = y : R[L][V] = y.clone().lerp(b, V / D);
        }
        for (let L = 0; L < w; L++) for (let y = 0; y < 2 * (w - L) - 1; y++) {
          let b = Math.floor(y / 2);
          y % 2 === 0 ? (d(R[L][b + 1]), d(R[L + 1][b]), d(R[L][b])) : (d(R[L][b + 1]), d(R[L + 1][b + 1]), 
          d(R[L + 1][b]));
        }
      }
      function c(v) {
        let x = new A;
        for (let M = 0; M < s.length; M += 3) x.x = s[M + 0], x.y = s[M + 1], x.z = s[M + 2], 
        x.normalize().multiplyScalar(v), s[M + 0] = x.x, s[M + 1] = x.y, s[M + 2] = x.z;
      }
      function h() {
        let v = new A;
        for (let x = 0; x < s.length; x += 3) {
          v.x = s[x + 0], v.y = s[x + 1], v.z = s[x + 2];
          let M = g(v) / 2 / Math.PI + .5, C = p(v) / Math.PI + .5;
          a.push(M, 1 - C);
        }
        m(), u();
      }
      function u() {
        for (let v = 0; v < a.length; v += 6) {
          let x = a[v + 0], M = a[v + 2], C = a[v + 4], w = Math.max(x, M, C), R = Math.min(x, M, C);
          w > .9 && R < .1 && (x < .2 && (a[v + 0] += 1), M < .2 && (a[v + 2] += 1), C < .2 && (a[v + 4] += 1));
        }
      }
      function d(v) {
        s.push(v.x, v.y, v.z);
      }
      function f(v, x) {
        let M = v * 3;
        x.x = t[M + 0], x.y = t[M + 1], x.z = t[M + 2];
      }
      function m() {
        let v = new A, x = new A, M = new A, C = new A, w = new X, R = new X, L = new X;
        for (let y = 0, b = 0; y < s.length; y += 9, b += 6) {
          v.set(s[y + 0], s[y + 1], s[y + 2]), x.set(s[y + 3], s[y + 4], s[y + 5]), M.set(s[y + 6], s[y + 7], s[y + 8]), 
          w.set(a[b + 0], a[b + 1]), R.set(a[b + 2], a[b + 3]), L.set(a[b + 4], a[b + 5]), 
          C.copy(v).add(x).add(M).divideScalar(3);
          let D = g(C);
          _(w, b + 0, v, D), _(R, b + 2, x, D), _(L, b + 4, M, D);
        }
      }
      function _(v, x, M, C) {
        C < 0 && v.x === 1 && (a[x] = v.x - 1), M.x === 0 && M.z === 0 && (a[x] = C / 2 / Math.PI + .5);
      }
      function g(v) {
        return Math.atan2(v.z, -v.x);
      }
      function p(v) {
        return Math.atan2(-v.y, Math.sqrt(v.x * v.x + v.z * v.z));
      }
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
    }
    static fromJSON(t) {
      return new r(t.vertices, t.indices, t.radius, t.details);
    }
  }, Ao = class r extends li {
    constructor(t = 1, e = 0) {
      let n = (1 + Math.sqrt(5)) / 2, i = 1 / n, s = [ -1, -1, -1, -1, -1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, 1, 1, 1, -1, 1, 1, 1, 0, -i, -n, 0, -i, n, 0, i, -n, 0, i, n, -i, -n, 0, -i, n, 0, i, -n, 0, i, n, 0, -n, 0, -i, n, 0, -i, -n, 0, i, n, 0, i ], a = [ 3, 11, 7, 3, 7, 15, 3, 15, 13, 7, 19, 17, 7, 17, 6, 7, 6, 15, 17, 4, 8, 17, 8, 10, 17, 10, 6, 8, 0, 16, 8, 16, 2, 8, 2, 10, 0, 12, 1, 0, 1, 18, 0, 18, 16, 6, 10, 2, 6, 2, 13, 6, 13, 15, 2, 16, 18, 2, 18, 3, 2, 3, 13, 18, 1, 9, 18, 9, 11, 18, 11, 3, 4, 14, 12, 4, 12, 0, 4, 0, 8, 11, 9, 5, 11, 5, 19, 11, 19, 7, 19, 5, 14, 19, 14, 4, 19, 4, 17, 1, 12, 14, 1, 14, 5, 1, 5, 9 ];
      super(s, a, t, e), this.type = "DodecahedronGeometry", this.parameters = {
        radius: t,
        detail: e
      };
    }
    static fromJSON(t) {
      return new r(t.radius, t.detail);
    }
  }, Ia = new A, Ua = new A, lc = new A, Da = new Un, Ro = class extends Ot {
    constructor(t = null, e = 1) {
      if (super(), this.type = "EdgesGeometry", this.parameters = {
        geometry: t,
        thresholdAngle: e
      }, t !== null) {
        let i = Math.pow(10, 4), s = Math.cos(Ii * e), a = t.getIndex(), o = t.getAttribute("position"), l = a ? a.count : o.count, c = [ 0, 0, 0 ], h = [ "a", "b", "c" ], u = new Array(3), d = {}, f = [];
        for (let m = 0; m < l; m += 3) {
          a ? (c[0] = a.getX(m), c[1] = a.getX(m + 1), c[2] = a.getX(m + 2)) : (c[0] = m, 
          c[1] = m + 1, c[2] = m + 2);
          let {a: _, b: g, c: p} = Da;
          if (_.fromBufferAttribute(o, c[0]), g.fromBufferAttribute(o, c[1]), p.fromBufferAttribute(o, c[2]), 
          Da.getNormal(lc), u[0] = `${Math.round(_.x * i)},${Math.round(_.y * i)},${Math.round(_.z * i)}`, 
          u[1] = `${Math.round(g.x * i)},${Math.round(g.y * i)},${Math.round(g.z * i)}`, u[2] = `${Math.round(p.x * i)},${Math.round(p.y * i)},${Math.round(p.z * i)}`, 
          !(u[0] === u[1] || u[1] === u[2] || u[2] === u[0])) for (let v = 0; v < 3; v++) {
            let x = (v + 1) % 3, M = u[v], C = u[x], w = Da[h[v]], R = Da[h[x]], L = `${M}_${C}`, y = `${C}_${M}`;
            y in d && d[y] ? (lc.dot(d[y].normal) <= s && (f.push(w.x, w.y, w.z), f.push(R.x, R.y, R.z)), 
            d[y] = null) : L in d || (d[L] = {
              index0: c[v],
              index1: c[x],
              normal: lc.clone()
            });
          }
        }
        for (let m in d) if (d[m]) {
          let {index0: _, index1: g} = d[m];
          Ia.fromBufferAttribute(o, _), Ua.fromBufferAttribute(o, g), f.push(Ia.x, Ia.y, Ia.z), 
          f.push(Ua.x, Ua.y, Ua.z);
        }
        this.setAttribute("position", new gt(f, 3));
      }
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
    }
  }, Bn = class extends Oi {
    constructor(t) {
      super(t), this.uuid = je(), this.type = "Shape", this.holes = [];
    }
    getPointsHoles(t) {
      let e = [];
      for (let n = 0, i = this.holes.length; n < i; n++) e[n] = this.holes[n].getPoints(t);
      return e;
    }
    extractPoints(t) {
      return {
        shape: this.getPoints(t),
        holes: this.getPointsHoles(t)
      };
    }
    copy(t) {
      super.copy(t), this.holes = [];
      for (let e = 0, n = t.holes.length; e < n; e++) {
        let i = t.holes[e];
        this.holes.push(i.clone());
      }
      return this;
    }
    toJSON() {
      let t = super.toJSON();
      t.uuid = this.uuid, t.holes = [];
      for (let e = 0, n = this.holes.length; e < n; e++) {
        let i = this.holes[e];
        t.holes.push(i.toJSON());
      }
      return t;
    }
    fromJSON(t) {
      super.fromJSON(t), this.uuid = t.uuid, this.holes = [];
      for (let e = 0, n = t.holes.length; e < n; e++) {
        let i = t.holes[e];
        this.holes.push((new Oi).fromJSON(i));
      }
      return this;
    }
  }, Fv = {
    triangulate: function(r, t, e = 2) {
      let n = t && t.length, i = n ? t[0] * e : r.length, s = vp(r, 0, i, e, !0), a = [];
      if (!s || s.next === s.prev) return a;
      let o, l, c, h, u, d, f;
      if (n && (s = kv(r, t, s, e)), r.length > 80 * e) {
        o = c = r[0], l = h = r[1];
        for (let m = e; m < i; m += e) u = r[m], d = r[m + 1], u < o && (o = u), d < l && (l = d), 
        u > c && (c = u), d > h && (h = d);
        f = Math.max(c - o, h - l), f = f !== 0 ? 32767 / f : 0;
      }
      return Nr(s, a, e, o, l, f, 0), a;
    }
  };
  function vp(r, t, e, n, i) {
    let s, a;
    if (i === Qv(r, t, e, n) > 0) for (s = t; s < e; s += n) a = zd(s, r[s], r[s + 1], a); else for (s = e - n; s >= t; s -= n) a = zd(s, r[s], r[s + 1], a);
    return a && vl(a, a.next) && (Or(a), a = a.next), a;
  }
  function Bi(r, t) {
    if (!r) return r;
    t || (t = r);
    let e = r, n;
    do {
      if (n = !1, !e.steiner && (vl(e, e.next) || le(e.prev, e, e.next) === 0)) {
        if (Or(e), e = t = e.prev, e === e.next) break;
        n = !0;
      } else e = e.next;
    } while (n || e !== t);
    return t;
  }
  function Nr(r, t, e, n, i, s, a) {
    if (!r) return;
    !a && s && qv(r, n, i, s);
    let o = r, l, c;
    for (;r.prev !== r.next; ) {
      if (l = r.prev, c = r.next, s ? Bv(r, n, i, s) : Ov(r)) {
        t.push(l.i / e | 0), t.push(r.i / e | 0), t.push(c.i / e | 0), Or(r), r = c.next, 
        o = c.next;
        continue;
      }
      if (r = c, r === o) {
        a ? a === 1 ? (r = zv(Bi(r), t, e), Nr(r, t, e, n, i, s, 2)) : a === 2 && Vv(r, t, e, n, i, s) : Nr(Bi(r), t, e, n, i, s, 1);
        break;
      }
    }
  }
  function Ov(r) {
    let t = r.prev, e = r, n = r.next;
    if (le(t, e, n) >= 0) return !1;
    let i = t.x, s = e.x, a = n.x, o = t.y, l = e.y, c = n.y, h = i < s ? i < a ? i : a : s < a ? s : a, u = o < l ? o < c ? o : c : l < c ? l : c, d = i > s ? i > a ? i : a : s > a ? s : a, f = o > l ? o > c ? o : c : l > c ? l : c, m = n.next;
    for (;m !== t; ) {
      if (m.x >= h && m.x <= d && m.y >= u && m.y <= f && ps(i, o, s, l, a, c, m.x, m.y) && le(m.prev, m, m.next) >= 0) return !1;
      m = m.next;
    }
    return !0;
  }
  function Bv(r, t, e, n) {
    let i = r.prev, s = r, a = r.next;
    if (le(i, s, a) >= 0) return !1;
    let o = i.x, l = s.x, c = a.x, h = i.y, u = s.y, d = a.y, f = o < l ? o < c ? o : c : l < c ? l : c, m = h < u ? h < d ? h : d : u < d ? u : d, _ = o > l ? o > c ? o : c : l > c ? l : c, g = h > u ? h > d ? h : d : u > d ? u : d, p = _h(f, m, t, e, n), v = _h(_, g, t, e, n), x = r.prevZ, M = r.nextZ;
    for (;x && x.z >= p && M && M.z <= v; ) {
      if (x.x >= f && x.x <= _ && x.y >= m && x.y <= g && x !== i && x !== a && ps(o, h, l, u, c, d, x.x, x.y) && le(x.prev, x, x.next) >= 0 || (x = x.prevZ, 
      M.x >= f && M.x <= _ && M.y >= m && M.y <= g && M !== i && M !== a && ps(o, h, l, u, c, d, M.x, M.y) && le(M.prev, M, M.next) >= 0)) return !1;
      M = M.nextZ;
    }
    for (;x && x.z >= p; ) {
      if (x.x >= f && x.x <= _ && x.y >= m && x.y <= g && x !== i && x !== a && ps(o, h, l, u, c, d, x.x, x.y) && le(x.prev, x, x.next) >= 0) return !1;
      x = x.prevZ;
    }
    for (;M && M.z <= v; ) {
      if (M.x >= f && M.x <= _ && M.y >= m && M.y <= g && M !== i && M !== a && ps(o, h, l, u, c, d, M.x, M.y) && le(M.prev, M, M.next) >= 0) return !1;
      M = M.nextZ;
    }
    return !0;
  }
  function zv(r, t, e) {
    let n = r;
    do {
      let i = n.prev, s = n.next.next;
      !vl(i, s) && yp(i, n, n.next, s) && Fr(i, s) && Fr(s, i) && (t.push(i.i / e | 0), 
      t.push(n.i / e | 0), t.push(s.i / e | 0), Or(n), Or(n.next), n = r = s), n = n.next;
    } while (n !== r);
    return Bi(n);
  }
  function Vv(r, t, e, n, i, s) {
    let a = r;
    do {
      let o = a.next.next;
      for (;o !== a.prev; ) {
        if (a.i !== o.i && Jv(a, o)) {
          let l = Mp(a, o);
          a = Bi(a, a.next), l = Bi(l, l.next), Nr(a, t, e, n, i, s, 0), Nr(l, t, e, n, i, s, 0);
          return;
        }
        o = o.next;
      }
      a = a.next;
    } while (a !== r);
  }
  function kv(r, t, e, n) {
    let i = [], s, a, o, l, c;
    for (s = 0, a = t.length; s < a; s++) o = t[s] * n, l = s < a - 1 ? t[s + 1] * n : r.length, 
    c = vp(r, o, l, n, !1), c === c.next && (c.steiner = !0), i.push(Zv(c));
    for (i.sort(Hv), s = 0; s < i.length; s++) e = Gv(i[s], e);
    return e;
  }
  function Hv(r, t) {
    return r.x - t.x;
  }
  function Gv(r, t) {
    let e = Wv(r, t);
    if (!e) return t;
    let n = Mp(e, r);
    return Bi(n, n.next), Bi(e, e.next);
  }
  function Wv(r, t) {
    let e = t, n = -1 / 0, i, s = r.x, a = r.y;
    do {
      if (a <= e.y && a >= e.next.y && e.next.y !== e.y) {
        let d = e.x + (a - e.y) * (e.next.x - e.x) / (e.next.y - e.y);
        if (d <= s && d > n && (n = d, i = e.x < e.next.x ? e : e.next, d === s)) return i;
      }
      e = e.next;
    } while (e !== t);
    if (!i) return null;
    let o = i, l = i.x, c = i.y, h = 1 / 0, u;
    e = i;
    do {
      s >= e.x && e.x >= l && s !== e.x && ps(a < c ? s : n, a, l, c, a < c ? n : s, a, e.x, e.y) && (u = Math.abs(a - e.y) / (s - e.x), 
      Fr(e, r) && (u < h || u === h && (e.x > i.x || e.x === i.x && Xv(i, e))) && (i = e, 
      h = u)), e = e.next;
    } while (e !== o);
    return i;
  }
  function Xv(r, t) {
    return le(r.prev, r, t.prev) < 0 && le(t.next, r, r.next) < 0;
  }
  function qv(r, t, e, n) {
    let i = r;
    do {
      i.z === 0 && (i.z = _h(i.x, i.y, t, e, n)), i.prevZ = i.prev, i.nextZ = i.next, 
      i = i.next;
    } while (i !== r);
    i.prevZ.nextZ = null, i.prevZ = null, Yv(i);
  }
  function Yv(r) {
    let t, e, n, i, s, a, o, l, c = 1;
    do {
      for (e = r, r = null, s = null, a = 0; e; ) {
        for (a++, n = e, o = 0, t = 0; t < c && (o++, n = n.nextZ, !!n); t++) ;
        for (l = c; o > 0 || l > 0 && n; ) o !== 0 && (l === 0 || !n || e.z <= n.z) ? (i = e, 
        e = e.nextZ, o--) : (i = n, n = n.nextZ, l--), s ? s.nextZ = i : r = i, i.prevZ = s, 
        s = i;
        e = n;
      }
      s.nextZ = null, c *= 2;
    } while (a > 1);
    return r;
  }
  function _h(r, t, e, n, i) {
    return r = (r - e) * i | 0, t = (t - n) * i | 0, r = (r | r << 8) & 16711935, r = (r | r << 4) & 252645135, 
    r = (r | r << 2) & 858993459, r = (r | r << 1) & 1431655765, t = (t | t << 8) & 16711935, 
    t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, 
    r | t << 1;
  }
  function Zv(r) {
    let t = r, e = r;
    do {
      (t.x < e.x || t.x === e.x && t.y < e.y) && (e = t), t = t.next;
    } while (t !== r);
    return e;
  }
  function ps(r, t, e, n, i, s, a, o) {
    return (i - a) * (t - o) >= (r - a) * (s - o) && (r - a) * (n - o) >= (e - a) * (t - o) && (e - a) * (s - o) >= (i - a) * (n - o);
  }
  function Jv(r, t) {
    return r.next.i !== t.i && r.prev.i !== t.i && !$v(r, t) && (Fr(r, t) && Fr(t, r) && Kv(r, t) && (le(r.prev, r, t.prev) || le(r, t.prev, t)) || vl(r, t) && le(r.prev, r, r.next) > 0 && le(t.prev, t, t.next) > 0);
  }
  function le(r, t, e) {
    return (t.y - r.y) * (e.x - t.x) - (t.x - r.x) * (e.y - t.y);
  }
  function vl(r, t) {
    return r.x === t.x && r.y === t.y;
  }
  function yp(r, t, e, n) {
    let i = Fa(le(r, t, e)), s = Fa(le(r, t, n)), a = Fa(le(e, n, r)), o = Fa(le(e, n, t));
    return !!(i !== s && a !== o || i === 0 && Na(r, e, t) || s === 0 && Na(r, n, t) || a === 0 && Na(e, r, n) || o === 0 && Na(e, t, n));
  }
  function Na(r, t, e) {
    return t.x <= Math.max(r.x, e.x) && t.x >= Math.min(r.x, e.x) && t.y <= Math.max(r.y, e.y) && t.y >= Math.min(r.y, e.y);
  }
  function Fa(r) {
    return r > 0 ? 1 : r < 0 ? -1 : 0;
  }
  function $v(r, t) {
    let e = r;
    do {
      if (e.i !== r.i && e.next.i !== r.i && e.i !== t.i && e.next.i !== t.i && yp(e, e.next, r, t)) return !0;
      e = e.next;
    } while (e !== r);
    return !1;
  }
  function Fr(r, t) {
    return le(r.prev, r, r.next) < 0 ? le(r, t, r.next) >= 0 && le(r, r.prev, t) >= 0 : le(r, t, r.prev) < 0 || le(r, r.next, t) < 0;
  }
  function Kv(r, t) {
    let e = r, n = !1, i = (r.x + t.x) / 2, s = (r.y + t.y) / 2;
    do {
      e.y > s != e.next.y > s && e.next.y !== e.y && i < (e.next.x - e.x) * (s - e.y) / (e.next.y - e.y) + e.x && (n = !n), 
      e = e.next;
    } while (e !== r);
    return n;
  }
  function Mp(r, t) {
    let e = new xh(r.i, r.x, r.y), n = new xh(t.i, t.x, t.y), i = r.next, s = t.prev;
    return r.next = t, t.prev = r, e.next = i, i.prev = e, n.next = e, e.prev = n, s.next = n, 
    n.prev = s, n;
  }
  function zd(r, t, e, n) {
    let i = new xh(r, t, e);
    return n ? (i.next = n.next, i.prev = n, n.next.prev = i, n.next = i) : (i.prev = i, 
    i.next = i), i;
  }
  function Or(r) {
    r.next.prev = r.prev, r.prev.next = r.next, r.prevZ && (r.prevZ.nextZ = r.nextZ), 
    r.nextZ && (r.nextZ.prevZ = r.prevZ);
  }
  function xh(r, t, e) {
    this.i = r, this.x = t, this.y = e, this.prev = null, this.next = null, this.z = 0, 
    this.prevZ = null, this.nextZ = null, this.steiner = !1;
  }
  function Qv(r, t, e, n) {
    let i = 0;
    for (let s = t, a = e - n; s < e; s += n) i += (r[a] - r[s]) * (r[s + 1] + r[a + 1]), 
    a = s;
    return i;
  }
  var yn = class r {
    static area(t) {
      let e = t.length, n = 0;
      for (let i = e - 1, s = 0; s < e; i = s++) n += t[i].x * t[s].y - t[s].x * t[i].y;
      return n * .5;
    }
    static isClockWise(t) {
      return r.area(t) < 0;
    }
    static triangulateShape(t, e) {
      let n = [], i = [], s = [];
      Vd(t), kd(n, t);
      let a = t.length;
      e.forEach(Vd);
      for (let l = 0; l < e.length; l++) i.push(a), a += e[l].length, kd(n, e[l]);
      let o = Fv.triangulate(n, i);
      for (let l = 0; l < o.length; l += 3) s.push(o.slice(l, l + 3));
      return s;
    }
  };
  function Vd(r) {
    let t = r.length;
    t > 2 && r[t - 1].equals(r[0]) && r.pop();
  }
  function kd(r, t) {
    for (let e = 0; e < t.length; e++) r.push(t[e].x), r.push(t[e].y);
  }
  var Co = class r extends Ot {
    constructor(t = new Bn([ new X(.5, .5), new X(-.5, .5), new X(-.5, -.5), new X(.5, -.5) ]), e = {}) {
      super(), this.type = "ExtrudeGeometry", this.parameters = {
        shapes: t,
        options: e
      }, t = Array.isArray(t) ? t : [ t ];
      let n = this, i = [], s = [];
      for (let o = 0, l = t.length; o < l; o++) {
        let c = t[o];
        a(c);
      }
      this.setAttribute("position", new gt(i, 3)), this.setAttribute("uv", new gt(s, 2)), 
      this.computeVertexNormals();
      function a(o) {
        let l = [], c = e.curveSegments !== void 0 ? e.curveSegments : 12, h = e.steps !== void 0 ? e.steps : 1, u = e.depth !== void 0 ? e.depth : 1, d = e.bevelEnabled !== void 0 ? e.bevelEnabled : !0, f = e.bevelThickness !== void 0 ? e.bevelThickness : .2, m = e.bevelSize !== void 0 ? e.bevelSize : f - .1, _ = e.bevelOffset !== void 0 ? e.bevelOffset : 0, g = e.bevelSegments !== void 0 ? e.bevelSegments : 3, p = e.extrudePath, v = e.UVGenerator !== void 0 ? e.UVGenerator : jv, x, M = !1, C, w, R, L;
        p && (x = p.getSpacedPoints(h), M = !0, d = !1, C = p.computeFrenetFrames(h, !1), 
        w = new A, R = new A, L = new A), d || (g = 0, f = 0, m = 0, _ = 0);
        let y = o.extractPoints(c), b = y.shape, D = y.holes;
        if (!yn.isClockWise(b)) {
          b = b.reverse();
          for (let I = 0, at = D.length; I < at; I++) {
            let Y = D[I];
            yn.isClockWise(Y) && (D[I] = Y.reverse());
          }
        }
        let Z = yn.triangulateShape(b, D), P = b;
        for (let I = 0, at = D.length; I < at; I++) {
          let Y = D[I];
          b = b.concat(Y);
        }
        function N(I, at, Y) {
          return at || console.error("THREE.ExtrudeGeometry: vec does not exist"), I.clone().addScaledVector(at, Y);
        }
        let B = b.length, $ = Z.length;
        function J(I, at, Y) {
          let st, q, Et, pt = I.x - at.x, E = I.y - at.y, S = Y.x - I.x, O = Y.y - I.y, it = pt * pt + E * E, et = pt * O - E * S;
          if (Math.abs(et) > Number.EPSILON) {
            let j = Math.sqrt(it), yt = Math.sqrt(S * S + O * O), ht = at.x - E / j, xt = at.y + pt / j, wt = Y.x - O / yt, Bt = Y.y + S / yt, nt = ((wt - ht) * O - (Bt - xt) * S) / (pt * O - E * S);
            st = ht + pt * nt - I.x, q = xt + E * nt - I.y;
            let Jt = st * st + q * q;
            if (Jt <= 2) return new X(st, q);
            Et = Math.sqrt(Jt / 2);
          } else {
            let j = !1;
            pt > Number.EPSILON ? S > Number.EPSILON && (j = !0) : pt < -Number.EPSILON ? S < -Number.EPSILON && (j = !0) : Math.sign(E) === Math.sign(O) && (j = !0), 
            j ? (st = -E, q = pt, Et = Math.sqrt(it)) : (st = pt, q = E, Et = Math.sqrt(it / 2));
          }
          return new X(st / Et, q / Et);
        }
        let W = [];
        for (let I = 0, at = P.length, Y = at - 1, st = I + 1; I < at; I++, Y++, st++) Y === at && (Y = 0), 
        st === at && (st = 0), W[I] = J(P[I], P[Y], P[st]);
        let K = [], tt, rt = W.concat();
        for (let I = 0, at = D.length; I < at; I++) {
          let Y = D[I];
          tt = [];
          for (let st = 0, q = Y.length, Et = q - 1, pt = st + 1; st < q; st++, Et++, pt++) Et === q && (Et = 0), 
          pt === q && (pt = 0), tt[st] = J(Y[st], Y[Et], Y[pt]);
          K.push(tt), rt = rt.concat(tt);
        }
        for (let I = 0; I < g; I++) {
          let at = I / g, Y = f * Math.cos(at * Math.PI / 2), st = m * Math.sin(at * Math.PI / 2) + _;
          for (let q = 0, Et = P.length; q < Et; q++) {
            let pt = N(P[q], W[q], st);
            _t(pt.x, pt.y, -Y);
          }
          for (let q = 0, Et = D.length; q < Et; q++) {
            let pt = D[q];
            tt = K[q];
            for (let E = 0, S = pt.length; E < S; E++) {
              let O = N(pt[E], tt[E], st);
              _t(O.x, O.y, -Y);
            }
          }
        }
        let H = m + _;
        for (let I = 0; I < B; I++) {
          let at = d ? N(b[I], rt[I], H) : b[I];
          M ? (R.copy(C.normals[0]).multiplyScalar(at.x), w.copy(C.binormals[0]).multiplyScalar(at.y), 
          L.copy(x[0]).add(R).add(w), _t(L.x, L.y, L.z)) : _t(at.x, at.y, 0);
        }
        for (let I = 1; I <= h; I++) for (let at = 0; at < B; at++) {
          let Y = d ? N(b[at], rt[at], H) : b[at];
          M ? (R.copy(C.normals[I]).multiplyScalar(Y.x), w.copy(C.binormals[I]).multiplyScalar(Y.y), 
          L.copy(x[I]).add(R).add(w), _t(L.x, L.y, L.z)) : _t(Y.x, Y.y, u / h * I);
        }
        for (let I = g - 1; I >= 0; I--) {
          let at = I / g, Y = f * Math.cos(at * Math.PI / 2), st = m * Math.sin(at * Math.PI / 2) + _;
          for (let q = 0, Et = P.length; q < Et; q++) {
            let pt = N(P[q], W[q], st);
            _t(pt.x, pt.y, u + Y);
          }
          for (let q = 0, Et = D.length; q < Et; q++) {
            let pt = D[q];
            tt = K[q];
            for (let E = 0, S = pt.length; E < S; E++) {
              let O = N(pt[E], tt[E], st);
              M ? _t(O.x, O.y + x[h - 1].y, x[h - 1].x + Y) : _t(O.x, O.y, u + Y);
            }
          }
        }
        Q(), ft();
        function Q() {
          let I = i.length / 3;
          if (d) {
            let at = 0, Y = B * at;
            for (let st = 0; st < $; st++) {
              let q = Z[st];
              Ct(q[2] + Y, q[1] + Y, q[0] + Y);
            }
            at = h + g * 2, Y = B * at;
            for (let st = 0; st < $; st++) {
              let q = Z[st];
              Ct(q[0] + Y, q[1] + Y, q[2] + Y);
            }
          } else {
            for (let at = 0; at < $; at++) {
              let Y = Z[at];
              Ct(Y[2], Y[1], Y[0]);
            }
            for (let at = 0; at < $; at++) {
              let Y = Z[at];
              Ct(Y[0] + B * h, Y[1] + B * h, Y[2] + B * h);
            }
          }
          n.addGroup(I, i.length / 3 - I, 0);
        }
        function ft() {
          let I = i.length / 3, at = 0;
          Mt(P, at), at += P.length;
          for (let Y = 0, st = D.length; Y < st; Y++) {
            let q = D[Y];
            Mt(q, at), at += q.length;
          }
          n.addGroup(I, i.length / 3 - I, 1);
        }
        function Mt(I, at) {
          let Y = I.length;
          for (;--Y >= 0; ) {
            let st = Y, q = Y - 1;
            q < 0 && (q = I.length - 1);
            for (let Et = 0, pt = h + g * 2; Et < pt; Et++) {
              let E = B * Et, S = B * (Et + 1), O = at + st + E, it = at + q + E, et = at + q + S, j = at + st + S;
              Nt(O, it, et, j);
            }
          }
        }
        function _t(I, at, Y) {
          l.push(I), l.push(at), l.push(Y);
        }
        function Ct(I, at, Y) {
          St(I), St(at), St(Y);
          let st = i.length / 3, q = v.generateTopUV(n, i, st - 3, st - 2, st - 1);
          Ut(q[0]), Ut(q[1]), Ut(q[2]);
        }
        function Nt(I, at, Y, st) {
          St(I), St(at), St(st), St(at), St(Y), St(st);
          let q = i.length / 3, Et = v.generateSideWallUV(n, i, q - 6, q - 3, q - 2, q - 1);
          Ut(Et[0]), Ut(Et[1]), Ut(Et[3]), Ut(Et[1]), Ut(Et[2]), Ut(Et[3]);
        }
        function St(I) {
          i.push(l[I * 3 + 0]), i.push(l[I * 3 + 1]), i.push(l[I * 3 + 2]);
        }
        function Ut(I) {
          s.push(I.x), s.push(I.y);
        }
      }
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
    }
    toJSON() {
      let t = super.toJSON(), e = this.parameters.shapes, n = this.parameters.options;
      return ty(e, n, t);
    }
    static fromJSON(t, e) {
      let n = [];
      for (let s = 0, a = t.shapes.length; s < a; s++) {
        let o = e[t.shapes[s]];
        n.push(o);
      }
      let i = t.options.extrudePath;
      return i !== void 0 && (t.options.extrudePath = (new So[i.type]).fromJSON(i)), new r(n, t.options);
    }
  }, jv = {
    generateTopUV: function(r, t, e, n, i) {
      let s = t[e * 3], a = t[e * 3 + 1], o = t[n * 3], l = t[n * 3 + 1], c = t[i * 3], h = t[i * 3 + 1];
      return [ new X(s, a), new X(o, l), new X(c, h) ];
    },
    generateSideWallUV: function(r, t, e, n, i, s) {
      let a = t[e * 3], o = t[e * 3 + 1], l = t[e * 3 + 2], c = t[n * 3], h = t[n * 3 + 1], u = t[n * 3 + 2], d = t[i * 3], f = t[i * 3 + 1], m = t[i * 3 + 2], _ = t[s * 3], g = t[s * 3 + 1], p = t[s * 3 + 2];
      return Math.abs(o - h) < Math.abs(a - c) ? [ new X(a, 1 - l), new X(c, 1 - u), new X(d, 1 - m), new X(_, 1 - p) ] : [ new X(o, 1 - l), new X(h, 1 - u), new X(f, 1 - m), new X(g, 1 - p) ];
    }
  };
  function ty(r, t, e) {
    if (e.shapes = [], Array.isArray(r)) for (let n = 0, i = r.length; n < i; n++) {
      let s = r[n];
      e.shapes.push(s.uuid);
    } else e.shapes.push(r.uuid);
    return e.options = Object.assign({}, t), t.extrudePath !== void 0 && (e.options.extrudePath = t.extrudePath.toJSON()), 
    e;
  }
  var Po = class r extends li {
    constructor(t = 1, e = 0) {
      let n = (1 + Math.sqrt(5)) / 2, i = [ -1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, 0, 0, -1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, n, 0, -1, n, 0, 1, -n, 0, -1, -n, 0, 1 ], s = [ 0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1 ];
      super(i, s, t, e), this.type = "IcosahedronGeometry", this.parameters = {
        radius: t,
        detail: e
      };
    }
    static fromJSON(t) {
      return new r(t.radius, t.detail);
    }
  }, Br = class r extends li {
    constructor(t = 1, e = 0) {
      let n = [ 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1 ], i = [ 0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1, 4, 2 ];
      super(n, i, t, e), this.type = "OctahedronGeometry", this.parameters = {
        radius: t,
        detail: e
      };
    }
    static fromJSON(t) {
      return new r(t.radius, t.detail);
    }
  }, Lo = class r extends Ot {
    constructor(t = .5, e = 1, n = 32, i = 1, s = 0, a = Math.PI * 2) {
      super(), this.type = "RingGeometry", this.parameters = {
        innerRadius: t,
        outerRadius: e,
        thetaSegments: n,
        phiSegments: i,
        thetaStart: s,
        thetaLength: a
      }, n = Math.max(3, n), i = Math.max(1, i);
      let o = [], l = [], c = [], h = [], u = t, d = (e - t) / i, f = new A, m = new X;
      for (let _ = 0; _ <= i; _++) {
        for (let g = 0; g <= n; g++) {
          let p = s + g / n * a;
          f.x = u * Math.cos(p), f.y = u * Math.sin(p), l.push(f.x, f.y, f.z), c.push(0, 0, 1), 
          m.x = (f.x / e + 1) / 2, m.y = (f.y / e + 1) / 2, h.push(m.x, m.y);
        }
        u += d;
      }
      for (let _ = 0; _ < i; _++) {
        let g = _ * (n + 1);
        for (let p = 0; p < n; p++) {
          let v = p + g, x = v, M = v + n + 1, C = v + n + 2, w = v + 1;
          o.push(x, M, w), o.push(M, C, w);
        }
      }
      this.setIndex(o), this.setAttribute("position", new gt(l, 3)), this.setAttribute("normal", new gt(c, 3)), 
      this.setAttribute("uv", new gt(h, 2));
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
    }
    static fromJSON(t) {
      return new r(t.innerRadius, t.outerRadius, t.thetaSegments, t.phiSegments, t.thetaStart, t.thetaLength);
    }
  }, Io = class r extends Ot {
    constructor(t = new Bn([ new X(0, .5), new X(-.5, -.5), new X(.5, -.5) ]), e = 12) {
      super(), this.type = "ShapeGeometry", this.parameters = {
        shapes: t,
        curveSegments: e
      };
      let n = [], i = [], s = [], a = [], o = 0, l = 0;
      if (Array.isArray(t) === !1) c(t); else for (let h = 0; h < t.length; h++) c(t[h]), 
      this.addGroup(o, l, h), o += l, l = 0;
      this.setIndex(n), this.setAttribute("position", new gt(i, 3)), this.setAttribute("normal", new gt(s, 3)), 
      this.setAttribute("uv", new gt(a, 2));
      function c(h) {
        let u = i.length / 3, d = h.extractPoints(e), f = d.shape, m = d.holes;
        yn.isClockWise(f) === !1 && (f = f.reverse());
        for (let g = 0, p = m.length; g < p; g++) {
          let v = m[g];
          yn.isClockWise(v) === !0 && (m[g] = v.reverse());
        }
        let _ = yn.triangulateShape(f, m);
        for (let g = 0, p = m.length; g < p; g++) {
          let v = m[g];
          f = f.concat(v);
        }
        for (let g = 0, p = f.length; g < p; g++) {
          let v = f[g];
          i.push(v.x, v.y, 0), s.push(0, 0, 1), a.push(v.x, v.y);
        }
        for (let g = 0, p = _.length; g < p; g++) {
          let v = _[g], x = v[0] + u, M = v[1] + u, C = v[2] + u;
          n.push(x, M, C), l += 3;
        }
      }
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
    }
    toJSON() {
      let t = super.toJSON(), e = this.parameters.shapes;
      return ey(e, t);
    }
    static fromJSON(t, e) {
      let n = [];
      for (let i = 0, s = t.shapes.length; i < s; i++) {
        let a = e[t.shapes[i]];
        n.push(a);
      }
      return new r(n, t.curveSegments);
    }
  };
  function ey(r, t) {
    if (t.shapes = [], Array.isArray(r)) for (let e = 0, n = r.length; e < n; e++) {
      let i = r[e];
      t.shapes.push(i.uuid);
    } else t.shapes.push(r.uuid);
    return t;
  }
  var zr = class r extends Ot {
    constructor(t = 1, e = 32, n = 16, i = 0, s = Math.PI * 2, a = 0, o = Math.PI) {
      super(), this.type = "SphereGeometry", this.parameters = {
        radius: t,
        widthSegments: e,
        heightSegments: n,
        phiStart: i,
        phiLength: s,
        thetaStart: a,
        thetaLength: o
      }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n));
      let l = Math.min(a + o, Math.PI), c = 0, h = [], u = new A, d = new A, f = [], m = [], _ = [], g = [];
      for (let p = 0; p <= n; p++) {
        let v = [], x = p / n, M = 0;
        p === 0 && a === 0 ? M = .5 / e : p === n && l === Math.PI && (M = -.5 / e);
        for (let C = 0; C <= e; C++) {
          let w = C / e;
          u.x = -t * Math.cos(i + w * s) * Math.sin(a + x * o), u.y = t * Math.cos(a + x * o), 
          u.z = t * Math.sin(i + w * s) * Math.sin(a + x * o), m.push(u.x, u.y, u.z), d.copy(u).normalize(), 
          _.push(d.x, d.y, d.z), g.push(w + M, 1 - x), v.push(c++);
        }
        h.push(v);
      }
      for (let p = 0; p < n; p++) for (let v = 0; v < e; v++) {
        let x = h[p][v + 1], M = h[p][v], C = h[p + 1][v], w = h[p + 1][v + 1];
        (p !== 0 || a > 0) && f.push(x, M, w), (p !== n - 1 || l < Math.PI) && f.push(M, C, w);
      }
      this.setIndex(f), this.setAttribute("position", new gt(m, 3)), this.setAttribute("normal", new gt(_, 3)), 
      this.setAttribute("uv", new gt(g, 2));
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
    }
    static fromJSON(t) {
      return new r(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
    }
  }, Uo = class r extends li {
    constructor(t = 1, e = 0) {
      let n = [ 1, 1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1 ], i = [ 2, 1, 0, 0, 3, 2, 1, 3, 0, 2, 3, 1 ];
      super(n, i, t, e), this.type = "TetrahedronGeometry", this.parameters = {
        radius: t,
        detail: e
      };
    }
    static fromJSON(t) {
      return new r(t.radius, t.detail);
    }
  }, Do = class r extends Ot {
    constructor(t = 1, e = .4, n = 12, i = 48, s = Math.PI * 2) {
      super(), this.type = "TorusGeometry", this.parameters = {
        radius: t,
        tube: e,
        radialSegments: n,
        tubularSegments: i,
        arc: s
      }, n = Math.floor(n), i = Math.floor(i);
      let a = [], o = [], l = [], c = [], h = new A, u = new A, d = new A;
      for (let f = 0; f <= n; f++) for (let m = 0; m <= i; m++) {
        let _ = m / i * s, g = f / n * Math.PI * 2;
        u.x = (t + e * Math.cos(g)) * Math.cos(_), u.y = (t + e * Math.cos(g)) * Math.sin(_), 
        u.z = e * Math.sin(g), o.push(u.x, u.y, u.z), h.x = t * Math.cos(_), h.y = t * Math.sin(_), 
        d.subVectors(u, h).normalize(), l.push(d.x, d.y, d.z), c.push(m / i), c.push(f / n);
      }
      for (let f = 1; f <= n; f++) for (let m = 1; m <= i; m++) {
        let _ = (i + 1) * f + m - 1, g = (i + 1) * (f - 1) + m - 1, p = (i + 1) * (f - 1) + m, v = (i + 1) * f + m;
        a.push(_, g, v), a.push(g, p, v);
      }
      this.setIndex(a), this.setAttribute("position", new gt(o, 3)), this.setAttribute("normal", new gt(l, 3)), 
      this.setAttribute("uv", new gt(c, 2));
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
    }
    static fromJSON(t) {
      return new r(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
    }
  }, No = class r extends Ot {
    constructor(t = 1, e = .4, n = 64, i = 8, s = 2, a = 3) {
      super(), this.type = "TorusKnotGeometry", this.parameters = {
        radius: t,
        tube: e,
        tubularSegments: n,
        radialSegments: i,
        p: s,
        q: a
      }, n = Math.floor(n), i = Math.floor(i);
      let o = [], l = [], c = [], h = [], u = new A, d = new A, f = new A, m = new A, _ = new A, g = new A, p = new A;
      for (let x = 0; x <= n; ++x) {
        let M = x / n * s * Math.PI * 2;
        v(M, s, a, t, f), v(M + .01, s, a, t, m), g.subVectors(m, f), p.addVectors(m, f), 
        _.crossVectors(g, p), p.crossVectors(_, g), _.normalize(), p.normalize();
        for (let C = 0; C <= i; ++C) {
          let w = C / i * Math.PI * 2, R = -e * Math.cos(w), L = e * Math.sin(w);
          u.x = f.x + (R * p.x + L * _.x), u.y = f.y + (R * p.y + L * _.y), u.z = f.z + (R * p.z + L * _.z), 
          l.push(u.x, u.y, u.z), d.subVectors(u, f).normalize(), c.push(d.x, d.y, d.z), h.push(x / n), 
          h.push(C / i);
        }
      }
      for (let x = 1; x <= n; x++) for (let M = 1; M <= i; M++) {
        let C = (i + 1) * (x - 1) + (M - 1), w = (i + 1) * x + (M - 1), R = (i + 1) * x + M, L = (i + 1) * (x - 1) + M;
        o.push(C, w, L), o.push(w, R, L);
      }
      this.setIndex(o), this.setAttribute("position", new gt(l, 3)), this.setAttribute("normal", new gt(c, 3)), 
      this.setAttribute("uv", new gt(h, 2));
      function v(x, M, C, w, R) {
        let L = Math.cos(x), y = Math.sin(x), b = C / M * x, D = Math.cos(b);
        R.x = w * (2 + D) * .5 * L, R.y = w * (2 + D) * y * .5, R.z = w * Math.sin(b) * .5;
      }
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
    }
    static fromJSON(t) {
      return new r(t.radius, t.tube, t.tubularSegments, t.radialSegments, t.p, t.q);
    }
  }, Fo = class r extends Ot {
    constructor(t = new Ir(new A(-1, -1, 0), new A(-1, 1, 0), new A(1, 1, 0)), e = 64, n = 1, i = 8, s = !1) {
      super(), this.type = "TubeGeometry", this.parameters = {
        path: t,
        tubularSegments: e,
        radius: n,
        radialSegments: i,
        closed: s
      };
      let a = t.computeFrenetFrames(e, s);
      this.tangents = a.tangents, this.normals = a.normals, this.binormals = a.binormals;
      let o = new A, l = new A, c = new X, h = new A, u = [], d = [], f = [], m = [];
      _(), this.setIndex(m), this.setAttribute("position", new gt(u, 3)), this.setAttribute("normal", new gt(d, 3)), 
      this.setAttribute("uv", new gt(f, 2));
      function _() {
        for (let x = 0; x < e; x++) g(x);
        g(s === !1 ? e : 0), v(), p();
      }
      function g(x) {
        h = t.getPointAt(x / e, h);
        let M = a.normals[x], C = a.binormals[x];
        for (let w = 0; w <= i; w++) {
          let R = w / i * Math.PI * 2, L = Math.sin(R), y = -Math.cos(R);
          l.x = y * M.x + L * C.x, l.y = y * M.y + L * C.y, l.z = y * M.z + L * C.z, l.normalize(), 
          d.push(l.x, l.y, l.z), o.x = h.x + n * l.x, o.y = h.y + n * l.y, o.z = h.z + n * l.z, 
          u.push(o.x, o.y, o.z);
        }
      }
      function p() {
        for (let x = 1; x <= e; x++) for (let M = 1; M <= i; M++) {
          let C = (i + 1) * (x - 1) + (M - 1), w = (i + 1) * x + (M - 1), R = (i + 1) * x + M, L = (i + 1) * (x - 1) + M;
          m.push(C, w, L), m.push(w, R, L);
        }
      }
      function v() {
        for (let x = 0; x <= e; x++) for (let M = 0; M <= i; M++) c.x = x / e, c.y = M / i, 
        f.push(c.x, c.y);
      }
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.path = this.parameters.path.toJSON(), t;
    }
    static fromJSON(t) {
      return new r((new So[t.path.type]).fromJSON(t.path), t.tubularSegments, t.radius, t.radialSegments, t.closed);
    }
  }, Oo = class extends Ot {
    constructor(t = null) {
      if (super(), this.type = "WireframeGeometry", this.parameters = {
        geometry: t
      }, t !== null) {
        let e = [], n = new Set, i = new A, s = new A;
        if (t.index !== null) {
          let a = t.attributes.position, o = t.index, l = t.groups;
          l.length === 0 && (l = [ {
            start: 0,
            count: o.count,
            materialIndex: 0
          } ]);
          for (let c = 0, h = l.length; c < h; ++c) {
            let u = l[c], d = u.start, f = u.count;
            for (let m = d, _ = d + f; m < _; m += 3) for (let g = 0; g < 3; g++) {
              let p = o.getX(m + g), v = o.getX(m + (g + 1) % 3);
              i.fromBufferAttribute(a, p), s.fromBufferAttribute(a, v), Hd(i, s, n) === !0 && (e.push(i.x, i.y, i.z), 
              e.push(s.x, s.y, s.z));
            }
          }
        } else {
          let a = t.attributes.position;
          for (let o = 0, l = a.count / 3; o < l; o++) for (let c = 0; c < 3; c++) {
            let h = 3 * o + c, u = 3 * o + (c + 1) % 3;
            i.fromBufferAttribute(a, h), s.fromBufferAttribute(a, u), Hd(i, s, n) === !0 && (e.push(i.x, i.y, i.z), 
            e.push(s.x, s.y, s.z));
          }
        }
        this.setAttribute("position", new gt(e, 3));
      }
    }
    copy(t) {
      return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
    }
  };
  function Hd(r, t, e) {
    let n = `${r.x},${r.y},${r.z}-${t.x},${t.y},${t.z}`, i = `${t.x},${t.y},${t.z}-${r.x},${r.y},${r.z}`;
    return e.has(n) === !0 || e.has(i) === !0 ? !1 : (e.add(n), e.add(i), !0);
  }
  var Gd = Object.freeze({
    __proto__: null,
    BoxGeometry: kn,
    CapsuleGeometry: Eo,
    CircleGeometry: To,
    ConeGeometry: wo,
    CylinderGeometry: As,
    DodecahedronGeometry: Ao,
    EdgesGeometry: Ro,
    ExtrudeGeometry: Co,
    IcosahedronGeometry: Po,
    LatheGeometry: Dr,
    OctahedronGeometry: Br,
    PlaneGeometry: Mr,
    PolyhedronGeometry: li,
    RingGeometry: Lo,
    ShapeGeometry: Io,
    SphereGeometry: zr,
    TetrahedronGeometry: Uo,
    TorusGeometry: Do,
    TorusKnotGeometry: No,
    TubeGeometry: Fo,
    WireframeGeometry: Oo
  }), Bo = class extends Re {
    constructor(t) {
      super(), this.isShadowMaterial = !0, this.type = "ShadowMaterial", this.color = new ct(0), 
      this.transparent = !0, this.fog = !0, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.fog = t.fog, this;
    }
  }, Rs = class extends _e {
    constructor(t) {
      super(t), this.isRawShaderMaterial = !0, this.type = "RawShaderMaterial";
    }
  }, ci = class extends Re {
    constructor(t) {
      super(), this.isMeshStandardMaterial = !0, this.defines = {
        STANDARD: ""
      }, this.type = "MeshStandardMaterial", this.color = new ct(16777215), this.roughness = 1, 
      this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, 
      this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new ct(0), this.emissiveIntensity = 1, 
      this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, 
      this.normalMapType = ui, this.normalScale = new X(1, 1), this.displacementMap = null, 
      this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, 
      this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapIntensity = 1, 
      this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", 
      this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.defines = {
        STANDARD: ""
      }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, 
      this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, 
      this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), 
      this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, 
      this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, 
      this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, 
      this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, 
      this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, 
      this.envMap = t.envMap, this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, 
      this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, 
      this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, 
      this.fog = t.fog, this;
    }
  }, zo = class extends ci {
    constructor(t) {
      super(), this.isMeshPhysicalMaterial = !0, this.defines = {
        STANDARD: "",
        PHYSICAL: ""
      }, this.type = "MeshPhysicalMaterial", this.anisotropyRotation = 0, this.anisotropyMap = null, 
      this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, 
      this.clearcoatNormalScale = new X(1, 1), this.clearcoatNormalMap = null, this.ior = 1.5, 
      Object.defineProperty(this, "reflectivity", {
        get: function() {
          return de(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
        },
        set: function(e) {
          this.ior = (1 + .4 * e) / (1 - .4 * e);
        }
      }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [ 100, 400 ], 
      this.iridescenceThicknessMap = null, this.sheenColor = new ct(0), this.sheenColorMap = null, 
      this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, 
      this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, 
      this.attenuationColor = new ct(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, 
      this.specularColor = new ct(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, 
      this._clearcoat = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, 
      this.setValues(t);
    }
    get anisotropy() {
      return this._anisotropy;
    }
    set anisotropy(t) {
      this._anisotropy > 0 != t > 0 && this.version++, this._anisotropy = t;
    }
    get clearcoat() {
      return this._clearcoat;
    }
    set clearcoat(t) {
      this._clearcoat > 0 != t > 0 && this.version++, this._clearcoat = t;
    }
    get iridescence() {
      return this._iridescence;
    }
    set iridescence(t) {
      this._iridescence > 0 != t > 0 && this.version++, this._iridescence = t;
    }
    get sheen() {
      return this._sheen;
    }
    set sheen(t) {
      this._sheen > 0 != t > 0 && this.version++, this._sheen = t;
    }
    get transmission() {
      return this._transmission;
    }
    set transmission(t) {
      this._transmission > 0 != t > 0 && this.version++, this._transmission = t;
    }
    copy(t) {
      return super.copy(t), this.defines = {
        STANDARD: "",
        PHYSICAL: ""
      }, this.anisotropy = t.anisotropy, this.anisotropyRotation = t.anisotropyRotation, 
      this.anisotropyMap = t.anisotropyMap, this.clearcoat = t.clearcoat, this.clearcoatMap = t.clearcoatMap, 
      this.clearcoatRoughness = t.clearcoatRoughness, this.clearcoatRoughnessMap = t.clearcoatRoughnessMap, 
      this.clearcoatNormalMap = t.clearcoatNormalMap, this.clearcoatNormalScale.copy(t.clearcoatNormalScale), 
      this.ior = t.ior, this.iridescence = t.iridescence, this.iridescenceMap = t.iridescenceMap, 
      this.iridescenceIOR = t.iridescenceIOR, this.iridescenceThicknessRange = [ ...t.iridescenceThicknessRange ], 
      this.iridescenceThicknessMap = t.iridescenceThicknessMap, this.sheen = t.sheen, 
      this.sheenColor.copy(t.sheenColor), this.sheenColorMap = t.sheenColorMap, this.sheenRoughness = t.sheenRoughness, 
      this.sheenRoughnessMap = t.sheenRoughnessMap, this.transmission = t.transmission, 
      this.transmissionMap = t.transmissionMap, this.thickness = t.thickness, this.thicknessMap = t.thicknessMap, 
      this.attenuationDistance = t.attenuationDistance, this.attenuationColor.copy(t.attenuationColor), 
      this.specularIntensity = t.specularIntensity, this.specularIntensityMap = t.specularIntensityMap, 
      this.specularColor.copy(t.specularColor), this.specularColorMap = t.specularColorMap, 
      this;
    }
  }, Vo = class extends Re {
    constructor(t) {
      super(), this.isMeshPhongMaterial = !0, this.type = "MeshPhongMaterial", this.color = new ct(16777215), 
      this.specular = new ct(1118481), this.shininess = 30, this.map = null, this.lightMap = null, 
      this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new ct(0), 
      this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, 
      this.normalMap = null, this.normalMapType = ui, this.normalScale = new X(1, 1), 
      this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, 
      this.specularMap = null, this.alphaMap = null, this.envMap = null, this.combine = Yr, 
      this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, 
      this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, 
      this.fog = !0, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.specular.copy(t.specular), 
      this.shininess = t.shininess, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, 
      this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), 
      this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, 
      this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, 
      this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, 
      this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, 
      this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, 
      this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, 
      this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, 
      this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, 
      this.fog = t.fog, this;
    }
  }, ko = class extends Re {
    constructor(t) {
      super(), this.isMeshToonMaterial = !0, this.defines = {
        TOON: ""
      }, this.type = "MeshToonMaterial", this.color = new ct(16777215), this.map = null, 
      this.gradientMap = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, 
      this.aoMapIntensity = 1, this.emissive = new ct(0), this.emissiveIntensity = 1, 
      this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, 
      this.normalMapType = ui, this.normalScale = new X(1, 1), this.displacementMap = null, 
      this.displacementScale = 1, this.displacementBias = 0, this.alphaMap = null, this.wireframe = !1, 
      this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", 
      this.fog = !0, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.map = t.map, this.gradientMap = t.gradientMap, 
      this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, 
      this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, 
      this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, 
      this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), 
      this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, 
      this.displacementBias = t.displacementBias, this.alphaMap = t.alphaMap, this.wireframe = t.wireframe, 
      this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, 
      this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
    }
  }, Ho = class extends Re {
    constructor(t) {
      super(), this.isMeshNormalMaterial = !0, this.type = "MeshNormalMaterial", this.bumpMap = null, 
      this.bumpScale = 1, this.normalMap = null, this.normalMapType = ui, this.normalScale = new X(1, 1), 
      this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, 
      this.wireframe = !1, this.wireframeLinewidth = 1, this.flatShading = !1, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, 
      this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, 
      this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, 
      this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.flatShading = t.flatShading, 
      this;
    }
  }, Go = class extends Re {
    constructor(t) {
      super(), this.isMeshLambertMaterial = !0, this.type = "MeshLambertMaterial", this.color = new ct(16777215), 
      this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, 
      this.aoMapIntensity = 1, this.emissive = new ct(0), this.emissiveIntensity = 1, 
      this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, 
      this.normalMapType = ui, this.normalScale = new X(1, 1), this.displacementMap = null, 
      this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, 
      this.alphaMap = null, this.envMap = null, this.combine = Yr, this.reflectivity = 1, 
      this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", 
      this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, 
      this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, 
      this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, 
      this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, 
      this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, 
      this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, 
      this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, 
      this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, 
      this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, 
      this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, 
      this.fog = t.fog, this;
    }
  }, Wo = class extends Re {
    constructor(t) {
      super(), this.isMeshMatcapMaterial = !0, this.defines = {
        MATCAP: ""
      }, this.type = "MeshMatcapMaterial", this.color = new ct(16777215), this.matcap = null, 
      this.map = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, 
      this.normalMapType = ui, this.normalScale = new X(1, 1), this.displacementMap = null, 
      this.displacementScale = 1, this.displacementBias = 0, this.alphaMap = null, this.flatShading = !1, 
      this.fog = !0, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.defines = {
        MATCAP: ""
      }, this.color.copy(t.color), this.matcap = t.matcap, this.map = t.map, this.bumpMap = t.bumpMap, 
      this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, 
      this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, 
      this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, 
      this.alphaMap = t.alphaMap, this.flatShading = t.flatShading, this.fog = t.fog, 
      this;
    }
  }, Xo = class extends Ie {
    constructor(t) {
      super(), this.isLineDashedMaterial = !0, this.type = "LineDashedMaterial", this.scale = 1, 
      this.dashSize = 3, this.gapSize = 1, this.setValues(t);
    }
    copy(t) {
      return super.copy(t), this.scale = t.scale, this.dashSize = t.dashSize, this.gapSize = t.gapSize, 
      this;
    }
  };
  function Pi(r, t, e) {
    return !r || !e && r.constructor === t ? r : typeof t.BYTES_PER_ELEMENT == "number" ? new t(r) : Array.prototype.slice.call(r);
  }
  function Sp(r) {
    return ArrayBuffer.isView(r) && !(r instanceof DataView);
  }
  function bp(r) {
    function t(i, s) {
      return r[i] - r[s];
    }
    let e = r.length, n = new Array(e);
    for (let i = 0; i !== e; ++i) n[i] = i;
    return n.sort(t), n;
  }
  function vh(r, t, e) {
    let n = r.length, i = new r.constructor(n);
    for (let s = 0, a = 0; a !== n; ++s) {
      let o = e[s] * t;
      for (let l = 0; l !== t; ++l) i[a++] = r[o + l];
    }
    return i;
  }
  function bu(r, t, e, n) {
    let i = 1, s = r[0];
    for (;s !== void 0 && s[n] === void 0; ) s = r[i++];
    if (s === void 0) return;
    let a = s[n];
    if (a !== void 0) if (Array.isArray(a)) do {
      a = s[n], a !== void 0 && (t.push(s.time), e.push.apply(e, a)), s = r[i++];
    } while (s !== void 0); else if (a.toArray !== void 0) do {
      a = s[n], a !== void 0 && (t.push(s.time), a.toArray(e, e.length)), s = r[i++];
    } while (s !== void 0); else do {
      a = s[n], a !== void 0 && (t.push(s.time), e.push(a)), s = r[i++];
    } while (s !== void 0);
  }
  function ny(r, t, e, n, i = 30) {
    let s = r.clone();
    s.name = t;
    let a = [];
    for (let l = 0; l < s.tracks.length; ++l) {
      let c = s.tracks[l], h = c.getValueSize(), u = [], d = [];
      for (let f = 0; f < c.times.length; ++f) {
        let m = c.times[f] * i;
        if (!(m < e || m >= n)) {
          u.push(c.times[f]);
          for (let _ = 0; _ < h; ++_) d.push(c.values[f * h + _]);
        }
      }
      u.length !== 0 && (c.times = Pi(u, c.times.constructor), c.values = Pi(d, c.values.constructor), 
      a.push(c));
    }
    s.tracks = a;
    let o = 1 / 0;
    for (let l = 0; l < s.tracks.length; ++l) o > s.tracks[l].times[0] && (o = s.tracks[l].times[0]);
    for (let l = 0; l < s.tracks.length; ++l) s.tracks[l].shift(-1 * o);
    return s.resetDuration(), s;
  }
  function iy(r, t = 0, e = r, n = 30) {
    n <= 0 && (n = 30);
    let i = e.tracks.length, s = t / n;
    for (let a = 0; a < i; ++a) {
      let o = e.tracks[a], l = o.ValueTypeName;
      if (l === "bool" || l === "string") continue;
      let c = r.tracks.find(function(p) {
        return p.name === o.name && p.ValueTypeName === l;
      });
      if (c === void 0) continue;
      let h = 0, u = o.getValueSize();
      o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline && (h = u / 3);
      let d = 0, f = c.getValueSize();
      c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline && (d = f / 3);
      let m = o.times.length - 1, _;
      if (s <= o.times[0]) {
        let p = h, v = u - h;
        _ = o.values.slice(p, v);
      } else if (s >= o.times[m]) {
        let p = m * u + h, v = p + u - h;
        _ = o.values.slice(p, v);
      } else {
        let p = o.createInterpolant(), v = h, x = u - h;
        p.evaluate(s), _ = p.resultBuffer.slice(v, x);
      }
      l === "quaternion" && (new Be).fromArray(_).normalize().conjugate().toArray(_);
      let g = c.times.length;
      for (let p = 0; p < g; ++p) {
        let v = p * f + d;
        if (l === "quaternion") Be.multiplyQuaternionsFlat(c.values, v, _, 0, c.values, v); else {
          let x = f - d * 2;
          for (let M = 0; M < x; ++M) c.values[v + M] -= _[M];
        }
      }
    }
    return r.blendMode = _u, r;
  }
  var sy = {
    convertArray: Pi,
    isTypedArray: Sp,
    getKeyframeOrder: bp,
    sortedArray: vh,
    flattenJSON: bu,
    subclip: ny,
    makeClipAdditive: iy
  }, zi = class {
    constructor(t, e, n, i) {
      this.parameterPositions = t, this._cachedIndex = 0, this.resultBuffer = i !== void 0 ? i : new e.constructor(n), 
      this.sampleValues = e, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
    }
    evaluate(t) {
      let e = this.parameterPositions, n = this._cachedIndex, i = e[n], s = e[n - 1];
      t: {
        e: {
          let a;
          n: {
            i: if (!(t < i)) {
              for (let o = n + 2; ;) {
                if (i === void 0) {
                  if (t < s) break i;
                  return n = e.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
                }
                if (n === o) break;
                if (s = i, i = e[++n], t < i) break e;
              }
              a = e.length;
              break n;
            }
            if (!(t >= s)) {
              let o = e[1];
              t < o && (n = 2, s = o);
              for (let l = n - 2; ;) {
                if (s === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
                if (n === l) break;
                if (i = s, s = e[--n - 1], t >= s) break e;
              }
              a = n, n = 0;
              break n;
            }
            break t;
          }
          for (;n < a; ) {
            let o = n + a >>> 1;
            t < e[o] ? a = o : n = o + 1;
          }
          if (i = e[n], s = e[n - 1], s === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
          if (i === void 0) return n = e.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
        }
        this._cachedIndex = n, this.intervalChanged_(n, s, i);
      }
      return this.interpolate_(n, s, t, i);
    }
    getSettings_() {
      return this.settings || this.DefaultSettings_;
    }
    copySampleValue_(t) {
      let e = this.resultBuffer, n = this.sampleValues, i = this.valueSize, s = t * i;
      for (let a = 0; a !== i; ++a) e[a] = n[s + a];
      return e;
    }
    interpolate_() {
      throw new Error("call to abstract method");
    }
    intervalChanged_() {}
  }, qo = class extends zi {
    constructor(t, e, n, i) {
      super(t, e, n, i), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, 
      this._offsetNext = -0, this.DefaultSettings_ = {
        endingStart: Ri,
        endingEnd: Ri
      };
    }
    intervalChanged_(t, e, n) {
      let i = this.parameterPositions, s = t - 2, a = t + 1, o = i[s], l = i[a];
      if (o === void 0) switch (this.getSettings_().endingStart) {
       case Ci:
        s = t, o = 2 * e - n;
        break;

       case hr:
        s = i.length - 2, o = e + i[s] - i[s + 1];
        break;

       default:
        s = t, o = n;
      }
      if (l === void 0) switch (this.getSettings_().endingEnd) {
       case Ci:
        a = t, l = 2 * n - e;
        break;

       case hr:
        a = 1, l = n + i[1] - i[0];
        break;

       default:
        a = t - 1, l = e;
      }
      let c = (n - e) * .5, h = this.valueSize;
      this._weightPrev = c / (e - o), this._weightNext = c / (l - n), this._offsetPrev = s * h, 
      this._offsetNext = a * h;
    }
    interpolate_(t, e, n, i) {
      let s = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = t * o, c = l - o, h = this._offsetPrev, u = this._offsetNext, d = this._weightPrev, f = this._weightNext, m = (n - e) / (i - e), _ = m * m, g = _ * m, p = -d * g + 2 * d * _ - d * m, v = (1 + d) * g + (-1.5 - 2 * d) * _ + (-.5 + d) * m + 1, x = (-1 - f) * g + (1.5 + f) * _ + .5 * m, M = f * g - f * _;
      for (let C = 0; C !== o; ++C) s[C] = p * a[h + C] + v * a[c + C] + x * a[l + C] + M * a[u + C];
      return s;
    }
  }, Vr = class extends zi {
    constructor(t, e, n, i) {
      super(t, e, n, i);
    }
    interpolate_(t, e, n, i) {
      let s = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = t * o, c = l - o, h = (n - e) / (i - e), u = 1 - h;
      for (let d = 0; d !== o; ++d) s[d] = a[c + d] * u + a[l + d] * h;
      return s;
    }
  }, Yo = class extends zi {
    constructor(t, e, n, i) {
      super(t, e, n, i);
    }
    interpolate_(t) {
      return this.copySampleValue_(t - 1);
    }
  }, en = class {
    constructor(t, e, n, i) {
      if (t === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
      if (e === void 0 || e.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t);
      this.name = t, this.times = Pi(e, this.TimeBufferType), this.values = Pi(n, this.ValueBufferType), 
      this.setInterpolation(i || this.DefaultInterpolation);
    }
    static toJSON(t) {
      let e = t.constructor, n;
      if (e.toJSON !== this.toJSON) n = e.toJSON(t); else {
        n = {
          name: t.name,
          times: Pi(t.times, Array),
          values: Pi(t.values, Array)
        };
        let i = t.getInterpolation();
        i !== t.DefaultInterpolation && (n.interpolation = i);
      }
      return n.type = t.ValueTypeName, n;
    }
    InterpolantFactoryMethodDiscrete(t) {
      return new Yo(this.times, this.values, this.getValueSize(), t);
    }
    InterpolantFactoryMethodLinear(t) {
      return new Vr(this.times, this.values, this.getValueSize(), t);
    }
    InterpolantFactoryMethodSmooth(t) {
      return new qo(this.times, this.values, this.getValueSize(), t);
    }
    setInterpolation(t) {
      let e;
      switch (t) {
       case lr:
        e = this.InterpolantFactoryMethodDiscrete;
        break;

       case cr:
        e = this.InterpolantFactoryMethodLinear;
        break;

       case Ja:
        e = this.InterpolantFactoryMethodSmooth;
        break;
      }
      if (e === void 0) {
        let n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
        if (this.createInterpolant === void 0) if (t !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation); else throw new Error(n);
        return console.warn("THREE.KeyframeTrack:", n), this;
      }
      return this.createInterpolant = e, this;
    }
    getInterpolation() {
      switch (this.createInterpolant) {
       case this.InterpolantFactoryMethodDiscrete:
        return lr;

       case this.InterpolantFactoryMethodLinear:
        return cr;

       case this.InterpolantFactoryMethodSmooth:
        return Ja;
      }
    }
    getValueSize() {
      return this.values.length / this.times.length;
    }
    shift(t) {
      if (t !== 0) {
        let e = this.times;
        for (let n = 0, i = e.length; n !== i; ++n) e[n] += t;
      }
      return this;
    }
    scale(t) {
      if (t !== 1) {
        let e = this.times;
        for (let n = 0, i = e.length; n !== i; ++n) e[n] *= t;
      }
      return this;
    }
    trim(t, e) {
      let n = this.times, i = n.length, s = 0, a = i - 1;
      for (;s !== i && n[s] < t; ) ++s;
      for (;a !== -1 && n[a] > e; ) --a;
      if (++a, s !== 0 || a !== i) {
        s >= a && (a = Math.max(a, 1), s = a - 1);
        let o = this.getValueSize();
        this.times = n.slice(s, a), this.values = this.values.slice(s * o, a * o);
      }
      return this;
    }
    validate() {
      let t = !0, e = this.getValueSize();
      e - Math.floor(e) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), 
      t = !1);
      let n = this.times, i = this.values, s = n.length;
      s === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), t = !1);
      let a = null;
      for (let o = 0; o !== s; o++) {
        let l = n[o];
        if (typeof l == "number" && isNaN(l)) {
          console.error("THREE.KeyframeTrack: Time is not a valid number.", this, o, l), t = !1;
          break;
        }
        if (a !== null && a > l) {
          console.error("THREE.KeyframeTrack: Out of order keys.", this, o, l, a), t = !1;
          break;
        }
        a = l;
      }
      if (i !== void 0 && Sp(i)) for (let o = 0, l = i.length; o !== l; ++o) {
        let c = i[o];
        if (isNaN(c)) {
          console.error("THREE.KeyframeTrack: Value is not a valid number.", this, o, c), 
          t = !1;
          break;
        }
      }
      return t;
    }
    optimize() {
      let t = this.times.slice(), e = this.values.slice(), n = this.getValueSize(), i = this.getInterpolation() === Ja, s = t.length - 1, a = 1;
      for (let o = 1; o < s; ++o) {
        let l = !1, c = t[o], h = t[o + 1];
        if (c !== h && (o !== 1 || c !== t[0])) if (i) l = !0; else {
          let u = o * n, d = u - n, f = u + n;
          for (let m = 0; m !== n; ++m) {
            let _ = e[u + m];
            if (_ !== e[d + m] || _ !== e[f + m]) {
              l = !0;
              break;
            }
          }
        }
        if (l) {
          if (o !== a) {
            t[a] = t[o];
            let u = o * n, d = a * n;
            for (let f = 0; f !== n; ++f) e[d + f] = e[u + f];
          }
          ++a;
        }
      }
      if (s > 0) {
        t[a] = t[s];
        for (let o = s * n, l = a * n, c = 0; c !== n; ++c) e[l + c] = e[o + c];
        ++a;
      }
      return a !== t.length ? (this.times = t.slice(0, a), this.values = e.slice(0, a * n)) : (this.times = t, 
      this.values = e), this;
    }
    clone() {
      let t = this.times.slice(), e = this.values.slice(), n = this.constructor, i = new n(this.name, t, e);
      return i.createInterpolant = this.createInterpolant, i;
    }
  };
  en.prototype.TimeBufferType = Float32Array;
  en.prototype.ValueBufferType = Float32Array;
  en.prototype.DefaultInterpolation = cr;
  var Hn = class extends en {};
  Hn.prototype.ValueTypeName = "bool";
  Hn.prototype.ValueBufferType = Array;
  Hn.prototype.DefaultInterpolation = lr;
  Hn.prototype.InterpolantFactoryMethodLinear = void 0;
  Hn.prototype.InterpolantFactoryMethodSmooth = void 0;
  var kr = class extends en {};
  kr.prototype.ValueTypeName = "color";
  var Vi = class extends en {};
  Vi.prototype.ValueTypeName = "number";
  var Zo = class extends zi {
    constructor(t, e, n, i) {
      super(t, e, n, i);
    }
    interpolate_(t, e, n, i) {
      let s = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = (n - e) / (i - e), c = t * o;
      for (let h = c + o; c !== h; c += 4) Be.slerpFlat(s, 0, a, c - o, a, c, l);
      return s;
    }
  }, hi = class extends en {
    InterpolantFactoryMethodLinear(t) {
      return new Zo(this.times, this.values, this.getValueSize(), t);
    }
  };
  hi.prototype.ValueTypeName = "quaternion";
  hi.prototype.DefaultInterpolation = cr;
  hi.prototype.InterpolantFactoryMethodSmooth = void 0;
  var Gn = class extends en {};
  Gn.prototype.ValueTypeName = "string";
  Gn.prototype.ValueBufferType = Array;
  Gn.prototype.DefaultInterpolation = lr;
  Gn.prototype.InterpolantFactoryMethodLinear = void 0;
  Gn.prototype.InterpolantFactoryMethodSmooth = void 0;
  var ki = class extends en {};
  ki.prototype.ValueTypeName = "vector";
  var Hi = class {
    constructor(t, e = -1, n, i = gl) {
      this.name = t, this.tracks = n, this.duration = e, this.blendMode = i, this.uuid = je(), 
      this.duration < 0 && this.resetDuration();
    }
    static parse(t) {
      let e = [], n = t.tracks, i = 1 / (t.fps || 1);
      for (let a = 0, o = n.length; a !== o; ++a) e.push(ay(n[a]).scale(i));
      let s = new this(t.name, t.duration, e, t.blendMode);
      return s.uuid = t.uuid, s;
    }
    static toJSON(t) {
      let e = [], n = t.tracks, i = {
        name: t.name,
        duration: t.duration,
        tracks: e,
        uuid: t.uuid,
        blendMode: t.blendMode
      };
      for (let s = 0, a = n.length; s !== a; ++s) e.push(en.toJSON(n[s]));
      return i;
    }
    static CreateFromMorphTargetSequence(t, e, n, i) {
      let s = e.length, a = [];
      for (let o = 0; o < s; o++) {
        let l = [], c = [];
        l.push((o + s - 1) % s, o, (o + 1) % s), c.push(0, 1, 0);
        let h = bp(l);
        l = vh(l, 1, h), c = vh(c, 1, h), !i && l[0] === 0 && (l.push(s), c.push(c[0])), 
        a.push(new Vi(".morphTargetInfluences[" + e[o].name + "]", l, c).scale(1 / n));
      }
      return new this(t, -1, a);
    }
    static findByName(t, e) {
      let n = t;
      if (!Array.isArray(t)) {
        let i = t;
        n = i.geometry && i.geometry.animations || i.animations;
      }
      for (let i = 0; i < n.length; i++) if (n[i].name === e) return n[i];
      return null;
    }
    static CreateClipsFromMorphTargetSequences(t, e, n) {
      let i = {}, s = /^([\w-]*?)([\d]+)$/;
      for (let o = 0, l = t.length; o < l; o++) {
        let c = t[o], h = c.name.match(s);
        if (h && h.length > 1) {
          let u = h[1], d = i[u];
          d || (i[u] = d = []), d.push(c);
        }
      }
      let a = [];
      for (let o in i) a.push(this.CreateFromMorphTargetSequence(o, i[o], e, n));
      return a;
    }
    static parseAnimation(t, e) {
      if (!t) return console.error("THREE.AnimationClip: No animation in JSONLoader data."), 
      null;
      let n = function(u, d, f, m, _) {
        if (f.length !== 0) {
          let g = [], p = [];
          bu(f, g, p, m), g.length !== 0 && _.push(new u(d, g, p));
        }
      }, i = [], s = t.name || "default", a = t.fps || 30, o = t.blendMode, l = t.length || -1, c = t.hierarchy || [];
      for (let u = 0; u < c.length; u++) {
        let d = c[u].keys;
        if (!(!d || d.length === 0)) if (d[0].morphTargets) {
          let f = {}, m;
          for (m = 0; m < d.length; m++) if (d[m].morphTargets) for (let _ = 0; _ < d[m].morphTargets.length; _++) f[d[m].morphTargets[_]] = -1;
          for (let _ in f) {
            let g = [], p = [];
            for (let v = 0; v !== d[m].morphTargets.length; ++v) {
              let x = d[m];
              g.push(x.time), p.push(x.morphTarget === _ ? 1 : 0);
            }
            i.push(new Vi(".morphTargetInfluence[" + _ + "]", g, p));
          }
          l = f.length * a;
        } else {
          let f = ".bones[" + e[u].name + "]";
          n(ki, f + ".position", d, "pos", i), n(hi, f + ".quaternion", d, "rot", i), n(ki, f + ".scale", d, "scl", i);
        }
      }
      return i.length === 0 ? null : new this(s, l, i, o);
    }
    resetDuration() {
      let t = this.tracks, e = 0;
      for (let n = 0, i = t.length; n !== i; ++n) {
        let s = this.tracks[n];
        e = Math.max(e, s.times[s.times.length - 1]);
      }
      return this.duration = e, this;
    }
    trim() {
      for (let t = 0; t < this.tracks.length; t++) this.tracks[t].trim(0, this.duration);
      return this;
    }
    validate() {
      let t = !0;
      for (let e = 0; e < this.tracks.length; e++) t = t && this.tracks[e].validate();
      return t;
    }
    optimize() {
      for (let t = 0; t < this.tracks.length; t++) this.tracks[t].optimize();
      return this;
    }
    clone() {
      let t = [];
      for (let e = 0; e < this.tracks.length; e++) t.push(this.tracks[e].clone());
      return new this.constructor(this.name, this.duration, t, this.blendMode);
    }
    toJSON() {
      return this.constructor.toJSON(this);
    }
  };
  function ry(r) {
    switch (r.toLowerCase()) {
     case "scalar":
     case "double":
     case "float":
     case "number":
     case "integer":
      return Vi;

     case "vector":
     case "vector2":
     case "vector3":
     case "vector4":
      return ki;

     case "color":
      return kr;

     case "quaternion":
      return hi;

     case "bool":
     case "boolean":
      return Hn;

     case "string":
      return Gn;
    }
    throw new Error("THREE.KeyframeTrack: Unsupported typeName: " + r);
  }
  function ay(r) {
    if (r.type === void 0) throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");
    let t = ry(r.type);
    if (r.times === void 0) {
      let e = [], n = [];
      bu(r.keys, e, n, "value"), r.times = e, r.values = n;
    }
    return t.parse !== void 0 ? t.parse(r) : new t(r.name, r.times, r.values, r.interpolation);
  }
  var Dn = {
    enabled: !1,
    files: {},
    add: function(r, t) {
      this.enabled !== !1 && (this.files[r] = t);
    },
    get: function(r) {
      if (this.enabled !== !1) return this.files[r];
    },
    remove: function(r) {
      delete this.files[r];
    },
    clear: function() {
      this.files = {};
    }
  }, Hr = class {
    constructor(t, e, n) {
      let i = this, s = !1, a = 0, o = 0, l, c = [];
      this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = n, this.itemStart = function(h) {
        o++, s === !1 && i.onStart !== void 0 && i.onStart(h, a, o), s = !0;
      }, this.itemEnd = function(h) {
        a++, i.onProgress !== void 0 && i.onProgress(h, a, o), a === o && (s = !1, i.onLoad !== void 0 && i.onLoad());
      }, this.itemError = function(h) {
        i.onError !== void 0 && i.onError(h);
      }, this.resolveURL = function(h) {
        return l ? l(h) : h;
      }, this.setURLModifier = function(h) {
        return l = h, this;
      }, this.addHandler = function(h, u) {
        return c.push(h, u), this;
      }, this.removeHandler = function(h) {
        let u = c.indexOf(h);
        return u !== -1 && c.splice(u, 2), this;
      }, this.getHandler = function(h) {
        for (let u = 0, d = c.length; u < d; u += 2) {
          let f = c[u], m = c[u + 1];
          if (f.global && (f.lastIndex = 0), f.test(h)) return m;
        }
        return null;
      };
    }
  }, Ep = new Hr, ze = class {
    constructor(t) {
      this.manager = t !== void 0 ? t : Ep, this.crossOrigin = "anonymous", this.withCredentials = !1, 
      this.path = "", this.resourcePath = "", this.requestHeader = {};
    }
    load() {}
    loadAsync(t, e) {
      let n = this;
      return new Promise(function(i, s) {
        n.load(t, i, e, s);
      });
    }
    parse() {}
    setCrossOrigin(t) {
      return this.crossOrigin = t, this;
    }
    setWithCredentials(t) {
      return this.withCredentials = t, this;
    }
    setPath(t) {
      return this.path = t, this;
    }
    setResourcePath(t) {
      return this.resourcePath = t, this;
    }
    setRequestHeader(t) {
      return this.requestHeader = t, this;
    }
  };
  ze.DEFAULT_MATERIAL_NAME = "__DEFAULT";
  var Cn = {}, yh = class extends Error {
    constructor(t, e) {
      super(t), this.response = e;
    }
  }, mn = class extends ze {
    constructor(t) {
      super(t);
    }
    load(t, e, n, i) {
      t === void 0 && (t = ""), this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
      let s = Dn.get(t);
      if (s !== void 0) return this.manager.itemStart(t), setTimeout(() => {
        e && e(s), this.manager.itemEnd(t);
      }, 0), s;
      if (Cn[t] !== void 0) {
        Cn[t].push({
          onLoad: e,
          onProgress: n,
          onError: i
        });
        return;
      }
      Cn[t] = [], Cn[t].push({
        onLoad: e,
        onProgress: n,
        onError: i
      });
      let a = new Request(t, {
        headers: new Headers(this.requestHeader),
        credentials: this.withCredentials ? "include" : "same-origin"
      }), o = this.mimeType, l = this.responseType;
      fetch(a).then(c => {
        if (c.status === 200 || c.status === 0) {
          if (c.status === 0 && console.warn("THREE.FileLoader: HTTP Status 0 received."), 
          typeof ReadableStream > "u" || c.body === void 0 || c.body.getReader === void 0) return c;
          let h = Cn[t], u = c.body.getReader(), d = c.headers.get("Content-Length") || c.headers.get("X-File-Size"), f = d ? parseInt(d) : 0, m = f !== 0, _ = 0, g = new ReadableStream({
            start(p) {
              v();
              function v() {
                u.read().then(({done: x, value: M}) => {
                  if (x) p.close(); else {
                    _ += M.byteLength;
                    let C = new ProgressEvent("progress", {
                      lengthComputable: m,
                      loaded: _,
                      total: f
                    });
                    for (let w = 0, R = h.length; w < R; w++) {
                      let L = h[w];
                      L.onProgress && L.onProgress(C);
                    }
                    p.enqueue(M), v();
                  }
                });
              }
            }
          });
          return new Response(g);
        } else throw new yh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`, c);
      }).then(c => {
        switch (l) {
         case "arraybuffer":
          return c.arrayBuffer();

         case "blob":
          return c.blob();

         case "document":
          return c.text().then(h => (new DOMParser).parseFromString(h, o));

         case "json":
          return c.json();

         default:
          if (o === void 0) return c.text();
          {
            let u = /charset="?([^;"\s]*)"?/i.exec(o), d = u && u[1] ? u[1].toLowerCase() : void 0, f = new TextDecoder(d);
            return c.arrayBuffer().then(m => f.decode(m));
          }
        }
      }).then(c => {
        Dn.add(t, c);
        let h = Cn[t];
        delete Cn[t];
        for (let u = 0, d = h.length; u < d; u++) {
          let f = h[u];
          f.onLoad && f.onLoad(c);
        }
      }).catch(c => {
        let h = Cn[t];
        if (h === void 0) throw this.manager.itemError(t), c;
        delete Cn[t];
        for (let u = 0, d = h.length; u < d; u++) {
          let f = h[u];
          f.onError && f.onError(c);
        }
        this.manager.itemError(t);
      }).finally(() => {
        this.manager.itemEnd(t);
      }), this.manager.itemStart(t);
    }
    setResponseType(t) {
      return this.responseType = t, this;
    }
    setMimeType(t) {
      return this.mimeType = t, this;
    }
  }, Mh = class extends ze {
    constructor(t) {
      super(t);
    }
    load(t, e, n, i) {
      let s = this, a = new mn(this.manager);
      a.setPath(this.path), a.setRequestHeader(this.requestHeader), a.setWithCredentials(this.withCredentials), 
      a.load(t, function(o) {
        try {
          e(s.parse(JSON.parse(o)));
        } catch (l) {
          i ? i(l) : console.error(l), s.manager.itemError(t);
        }
      }, n, i);
    }
    parse(t) {
      let e = [];
      for (let n = 0; n < t.length; n++) {
        let i = Hi.parse(t[n]);
        e.push(i);
      }
      return e;
    }
  }, Sh = class extends ze {
    constructor(t) {
      super(t);
    }
    load(t, e, n, i) {
      let s = this, a = [], o = new Ts, l = new mn(this.manager);
      l.setPath(this.path), l.setResponseType("arraybuffer"), l.setRequestHeader(this.requestHeader), 
      l.setWithCredentials(s.withCredentials);
      let c = 0;
      function h(u) {
        l.load(t[u], function(d) {
          let f = s.parse(d, !0);
          a[u] = {
            width: f.width,
            height: f.height,
            format: f.format,
            mipmaps: f.mipmaps
          }, c += 1, c === 6 && (f.mipmapCount === 1 && (o.minFilter = ae), o.image = a, o.format = f.format, 
          o.needsUpdate = !0, e && e(o));
        }, n, i);
      }
      if (Array.isArray(t)) for (let u = 0, d = t.length; u < d; ++u) h(u); else l.load(t, function(u) {
        let d = s.parse(u, !0);
        if (d.isCubemap) {
          let f = d.mipmaps.length / d.mipmapCount;
          for (let m = 0; m < f; m++) {
            a[m] = {
              mipmaps: []
            };
            for (let _ = 0; _ < d.mipmapCount; _++) a[m].mipmaps.push(d.mipmaps[m * d.mipmapCount + _]), 
            a[m].format = d.format, a[m].width = d.width, a[m].height = d.height;
          }
          o.image = a;
        } else o.image.width = d.width, o.image.height = d.height, o.mipmaps = d.mipmaps;
        d.mipmapCount === 1 && (o.minFilter = ae), o.format = d.format, o.needsUpdate = !0, 
        e && e(o);
      }, n, i);
      return o;
    }
  }, Gi = class extends ze {
    constructor(t) {
      super(t);
    }
    load(t, e, n, i) {
      this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
      let s = this, a = Dn.get(t);
      if (a !== void 0) return s.manager.itemStart(t), setTimeout(function() {
        e && e(a), s.manager.itemEnd(t);
      }, 0), a;
      let o = mr("img");
      function l() {
        h(), Dn.add(t, this), e && e(this), s.manager.itemEnd(t);
      }
      function c(u) {
        h(), i && i(u), s.manager.itemError(t), s.manager.itemEnd(t);
      }
      function h() {
        o.removeEventListener("load", l, !1), o.removeEventListener("error", c, !1);
      }
      return o.addEventListener("load", l, !1), o.addEventListener("error", c, !1), t.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin), 
      s.manager.itemStart(t), o.src = t, o;
    }
  }, bh = class extends ze {
    constructor(t) {
      super(t);
    }
    load(t, e, n, i) {
      let s = new Di;
      s.colorSpace = xe;
      let a = new Gi(this.manager);
      a.setCrossOrigin(this.crossOrigin), a.setPath(this.path);
      let o = 0;
      function l(c) {
        a.load(t[c], function(h) {
          s.images[c] = h, o++, o === 6 && (s.needsUpdate = !0, e && e(s));
        }, void 0, i);
      }
      for (let c = 0; c < t.length; ++c) l(c);
      return s;
    }
  }, Gr = class extends ze {
    constructor(t) {
      super(t);
    }
    load(t, e, n, i) {
      let s = this, a = new On, o = new mn(this.manager);
      return o.setResponseType("arraybuffer"), o.setRequestHeader(this.requestHeader), 
      o.setPath(this.path), o.setWithCredentials(s.withCredentials), o.load(t, function(l) {
        let c;
        try {
          c = s.parse(l);
        } catch (h) {
          if (i !== void 0) i(h); else {
            console.error(h);
            return;
          }
        }
        c.image !== void 0 ? a.image = c.image : c.data !== void 0 && (a.image.width = c.width, 
        a.image.height = c.height, a.image.data = c.data), a.wrapS = c.wrapS !== void 0 ? c.wrapS : Oe, 
        a.wrapT = c.wrapT !== void 0 ? c.wrapT : Oe, a.magFilter = c.magFilter !== void 0 ? c.magFilter : ae, 
        a.minFilter = c.minFilter !== void 0 ? c.minFilter : ae, a.anisotropy = c.anisotropy !== void 0 ? c.anisotropy : 1, 
        c.colorSpace !== void 0 ? a.colorSpace = c.colorSpace : c.encoding !== void 0 && (a.encoding = c.encoding), 
        c.flipY !== void 0 && (a.flipY = c.flipY), c.format !== void 0 && (a.format = c.format), 
        c.type !== void 0 && (a.type = c.type), c.mipmaps !== void 0 && (a.mipmaps = c.mipmaps, 
        a.minFilter = si), c.mipmapCount === 1 && (a.minFilter = ae), c.generateMipmaps !== void 0 && (a.generateMipmaps = c.generateMipmaps), 
        a.needsUpdate = !0, e && e(a, c);
      }, n, i), a;
    }
  }, Eh = class extends ze {
    constructor(t) {
      super(t);
    }
    load(t, e, n, i) {
      let s = new ye, a = new Gi(this.manager);
      return a.setCrossOrigin(this.crossOrigin), a.setPath(this.path), a.load(t, function(o) {
        s.image = o, s.needsUpdate = !0, e !== void 0 && e(s);
      }, n, i), s;
    }
  }, Sn = class extends Qt {
    constructor(t, e = 1) {
      super(), this.isLight = !0, this.type = "Light", this.color = new ct(t), this.intensity = e;
    }
    dispose() {}
    copy(t, e) {
      return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, 
      this;
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, 
      this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()), 
      this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), 
      this.decay !== void 0 && (e.object.decay = this.decay), this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), 
      this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), e;
    }
  }, Jo = class extends Sn {
    constructor(t, e, n) {
      super(t, n), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(Qt.DEFAULT_UP), 
      this.updateMatrix(), this.groundColor = new ct(e);
    }
    copy(t, e) {
      return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
    }
  }, cc = new Lt, Wd = new A, Xd = new A, Wr = class {
    constructor(t) {
      this.camera = t, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, 
      this.mapSize = new X(512, 512), this.map = null, this.mapPass = null, this.matrix = new Lt, 
      this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new Ni, this._frameExtents = new X(1, 1), 
      this._viewportCount = 1, this._viewports = [ new ee(0, 0, 1, 1) ];
    }
    getViewportCount() {
      return this._viewportCount;
    }
    getFrustum() {
      return this._frustum;
    }
    updateMatrices(t) {
      let e = this.camera, n = this.matrix;
      Wd.setFromMatrixPosition(t.matrixWorld), e.position.copy(Wd), Xd.setFromMatrixPosition(t.target.matrixWorld), 
      e.lookAt(Xd), e.updateMatrixWorld(), cc.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), 
      this._frustum.setFromProjectionMatrix(cc), n.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1), 
      n.multiply(cc);
    }
    getViewport(t) {
      return this._viewports[t];
    }
    getFrameExtents() {
      return this._frameExtents;
    }
    dispose() {
      this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
    }
    copy(t) {
      return this.camera = t.camera.clone(), this.bias = t.bias, this.radius = t.radius, 
      this.mapSize.copy(t.mapSize), this;
    }
    clone() {
      return (new this.constructor).copy(this);
    }
    toJSON() {
      let t = {};
      return this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias), 
      this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), 
      t.camera = this.camera.toJSON(!1).object, delete t.camera.matrix, t;
    }
  }, Th = class extends Wr {
    constructor() {
      super(new ve(50, 1, .5, 500)), this.isSpotLightShadow = !0, this.focus = 1;
    }
    updateMatrices(t) {
      let e = this.camera, n = xs * 2 * t.angle * this.focus, i = this.mapSize.width / this.mapSize.height, s = t.distance || e.far;
      (n !== e.fov || i !== e.aspect || s !== e.far) && (e.fov = n, e.aspect = i, e.far = s, 
      e.updateProjectionMatrix()), super.updateMatrices(t);
    }
    copy(t) {
      return super.copy(t), this.focus = t.focus, this;
    }
  }, $o = class extends Sn {
    constructor(t, e, n = 0, i = Math.PI / 3, s = 0, a = 2) {
      super(t, e), this.isSpotLight = !0, this.type = "SpotLight", this.position.copy(Qt.DEFAULT_UP), 
      this.updateMatrix(), this.target = new Qt, this.distance = n, this.angle = i, this.penumbra = s, 
      this.decay = a, this.map = null, this.shadow = new Th;
    }
    get power() {
      return this.intensity * Math.PI;
    }
    set power(t) {
      this.intensity = t / Math.PI;
    }
    dispose() {
      this.shadow.dispose();
    }
    copy(t, e) {
      return super.copy(t, e), this.distance = t.distance, this.angle = t.angle, this.penumbra = t.penumbra, 
      this.decay = t.decay, this.target = t.target.clone(), this.shadow = t.shadow.clone(), 
      this;
    }
  }, qd = new Lt, Zs = new A, hc = new A, wh = class extends Wr {
    constructor() {
      super(new ve(90, 1, .5, 500)), this.isPointLightShadow = !0, this._frameExtents = new X(4, 2), 
      this._viewportCount = 6, this._viewports = [ new ee(2, 1, 1, 1), new ee(0, 1, 1, 1), new ee(3, 1, 1, 1), new ee(1, 1, 1, 1), new ee(3, 0, 1, 1), new ee(1, 0, 1, 1) ], 
      this._cubeDirections = [ new A(1, 0, 0), new A(-1, 0, 0), new A(0, 0, 1), new A(0, 0, -1), new A(0, 1, 0), new A(0, -1, 0) ], 
      this._cubeUps = [ new A(0, 1, 0), new A(0, 1, 0), new A(0, 1, 0), new A(0, 1, 0), new A(0, 0, 1), new A(0, 0, -1) ];
    }
    updateMatrices(t, e = 0) {
      let n = this.camera, i = this.matrix, s = t.distance || n.far;
      s !== n.far && (n.far = s, n.updateProjectionMatrix()), Zs.setFromMatrixPosition(t.matrixWorld), 
      n.position.copy(Zs), hc.copy(n.position), hc.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), 
      n.lookAt(hc), n.updateMatrixWorld(), i.makeTranslation(-Zs.x, -Zs.y, -Zs.z), qd.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), 
      this._frustum.setFromProjectionMatrix(qd);
    }
  }, Cs = class extends Sn {
    constructor(t, e, n = 0, i = 2) {
      super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = n, 
      this.decay = i, this.shadow = new wh;
    }
    get power() {
      return this.intensity * 4 * Math.PI;
    }
    set power(t) {
      this.intensity = t / (4 * Math.PI);
    }
    dispose() {
      this.shadow.dispose();
    }
    copy(t, e) {
      return super.copy(t, e), this.distance = t.distance, this.decay = t.decay, this.shadow = t.shadow.clone(), 
      this;
    }
  }, Ah = class extends Wr {
    constructor() {
      super(new aQz(-5, 5, 5, -5, .5, 500)), this.isDirectionalLightShadow = !0;
    }
  }, Ko = class extends Sn {
    constructor(t, e) {
      super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(Qt.DEFAULT_UP), 
      this.updateMatrix(), this.target = new Qt, this.shadow = new Ah;
    }
    dispose() {
      this.shadow.dispose();
    }
    copy(t) {
      return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), 
      this;
    }
  }, Qo = class extends Sn {
    constructor(t, e) {
      super(t, e), this.isAmbientLight = !0, this.type = "AmbientLight";
    }
  }, jo = class extends Sn {
    constructor(t, e, n = 10, i = 10) {
      super(t, e), this.isRectAreaLight = !0, this.type = "RectAreaLight", this.width = n, 
      this.height = i;
    }
    get power() {
      return this.intensity * this.width * this.height * Math.PI;
    }
    set power(t) {
      this.intensity = t / (this.width * this.height * Math.PI);
    }
    copy(t) {
      return super.copy(t), this.width = t.width, this.height = t.height, this;
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return e.object.width = this.width, e.object.height = this.height, e;
    }
  }, tl = class {
    constructor() {
      this.isSphericalHarmonics3 = !0, this.coefficients = [];
      for (let t = 0; t < 9; t++) this.coefficients.push(new A);
    }
    set(t) {
      for (let e = 0; e < 9; e++) this.coefficients[e].copy(t[e]);
      return this;
    }
    zero() {
      for (let t = 0; t < 9; t++) this.coefficients[t].set(0, 0, 0);
      return this;
    }
    getAt(t, e) {
      let n = t.x, i = t.y, s = t.z, a = this.coefficients;
      return e.copy(a[0]).multiplyScalar(.282095), e.addScaledVector(a[1], .488603 * i), 
      e.addScaledVector(a[2], .488603 * s), e.addScaledVector(a[3], .488603 * n), e.addScaledVector(a[4], 1.092548 * (n * i)), 
      e.addScaledVector(a[5], 1.092548 * (i * s)), e.addScaledVector(a[6], .315392 * (3 * s * s - 1)), 
      e.addScaledVector(a[7], 1.092548 * (n * s)), e.addScaledVector(a[8], .546274 * (n * n - i * i)), 
      e;
    }
    getIrradianceAt(t, e) {
      let n = t.x, i = t.y, s = t.z, a = this.coefficients;
      return e.copy(a[0]).multiplyScalar(.886227), e.addScaledVector(a[1], 2 * .511664 * i), 
      e.addScaledVector(a[2], 2 * .511664 * s), e.addScaledVector(a[3], 2 * .511664 * n), 
      e.addScaledVector(a[4], 2 * .429043 * n * i), e.addScaledVector(a[5], 2 * .429043 * i * s), 
      e.addScaledVector(a[6], .743125 * s * s - .247708), e.addScaledVector(a[7], 2 * .429043 * n * s), 
      e.addScaledVector(a[8], .429043 * (n * n - i * i)), e;
    }
    add(t) {
      for (let e = 0; e < 9; e++) this.coefficients[e].add(t.coefficients[e]);
      return this;
    }
    addScaledSH(t, e) {
      for (let n = 0; n < 9; n++) this.coefficients[n].addScaledVector(t.coefficients[n], e);
      return this;
    }
    scale(t) {
      for (let e = 0; e < 9; e++) this.coefficients[e].multiplyScalar(t);
      return this;
    }
    lerp(t, e) {
      for (let n = 0; n < 9; n++) this.coefficients[n].lerp(t.coefficients[n], e);
      return this;
    }
    equals(t) {
      for (let e = 0; e < 9; e++) if (!this.coefficients[e].equals(t.coefficients[e])) return !1;
      return !0;
    }
    copy(t) {
      return this.set(t.coefficients);
    }
    clone() {
      return (new this.constructor).copy(this);
    }
    fromArray(t, e = 0) {
      let n = this.coefficients;
      for (let i = 0; i < 9; i++) n[i].fromArray(t, e + i * 3);
      return this;
    }
    toArray(t = [], e = 0) {
      let n = this.coefficients;
      for (let i = 0; i < 9; i++) n[i].toArray(t, e + i * 3);
      return t;
    }
    static getBasisAt(t, e) {
      let n = t.x, i = t.y, s = t.z;
      e[0] = .282095, e[1] = .488603 * i, e[2] = .488603 * s, e[3] = .488603 * n, e[4] = 1.092548 * n * i, 
      e[5] = 1.092548 * i * s, e[6] = .315392 * (3 * s * s - 1), e[7] = 1.092548 * n * s, 
      e[8] = .546274 * (n * n - i * i);
    }
  }, el = class extends Sn {
    constructor(t = new tl, e = 1) {
      super(void 0, e), this.isLightProbe = !0, this.sh = t;
    }
    copy(t) {
      return super.copy(t), this.sh.copy(t.sh), this;
    }
    fromJSON(t) {
      return this.intensity = t.intensity, this.sh.fromArray(t.sh), this;
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return e.object.sh = this.sh.toArray(), e;
    }
  }, nl = class r extends ze {
    constructor(t) {
      super(t), this.textures = {};
    }
    load(t, e, n, i) {
      let s = this, a = new mn(s.manager);
      a.setPath(s.path), a.setRequestHeader(s.requestHeader), a.setWithCredentials(s.withCredentials), 
      a.load(t, function(o) {
        try {
          e(s.parse(JSON.parse(o)));
        } catch (l) {
          i ? i(l) : console.error(l), s.manager.itemError(t);
        }
      }, n, i);
    }
    parse(t) {
      let e = this.textures;
      function n(s) {
        return e[s] === void 0 && console.warn("THREE.MaterialLoader: Undefined texture", s), 
        e[s];
      }
      let i = r.createMaterialFromType(t.type);
      if (t.uuid !== void 0 && (i.uuid = t.uuid), t.name !== void 0 && (i.name = t.name), 
      t.color !== void 0 && i.color !== void 0 && i.color.setHex(t.color), t.roughness !== void 0 && (i.roughness = t.roughness), 
      t.metalness !== void 0 && (i.metalness = t.metalness), t.sheen !== void 0 && (i.sheen = t.sheen), 
      t.sheenColor !== void 0 && (i.sheenColor = (new ct).setHex(t.sheenColor)), t.sheenRoughness !== void 0 && (i.sheenRoughness = t.sheenRoughness), 
      t.emissive !== void 0 && i.emissive !== void 0 && i.emissive.setHex(t.emissive), 
      t.specular !== void 0 && i.specular !== void 0 && i.specular.setHex(t.specular), 
      t.specularIntensity !== void 0 && (i.specularIntensity = t.specularIntensity), t.specularColor !== void 0 && i.specularColor !== void 0 && i.specularColor.setHex(t.specularColor), 
      t.shininess !== void 0 && (i.shininess = t.shininess), t.clearcoat !== void 0 && (i.clearcoat = t.clearcoat), 
      t.clearcoatRoughness !== void 0 && (i.clearcoatRoughness = t.clearcoatRoughness), 
      t.iridescence !== void 0 && (i.iridescence = t.iridescence), t.iridescenceIOR !== void 0 && (i.iridescenceIOR = t.iridescenceIOR), 
      t.iridescenceThicknessRange !== void 0 && (i.iridescenceThicknessRange = t.iridescenceThicknessRange), 
      t.transmission !== void 0 && (i.transmission = t.transmission), t.thickness !== void 0 && (i.thickness = t.thickness), 
      t.attenuationDistance !== void 0 && (i.attenuationDistance = t.attenuationDistance), 
      t.attenuationColor !== void 0 && i.attenuationColor !== void 0 && i.attenuationColor.setHex(t.attenuationColor), 
      t.anisotropy !== void 0 && (i.anisotropy = t.anisotropy), t.anisotropyRotation !== void 0 && (i.anisotropyRotation = t.anisotropyRotation), 
      t.fog !== void 0 && (i.fog = t.fog), t.flatShading !== void 0 && (i.flatShading = t.flatShading), 
      t.blending !== void 0 && (i.blending = t.blending), t.combine !== void 0 && (i.combine = t.combine), 
      t.side !== void 0 && (i.side = t.side), t.shadowSide !== void 0 && (i.shadowSide = t.shadowSide), 
      t.opacity !== void 0 && (i.opacity = t.opacity), t.transparent !== void 0 && (i.transparent = t.transparent), 
      t.alphaTest !== void 0 && (i.alphaTest = t.alphaTest), t.alphaHash !== void 0 && (i.alphaHash = t.alphaHash), 
      t.depthFunc !== void 0 && (i.depthFunc = t.depthFunc), t.depthTest !== void 0 && (i.depthTest = t.depthTest), 
      t.depthWrite !== void 0 && (i.depthWrite = t.depthWrite), t.colorWrite !== void 0 && (i.colorWrite = t.colorWrite), 
      t.blendSrc !== void 0 && (i.blendSrc = t.blendSrc), t.blendDst !== void 0 && (i.blendDst = t.blendDst), 
      t.blendEquation !== void 0 && (i.blendEquation = t.blendEquation), t.blendSrcAlpha !== void 0 && (i.blendSrcAlpha = t.blendSrcAlpha), 
      t.blendDstAlpha !== void 0 && (i.blendDstAlpha = t.blendDstAlpha), t.blendEquationAlpha !== void 0 && (i.blendEquationAlpha = t.blendEquationAlpha), 
      t.blendColor !== void 0 && i.blendColor !== void 0 && i.blendColor.setHex(t.blendColor), 
      t.blendAlpha !== void 0 && (i.blendAlpha = t.blendAlpha), t.stencilWriteMask !== void 0 && (i.stencilWriteMask = t.stencilWriteMask), 
      t.stencilFunc !== void 0 && (i.stencilFunc = t.stencilFunc), t.stencilRef !== void 0 && (i.stencilRef = t.stencilRef), 
      t.stencilFuncMask !== void 0 && (i.stencilFuncMask = t.stencilFuncMask), t.stencilFail !== void 0 && (i.stencilFail = t.stencilFail), 
      t.stencilZFail !== void 0 && (i.stencilZFail = t.stencilZFail), t.stencilZPass !== void 0 && (i.stencilZPass = t.stencilZPass), 
      t.stencilWrite !== void 0 && (i.stencilWrite = t.stencilWrite), t.wireframe !== void 0 && (i.wireframe = t.wireframe), 
      t.wireframeLinewidth !== void 0 && (i.wireframeLinewidth = t.wireframeLinewidth), 
      t.wireframeLinecap !== void 0 && (i.wireframeLinecap = t.wireframeLinecap), t.wireframeLinejoin !== void 0 && (i.wireframeLinejoin = t.wireframeLinejoin), 
      t.rotation !== void 0 && (i.rotation = t.rotation), t.linewidth !== void 0 && (i.linewidth = t.linewidth), 
      t.dashSize !== void 0 && (i.dashSize = t.dashSize), t.gapSize !== void 0 && (i.gapSize = t.gapSize), 
      t.scale !== void 0 && (i.scale = t.scale), t.polygonOffset !== void 0 && (i.polygonOffset = t.polygonOffset), 
      t.polygonOffsetFactor !== void 0 && (i.polygonOffsetFactor = t.polygonOffsetFactor), 
      t.polygonOffsetUnits !== void 0 && (i.polygonOffsetUnits = t.polygonOffsetUnits), 
      t.dithering !== void 0 && (i.dithering = t.dithering), t.alphaToCoverage !== void 0 && (i.alphaToCoverage = t.alphaToCoverage), 
      t.premultipliedAlpha !== void 0 && (i.premultipliedAlpha = t.premultipliedAlpha), 
      t.forceSinglePass !== void 0 && (i.forceSinglePass = t.forceSinglePass), t.visible !== void 0 && (i.visible = t.visible), 
      t.toneMapped !== void 0 && (i.toneMapped = t.toneMapped), t.userData !== void 0 && (i.userData = t.userData), 
      t.vertexColors !== void 0 && (typeof t.vertexColors == "number" ? i.vertexColors = t.vertexColors > 0 : i.vertexColors = t.vertexColors), 
      t.uniforms !== void 0) for (let s in t.uniforms) {
        let a = t.uniforms[s];
        switch (i.uniforms[s] = {}, a.type) {
         case "t":
          i.uniforms[s].value = n(a.value);
          break;

         case "c":
          i.uniforms[s].value = (new ct).setHex(a.value);
          break;

         case "v2":
          i.uniforms[s].value = (new X).fromArray(a.value);
          break;

         case "v3":
          i.uniforms[s].value = (new A).fromArray(a.value);
          break;

         case "v4":
          i.uniforms[s].value = (new ee).fromArray(a.value);
          break;

         case "m3":
          i.uniforms[s].value = (new Gt).fromArray(a.value);
          break;

         case "m4":
          i.uniforms[s].value = (new Lt).fromArray(a.value);
          break;

         default:
          i.uniforms[s].value = a.value;
        }
      }
      if (t.defines !== void 0 && (i.defines = t.defines), t.vertexShader !== void 0 && (i.vertexShader = t.vertexShader), 
      t.fragmentShader !== void 0 && (i.fragmentShader = t.fragmentShader), t.glslVersion !== void 0 && (i.glslVersion = t.glslVersion), 
      t.extensions !== void 0) for (let s in t.extensions) i.extensions[s] = t.extensions[s];
      if (t.lights !== void 0 && (i.lights = t.lights), t.clipping !== void 0 && (i.clipping = t.clipping), 
      t.size !== void 0 && (i.size = t.size), t.sizeAttenuation !== void 0 && (i.sizeAttenuation = t.sizeAttenuation), 
      t.map !== void 0 && (i.map = n(t.map)), t.matcap !== void 0 && (i.matcap = n(t.matcap)), 
      t.alphaMap !== void 0 && (i.alphaMap = n(t.alphaMap)), t.bumpMap !== void 0 && (i.bumpMap = n(t.bumpMap)), 
      t.bumpScale !== void 0 && (i.bumpScale = t.bumpScale), t.normalMap !== void 0 && (i.normalMap = n(t.normalMap)), 
      t.normalMapType !== void 0 && (i.normalMapType = t.normalMapType), t.normalScale !== void 0) {
        let s = t.normalScale;
        Array.isArray(s) === !1 && (s = [ s, s ]), i.normalScale = (new X).fromArray(s);
      }
      return t.displacementMap !== void 0 && (i.displacementMap = n(t.displacementMap)), 
      t.displacementScale !== void 0 && (i.displacementScale = t.displacementScale), t.displacementBias !== void 0 && (i.displacementBias = t.displacementBias), 
      t.roughnessMap !== void 0 && (i.roughnessMap = n(t.roughnessMap)), t.metalnessMap !== void 0 && (i.metalnessMap = n(t.metalnessMap)), 
      t.emissiveMap !== void 0 && (i.emissiveMap = n(t.emissiveMap)), t.emissiveIntensity !== void 0 && (i.emissiveIntensity = t.emissiveIntensity), 
      t.specularMap !== void 0 && (i.specularMap = n(t.specularMap)), t.specularIntensityMap !== void 0 && (i.specularIntensityMap = n(t.specularIntensityMap)), 
      t.specularColorMap !== void 0 && (i.specularColorMap = n(t.specularColorMap)), t.envMap !== void 0 && (i.envMap = n(t.envMap)), 
      t.envMapIntensity !== void 0 && (i.envMapIntensity = t.envMapIntensity), t.reflectivity !== void 0 && (i.reflectivity = t.reflectivity), 
      t.refractionRatio !== void 0 && (i.refractionRatio = t.refractionRatio), t.lightMap !== void 0 && (i.lightMap = n(t.lightMap)), 
      t.lightMapIntensity !== void 0 && (i.lightMapIntensity = t.lightMapIntensity), t.aoMap !== void 0 && (i.aoMap = n(t.aoMap)), 
      t.aoMapIntensity !== void 0 && (i.aoMapIntensity = t.aoMapIntensity), t.gradientMap !== void 0 && (i.gradientMap = n(t.gradientMap)), 
      t.clearcoatMap !== void 0 && (i.clearcoatMap = n(t.clearcoatMap)), t.clearcoatRoughnessMap !== void 0 && (i.clearcoatRoughnessMap = n(t.clearcoatRoughnessMap)), 
      t.clearcoatNormalMap !== void 0 && (i.clearcoatNormalMap = n(t.clearcoatNormalMap)), 
      t.clearcoatNormalScale !== void 0 && (i.clearcoatNormalScale = (new X).fromArray(t.clearcoatNormalScale)), 
      t.iridescenceMap !== void 0 && (i.iridescenceMap = n(t.iridescenceMap)), t.iridescenceThicknessMap !== void 0 && (i.iridescenceThicknessMap = n(t.iridescenceThicknessMap)), 
      t.transmissionMap !== void 0 && (i.transmissionMap = n(t.transmissionMap)), t.thicknessMap !== void 0 && (i.thicknessMap = n(t.thicknessMap)), 
      t.anisotropyMap !== void 0 && (i.anisotropyMap = n(t.anisotropyMap)), t.sheenColorMap !== void 0 && (i.sheenColorMap = n(t.sheenColorMap)), 
      t.sheenRoughnessMap !== void 0 && (i.sheenRoughnessMap = n(t.sheenRoughnessMap)), 
      i;
    }
    setTextures(t) {
      return this.textures = t, this;
    }
    static createMaterialFromType(t) {
      let e = {
        ShadowMaterial: Bo,
        SpriteMaterial: wr,
        RawShaderMaterial: Rs,
        ShaderMaterial: _e,
        PointsMaterial: Rr,
        MeshPhysicalMaterial: zo,
        MeshStandardMaterial: ci,
        MeshPhongMaterial: Vo,
        MeshToonMaterial: ko,
        MeshNormalMaterial: Ho,
        MeshLambertMaterial: Go,
        MeshDepthMaterial: Er,
        MeshDistanceMaterial: Tr,
        MeshBasicMaterial: Ze,
        MeshMatcapMaterial: Wo,
        LineDashedMaterial: Xo,
        LineBasicMaterial: Ie,
        Material: Re
      };
      return new e[t];
    }
  }, Xr = class {
    static decodeText(t) {
      if (typeof TextDecoder < "u") return (new TextDecoder).decode(t);
      let e = "";
      for (let n = 0, i = t.length; n < i; n++) e += String.fromCharCode(t[n]);
      try {
        return decodeURIComponent(escape(e));
      } catch {
        return e;
      }
    }
    static extractUrlBase(t) {
      let e = t.lastIndexOf("/");
      return e === -1 ? "./" : t.slice(0, e + 1);
    }
    static resolveURL(t, e) {
      return typeof t != "string" || t === "" ? "" : (/^https?:\/\//i.test(e) && /^\//.test(t) && (e = e.replace(/(^https?:\/\/[^\/]+).*/i, "$1")), 
      /^(https?:)?\/\//i.test(t) || /^data:.*,.*$/i.test(t) || /^blob:.*$/i.test(t) ? t : e + t);
    }
  }, il = class extends Ot {
    constructor() {
      super(), this.isInstancedBufferGeometry = !0, this.type = "InstancedBufferGeometry", 
      this.instanceCount = 1 / 0;
    }
    copy(t) {
      return super.copy(t), this.instanceCount = t.instanceCount, this;
    }
    toJSON() {
      let t = super.toJSON();
      return t.instanceCount = this.instanceCount, t.isInstancedBufferGeometry = !0, t;
    }
  }, sl = class extends ze {
    constructor(t) {
      super(t);
    }
    load(t, e, n, i) {
      let s = this, a = new mn(s.manager);
      a.setPath(s.path), a.setRequestHeader(s.requestHeader), a.setWithCredentials(s.withCredentials), 
      a.load(t, function(o) {
        try {
          e(s.parse(JSON.parse(o)));
        } catch (l) {
          i ? i(l) : console.error(l), s.manager.itemError(t);
        }
      }, n, i);
    }
    parse(t) {
      let e = {}, n = {};
      function i(f, m) {
        if (e[m] !== void 0) return e[m];
        let g = f.interleavedBuffers[m], p = s(f, g.buffer), v = us(g.type, p), x = new Es(v, g.stride);
        return x.uuid = g.uuid, e[m] = x, x;
      }
      function s(f, m) {
        if (n[m] !== void 0) return n[m];
        let g = f.arrayBuffers[m], p = new Uint32Array(g).buffer;
        return n[m] = p, p;
      }
      let a = t.isInstancedBufferGeometry ? new il : new Ot, o = t.data.index;
      if (o !== void 0) {
        let f = us(o.type, o.array);
        a.setIndex(new Kt(f, 1));
      }
      let l = t.data.attributes;
      for (let f in l) {
        let m = l[f], _;
        if (m.isInterleavedBufferAttribute) {
          let g = i(t.data, m.data);
          _ = new Fi(g, m.itemSize, m.offset, m.normalized);
        } else {
          let g = us(m.type, m.array), p = m.isInstancedBufferAttribute ? oi : Kt;
          _ = new p(g, m.itemSize, m.normalized);
        }
        m.name !== void 0 && (_.name = m.name), m.usage !== void 0 && _.setUsage(m.usage), 
        a.setAttribute(f, _);
      }
      let c = t.data.morphAttributes;
      if (c) for (let f in c) {
        let m = c[f], _ = [];
        for (let g = 0, p = m.length; g < p; g++) {
          let v = m[g], x;
          if (v.isInterleavedBufferAttribute) {
            let M = i(t.data, v.data);
            x = new Fi(M, v.itemSize, v.offset, v.normalized);
          } else {
            let M = us(v.type, v.array);
            x = new Kt(M, v.itemSize, v.normalized);
          }
          v.name !== void 0 && (x.name = v.name), _.push(x);
        }
        a.morphAttributes[f] = _;
      }
      t.data.morphTargetsRelative && (a.morphTargetsRelative = !0);
      let u = t.data.groups || t.data.drawcalls || t.data.offsets;
      if (u !== void 0) for (let f = 0, m = u.length; f !== m; ++f) {
        let _ = u[f];
        a.addGroup(_.start, _.count, _.materialIndex);
      }
      let d = t.data.boundingSphere;
      if (d !== void 0) {
        let f = new A;
        d.center !== void 0 && f.fromArray(d.center), a.boundingSphere = new Ae(f, d.radius);
      }
      return t.name && (a.name = t.name), t.userData && (a.userData = t.userData), a;
    }
  }, Rh = class extends ze {
    constructor(t) {
      super(t);
    }
    load(t, e, n, i) {
      let s = this, a = this.path === "" ? Xr.extractUrlBase(t) : this.path;
      this.resourcePath = this.resourcePath || a;
      let o = new mn(this.manager);
      o.setPath(this.path), o.setRequestHeader(this.requestHeader), o.setWithCredentials(this.withCredentials), 
      o.load(t, function(l) {
        let c = null;
        try {
          c = JSON.parse(l);
        } catch (u) {
          i !== void 0 && i(u), console.error("THREE:ObjectLoader: Can't parse " + t + ".", u.message);
          return;
        }
        let h = c.metadata;
        if (h === void 0 || h.type === void 0 || h.type.toLowerCase() === "geometry") {
          i !== void 0 && i(new Error("THREE.ObjectLoader: Can't load " + t)), console.error("THREE.ObjectLoader: Can't load " + t);
          return;
        }
        s.parse(c, e);
      }, n, i);
    }
    async loadAsync(t, e) {
      let n = this, i = this.path === "" ? Xr.extractUrlBase(t) : this.path;
      this.resourcePath = this.resourcePath || i;
      let s = new mn(this.manager);
      s.setPath(this.path), s.setRequestHeader(this.requestHeader), s.setWithCredentials(this.withCredentials);
      let a = await s.loadAsync(t, e), o = JSON.parse(a), l = o.metadata;
      if (l === void 0 || l.type === void 0 || l.type.toLowerCase() === "geometry") throw new Error("THREE.ObjectLoader: Can't load " + t);
      return await n.parseAsync(o);
    }
    parse(t, e) {
      let n = this.parseAnimations(t.animations), i = this.parseShapes(t.shapes), s = this.parseGeometries(t.geometries, i), a = this.parseImages(t.images, function() {
        e !== void 0 && e(c);
      }), o = this.parseTextures(t.textures, a), l = this.parseMaterials(t.materials, o), c = this.parseObject(t.object, s, l, o, n), h = this.parseSkeletons(t.skeletons, c);
      if (this.bindSkeletons(c, h), e !== void 0) {
        let u = !1;
        for (let d in a) if (a[d].data instanceof HTMLImageElement) {
          u = !0;
          break;
        }
        u === !1 && e(c);
      }
      return c;
    }
    async parseAsync(t) {
      let e = this.parseAnimations(t.animations), n = this.parseShapes(t.shapes), i = this.parseGeometries(t.geometries, n), s = await this.parseImagesAsync(t.images), a = this.parseTextures(t.textures, s), o = this.parseMaterials(t.materials, a), l = this.parseObject(t.object, i, o, a, e), c = this.parseSkeletons(t.skeletons, l);
      return this.bindSkeletons(l, c), l;
    }
    parseShapes(t) {
      let e = {};
      if (t !== void 0) for (let n = 0, i = t.length; n < i; n++) {
        let s = (new Bn).fromJSON(t[n]);
        e[s.uuid] = s;
      }
      return e;
    }
    parseSkeletons(t, e) {
      let n = {}, i = {};
      if (e.traverse(function(s) {
        s.isBone && (i[s.uuid] = s);
      }), t !== void 0) for (let s = 0, a = t.length; s < a; s++) {
        let o = (new fo).fromJSON(t[s], i);
        n[o.uuid] = o;
      }
      return n;
    }
    parseGeometries(t, e) {
      let n = {};
      if (t !== void 0) {
        let i = new sl;
        for (let s = 0, a = t.length; s < a; s++) {
          let o, l = t[s];
          switch (l.type) {
           case "BufferGeometry":
           case "InstancedBufferGeometry":
            o = i.parse(l);
            break;

           default:
            l.type in Gd ? o = Gd[l.type].fromJSON(l, e) : console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`);
          }
          o.uuid = l.uuid, l.name !== void 0 && (o.name = l.name), l.userData !== void 0 && (o.userData = l.userData), 
          n[l.uuid] = o;
        }
      }
      return n;
    }
    parseMaterials(t, e) {
      let n = {}, i = {};
      if (t !== void 0) {
        let s = new nl;
        s.setTextures(e);
        for (let a = 0, o = t.length; a < o; a++) {
          let l = t[a];
          n[l.uuid] === void 0 && (n[l.uuid] = s.parse(l)), i[l.uuid] = n[l.uuid];
        }
      }
      return i;
    }
    parseAnimations(t) {
      let e = {};
      if (t !== void 0) for (let n = 0; n < t.length; n++) {
        let i = t[n], s = Hi.parse(i);
        e[s.uuid] = s;
      }
      return e;
    }
    parseImages(t, e) {
      let n = this, i = {}, s;
      function a(l) {
        return n.manager.itemStart(l), s.load(l, function() {
          n.manager.itemEnd(l);
        }, void 0, function() {
          n.manager.itemError(l), n.manager.itemEnd(l);
        });
      }
      function o(l) {
        if (typeof l == "string") {
          let c = l, h = /^(\/\/)|([a-z]+:(\/\/)?)/i.test(c) ? c : n.resourcePath + c;
          return a(h);
        } else return l.data ? {
          data: us(l.type, l.data),
          width: l.width,
          height: l.height
        } : null;
      }
      if (t !== void 0 && t.length > 0) {
        let l = new Hr(e);
        s = new Gi(l), s.setCrossOrigin(this.crossOrigin);
        for (let c = 0, h = t.length; c < h; c++) {
          let u = t[c], d = u.url;
          if (Array.isArray(d)) {
            let f = [];
            for (let m = 0, _ = d.length; m < _; m++) {
              let g = d[m], p = o(g);
              p !== null && (p instanceof HTMLImageElement ? f.push(p) : f.push(new On(p.data, p.width, p.height)));
            }
            i[u.uuid] = new In(f);
          } else {
            let f = o(u.url);
            i[u.uuid] = new In(f);
          }
        }
      }
      return i;
    }
    async parseImagesAsync(t) {
      let e = this, n = {}, i;
      async function s(a) {
        if (typeof a == "string") {
          let o = a, l = /^(\/\/)|([a-z]+:(\/\/)?)/i.test(o) ? o : e.resourcePath + o;
          return await i.loadAsync(l);
        } else return a.data ? {
          data: us(a.type, a.data),
          width: a.width,
          height: a.height
        } : null;
      }
      if (t !== void 0 && t.length > 0) {
        i = new Gi(this.manager), i.setCrossOrigin(this.crossOrigin);
        for (let a = 0, o = t.length; a < o; a++) {
          let l = t[a], c = l.url;
          if (Array.isArray(c)) {
            let h = [];
            for (let u = 0, d = c.length; u < d; u++) {
              let f = c[u], m = await s(f);
              m !== null && (m instanceof HTMLImageElement ? h.push(m) : h.push(new On(m.data, m.width, m.height)));
            }
            n[l.uuid] = new In(h);
          } else {
            let h = await s(l.url);
            n[l.uuid] = new In(h);
          }
        }
      }
      return n;
    }
    parseTextures(t, e) {
      function n(s, a) {
        return typeof s == "number" ? s : (console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.", s), 
        a[s]);
      }
      let i = {};
      if (t !== void 0) for (let s = 0, a = t.length; s < a; s++) {
        let o = t[s];
        o.image === void 0 && console.warn('THREE.ObjectLoader: No "image" specified for', o.uuid), 
        e[o.image] === void 0 && console.warn("THREE.ObjectLoader: Undefined image", o.image);
        let l = e[o.image], c = l.data, h;
        Array.isArray(c) ? (h = new Di, c.length === 6 && (h.needsUpdate = !0)) : (c && c.data ? h = new On : h = new ye, 
        c && (h.needsUpdate = !0)), h.source = l, h.uuid = o.uuid, o.name !== void 0 && (h.name = o.name), 
        o.mapping !== void 0 && (h.mapping = n(o.mapping, oy)), o.channel !== void 0 && (h.channel = o.channel), 
        o.offset !== void 0 && h.offset.fromArray(o.offset), o.repeat !== void 0 && h.repeat.fromArray(o.repeat), 
        o.center !== void 0 && h.center.fromArray(o.center), o.rotation !== void 0 && (h.rotation = o.rotation), 
        o.wrap !== void 0 && (h.wrapS = n(o.wrap[0], Yd), h.wrapT = n(o.wrap[1], Yd)), o.format !== void 0 && (h.format = o.format), 
        o.internalFormat !== void 0 && (h.internalFormat = o.internalFormat), o.type !== void 0 && (h.type = o.type), 
        o.colorSpace !== void 0 && (h.colorSpace = o.colorSpace), o.encoding !== void 0 && (h.encoding = o.encoding), 
        o.minFilter !== void 0 && (h.minFilter = n(o.minFilter, Zd)), o.magFilter !== void 0 && (h.magFilter = n(o.magFilter, Zd)), 
        o.anisotropy !== void 0 && (h.anisotropy = o.anisotropy), o.flipY !== void 0 && (h.flipY = o.flipY), 
        o.generateMipmaps !== void 0 && (h.generateMipmaps = o.generateMipmaps), o.premultiplyAlpha !== void 0 && (h.premultiplyAlpha = o.premultiplyAlpha), 
        o.unpackAlignment !== void 0 && (h.unpackAlignment = o.unpackAlignment), o.compareFunction !== void 0 && (h.compareFunction = o.compareFunction), 
        o.userData !== void 0 && (h.userData = o.userData), i[o.uuid] = h;
      }
      return i;
    }
    parseObject(t, e, n, i, s) {
      let a;
      function o(d) {
        return e[d] === void 0 && console.warn("THREE.ObjectLoader: Undefined geometry", d), 
        e[d];
      }
      function l(d) {
        if (d !== void 0) {
          if (Array.isArray(d)) {
            let f = [];
            for (let m = 0, _ = d.length; m < _; m++) {
              let g = d[m];
              n[g] === void 0 && console.warn("THREE.ObjectLoader: Undefined material", g), f.push(n[g]);
            }
            return f;
          }
          return n[d] === void 0 && console.warn("THREE.ObjectLoader: Undefined material", d), 
          n[d];
        }
      }
      function c(d) {
        return i[d] === void 0 && console.warn("THREE.ObjectLoader: Undefined texture", d), 
        i[d];
      }
      let h, u;
      switch (t.type) {
       case "Scene":
        a = new bs, t.background !== void 0 && (Number.isInteger(t.background) ? a.background = new ct(t.background) : a.background = c(t.background)), 
        t.environment !== void 0 && (a.environment = c(t.environment)), t.fog !== void 0 && (t.fog.type === "Fog" ? a.fog = new lo(t.fog.color, t.fog.near, t.fog.far) : t.fog.type === "FogExp2" && (a.fog = new oo(t.fog.color, t.fog.density)), 
        t.fog.name !== "" && (a.fog.name = t.fog.name)), t.backgroundBlurriness !== void 0 && (a.backgroundBlurriness = t.backgroundBlurriness), 
        t.backgroundIntensity !== void 0 && (a.backgroundIntensity = t.backgroundIntensity);
        break;

       case "PerspectiveCamera":
        a = new ve(t.fov, t.aspect, t.near, t.far), t.focus !== void 0 && (a.focus = t.focus), 
        t.zoom !== void 0 && (a.zoom = t.zoom), t.filmGauge !== void 0 && (a.filmGauge = t.filmGauge), 
        t.filmOffset !== void 0 && (a.filmOffset = t.filmOffset), t.view !== void 0 && (a.view = Object.assign({}, t.view));
        break;

       case "OrthographicCamera":
        a = new aQz(t.left, t.right, t.top, t.bottom, t.near, t.far), t.zoom !== void 0 && (a.zoom = t.zoom), 
        t.view !== void 0 && (a.view = Object.assign({}, t.view));
        break;

       case "AmbientLight":
        a = new Qo(t.color, t.intensity);
        break;

       case "DirectionalLight":
        a = new Ko(t.color, t.intensity);
        break;

       case "PointLight":
        a = new Cs(t.color, t.intensity, t.distance, t.decay);
        break;

       case "RectAreaLight":
        a = new jo(t.color, t.intensity, t.width, t.height);
        break;

       case "SpotLight":
        a = new $o(t.color, t.intensity, t.distance, t.angle, t.penumbra, t.decay);
        break;

       case "HemisphereLight":
        a = new Jo(t.color, t.groundColor, t.intensity);
        break;

       case "LightProbe":
        a = (new el).fromJSON(t);
        break;

       case "SkinnedMesh":
        h = o(t.geometry), u = l(t.material), a = new uo(h, u), t.bindMode !== void 0 && (a.bindMode = t.bindMode), 
        t.bindMatrix !== void 0 && a.bindMatrix.fromArray(t.bindMatrix), t.skeleton !== void 0 && (a.skeleton = t.skeleton);
        break;

       case "Mesh":
        h = o(t.geometry), u = l(t.material), a = new Zt(h, u);
        break;

       case "InstancedMesh":
        h = o(t.geometry), u = l(t.material);
        let d = t.count, f = t.instanceMatrix, m = t.instanceColor;
        a = new po(h, u, d), a.instanceMatrix = new oi(new Float32Array(f.array), 16), m !== void 0 && (a.instanceColor = new oi(new Float32Array(m.array), m.itemSize));
        break;

       case "BatchedMesh":
        h = o(t.geometry), u = l(t.material), a = new mo(t.maxGeometryCount, t.maxVertexCount, t.maxIndexCount, u), 
        a.geometry = h, a.perObjectFrustumCulled = t.perObjectFrustumCulled, a.sortObjects = t.sortObjects, 
        a._drawRanges = t.drawRanges, a._reservedRanges = t.reservedRanges, a._visibility = t.visibility, 
        a._active = t.active, a._bounds = t.bounds.map(_ => {
          let g = new Pe;
          g.min.fromArray(_.boxMin), g.max.fromArray(_.boxMax);
          let p = new Ae;
          return p.radius = _.sphereRadius, p.center.fromArray(_.sphereCenter), {
            boxInitialized: _.boxInitialized,
            box: g,
            sphereInitialized: _.sphereInitialized,
            sphere: p
          };
        }), a._maxGeometryCount = t.maxGeometryCount, a._maxVertexCount = t.maxVertexCount, 
        a._maxIndexCount = t.maxIndexCount, a._geometryInitialized = t.geometryInitialized, 
        a._geometryCount = t.geometryCount, a._matricesTexture = c(t.matricesTexture.uuid);
        break;

       case "LOD":
        a = new ho;
        break;

       case "Line":
        a = new Mn(o(t.geometry), l(t.material));
        break;

       case "LineLoop":
        a = new go(o(t.geometry), l(t.material));
        break;

       case "LineSegments":
        a = new on(o(t.geometry), l(t.material));
        break;

       case "PointCloud":
       case "Points":
        a = new _o(o(t.geometry), l(t.material));
        break;

       case "Sprite":
        a = new co(l(t.material));
        break;

       case "Group":
        a = new jn;
        break;

       case "Bone":
        a = new Ar;
        break;

       default:
        a = new Qt;
      }
      if (a.uuid = t.uuid, t.name !== void 0 && (a.name = t.name), t.matrix !== void 0 ? (a.matrix.fromArray(t.matrix), 
      t.matrixAutoUpdate !== void 0 && (a.matrixAutoUpdate = t.matrixAutoUpdate), a.matrixAutoUpdate && a.matrix.decompose(a.position, a.quaternion, a.scale)) : (t.position !== void 0 && a.position.fromArray(t.position), 
      t.rotation !== void 0 && a.rotation.fromArray(t.rotation), t.quaternion !== void 0 && a.quaternion.fromArray(t.quaternion), 
      t.scale !== void 0 && a.scale.fromArray(t.scale)), t.up !== void 0 && a.up.fromArray(t.up), 
      t.castShadow !== void 0 && (a.castShadow = t.castShadow), t.receiveShadow !== void 0 && (a.receiveShadow = t.receiveShadow), 
      t.shadow && (t.shadow.bias !== void 0 && (a.shadow.bias = t.shadow.bias), t.shadow.normalBias !== void 0 && (a.shadow.normalBias = t.shadow.normalBias), 
      t.shadow.radius !== void 0 && (a.shadow.radius = t.shadow.radius), t.shadow.mapSize !== void 0 && a.shadow.mapSize.fromArray(t.shadow.mapSize), 
      t.shadow.camera !== void 0 && (a.shadow.camera = this.parseObject(t.shadow.camera))), 
      t.visible !== void 0 && (a.visible = t.visible), t.frustumCulled !== void 0 && (a.frustumCulled = t.frustumCulled), 
      t.renderOrder !== void 0 && (a.renderOrder = t.renderOrder), t.userData !== void 0 && (a.userData = t.userData), 
      t.layers !== void 0 && (a.layers.mask = t.layers), t.children !== void 0) {
        let d = t.children;
        for (let f = 0; f < d.length; f++) a.add(this.parseObject(d[f], e, n, i, s));
      }
      if (t.animations !== void 0) {
        let d = t.animations;
        for (let f = 0; f < d.length; f++) {
          let m = d[f];
          a.animations.push(s[m]);
        }
      }
      if (t.type === "LOD") {
        t.autoUpdate !== void 0 && (a.autoUpdate = t.autoUpdate);
        let d = t.levels;
        for (let f = 0; f < d.length; f++) {
          let m = d[f], _ = a.getObjectByProperty("uuid", m.object);
          _ !== void 0 && a.addLevel(_, m.distance, m.hysteresis);
        }
      }
      return a;
    }
    bindSkeletons(t, e) {
      Object.keys(e).length !== 0 && t.traverse(function(n) {
        if (n.isSkinnedMesh === !0 && n.skeleton !== void 0) {
          let i = e[n.skeleton];
          i === void 0 ? console.warn("THREE.ObjectLoader: No skeleton found with UUID:", n.skeleton) : n.bind(i, n.bindMatrix);
        }
      });
    }
  }, oy = {
    UVMapping: pl,
    CubeReflectionMapping: Vn,
    CubeRefractionMapping: ii,
    EquirectangularReflectionMapping: sr,
    EquirectangularRefractionMapping: rr,
    CubeUVReflectionMapping: Ls
  }, Yd = {
    RepeatWrapping: ar,
    ClampToEdgeWrapping: Oe,
    MirroredRepeatWrapping: or
  }, Zd = {
    NearestFilter: me,
    NearestMipmapNearestFilter: Qa,
    NearestMipmapLinearFilter: $s,
    LinearFilter: ae,
    LinearMipmapNearestFilter: cu,
    LinearMipmapLinearFilter: si
  }, Ch = class extends ze {
    constructor(t) {
      super(t), this.isImageBitmapLoader = !0, typeof createImageBitmap > "u" && console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."), 
      typeof fetch > "u" && console.warn("THREE.ImageBitmapLoader: fetch() not supported."), 
      this.options = {
        premultiplyAlpha: "none"
      };
    }
    setOptions(t) {
      return this.options = t, this;
    }
    load(t, e, n, i) {
      t === void 0 && (t = ""), this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
      let s = this, a = Dn.get(t);
      if (a !== void 0) {
        if (s.manager.itemStart(t), a.then) {
          a.then(c => {
            e && e(c), s.manager.itemEnd(t);
          }).catch(c => {
            i && i(c);
          });
          return;
        }
        return setTimeout(function() {
          e && e(a), s.manager.itemEnd(t);
        }, 0), a;
      }
      let o = {};
      o.credentials = this.crossOrigin === "anonymous" ? "same-origin" : "include", o.headers = this.requestHeader;
      let l = fetch(t, o).then(function(c) {
        return c.blob();
      }).then(function(c) {
        return createImageBitmap(c, Object.assign(s.options, {
          colorSpaceConversion: "none"
        }));
      }).then(function(c) {
        return Dn.add(t, c), e && e(c), s.manager.itemEnd(t), c;
      }).catch(function(c) {
        i && i(c), Dn.remove(t), s.manager.itemError(t), s.manager.itemEnd(t);
      });
      Dn.add(t, l), s.manager.itemStart(t);
    }
  }, Oa, qr = class {
    static getContext() {
      return Oa === void 0 && (Oa = new (window.AudioContext || window.webkitAudioContext)), 
      Oa;
    }
    static setContext(t) {
      Oa = t;
    }
  }, Ph = class extends ze {
    constructor(t) {
      super(t);
    }
    load(t, e, n, i) {
      let s = this, a = new mn(this.manager);
      a.setResponseType("arraybuffer"), a.setPath(this.path), a.setRequestHeader(this.requestHeader), 
      a.setWithCredentials(this.withCredentials), a.load(t, function(l) {
        try {
          let c = l.slice(0);
          qr.getContext().decodeAudioData(c, function(u) {
            e(u);
          }).catch(o);
        } catch (c) {
          o(c);
        }
      }, n, i);
      function o(l) {
        i ? i(l) : console.error(l), s.manager.itemError(t);
      }
    }
  }, Jd = new Lt, $d = new Lt, yi = new Lt, Lh = class {
    constructor() {
      this.type = "StereoCamera", this.aspect = 1, this.eyeSep = .064, this.cameraL = new ve, 
      this.cameraL.layers.enable(1), this.cameraL.matrixAutoUpdate = !1, this.cameraR = new ve, 
      this.cameraR.layers.enable(2), this.cameraR.matrixAutoUpdate = !1, this._cache = {
        focus: null,
        fov: null,
        aspect: null,
        near: null,
        far: null,
        zoom: null,
        eyeSep: null
      };
    }
    update(t) {
      let e = this._cache;
      if (e.focus !== t.focus || e.fov !== t.fov || e.aspect !== t.aspect * this.aspect || e.near !== t.near || e.far !== t.far || e.zoom !== t.zoom || e.eyeSep !== this.eyeSep) {
        e.focus = t.focus, e.fov = t.fov, e.aspect = t.aspect * this.aspect, e.near = t.near, 
        e.far = t.far, e.zoom = t.zoom, e.eyeSep = this.eyeSep, yi.copy(t.projectionMatrix);
        let i = e.eyeSep / 2, s = i * e.near / e.focus, a = e.near * Math.tan(Ii * e.fov * .5) / e.zoom, o, l;
        $d.elements[12] = -i, Jd.elements[12] = i, o = -a * e.aspect + s, l = a * e.aspect + s, 
        yi.elements[0] = 2 * e.near / (l - o), yi.elements[8] = (l + o) / (l - o), this.cameraL.projectionMatrix.copy(yi), 
        o = -a * e.aspect - s, l = a * e.aspect - s, yi.elements[0] = 2 * e.near / (l - o), 
        yi.elements[8] = (l + o) / (l - o), this.cameraR.projectionMatrix.copy(yi);
      }
      this.cameraL.matrixWorld.copy(t.matrixWorld).multiply($d), this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(Jd);
    }
  }, Ps = class {
    constructor(t = !0) {
      this.autoStart = t, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, 
      this.running = !1;
    }
    start() {
      this.startTime = Kd(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = !0;
    }
    stop() {
      this.getElapsedTime(), this.running = !1, this.autoStart = !1;
    }
    getElapsedTime() {
      return this.getDelta(), this.elapsedTime;
    }
    getDelta() {
      let t = 0;
      if (this.autoStart && !this.running) return this.start(), 0;
      if (this.running) {
        let e = Kd();
        t = (e - this.oldTime) / 1e3, this.oldTime = e, this.elapsedTime += t;
      }
      return t;
    }
  };
  function Kd() {
    return (typeof performance > "u" ? Date : performance).now();
  }
  var Mi = new A, Qd = new Be, ly = new A, Si = new A, Ih = class extends Qt {
    constructor() {
      super(), this.type = "AudioListener", this.context = qr.getContext(), this.gain = this.context.createGain(), 
      this.gain.connect(this.context.destination), this.filter = null, this.timeDelta = 0, 
      this._clock = new Ps;
    }
    getInput() {
      return this.gain;
    }
    removeFilter() {
      return this.filter !== null && (this.gain.disconnect(this.filter), this.filter.disconnect(this.context.destination), 
      this.gain.connect(this.context.destination), this.filter = null), this;
    }
    getFilter() {
      return this.filter;
    }
    setFilter(t) {
      return this.filter !== null ? (this.gain.disconnect(this.filter), this.filter.disconnect(this.context.destination)) : this.gain.disconnect(this.context.destination), 
      this.filter = t, this.gain.connect(this.filter), this.filter.connect(this.context.destination), 
      this;
    }
    getMasterVolume() {
      return this.gain.gain.value;
    }
    setMasterVolume(t) {
      return this.gain.gain.setTargetAtTime(t, this.context.currentTime, .01), this;
    }
    updateMatrixWorld(t) {
      super.updateMatrixWorld(t);
      let e = this.context.listener, n = this.up;
      if (this.timeDelta = this._clock.getDelta(), this.matrixWorld.decompose(Mi, Qd, ly), 
      Si.set(0, 0, -1).applyQuaternion(Qd), e.positionX) {
        let i = this.context.currentTime + this.timeDelta;
        e.positionX.linearRampToValueAtTime(Mi.x, i), e.positionY.linearRampToValueAtTime(Mi.y, i), 
        e.positionZ.linearRampToValueAtTime(Mi.z, i), e.forwardX.linearRampToValueAtTime(Si.x, i), 
        e.forwardY.linearRampToValueAtTime(Si.y, i), e.forwardZ.linearRampToValueAtTime(Si.z, i), 
        e.upX.linearRampToValueAtTime(n.x, i), e.upY.linearRampToValueAtTime(n.y, i), e.upZ.linearRampToValueAtTime(n.z, i);
      } else e.setPosition(Mi.x, Mi.y, Mi.z), e.setOrientation(Si.x, Si.y, Si.z, n.x, n.y, n.z);
    }
  }, rl = class extends Qt {
    constructor(t) {
      super(), this.type = "Audio", this.listener = t, this.context = t.context, this.gain = this.context.createGain(), 
      this.gain.connect(t.getInput()), this.autoplay = !1, this.buffer = null, this.detune = 0, 
      this.loop = !1, this.loopStart = 0, this.loopEnd = 0, this.offset = 0, this.duration = void 0, 
      this.playbackRate = 1, this.isPlaying = !1, this.hasPlaybackControl = !0, this.source = null, 
      this.sourceType = "empty", this._startedAt = 0, this._progress = 0, this._connected = !1, 
      this.filters = [];
    }
    getOutput() {
      return this.gain;
    }
    setNodeSource(t) {
      return this.hasPlaybackControl = !1, this.sourceType = "audioNode", this.source = t, 
      this.connect(), this;
    }
    setMediaElementSource(t) {
      return this.hasPlaybackControl = !1, this.sourceType = "mediaNode", this.source = this.context.createMediaElementSource(t), 
      this.connect(), this;
    }
    setMediaStreamSource(t) {
      return this.hasPlaybackControl = !1, this.sourceType = "mediaStreamNode", this.source = this.context.createMediaStreamSource(t), 
      this.connect(), this;
    }
    setBuffer(t) {
      return this.buffer = t, this.sourceType = "buffer", this.autoplay && this.play(), 
      this;
    }
    play(t = 0) {
      if (this.isPlaying === !0) {
        console.warn("THREE.Audio: Audio is already playing.");
        return;
      }
      if (this.hasPlaybackControl === !1) {
        console.warn("THREE.Audio: this Audio has no playback control.");
        return;
      }
      this._startedAt = this.context.currentTime + t;
      let e = this.context.createBufferSource();
      return e.buffer = this.buffer, e.loop = this.loop, e.loopStart = this.loopStart, 
      e.loopEnd = this.loopEnd, e.onended = this.onEnded.bind(this), e.start(this._startedAt, this._progress + this.offset, this.duration), 
      this.isPlaying = !0, this.source = e, this.setDetune(this.detune), this.setPlaybackRate(this.playbackRate), 
      this.connect();
    }
    pause() {
      if (this.hasPlaybackControl === !1) {
        console.warn("THREE.Audio: this Audio has no playback control.");
        return;
      }
      return this.isPlaying === !0 && (this._progress += Math.max(this.context.currentTime - this._startedAt, 0) * this.playbackRate, 
      this.loop === !0 && (this._progress = this._progress % (this.duration || this.buffer.duration)), 
      this.source.stop(), this.source.onended = null, this.isPlaying = !1), this;
    }
    stop() {
      if (this.hasPlaybackControl === !1) {
        console.warn("THREE.Audio: this Audio has no playback control.");
        return;
      }
      return this._progress = 0, this.source !== null && (this.source.stop(), this.source.onended = null), 
      this.isPlaying = !1, this;
    }
    connect() {
      if (this.filters.length > 0) {
        this.source.connect(this.filters[0]);
        for (let t = 1, e = this.filters.length; t < e; t++) this.filters[t - 1].connect(this.filters[t]);
        this.filters[this.filters.length - 1].connect(this.getOutput());
      } else this.source.connect(this.getOutput());
      return this._connected = !0, this;
    }
    disconnect() {
      if (this._connected !== !1) {
        if (this.filters.length > 0) {
          this.source.disconnect(this.filters[0]);
          for (let t = 1, e = this.filters.length; t < e; t++) this.filters[t - 1].disconnect(this.filters[t]);
          this.filters[this.filters.length - 1].disconnect(this.getOutput());
        } else this.source.disconnect(this.getOutput());
        return this._connected = !1, this;
      }
    }
    getFilters() {
      return this.filters;
    }
    setFilters(t) {
      return t || (t = []), this._connected === !0 ? (this.disconnect(), this.filters = t.slice(), 
      this.connect()) : this.filters = t.slice(), this;
    }
    setDetune(t) {
      if (this.detune = t, this.source.detune !== void 0) return this.isPlaying === !0 && this.source.detune.setTargetAtTime(this.detune, this.context.currentTime, .01), 
      this;
    }
    getDetune() {
      return this.detune;
    }
    getFilter() {
      return this.getFilters()[0];
    }
    setFilter(t) {
      return this.setFilters(t ? [ t ] : []);
    }
    setPlaybackRate(t) {
      if (this.hasPlaybackControl === !1) {
        console.warn("THREE.Audio: this Audio has no playback control.");
        return;
      }
      return this.playbackRate = t, this.isPlaying === !0 && this.source.playbackRate.setTargetAtTime(this.playbackRate, this.context.currentTime, .01), 
      this;
    }
    getPlaybackRate() {
      return this.playbackRate;
    }
    onEnded() {
      this.isPlaying = !1;
    }
    getLoop() {
      return this.hasPlaybackControl === !1 ? (console.warn("THREE.Audio: this Audio has no playback control."), 
      !1) : this.loop;
    }
    setLoop(t) {
      if (this.hasPlaybackControl === !1) {
        console.warn("THREE.Audio: this Audio has no playback control.");
        return;
      }
      return this.loop = t, this.isPlaying === !0 && (this.source.loop = this.loop), this;
    }
    setLoopStart(t) {
      return this.loopStart = t, this;
    }
    setLoopEnd(t) {
      return this.loopEnd = t, this;
    }
    getVolume() {
      return this.gain.gain.value;
    }
    setVolume(t) {
      return this.gain.gain.setTargetAtTime(t, this.context.currentTime, .01), this;
    }
  }, bi = new A, jd = new Be, cy = new A, Ei = new A, Uh = class extends rl {
    constructor(t) {
      super(t), this.panner = this.context.createPanner(), this.panner.panningModel = "HRTF", 
      this.panner.connect(this.gain);
    }
    connect() {
      super.connect(), this.panner.connect(this.gain);
    }
    disconnect() {
      super.disconnect(), this.panner.disconnect(this.gain);
    }
    getOutput() {
      return this.panner;
    }
    getRefDistance() {
      return this.panner.refDistance;
    }
    setRefDistance(t) {
      return this.panner.refDistance = t, this;
    }
    getRolloffFactor() {
      return this.panner.rolloffFactor;
    }
    setRolloffFactor(t) {
      return this.panner.rolloffFactor = t, this;
    }
    getDistanceModel() {
      return this.panner.distanceModel;
    }
    setDistanceModel(t) {
      return this.panner.distanceModel = t, this;
    }
    getMaxDistance() {
      return this.panner.maxDistance;
    }
    setMaxDistance(t) {
      return this.panner.maxDistance = t, this;
    }
    setDirectionalCone(t, e, n) {
      return this.panner.coneInnerAngle = t, this.panner.coneOuterAngle = e, this.panner.coneOuterGain = n, 
      this;
    }
    updateMatrixWorld(t) {
      if (super.updateMatrixWorld(t), this.hasPlaybackControl === !0 && this.isPlaying === !1) return;
      this.matrixWorld.decompose(bi, jd, cy), Ei.set(0, 0, 1).applyQuaternion(jd);
      let e = this.panner;
      if (e.positionX) {
        let n = this.context.currentTime + this.listener.timeDelta;
        e.positionX.linearRampToValueAtTime(bi.x, n), e.positionY.linearRampToValueAtTime(bi.y, n), 
        e.positionZ.linearRampToValueAtTime(bi.z, n), e.orientationX.linearRampToValueAtTime(Ei.x, n), 
        e.orientationY.linearRampToValueAtTime(Ei.y, n), e.orientationZ.linearRampToValueAtTime(Ei.z, n);
      } else e.setPosition(bi.x, bi.y, bi.z), e.setOrientation(Ei.x, Ei.y, Ei.z);
    }
  }, Dh = class {
    constructor(t, e = 2048) {
      this.analyser = t.context.createAnalyser(), this.analyser.fftSize = e, this.data = new Uint8Array(this.analyser.frequencyBinCount), 
      t.getOutput().connect(this.analyser);
    }
    getFrequencyData() {
      return this.analyser.getByteFrequencyData(this.data), this.data;
    }
    getAverageFrequency() {
      let t = 0, e = this.getFrequencyData();
      for (let n = 0; n < e.length; n++) t += e[n];
      return t / e.length;
    }
  }, al = class {
    constructor(t, e, n) {
      this.binding = t, this.valueSize = n;
      let i, s, a;
      switch (e) {
       case "quaternion":
        i = this._slerp, s = this._slerpAdditive, a = this._setAdditiveIdentityQuaternion, 
        this.buffer = new Float64Array(n * 6), this._workIndex = 5;
        break;

       case "string":
       case "bool":
        i = this._select, s = this._select, a = this._setAdditiveIdentityOther, this.buffer = new Array(n * 5);
        break;

       default:
        i = this._lerp, s = this._lerpAdditive, a = this._setAdditiveIdentityNumeric, this.buffer = new Float64Array(n * 5);
      }
      this._mixBufferRegion = i, this._mixBufferRegionAdditive = s, this._setIdentity = a, 
      this._origIndex = 3, this._addIndex = 4, this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, 
      this.useCount = 0, this.referenceCount = 0;
    }
    accumulate(t, e) {
      let n = this.buffer, i = this.valueSize, s = t * i + i, a = this.cumulativeWeight;
      if (a === 0) {
        for (let o = 0; o !== i; ++o) n[s + o] = n[o];
        a = e;
      } else {
        a += e;
        let o = e / a;
        this._mixBufferRegion(n, s, 0, o, i);
      }
      this.cumulativeWeight = a;
    }
    accumulateAdditive(t) {
      let e = this.buffer, n = this.valueSize, i = n * this._addIndex;
      this.cumulativeWeightAdditive === 0 && this._setIdentity(), this._mixBufferRegionAdditive(e, i, 0, t, n), 
      this.cumulativeWeightAdditive += t;
    }
    apply(t) {
      let e = this.valueSize, n = this.buffer, i = t * e + e, s = this.cumulativeWeight, a = this.cumulativeWeightAdditive, o = this.binding;
      if (this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, s < 1) {
        let l = e * this._origIndex;
        this._mixBufferRegion(n, i, l, 1 - s, e);
      }
      a > 0 && this._mixBufferRegionAdditive(n, i, this._addIndex * e, 1, e);
      for (let l = e, c = e + e; l !== c; ++l) if (n[l] !== n[l + e]) {
        o.setValue(n, i);
        break;
      }
    }
    saveOriginalState() {
      let t = this.binding, e = this.buffer, n = this.valueSize, i = n * this._origIndex;
      t.getValue(e, i);
      for (let s = n, a = i; s !== a; ++s) e[s] = e[i + s % n];
      this._setIdentity(), this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0;
    }
    restoreOriginalState() {
      let t = this.valueSize * 3;
      this.binding.setValue(this.buffer, t);
    }
    _setAdditiveIdentityNumeric() {
      let t = this._addIndex * this.valueSize, e = t + this.valueSize;
      for (let n = t; n < e; n++) this.buffer[n] = 0;
    }
    _setAdditiveIdentityQuaternion() {
      this._setAdditiveIdentityNumeric(), this.buffer[this._addIndex * this.valueSize + 3] = 1;
    }
    _setAdditiveIdentityOther() {
      let t = this._origIndex * this.valueSize, e = this._addIndex * this.valueSize;
      for (let n = 0; n < this.valueSize; n++) this.buffer[e + n] = this.buffer[t + n];
    }
    _select(t, e, n, i, s) {
      if (i >= .5) for (let a = 0; a !== s; ++a) t[e + a] = t[n + a];
    }
    _slerp(t, e, n, i) {
      Be.slerpFlat(t, e, t, e, t, n, i);
    }
    _slerpAdditive(t, e, n, i, s) {
      let a = this._workIndex * s;
      Be.multiplyQuaternionsFlat(t, a, t, e, t, n), Be.slerpFlat(t, e, t, e, t, a, i);
    }
    _lerp(t, e, n, i, s) {
      let a = 1 - i;
      for (let o = 0; o !== s; ++o) {
        let l = e + o;
        t[l] = t[l] * a + t[n + o] * i;
      }
    }
    _lerpAdditive(t, e, n, i, s) {
      for (let a = 0; a !== s; ++a) {
        let o = e + a;
        t[o] = t[o] + t[n + a] * i;
      }
    }
  }, Eu = "\\[\\]\\.:\\/", hy = new RegExp("[" + Eu + "]", "g"), Tu = "[^" + Eu + "]", uy = "[^" + Eu.replace("\\.", "") + "]", dy = /((?:WC+[\/:])*)/.source.replace("WC", Tu), fy = /(WCOD+)?/.source.replace("WCOD", uy), py = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", Tu), my = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", Tu), gy = new RegExp("^" + dy + fy + py + my + "$"), _y = [ "material", "materials", "bones", "map" ], Nh = class {
    constructor(t, e, n) {
      let i = n || te.parseTrackName(e);
      this._targetGroup = t, this._bindings = t.subscribe_(e, i);
    }
    getValue(t, e) {
      this.bind();
      let n = this._targetGroup.nCachedObjects_, i = this._bindings[n];
      i !== void 0 && i.getValue(t, e);
    }
    setValue(t, e) {
      let n = this._bindings;
      for (let i = this._targetGroup.nCachedObjects_, s = n.length; i !== s; ++i) n[i].setValue(t, e);
    }
    bind() {
      let t = this._bindings;
      for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].bind();
    }
    unbind() {
      let t = this._bindings;
      for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].unbind();
    }
  }, te = class r {
    constructor(t, e, n) {
      this.path = e, this.parsedPath = n || r.parseTrackName(e), this.node = r.findNode(t, this.parsedPath.nodeName), 
      this.rootNode = t, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
    static create(t, e, n) {
      return t && t.isAnimationObjectGroup ? new r.Composite(t, e, n) : new r(t, e, n);
    }
    static sanitizeNodeName(t) {
      return t.replace(/\s/g, "_").replace(hy, "");
    }
    static parseTrackName(t) {
      let e = gy.exec(t);
      if (e === null) throw new Error("PropertyBinding: Cannot parse trackName: " + t);
      let n = {
        nodeName: e[2],
        objectName: e[3],
        objectIndex: e[4],
        propertyName: e[5],
        propertyIndex: e[6]
      }, i = n.nodeName && n.nodeName.lastIndexOf(".");
      if (i !== void 0 && i !== -1) {
        let s = n.nodeName.substring(i + 1);
        _y.indexOf(s) !== -1 && (n.nodeName = n.nodeName.substring(0, i), n.objectName = s);
      }
      if (n.propertyName === null || n.propertyName.length === 0) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + t);
      return n;
    }
    static findNode(t, e) {
      if (e === void 0 || e === "" || e === "." || e === -1 || e === t.name || e === t.uuid) return t;
      if (t.skeleton) {
        let n = t.skeleton.getBoneByName(e);
        if (n !== void 0) return n;
      }
      if (t.children) {
        let n = function(s) {
          for (let a = 0; a < s.length; a++) {
            let o = s[a];
            if (o.name === e || o.uuid === e) return o;
            let l = n(o.children);
            if (l) return l;
          }
          return null;
        }, i = n(t.children);
        if (i) return i;
      }
      return null;
    }
    _getValue_unavailable() {}
    _setValue_unavailable() {}
    _getValue_direct(t, e) {
      t[e] = this.targetObject[this.propertyName];
    }
    _getValue_array(t, e) {
      let n = this.resolvedProperty;
      for (let i = 0, s = n.length; i !== s; ++i) t[e++] = n[i];
    }
    _getValue_arrayElement(t, e) {
      t[e] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(t, e) {
      this.resolvedProperty.toArray(t, e);
    }
    _setValue_direct(t, e) {
      this.targetObject[this.propertyName] = t[e];
    }
    _setValue_direct_setNeedsUpdate(t, e) {
      this.targetObject[this.propertyName] = t[e], this.targetObject.needsUpdate = !0;
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
      this.targetObject[this.propertyName] = t[e], this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _setValue_array(t, e) {
      let n = this.resolvedProperty;
      for (let i = 0, s = n.length; i !== s; ++i) n[i] = t[e++];
    }
    _setValue_array_setNeedsUpdate(t, e) {
      let n = this.resolvedProperty;
      for (let i = 0, s = n.length; i !== s; ++i) n[i] = t[e++];
      this.targetObject.needsUpdate = !0;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(t, e) {
      let n = this.resolvedProperty;
      for (let i = 0, s = n.length; i !== s; ++i) n[i] = t[e++];
      this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _setValue_arrayElement(t, e) {
      this.resolvedProperty[this.propertyIndex] = t[e];
    }
    _setValue_arrayElement_setNeedsUpdate(t, e) {
      this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.needsUpdate = !0;
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
      this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _setValue_fromArray(t, e) {
      this.resolvedProperty.fromArray(t, e);
    }
    _setValue_fromArray_setNeedsUpdate(t, e) {
      this.resolvedProperty.fromArray(t, e), this.targetObject.needsUpdate = !0;
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
      this.resolvedProperty.fromArray(t, e), this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _getValue_unbound(t, e) {
      this.bind(), this.getValue(t, e);
    }
    _setValue_unbound(t, e) {
      this.bind(), this.setValue(t, e);
    }
    bind() {
      let t = this.node, e = this.parsedPath, n = e.objectName, i = e.propertyName, s = e.propertyIndex;
      if (t || (t = r.findNode(this.rootNode, e.nodeName), this.node = t), this.getValue = this._getValue_unavailable, 
      this.setValue = this._setValue_unavailable, !t) {
        console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
        return;
      }
      if (n) {
        let c = e.objectIndex;
        switch (n) {
         case "materials":
          if (!t.material) {
            console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!t.material.materials) {
            console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
            return;
          }
          t = t.material.materials;
          break;

         case "bones":
          if (!t.skeleton) {
            console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
            return;
          }
          t = t.skeleton.bones;
          for (let h = 0; h < t.length; h++) if (t[h].name === c) {
            c = h;
            break;
          }
          break;

         case "map":
          if ("map" in t) {
            t = t.map;
            break;
          }
          if (!t.material) {
            console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!t.material.map) {
            console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
            return;
          }
          t = t.material.map;
          break;

         default:
          if (t[n] === void 0) {
            console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
            return;
          }
          t = t[n];
        }
        if (c !== void 0) {
          if (t[c] === void 0) {
            console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
            return;
          }
          t = t[c];
        }
      }
      let a = t[i];
      if (a === void 0) {
        let c = e.nodeName;
        console.error("THREE.PropertyBinding: Trying to update property for track: " + c + "." + i + " but it wasn't found.", t);
        return;
      }
      let o = this.Versioning.None;
      this.targetObject = t, t.needsUpdate !== void 0 ? o = this.Versioning.NeedsUpdate : t.matrixWorldNeedsUpdate !== void 0 && (o = this.Versioning.MatrixWorldNeedsUpdate);
      let l = this.BindingType.Direct;
      if (s !== void 0) {
        if (i === "morphTargetInfluences") {
          if (!t.geometry) {
            console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
            return;
          }
          if (!t.geometry.morphAttributes) {
            console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
            return;
          }
          t.morphTargetDictionary[s] !== void 0 && (s = t.morphTargetDictionary[s]);
        }
        l = this.BindingType.ArrayElement, this.resolvedProperty = a, this.propertyIndex = s;
      } else a.fromArray !== void 0 && a.toArray !== void 0 ? (l = this.BindingType.HasFromToArray, 
      this.resolvedProperty = a) : Array.isArray(a) ? (l = this.BindingType.EntireArray, 
      this.resolvedProperty = a) : this.propertyName = i;
      this.getValue = this.GetterByBindingType[l], this.setValue = this.SetterByBindingTypeAndVersioning[l][o];
    }
    unbind() {
      this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
  };
  te.Composite = Nh;
  te.prototype.BindingType = {
    Direct: 0,
    EntireArray: 1,
    ArrayElement: 2,
    HasFromToArray: 3
  };
  te.prototype.Versioning = {
    None: 0,
    NeedsUpdate: 1,
    MatrixWorldNeedsUpdate: 2
  };
  te.prototype.GetterByBindingType = [ te.prototype._getValue_direct, te.prototype._getValue_array, te.prototype._getValue_arrayElement, te.prototype._getValue_toArray ];
  te.prototype.SetterByBindingTypeAndVersioning = [ [ te.prototype._setValue_direct, te.prototype._setValue_direct_setNeedsUpdate, te.prototype._setValue_direct_setMatrixWorldNeedsUpdate ], [ te.prototype._setValue_array, te.prototype._setValue_array_setNeedsUpdate, te.prototype._setValue_array_setMatrixWorldNeedsUpdate ], [ te.prototype._setValue_arrayElement, te.prototype._setValue_arrayElement_setNeedsUpdate, te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate ], [ te.prototype._setValue_fromArray, te.prototype._setValue_fromArray_setNeedsUpdate, te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate ] ];
  var Fh = class {
    constructor() {
      this.isAnimationObjectGroup = !0, this.uuid = je(), this._objects = Array.prototype.slice.call(arguments), 
      this.nCachedObjects_ = 0;
      let t = {};
      this._indicesByUUID = t;
      for (let n = 0, i = arguments.length; n !== i; ++n) t[arguments[n].uuid] = n;
      this._paths = [], this._parsedPaths = [], this._bindings = [], this._bindingsIndicesByPath = {};
      let e = this;
      this.stats = {
        objects: {
          get total() {
            return e._objects.length;
          },
          get inUse() {
            return this.total - e.nCachedObjects_;
          }
        },
        get bindingsPerObject() {
          return e._bindings.length;
        }
      };
    }
    add() {
      let t = this._objects, e = this._indicesByUUID, n = this._paths, i = this._parsedPaths, s = this._bindings, a = s.length, o, l = t.length, c = this.nCachedObjects_;
      for (let h = 0, u = arguments.length; h !== u; ++h) {
        let d = arguments[h], f = d.uuid, m = e[f];
        if (m === void 0) {
          m = l++, e[f] = m, t.push(d);
          for (let _ = 0, g = a; _ !== g; ++_) s[_].push(new te(d, n[_], i[_]));
        } else if (m < c) {
          o = t[m];
          let _ = --c, g = t[_];
          e[g.uuid] = m, t[m] = g, e[f] = _, t[_] = d;
          for (let p = 0, v = a; p !== v; ++p) {
            let x = s[p], M = x[_], C = x[m];
            x[m] = M, C === void 0 && (C = new te(d, n[p], i[p])), x[_] = C;
          }
        } else t[m] !== o && console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.");
      }
      this.nCachedObjects_ = c;
    }
    remove() {
      let t = this._objects, e = this._indicesByUUID, n = this._bindings, i = n.length, s = this.nCachedObjects_;
      for (let a = 0, o = arguments.length; a !== o; ++a) {
        let l = arguments[a], c = l.uuid, h = e[c];
        if (h !== void 0 && h >= s) {
          let u = s++, d = t[u];
          e[d.uuid] = h, t[h] = d, e[c] = u, t[u] = l;
          for (let f = 0, m = i; f !== m; ++f) {
            let _ = n[f], g = _[u], p = _[h];
            _[h] = g, _[u] = p;
          }
        }
      }
      this.nCachedObjects_ = s;
    }
    uncache() {
      let t = this._objects, e = this._indicesByUUID, n = this._bindings, i = n.length, s = this.nCachedObjects_, a = t.length;
      for (let o = 0, l = arguments.length; o !== l; ++o) {
        let c = arguments[o], h = c.uuid, u = e[h];
        if (u !== void 0) if (delete e[h], u < s) {
          let d = --s, f = t[d], m = --a, _ = t[m];
          e[f.uuid] = u, t[u] = f, e[_.uuid] = d, t[d] = _, t.pop();
          for (let g = 0, p = i; g !== p; ++g) {
            let v = n[g], x = v[d], M = v[m];
            v[u] = x, v[d] = M, v.pop();
          }
        } else {
          let d = --a, f = t[d];
          d > 0 && (e[f.uuid] = u), t[u] = f, t.pop();
          for (let m = 0, _ = i; m !== _; ++m) {
            let g = n[m];
            g[u] = g[d], g.pop();
          }
        }
      }
      this.nCachedObjects_ = s;
    }
    subscribe_(t, e) {
      let n = this._bindingsIndicesByPath, i = n[t], s = this._bindings;
      if (i !== void 0) return s[i];
      let a = this._paths, o = this._parsedPaths, l = this._objects, c = l.length, h = this.nCachedObjects_, u = new Array(c);
      i = s.length, n[t] = i, a.push(t), o.push(e), s.push(u);
      for (let d = h, f = l.length; d !== f; ++d) {
        let m = l[d];
        u[d] = new te(m, t, e);
      }
      return u;
    }
    unsubscribe_(t) {
      let e = this._bindingsIndicesByPath, n = e[t];
      if (n !== void 0) {
        let i = this._paths, s = this._parsedPaths, a = this._bindings, o = a.length - 1, l = a[o], c = t[o];
        e[c] = n, a[n] = l, a.pop(), s[n] = s[o], s.pop(), i[n] = i[o], i.pop();
      }
    }
  }, ol = class {
    constructor(t, e, n = null, i = e.blendMode) {
      this._mixer = t, this._clip = e, this._localRoot = n, this.blendMode = i;
      let s = e.tracks, a = s.length, o = new Array(a), l = {
        endingStart: Ri,
        endingEnd: Ri
      };
      for (let c = 0; c !== a; ++c) {
        let h = s[c].createInterpolant(null);
        o[c] = h, h.settings = l;
      }
      this._interpolantSettings = l, this._interpolants = o, this._propertyBindings = new Array(a), 
      this._cacheIndex = null, this._byClipCacheIndex = null, this._timeScaleInterpolant = null, 
      this._weightInterpolant = null, this.loop = Jf, this._loopCount = -1, this._startTime = null, 
      this.time = 0, this.timeScale = 1, this._effectiveTimeScale = 1, this.weight = 1, 
      this._effectiveWeight = 1, this.repetitions = 1 / 0, this.paused = !1, this.enabled = !0, 
      this.clampWhenFinished = !1, this.zeroSlopeAtStart = !0, this.zeroSlopeAtEnd = !0;
    }
    play() {
      return this._mixer._activateAction(this), this;
    }
    stop() {
      return this._mixer._deactivateAction(this), this.reset();
    }
    reset() {
      return this.paused = !1, this.enabled = !0, this.time = 0, this._loopCount = -1, 
      this._startTime = null, this.stopFading().stopWarping();
    }
    isRunning() {
      return this.enabled && !this.paused && this.timeScale !== 0 && this._startTime === null && this._mixer._isActiveAction(this);
    }
    isScheduled() {
      return this._mixer._isActiveAction(this);
    }
    startAt(t) {
      return this._startTime = t, this;
    }
    setLoop(t, e) {
      return this.loop = t, this.repetitions = e, this;
    }
    setEffectiveWeight(t) {
      return this.weight = t, this._effectiveWeight = this.enabled ? t : 0, this.stopFading();
    }
    getEffectiveWeight() {
      return this._effectiveWeight;
    }
    fadeIn(t) {
      return this._scheduleFading(t, 0, 1);
    }
    fadeOut(t) {
      return this._scheduleFading(t, 1, 0);
    }
    crossFadeFrom(t, e, n) {
      if (t.fadeOut(e), this.fadeIn(e), n) {
        let i = this._clip.duration, s = t._clip.duration, a = s / i, o = i / s;
        t.warp(1, a, e), this.warp(o, 1, e);
      }
      return this;
    }
    crossFadeTo(t, e, n) {
      return t.crossFadeFrom(this, e, n);
    }
    stopFading() {
      let t = this._weightInterpolant;
      return t !== null && (this._weightInterpolant = null, this._mixer._takeBackControlInterpolant(t)), 
      this;
    }
    setEffectiveTimeScale(t) {
      return this.timeScale = t, this._effectiveTimeScale = this.paused ? 0 : t, this.stopWarping();
    }
    getEffectiveTimeScale() {
      return this._effectiveTimeScale;
    }
    setDuration(t) {
      return this.timeScale = this._clip.duration / t, this.stopWarping();
    }
    syncWith(t) {
      return this.time = t.time, this.timeScale = t.timeScale, this.stopWarping();
    }
    halt(t) {
      return this.warp(this._effectiveTimeScale, 0, t);
    }
    warp(t, e, n) {
      let i = this._mixer, s = i.time, a = this.timeScale, o = this._timeScaleInterpolant;
      o === null && (o = i._lendControlInterpolant(), this._timeScaleInterpolant = o);
      let l = o.parameterPositions, c = o.sampleValues;
      return l[0] = s, l[1] = s + n, c[0] = t / a, c[1] = e / a, this;
    }
    stopWarping() {
      let t = this._timeScaleInterpolant;
      return t !== null && (this._timeScaleInterpolant = null, this._mixer._takeBackControlInterpolant(t)), 
      this;
    }
    getMixer() {
      return this._mixer;
    }
    getClip() {
      return this._clip;
    }
    getRoot() {
      return this._localRoot || this._mixer._root;
    }
    _update(t, e, n, i) {
      if (!this.enabled) {
        this._updateWeight(t);
        return;
      }
      let s = this._startTime;
      if (s !== null) {
        let l = (t - s) * n;
        l < 0 || n === 0 ? e = 0 : (this._startTime = null, e = n * l);
      }
      e *= this._updateTimeScale(t);
      let a = this._updateTime(e), o = this._updateWeight(t);
      if (o > 0) {
        let l = this._interpolants, c = this._propertyBindings;
        switch (this.blendMode) {
         case _u:
          for (let h = 0, u = l.length; h !== u; ++h) l[h].evaluate(a), c[h].accumulateAdditive(o);
          break;

         case gl:
         default:
          for (let h = 0, u = l.length; h !== u; ++h) l[h].evaluate(a), c[h].accumulate(i, o);
        }
      }
    }
    _updateWeight(t) {
      let e = 0;
      if (this.enabled) {
        e = this.weight;
        let n = this._weightInterpolant;
        if (n !== null) {
          let i = n.evaluate(t)[0];
          e *= i, t > n.parameterPositions[1] && (this.stopFading(), i === 0 && (this.enabled = !1));
        }
      }
      return this._effectiveWeight = e, e;
    }
    _updateTimeScale(t) {
      let e = 0;
      if (!this.paused) {
        e = this.timeScale;
        let n = this._timeScaleInterpolant;
        if (n !== null) {
          let i = n.evaluate(t)[0];
          e *= i, t > n.parameterPositions[1] && (this.stopWarping(), e === 0 ? this.paused = !0 : this.timeScale = e);
        }
      }
      return this._effectiveTimeScale = e, e;
    }
    _updateTime(t) {
      let e = this._clip.duration, n = this.loop, i = this.time + t, s = this._loopCount, a = n === $f;
      if (t === 0) return s === -1 ? i : a && (s & 1) === 1 ? e - i : i;
      if (n === Zf) {
        s === -1 && (this._loopCount = 0, this._setEndings(!0, !0, !1));
        t: {
          if (i >= e) i = e; else if (i < 0) i = 0; else {
            this.time = i;
            break t;
          }
          this.clampWhenFinished ? this.paused = !0 : this.enabled = !1, this.time = i, this._mixer.dispatchEvent({
            type: "finished",
            action: this,
            direction: t < 0 ? -1 : 1
          });
        }
      } else {
        if (s === -1 && (t >= 0 ? (s = 0, this._setEndings(!0, this.repetitions === 0, a)) : this._setEndings(this.repetitions === 0, !0, a)), 
        i >= e || i < 0) {
          let o = Math.floor(i / e);
          i -= e * o, s += Math.abs(o);
          let l = this.repetitions - s;
          if (l <= 0) this.clampWhenFinished ? this.paused = !0 : this.enabled = !1, i = t > 0 ? e : 0, 
          this.time = i, this._mixer.dispatchEvent({
            type: "finished",
            action: this,
            direction: t > 0 ? 1 : -1
          }); else {
            if (l === 1) {
              let c = t < 0;
              this._setEndings(c, !c, a);
            } else this._setEndings(!1, !1, a);
            this._loopCount = s, this.time = i, this._mixer.dispatchEvent({
              type: "loop",
              action: this,
              loopDelta: o
            });
          }
        } else this.time = i;
        if (a && (s & 1) === 1) return e - i;
      }
      return i;
    }
    _setEndings(t, e, n) {
      let i = this._interpolantSettings;
      n ? (i.endingStart = Ci, i.endingEnd = Ci) : (t ? i.endingStart = this.zeroSlopeAtStart ? Ci : Ri : i.endingStart = hr, 
      e ? i.endingEnd = this.zeroSlopeAtEnd ? Ci : Ri : i.endingEnd = hr);
    }
    _scheduleFading(t, e, n) {
      let i = this._mixer, s = i.time, a = this._weightInterpolant;
      a === null && (a = i._lendControlInterpolant(), this._weightInterpolant = a);
      let o = a.parameterPositions, l = a.sampleValues;
      return o[0] = s, l[0] = e, o[1] = s + t, l[1] = n, this;
    }
  }, xy = new Float32Array(1), Oh = class extends pn {
    constructor(t) {
      super(), this._root = t, this._initMemoryManager(), this._accuIndex = 0, this.time = 0, 
      this.timeScale = 1;
    }
    _bindAction(t, e) {
      let n = t._localRoot || this._root, i = t._clip.tracks, s = i.length, a = t._propertyBindings, o = t._interpolants, l = n.uuid, c = this._bindingsByRootAndName, h = c[l];
      h === void 0 && (h = {}, c[l] = h);
      for (let u = 0; u !== s; ++u) {
        let d = i[u], f = d.name, m = h[f];
        if (m !== void 0) ++m.referenceCount, a[u] = m; else {
          if (m = a[u], m !== void 0) {
            m._cacheIndex === null && (++m.referenceCount, this._addInactiveBinding(m, l, f));
            continue;
          }
          let _ = e && e._propertyBindings[u].binding.parsedPath;
          m = new al(te.create(n, f, _), d.ValueTypeName, d.getValueSize()), ++m.referenceCount, 
          this._addInactiveBinding(m, l, f), a[u] = m;
        }
        o[u].resultBuffer = m.buffer;
      }
    }
    _activateAction(t) {
      if (!this._isActiveAction(t)) {
        if (t._cacheIndex === null) {
          let n = (t._localRoot || this._root).uuid, i = t._clip.uuid, s = this._actionsByClip[i];
          this._bindAction(t, s && s.knownActions[0]), this._addInactiveAction(t, i, n);
        }
        let e = t._propertyBindings;
        for (let n = 0, i = e.length; n !== i; ++n) {
          let s = e[n];
          s.useCount++ === 0 && (this._lendBinding(s), s.saveOriginalState());
        }
        this._lendAction(t);
      }
    }
    _deactivateAction(t) {
      if (this._isActiveAction(t)) {
        let e = t._propertyBindings;
        for (let n = 0, i = e.length; n !== i; ++n) {
          let s = e[n];
          --s.useCount === 0 && (s.restoreOriginalState(), this._takeBackBinding(s));
        }
        this._takeBackAction(t);
      }
    }
    _initMemoryManager() {
      this._actions = [], this._nActiveActions = 0, this._actionsByClip = {}, this._bindings = [], 
      this._nActiveBindings = 0, this._bindingsByRootAndName = {}, this._controlInterpolants = [], 
      this._nActiveControlInterpolants = 0;
      let t = this;
      this.stats = {
        actions: {
          get total() {
            return t._actions.length;
          },
          get inUse() {
            return t._nActiveActions;
          }
        },
        bindings: {
          get total() {
            return t._bindings.length;
          },
          get inUse() {
            return t._nActiveBindings;
          }
        },
        controlInterpolants: {
          get total() {
            return t._controlInterpolants.length;
          },
          get inUse() {
            return t._nActiveControlInterpolants;
          }
        }
      };
    }
    _isActiveAction(t) {
      let e = t._cacheIndex;
      return e !== null && e < this._nActiveActions;
    }
    _addInactiveAction(t, e, n) {
      let i = this._actions, s = this._actionsByClip, a = s[e];
      if (a === void 0) a = {
        knownActions: [ t ],
        actionByRoot: {}
      }, t._byClipCacheIndex = 0, s[e] = a; else {
        let o = a.knownActions;
        t._byClipCacheIndex = o.length, o.push(t);
      }
      t._cacheIndex = i.length, i.push(t), a.actionByRoot[n] = t;
    }
    _removeInactiveAction(t) {
      let e = this._actions, n = e[e.length - 1], i = t._cacheIndex;
      n._cacheIndex = i, e[i] = n, e.pop(), t._cacheIndex = null;
      let s = t._clip.uuid, a = this._actionsByClip, o = a[s], l = o.knownActions, c = l[l.length - 1], h = t._byClipCacheIndex;
      c._byClipCacheIndex = h, l[h] = c, l.pop(), t._byClipCacheIndex = null;
      let u = o.actionByRoot, d = (t._localRoot || this._root).uuid;
      delete u[d], l.length === 0 && delete a[s], this._removeInactiveBindingsForAction(t);
    }
    _removeInactiveBindingsForAction(t) {
      let e = t._propertyBindings;
      for (let n = 0, i = e.length; n !== i; ++n) {
        let s = e[n];
        --s.referenceCount === 0 && this._removeInactiveBinding(s);
      }
    }
    _lendAction(t) {
      let e = this._actions, n = t._cacheIndex, i = this._nActiveActions++, s = e[i];
      t._cacheIndex = i, e[i] = t, s._cacheIndex = n, e[n] = s;
    }
    _takeBackAction(t) {
      let e = this._actions, n = t._cacheIndex, i = --this._nActiveActions, s = e[i];
      t._cacheIndex = i, e[i] = t, s._cacheIndex = n, e[n] = s;
    }
    _addInactiveBinding(t, e, n) {
      let i = this._bindingsByRootAndName, s = this._bindings, a = i[e];
      a === void 0 && (a = {}, i[e] = a), a[n] = t, t._cacheIndex = s.length, s.push(t);
    }
    _removeInactiveBinding(t) {
      let e = this._bindings, n = t.binding, i = n.rootNode.uuid, s = n.path, a = this._bindingsByRootAndName, o = a[i], l = e[e.length - 1], c = t._cacheIndex;
      l._cacheIndex = c, e[c] = l, e.pop(), delete o[s], Object.keys(o).length === 0 && delete a[i];
    }
    _lendBinding(t) {
      let e = this._bindings, n = t._cacheIndex, i = this._nActiveBindings++, s = e[i];
      t._cacheIndex = i, e[i] = t, s._cacheIndex = n, e[n] = s;
    }
    _takeBackBinding(t) {
      let e = this._bindings, n = t._cacheIndex, i = --this._nActiveBindings, s = e[i];
      t._cacheIndex = i, e[i] = t, s._cacheIndex = n, e[n] = s;
    }
    _lendControlInterpolant() {
      let t = this._controlInterpolants, e = this._nActiveControlInterpolants++, n = t[e];
      return n === void 0 && (n = new Vr(new Float32Array(2), new Float32Array(2), 1, xy), 
      n.__cacheIndex = e, t[e] = n), n;
    }
    _takeBackControlInterpolant(t) {
      let e = this._controlInterpolants, n = t.__cacheIndex, i = --this._nActiveControlInterpolants, s = e[i];
      t.__cacheIndex = i, e[i] = t, s.__cacheIndex = n, e[n] = s;
    }
    clipAction(t, e, n) {
      let i = e || this._root, s = i.uuid, a = typeof t == "string" ? Hi.findByName(i, t) : t, o = a !== null ? a.uuid : t, l = this._actionsByClip[o], c = null;
      if (n === void 0 && (a !== null ? n = a.blendMode : n = gl), l !== void 0) {
        let u = l.actionByRoot[s];
        if (u !== void 0 && u.blendMode === n) return u;
        c = l.knownActions[0], a === null && (a = c._clip);
      }
      if (a === null) return null;
      let h = new ol(this, a, e, n);
      return this._bindAction(h, c), this._addInactiveAction(h, o, s), h;
    }
    existingAction(t, e) {
      let n = e || this._root, i = n.uuid, s = typeof t == "string" ? Hi.findByName(n, t) : t, a = s ? s.uuid : t, o = this._actionsByClip[a];
      return o !== void 0 && o.actionByRoot[i] || null;
    }
    stopAllAction() {
      let t = this._actions, e = this._nActiveActions;
      for (let n = e - 1; n >= 0; --n) t[n].stop();
      return this;
    }
    update(t) {
      t *= this.timeScale;
      let e = this._actions, n = this._nActiveActions, i = this.time += t, s = Math.sign(t), a = this._accuIndex ^= 1;
      for (let c = 0; c !== n; ++c) e[c]._update(i, t, s, a);
      let o = this._bindings, l = this._nActiveBindings;
      for (let c = 0; c !== l; ++c) o[c].apply(a);
      return this;
    }
    setTime(t) {
      this.time = 0;
      for (let e = 0; e < this._actions.length; e++) this._actions[e].time = 0;
      return this.update(t);
    }
    getRoot() {
      return this._root;
    }
    uncacheClip(t) {
      let e = this._actions, n = t.uuid, i = this._actionsByClip, s = i[n];
      if (s !== void 0) {
        let a = s.knownActions;
        for (let o = 0, l = a.length; o !== l; ++o) {
          let c = a[o];
          this._deactivateAction(c);
          let h = c._cacheIndex, u = e[e.length - 1];
          c._cacheIndex = null, c._byClipCacheIndex = null, u._cacheIndex = h, e[h] = u, e.pop(), 
          this._removeInactiveBindingsForAction(c);
        }
        delete i[n];
      }
    }
    uncacheRoot(t) {
      let e = t.uuid, n = this._actionsByClip;
      for (let a in n) {
        let o = n[a].actionByRoot, l = o[e];
        l !== void 0 && (this._deactivateAction(l), this._removeInactiveAction(l));
      }
      let i = this._bindingsByRootAndName, s = i[e];
      if (s !== void 0) for (let a in s) {
        let o = s[a];
        o.restoreOriginalState(), this._removeInactiveBinding(o);
      }
    }
    uncacheAction(t, e) {
      let n = this.existingAction(t, e);
      n !== null && (this._deactivateAction(n), this._removeInactiveAction(n));
    }
  }, Bh = class r {
    constructor(t) {
      this.value = t;
    }
    clone() {
      return new r(this.value.clone === void 0 ? this.value : this.value.clone());
    }
  }, vy = 0, zh = class extends pn {
    constructor() {
      super(), this.isUniformsGroup = !0, Object.defineProperty(this, "id", {
        value: vy++
      }), this.name = "", this.usage = pr, this.uniforms = [];
    }
    add(t) {
      return this.uniforms.push(t), this;
    }
    remove(t) {
      let e = this.uniforms.indexOf(t);
      return e !== -1 && this.uniforms.splice(e, 1), this;
    }
    setName(t) {
      return this.name = t, this;
    }
    setUsage(t) {
      return this.usage = t, this;
    }
    dispose() {
      return this.dispatchEvent({
        type: "dispose"
      }), this;
    }
    copy(t) {
      this.name = t.name, this.usage = t.usage;
      let e = t.uniforms;
      this.uniforms.length = 0;
      for (let n = 0, i = e.length; n < i; n++) {
        let s = Array.isArray(e[n]) ? e[n] : [ e[n] ];
        for (let a = 0; a < s.length; a++) this.uniforms.push(s[a].clone());
      }
      return this;
    }
    clone() {
      return (new this.constructor).copy(this);
    }
  }, Vh = class extends Es {
    constructor(t, e, n = 1) {
      super(t, e), this.isInstancedInterleavedBuffer = !0, this.meshPerAttribute = n;
    }
    copy(t) {
      return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
    }
    clone(t) {
      let e = super.clone(t);
      return e.meshPerAttribute = this.meshPerAttribute, e;
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return e.isInstancedInterleavedBuffer = !0, e.meshPerAttribute = this.meshPerAttribute, 
      e;
    }
  }, kh = class {
    constructor(t, e, n, i, s) {
      this.isGLBufferAttribute = !0, this.name = "", this.buffer = t, this.type = e, this.itemSize = n, 
      this.elementSize = i, this.count = s, this.version = 0;
    }
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
    setBuffer(t) {
      return this.buffer = t, this;
    }
    setType(t, e) {
      return this.type = t, this.elementSize = e, this;
    }
    setItemSize(t) {
      return this.itemSize = t, this;
    }
    setCount(t) {
      return this.count = t, this;
    }
  }, Hh = class {
    constructor(t, e, n = 0, i = 1 / 0) {
      this.ray = new ri(t, e), this.near = n, this.far = i, this.camera = null, this.layers = new ys, 
      this.params = {
        Mesh: {},
        Line: {
          threshold: 1
        },
        LOD: {},
        Points: {
          threshold: 1
        },
        Sprite: {}
      };
    }
    set(t, e) {
      this.ray.set(t, e);
    }
    setFromCamera(t, e) {
      e.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(t.x, t.y, .5).unproject(e).sub(this.ray.origin).normalize(), 
      this.camera = e) : e.isOrthographicCamera ? (this.ray.origin.set(t.x, t.y, (e.near + e.far) / (e.near - e.far)).unproject(e), 
      this.ray.direction.set(0, 0, -1).transformDirection(e.matrixWorld), this.camera = e) : console.error("THREE.Raycaster: Unsupported camera type: " + e.type);
    }
    intersectObject(t, e = !0, n = []) {
      return Gh(t, this, n, e), n.sort(tf), n;
    }
    intersectObjects(t, e = !0, n = []) {
      for (let i = 0, s = t.length; i < s; i++) Gh(t[i], this, n, e);
      return n.sort(tf), n;
    }
  };
  function tf(r, t) {
    return r.distance - t.distance;
  }
  function Gh(r, t, e, n) {
    if (r.layers.test(t.layers) && r.raycast(t, e), n === !0) {
      let i = r.children;
      for (let s = 0, a = i.length; s < a; s++) Gh(i[s], t, e, !0);
    }
  }
  var Wh = class {
    constructor(t = 1, e = 0, n = 0) {
      return this.radius = t, this.phi = e, this.theta = n, this;
    }
    set(t, e, n) {
      return this.radius = t, this.phi = e, this.theta = n, this;
    }
    copy(t) {
      return this.radius = t.radius, this.phi = t.phi, this.theta = t.theta, this;
    }
    makeSafe() {
      return this.phi = Math.max(1e-6, Math.min(Math.PI - 1e-6, this.phi)), this;
    }
    setFromVector3(t) {
      return this.setFromCartesianCoords(t.x, t.y, t.z);
    }
    setFromCartesianCoords(t, e, n) {
      return this.radius = Math.sqrt(t * t + e * e + n * n), this.radius === 0 ? (this.theta = 0, 
      this.phi = 0) : (this.theta = Math.atan2(t, n), this.phi = Math.acos(de(e / this.radius, -1, 1))), 
      this;
    }
    clone() {
      return (new this.constructor).copy(this);
    }
  }, Xh = class {
    constructor(t = 1, e = 0, n = 0) {
      return this.radius = t, this.theta = e, this.y = n, this;
    }
    set(t, e, n) {
      return this.radius = t, this.theta = e, this.y = n, this;
    }
    copy(t) {
      return this.radius = t.radius, this.theta = t.theta, this.y = t.y, this;
    }
    setFromVector3(t) {
      return this.setFromCartesianCoords(t.x, t.y, t.z);
    }
    setFromCartesianCoords(t, e, n) {
      return this.radius = Math.sqrt(t * t + n * n), this.theta = Math.atan2(t, n), this.y = e, 
      this;
    }
    clone() {
      return (new this.constructor).copy(this);
    }
  }, ef = new X, qh = class {
    constructor(t = new X(1 / 0, 1 / 0), e = new X(-1 / 0, -1 / 0)) {
      this.isBox2 = !0, this.min = t, this.max = e;
    }
    set(t, e) {
      return this.min.copy(t), this.max.copy(e), this;
    }
    setFromPoints(t) {
      this.makeEmpty();
      for (let e = 0, n = t.length; e < n; e++) this.expandByPoint(t[e]);
      return this;
    }
    setFromCenterAndSize(t, e) {
      let n = ef.copy(e).multiplyScalar(.5);
      return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
    }
    clone() {
      return (new this.constructor).copy(this);
    }
    copy(t) {
      return this.min.copy(t.min), this.max.copy(t.max), this;
    }
    makeEmpty() {
      return this.min.x = this.min.y = 1 / 0, this.max.x = this.max.y = -1 / 0, this;
    }
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y;
    }
    getCenter(t) {
      return this.isEmpty() ? t.set(0, 0) : t.addVectors(this.min, this.max).multiplyScalar(.5);
    }
    getSize(t) {
      return this.isEmpty() ? t.set(0, 0) : t.subVectors(this.max, this.min);
    }
    expandByPoint(t) {
      return this.min.min(t), this.max.max(t), this;
    }
    expandByVector(t) {
      return this.min.sub(t), this.max.add(t), this;
    }
    expandByScalar(t) {
      return this.min.addScalar(-t), this.max.addScalar(t), this;
    }
    containsPoint(t) {
      return !(t.x < this.min.x || t.x > this.max.x || t.y < this.min.y || t.y > this.max.y);
    }
    containsBox(t) {
      return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y;
    }
    getParameter(t, e) {
      return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y));
    }
    intersectsBox(t) {
      return !(t.max.x < this.min.x || t.min.x > this.max.x || t.max.y < this.min.y || t.min.y > this.max.y);
    }
    clampPoint(t, e) {
      return e.copy(t).clamp(this.min, this.max);
    }
    distanceToPoint(t) {
      return this.clampPoint(t, ef).distanceTo(t);
    }
    intersect(t) {
      return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), 
      this;
    }
    union(t) {
      return this.min.min(t.min), this.max.max(t.max), this;
    }
    translate(t) {
      return this.min.add(t), this.max.add(t), this;
    }
    equals(t) {
      return t.min.equals(this.min) && t.max.equals(this.max);
    }
  }, nf = new A, Ba = new A, Yh = class {
    constructor(t = new A, e = new A) {
      this.start = t, this.end = e;
    }
    set(t, e) {
      return this.start.copy(t), this.end.copy(e), this;
    }
    copy(t) {
      return this.start.copy(t.start), this.end.copy(t.end), this;
    }
    getCenter(t) {
      return t.addVectors(this.start, this.end).multiplyScalar(.5);
    }
    delta(t) {
      return t.subVectors(this.end, this.start);
    }
    distanceSq() {
      return this.start.distanceToSquared(this.end);
    }
    distance() {
      return this.start.distanceTo(this.end);
    }
    at(t, e) {
      return this.delta(e).multiplyScalar(t).add(this.start);
    }
    closestPointToPointParameter(t, e) {
      nf.subVectors(t, this.start), Ba.subVectors(this.end, this.start);
      let n = Ba.dot(Ba), s = Ba.dot(nf) / n;
      return e && (s = de(s, 0, 1)), s;
    }
    closestPointToPoint(t, e, n) {
      let i = this.closestPointToPointParameter(t, e);
      return this.delta(n).multiplyScalar(i).add(this.start);
    }
    applyMatrix4(t) {
      return this.start.applyMatrix4(t), this.end.applyMatrix4(t), this;
    }
    equals(t) {
      return t.start.equals(this.start) && t.end.equals(this.end);
    }
    clone() {
      return (new this.constructor).copy(this);
    }
  }, sf = new A, Zh = class extends Qt {
    constructor(t, e) {
      super(), this.light = t, this.matrix = t.matrixWorld, this.matrixAutoUpdate = !1, 
      this.color = e, this.type = "SpotLightHelper";
      let n = new Ot, i = [ 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, -1, 0, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, -1, 1 ];
      for (let a = 0, o = 1, l = 32; a < l; a++, o++) {
        let c = a / l * Math.PI * 2, h = o / l * Math.PI * 2;
        i.push(Math.cos(c), Math.sin(c), 1, Math.cos(h), Math.sin(h), 1);
      }
      n.setAttribute("position", new gt(i, 3));
      let s = new Ie({
        fog: !1,
        toneMapped: !1
      });
      this.cone = new on(n, s), this.add(this.cone), this.update();
    }
    dispose() {
      this.cone.geometry.dispose(), this.cone.material.dispose();
    }
    update() {
      this.light.updateWorldMatrix(!0, !1), this.light.target.updateWorldMatrix(!0, !1);
      let t = this.light.distance ? this.light.distance : 1e3, e = t * Math.tan(this.light.angle);
      this.cone.scale.set(e, e, t), sf.setFromMatrixPosition(this.light.target.matrixWorld), 
      this.cone.lookAt(sf), this.color !== void 0 ? this.cone.material.color.set(this.color) : this.cone.material.color.copy(this.light.color);
    }
  }, Kn = new A, za = new Lt, uc = new Lt, Jh = class extends on {
    constructor(t) {
      let e = Tp(t), n = new Ot, i = [], s = [], a = new ct(0, 0, 1), o = new ct(0, 1, 0);
      for (let c = 0; c < e.length; c++) {
        let h = e[c];
        h.parent && h.parent.isBone && (i.push(0, 0, 0), i.push(0, 0, 0), s.push(a.r, a.g, a.b), 
        s.push(o.r, o.g, o.b));
      }
      n.setAttribute("position", new gt(i, 3)), n.setAttribute("color", new gt(s, 3));
      let l = new Ie({
        vertexColors: !0,
        depthTest: !1,
        depthWrite: !1,
        toneMapped: !1,
        transparent: !0
      });
      super(n, l), this.isSkeletonHelper = !0, this.type = "SkeletonHelper", this.root = t, 
      this.bones = e, this.matrix = t.matrixWorld, this.matrixAutoUpdate = !1;
    }
    updateMatrixWorld(t) {
      let e = this.bones, n = this.geometry, i = n.getAttribute("position");
      uc.copy(this.root.matrixWorld).invert();
      for (let s = 0, a = 0; s < e.length; s++) {
        let o = e[s];
        o.parent && o.parent.isBone && (za.multiplyMatrices(uc, o.matrixWorld), Kn.setFromMatrixPosition(za), 
        i.setXYZ(a, Kn.x, Kn.y, Kn.z), za.multiplyMatrices(uc, o.parent.matrixWorld), Kn.setFromMatrixPosition(za), 
        i.setXYZ(a + 1, Kn.x, Kn.y, Kn.z), a += 2);
      }
      n.getAttribute("position").needsUpdate = !0, super.updateMatrixWorld(t);
    }
    dispose() {
      this.geometry.dispose(), this.material.dispose();
    }
  };
  function Tp(r) {
    let t = [];
    r.isBone === !0 && t.push(r);
    for (let e = 0; e < r.children.length; e++) t.push.apply(t, Tp(r.children[e]));
    return t;
  }
  var $h = class extends Zt {
    constructor(t, e, n) {
      let i = new zr(e, 4, 2), s = new Ze({
        wireframe: !0,
        fog: !1,
        toneMapped: !1
      });
      super(i, s), this.light = t, this.color = n, this.type = "PointLightHelper", this.matrix = this.light.matrixWorld, 
      this.matrixAutoUpdate = !1, this.update();
    }
    dispose() {
      this.geometry.dispose(), this.material.dispose();
    }
    update() {
      this.light.updateWorldMatrix(!0, !1), this.color !== void 0 ? this.material.color.set(this.color) : this.material.color.copy(this.light.color);
    }
  }, yy = new A, rf = new ct, af = new ct, Kh = class extends Qt {
    constructor(t, e, n) {
      super(), this.light = t, this.matrix = t.matrixWorld, this.matrixAutoUpdate = !1, 
      this.color = n, this.type = "HemisphereLightHelper";
      let i = new Br(e);
      i.rotateY(Math.PI * .5), this.material = new Ze({
        wireframe: !0,
        fog: !1,
        toneMapped: !1
      }), this.color === void 0 && (this.material.vertexColors = !0);
      let s = i.getAttribute("position"), a = new Float32Array(s.count * 3);
      i.setAttribute("color", new Kt(a, 3)), this.add(new Zt(i, this.material)), this.update();
    }
    dispose() {
      this.children[0].geometry.dispose(), this.children[0].material.dispose();
    }
    update() {
      let t = this.children[0];
      if (this.color !== void 0) this.material.color.set(this.color); else {
        let e = t.geometry.getAttribute("color");
        rf.copy(this.light.color), af.copy(this.light.groundColor);
        for (let n = 0, i = e.count; n < i; n++) {
          let s = n < i / 2 ? rf : af;
          e.setXYZ(n, s.r, s.g, s.b);
        }
        e.needsUpdate = !0;
      }
      this.light.updateWorldMatrix(!0, !1), t.lookAt(yy.setFromMatrixPosition(this.light.matrixWorld).negate());
    }
  }, Qh = class extends on {
    constructor(t = 10, e = 10, n = 4473924, i = 8947848) {
      n = new ct(n), i = new ct(i);
      let s = e / 2, a = t / e, o = t / 2, l = [], c = [];
      for (let d = 0, f = 0, m = -o; d <= e; d++, m += a) {
        l.push(-o, 0, m, o, 0, m), l.push(m, 0, -o, m, 0, o);
        let _ = d === s ? n : i;
        _.toArray(c, f), f += 3, _.toArray(c, f), f += 3, _.toArray(c, f), f += 3, _.toArray(c, f), 
        f += 3;
      }
      let h = new Ot;
      h.setAttribute("position", new gt(l, 3)), h.setAttribute("color", new gt(c, 3));
      let u = new Ie({
        vertexColors: !0,
        toneMapped: !1
      });
      super(h, u), this.type = "GridHelper";
    }
    dispose() {
      this.geometry.dispose(), this.material.dispose();
    }
  }, jh = class extends on {
    constructor(t = 10, e = 16, n = 8, i = 64, s = 4473924, a = 8947848) {
      s = new ct(s), a = new ct(a);
      let o = [], l = [];
      if (e > 1) for (let u = 0; u < e; u++) {
        let d = u / e * (Math.PI * 2), f = Math.sin(d) * t, m = Math.cos(d) * t;
        o.push(0, 0, 0), o.push(f, 0, m);
        let _ = u & 1 ? s : a;
        l.push(_.r, _.g, _.b), l.push(_.r, _.g, _.b);
      }
      for (let u = 0; u < n; u++) {
        let d = u & 1 ? s : a, f = t - t / n * u;
        for (let m = 0; m < i; m++) {
          let _ = m / i * (Math.PI * 2), g = Math.sin(_) * f, p = Math.cos(_) * f;
          o.push(g, 0, p), l.push(d.r, d.g, d.b), _ = (m + 1) / i * (Math.PI * 2), g = Math.sin(_) * f, 
          p = Math.cos(_) * f, o.push(g, 0, p), l.push(d.r, d.g, d.b);
        }
      }
      let c = new Ot;
      c.setAttribute("position", new gt(o, 3)), c.setAttribute("color", new gt(l, 3));
      let h = new Ie({
        vertexColors: !0,
        toneMapped: !1
      });
      super(c, h), this.type = "PolarGridHelper";
    }
    dispose() {
      this.geometry.dispose(), this.material.dispose();
    }
  }, of = new A, Va = new A, lf = new A, tu = class extends Qt {
    constructor(t, e, n) {
      super(), this.light = t, this.matrix = t.matrixWorld, this.matrixAutoUpdate = !1, 
      this.color = n, this.type = "DirectionalLightHelper", e === void 0 && (e = 1);
      let i = new Ot;
      i.setAttribute("position", new gt([ -e, e, 0, e, e, 0, e, -e, 0, -e, -e, 0, -e, e, 0 ], 3));
      let s = new Ie({
        fog: !1,
        toneMapped: !1
      });
      this.lightPlane = new Mn(i, s), this.add(this.lightPlane), i = new Ot, i.setAttribute("position", new gt([ 0, 0, 0, 0, 0, 1 ], 3)), 
      this.targetLine = new Mn(i, s), this.add(this.targetLine), this.update();
    }
    dispose() {
      this.lightPlane.geometry.dispose(), this.lightPlane.material.dispose(), this.targetLine.geometry.dispose(), 
      this.targetLine.material.dispose();
    }
    update() {
      this.light.updateWorldMatrix(!0, !1), this.light.target.updateWorldMatrix(!0, !1), 
      of.setFromMatrixPosition(this.light.matrixWorld), Va.setFromMatrixPosition(this.light.target.matrixWorld), 
      lf.subVectors(Va, of), this.lightPlane.lookAt(Va), this.color !== void 0 ? (this.lightPlane.material.color.set(this.color), 
      this.targetLine.material.color.set(this.color)) : (this.lightPlane.material.color.copy(this.light.color), 
      this.targetLine.material.color.copy(this.light.color)), this.targetLine.lookAt(Va), 
      this.targetLine.scale.z = lf.length();
    }
  }, ka = new A, ue = new Ss, eu = class extends on {
    constructor(t) {
      let e = new Ot, n = new Ie({
        color: 16777215,
        vertexColors: !0,
        toneMapped: !1
      }), i = [], s = [], a = {};
      o("n1", "n2"), o("n2", "n4"), o("n4", "n3"), o("n3", "n1"), o("f1", "f2"), o("f2", "f4"), 
      o("f4", "f3"), o("f3", "f1"), o("n1", "f1"), o("n2", "f2"), o("n3", "f3"), o("n4", "f4"), 
      o("p", "n1"), o("p", "n2"), o("p", "n3"), o("p", "n4"), o("u1", "u2"), o("u2", "u3"), 
      o("u3", "u1"), o("c", "t"), o("p", "c"), o("cn1", "cn2"), o("cn3", "cn4"), o("cf1", "cf2"), 
      o("cf3", "cf4");
      function o(m, _) {
        l(m), l(_);
      }
      function l(m) {
        i.push(0, 0, 0), s.push(0, 0, 0), a[m] === void 0 && (a[m] = []), a[m].push(i.length / 3 - 1);
      }
      e.setAttribute("position", new gt(i, 3)), e.setAttribute("color", new gt(s, 3)), 
      super(e, n), this.type = "CameraHelper", this.camera = t, this.camera.updateProjectionMatrix && this.camera.updateProjectionMatrix(), 
      this.matrix = t.matrixWorld, this.matrixAutoUpdate = !1, this.pointMap = a, this.update();
      let c = new ct(16755200), h = new ct(16711680), u = new ct(43775), d = new ct(16777215), f = new ct(3355443);
      this.setColors(c, h, u, d, f);
    }
    setColors(t, e, n, i, s) {
      let o = this.geometry.getAttribute("color");
      o.setXYZ(0, t.r, t.g, t.b), o.setXYZ(1, t.r, t.g, t.b), o.setXYZ(2, t.r, t.g, t.b), 
      o.setXYZ(3, t.r, t.g, t.b), o.setXYZ(4, t.r, t.g, t.b), o.setXYZ(5, t.r, t.g, t.b), 
      o.setXYZ(6, t.r, t.g, t.b), o.setXYZ(7, t.r, t.g, t.b), o.setXYZ(8, t.r, t.g, t.b), 
      o.setXYZ(9, t.r, t.g, t.b), o.setXYZ(10, t.r, t.g, t.b), o.setXYZ(11, t.r, t.g, t.b), 
      o.setXYZ(12, t.r, t.g, t.b), o.setXYZ(13, t.r, t.g, t.b), o.setXYZ(14, t.r, t.g, t.b), 
      o.setXYZ(15, t.r, t.g, t.b), o.setXYZ(16, t.r, t.g, t.b), o.setXYZ(17, t.r, t.g, t.b), 
      o.setXYZ(18, t.r, t.g, t.b), o.setXYZ(19, t.r, t.g, t.b), o.setXYZ(20, t.r, t.g, t.b), 
      o.setXYZ(21, t.r, t.g, t.b), o.setXYZ(22, t.r, t.g, t.b), o.setXYZ(23, t.r, t.g, t.b), 
      o.setXYZ(24, e.r, e.g, e.b), o.setXYZ(25, e.r, e.g, e.b), o.setXYZ(26, e.r, e.g, e.b), 
      o.setXYZ(27, e.r, e.g, e.b), o.setXYZ(28, e.r, e.g, e.b), o.setXYZ(29, e.r, e.g, e.b), 
      o.setXYZ(30, e.r, e.g, e.b), o.setXYZ(31, e.r, e.g, e.b), o.setXYZ(32, n.r, n.g, n.b), 
      o.setXYZ(33, n.r, n.g, n.b), o.setXYZ(34, n.r, n.g, n.b), o.setXYZ(35, n.r, n.g, n.b), 
      o.setXYZ(36, n.r, n.g, n.b), o.setXYZ(37, n.r, n.g, n.b), o.setXYZ(38, i.r, i.g, i.b), 
      o.setXYZ(39, i.r, i.g, i.b), o.setXYZ(40, s.r, s.g, s.b), o.setXYZ(41, s.r, s.g, s.b), 
      o.setXYZ(42, s.r, s.g, s.b), o.setXYZ(43, s.r, s.g, s.b), o.setXYZ(44, s.r, s.g, s.b), 
      o.setXYZ(45, s.r, s.g, s.b), o.setXYZ(46, s.r, s.g, s.b), o.setXYZ(47, s.r, s.g, s.b), 
      o.setXYZ(48, s.r, s.g, s.b), o.setXYZ(49, s.r, s.g, s.b), o.needsUpdate = !0;
    }
    update() {
      let t = this.geometry, e = this.pointMap, n = 1, i = 1;
      ue.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse), pe("c", e, t, ue, 0, 0, -1), 
      pe("t", e, t, ue, 0, 0, 1), pe("n1", e, t, ue, -n, -i, -1), pe("n2", e, t, ue, n, -i, -1), 
      pe("n3", e, t, ue, -n, i, -1), pe("n4", e, t, ue, n, i, -1), pe("f1", e, t, ue, -n, -i, 1), 
      pe("f2", e, t, ue, n, -i, 1), pe("f3", e, t, ue, -n, i, 1), pe("f4", e, t, ue, n, i, 1), 
      pe("u1", e, t, ue, n * .7, i * 1.1, -1), pe("u2", e, t, ue, -n * .7, i * 1.1, -1), 
      pe("u3", e, t, ue, 0, i * 2, -1), pe("cf1", e, t, ue, -n, 0, 1), pe("cf2", e, t, ue, n, 0, 1), 
      pe("cf3", e, t, ue, 0, -i, 1), pe("cf4", e, t, ue, 0, i, 1), pe("cn1", e, t, ue, -n, 0, -1), 
      pe("cn2", e, t, ue, n, 0, -1), pe("cn3", e, t, ue, 0, -i, -1), pe("cn4", e, t, ue, 0, i, -1), 
      t.getAttribute("position").needsUpdate = !0;
    }
    dispose() {
      this.geometry.dispose(), this.material.dispose();
    }
  };
  function pe(r, t, e, n, i, s, a) {
    ka.set(i, s, a).unproject(n);
    let o = t[r];
    if (o !== void 0) {
      let l = e.getAttribute("position");
      for (let c = 0, h = o.length; c < h; c++) l.setXYZ(o[c], ka.x, ka.y, ka.z);
    }
  }
  var Ha = new Pe, nu = class extends on {
    constructor(t, e = 16776960) {
      let n = new Uint16Array([ 0, 1, 1, 2, 2, 3, 3, 0, 4, 5, 5, 6, 6, 7, 7, 4, 0, 4, 1, 5, 2, 6, 3, 7 ]), i = new Float32Array(8 * 3), s = new Ot;
      s.setIndex(new Kt(n, 1)), s.setAttribute("position", new Kt(i, 3)), super(s, new Ie({
        color: e,
        toneMapped: !1
      })), this.object = t, this.type = "BoxHelper", this.matrixAutoUpdate = !1, this.update();
    }
    update(t) {
      if (t !== void 0 && console.warn("THREE.BoxHelper: .update() has no longer arguments."), 
      this.object !== void 0 && Ha.setFromObject(this.object), Ha.isEmpty()) return;
      let e = Ha.min, n = Ha.max, i = this.geometry.attributes.position, s = i.array;
      s[0] = n.x, s[1] = n.y, s[2] = n.z, s[3] = e.x, s[4] = n.y, s[5] = n.z, s[6] = e.x, 
      s[7] = e.y, s[8] = n.z, s[9] = n.x, s[10] = e.y, s[11] = n.z, s[12] = n.x, s[13] = n.y, 
      s[14] = e.z, s[15] = e.x, s[16] = n.y, s[17] = e.z, s[18] = e.x, s[19] = e.y, s[20] = e.z, 
      s[21] = n.x, s[22] = e.y, s[23] = e.z, i.needsUpdate = !0, this.geometry.computeBoundingSphere();
    }
    setFromObject(t) {
      return this.object = t, this.update(), this;
    }
    copy(t, e) {
      return super.copy(t, e), this.object = t.object, this;
    }
    dispose() {
      this.geometry.dispose(), this.material.dispose();
    }
  }, iu = class extends on {
    constructor(t, e = 16776960) {
      let n = new Uint16Array([ 0, 1, 1, 2, 2, 3, 3, 0, 4, 5, 5, 6, 6, 7, 7, 4, 0, 4, 1, 5, 2, 6, 3, 7 ]), i = [ 1, 1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1 ], s = new Ot;
      s.setIndex(new Kt(n, 1)), s.setAttribute("position", new gt(i, 3)), super(s, new Ie({
        color: e,
        toneMapped: !1
      })), this.box = t, this.type = "Box3Helper", this.geometry.computeBoundingSphere();
    }
    updateMatrixWorld(t) {
      let e = this.box;
      e.isEmpty() || (e.getCenter(this.position), e.getSize(this.scale), this.scale.multiplyScalar(.5), 
      super.updateMatrixWorld(t));
    }
    dispose() {
      this.geometry.dispose(), this.material.dispose();
    }
  }, su = class extends Mn {
    constructor(t, e = 1, n = 16776960) {
      let i = n, s = [ 1, -1, 0, -1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0, -1, -1, 0, 1, -1, 0, 1, 1, 0 ], a = new Ot;
      a.setAttribute("position", new gt(s, 3)), a.computeBoundingSphere(), super(a, new Ie({
        color: i,
        toneMapped: !1
      })), this.type = "PlaneHelper", this.plane = t, this.size = e;
      let o = [ 1, 1, 0, -1, 1, 0, -1, -1, 0, 1, 1, 0, -1, -1, 0, 1, -1, 0 ], l = new Ot;
      l.setAttribute("position", new gt(o, 3)), l.computeBoundingSphere(), this.add(new Zt(l, new Ze({
        color: i,
        opacity: .2,
        transparent: !0,
        depthWrite: !1,
        toneMapped: !1
      })));
    }
    updateMatrixWorld(t) {
      this.position.set(0, 0, 0), this.scale.set(.5 * this.size, .5 * this.size, 1), this.lookAt(this.plane.normal), 
      this.translateZ(-this.plane.constant), super.updateMatrixWorld(t);
    }
    dispose() {
      this.geometry.dispose(), this.material.dispose(), this.children[0].geometry.dispose(), 
      this.children[0].material.dispose();
    }
  }, cf = new A, Ga, dc, ru = class extends Qt {
    constructor(t = new A(0, 0, 1), e = new A(0, 0, 0), n = 1, i = 16776960, s = n * .2, a = s * .2) {
      super(), this.type = "ArrowHelper", Ga === void 0 && (Ga = new Ot, Ga.setAttribute("position", new gt([ 0, 0, 0, 0, 1, 0 ], 3)), 
      dc = new As(0, .5, 1, 5, 1), dc.translate(0, -.5, 0)), this.position.copy(e), this.line = new Mn(Ga, new Ie({
        color: i,
        toneMapped: !1
      })), this.line.matrixAutoUpdate = !1, this.add(this.line), this.cone = new Zt(dc, new Ze({
        color: i,
        toneMapped: !1
      })), this.cone.matrixAutoUpdate = !1, this.add(this.cone), this.setDirection(t), 
      this.setLength(n, s, a);
    }
    setDirection(t) {
      if (t.y > .99999) this.quaternion.set(0, 0, 0, 1); else if (t.y < -.99999) this.quaternion.set(1, 0, 0, 0); else {
        cf.set(t.z, 0, -t.x).normalize();
        let e = Math.acos(t.y);
        this.quaternion.setFromAxisAngle(cf, e);
      }
    }
    setLength(t, e = t * .2, n = e * .2) {
      this.line.scale.set(1, Math.max(1e-4, t - e), 1), this.line.updateMatrix(), this.cone.scale.set(n, e, n), 
      this.cone.position.y = t, this.cone.updateMatrix();
    }
    setColor(t) {
      this.line.material.color.set(t), this.cone.material.color.set(t);
    }
    copy(t) {
      return super.copy(t, !1), this.line.copy(t.line), this.cone.copy(t.cone), this;
    }
    dispose() {
      this.line.geometry.dispose(), this.line.material.dispose(), this.cone.geometry.dispose(), 
      this.cone.material.dispose();
    }
  }, au = class extends on {
    constructor(t = 1) {
      let e = [ 0, 0, 0, t, 0, 0, 0, 0, 0, 0, t, 0, 0, 0, 0, 0, 0, t ], n = [ 1, 0, 0, 1, .6, 0, 0, 1, 0, .6, 1, 0, 0, 0, 1, 0, .6, 1 ], i = new Ot;
      i.setAttribute("position", new gt(e, 3)), i.setAttribute("color", new gt(n, 3));
      let s = new Ie({
        vertexColors: !0,
        toneMapped: !1
      });
      super(i, s), this.type = "AxesHelper";
    }
    setColors(t, e, n) {
      let i = new ct, s = this.geometry.attributes.color.array;
      return i.set(t), i.toArray(s, 0), i.toArray(s, 3), i.set(e), i.toArray(s, 6), i.toArray(s, 9), 
      i.set(n), i.toArray(s, 12), i.toArray(s, 15), this.geometry.attributes.color.needsUpdate = !0, 
      this;
    }
    dispose() {
      this.geometry.dispose(), this.material.dispose();
    }
  }, ou = class {
    constructor() {
      this.type = "ShapePath", this.color = new ct, this.subPaths = [], this.currentPath = null;
    }
    moveTo(t, e) {
      return this.currentPath = new Oi, this.subPaths.push(this.currentPath), this.currentPath.moveTo(t, e), 
      this;
    }
    lineTo(t, e) {
      return this.currentPath.lineTo(t, e), this;
    }
    quadraticCurveTo(t, e, n, i) {
      return this.currentPath.quadraticCurveTo(t, e, n, i), this;
    }
    bezierCurveTo(t, e, n, i, s, a) {
      return this.currentPath.bezierCurveTo(t, e, n, i, s, a), this;
    }
    splineThru(t) {
      return this.currentPath.splineThru(t), this;
    }
    toShapes(t) {
      function e(p) {
        let v = [];
        for (let x = 0, M = p.length; x < M; x++) {
          let C = p[x], w = new Bn;
          w.curves = C.curves, v.push(w);
        }
        return v;
      }
      function n(p, v) {
        let x = v.length, M = !1;
        for (let C = x - 1, w = 0; w < x; C = w++) {
          let R = v[C], L = v[w], y = L.x - R.x, b = L.y - R.y;
          if (Math.abs(b) > Number.EPSILON) {
            if (b < 0 && (R = v[w], y = -y, L = v[C], b = -b), p.y < R.y || p.y > L.y) continue;
            if (p.y === R.y) {
              if (p.x === R.x) return !0;
            } else {
              let D = b * (p.x - R.x) - y * (p.y - R.y);
              if (D === 0) return !0;
              if (D < 0) continue;
              M = !M;
            }
          } else {
            if (p.y !== R.y) continue;
            if (L.x <= p.x && p.x <= R.x || R.x <= p.x && p.x <= L.x) return !0;
          }
        }
        return M;
      }
      let i = yn.isClockWise, s = this.subPaths;
      if (s.length === 0) return [];
      let a, o, l, c = [];
      if (s.length === 1) return o = s[0], l = new Bn, l.curves = o.curves, c.push(l), 
      c;
      let h = !i(s[0].getPoints());
      h = t ? !h : h;
      let u = [], d = [], f = [], m = 0, _;
      d[m] = void 0, f[m] = [];
      for (let p = 0, v = s.length; p < v; p++) o = s[p], _ = o.getPoints(), a = i(_), 
      a = t ? !a : a, a ? (!h && d[m] && m++, d[m] = {
        s: new Bn,
        p: _
      }, d[m].s.curves = o.curves, h && m++, f[m] = []) : f[m].push({
        h: o,
        p: _[0]
      });
      if (!d[0]) return e(s);
      if (d.length > 1) {
        let p = !1, v = 0;
        for (let x = 0, M = d.length; x < M; x++) u[x] = [];
        for (let x = 0, M = d.length; x < M; x++) {
          let C = f[x];
          for (let w = 0; w < C.length; w++) {
            let R = C[w], L = !0;
            for (let y = 0; y < d.length; y++) n(R.p, d[y].p) && (x !== y && v++, L ? (L = !1, 
            u[y].push(R)) : p = !0);
            L && u[x].push(R);
          }
        }
        v > 0 && p === !1 && (f = u);
      }
      let g;
      for (let p = 0, v = d.length; p < v; p++) {
        l = d[p].s, c.push(l), g = f[p];
        for (let x = 0, M = g.length; x < M; x++) l.holes.push(g[x].h);
      }
      return c;
    }
  };
  typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", {
    detail: {
      revision: ll
    }
  }));
  typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = ll);
  var yl = {
    name: "CopyShader",
    uniforms: {
      tDiffuse: {
        value: null
      },
      opacity: {
        value: 1
      }
    },
    vertexShader: `\n\n\t\tvarying vec2 vUv;\n\n\t\tvoid main() {\n\n\t\t\tvUv = uv;\n\t\t\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n\t\t}`,
    fragmentShader: `\n\n\t\tuniform float opacity;\n\n\t\tuniform sampler2D tDiffuse;\n\n\t\tvarying vec2 vUv;\n\n\t\tvoid main() {\n\n\t\t\tvec4 texel = texture2D( tDiffuse, vUv );\n\t\t\tgl_FragColor = opacity * texel;\n\n\n\t\t}`
  };
  var nn = class {
    constructor() {
      this.isPass = !0, this.enabled = !0, this.needsSwap = !0, this.clear = !1, this.renderToScreen = !1;
    }
    setSize() {}
    render() {
      console.error("THREE.Pass: .render() must be implemented in derived pass.");
    }
    dispose() {}
  }, My = new aQz(-1, 1, 1, -1, 0, 1), Au = class extends Ot {
    constructor() {
      super(), this.setAttribute("position", new gt([ -1, 3, 0, -1, -1, 0, 3, -1, 0 ], 3)), 
      this.setAttribute("uv", new gt([ 0, 2, 0, 0, 2, 0 ], 2));
    }
  }, Sy = new Au, di = class {
    constructor(t) {
      this._mesh = new Zt(Sy, t);
    }
    dispose() {
      this._mesh.geometry.dispose();
    }
    render(t) {
      t.render(this._mesh, My);
    }
    get material() {
      return this._mesh.material;
    }
    set material(t) {
      this._mesh.material = t;
    }
  };
  var Ds = class extends nn {
    constructor(t, e) {
      super(), this.textureID = e !== void 0 ? e : "tDiffuse", t instanceof _e ? (this.uniforms = t.uniforms, 
      this.material = t) : t && (this.uniforms = Wn.clone(t.uniforms), this.material = new _e({
        name: t.name !== void 0 ? t.name : "unspecified",
        defines: Object.assign({}, t.defines),
        uniforms: this.uniforms,
        vertexShader: t.vertexShader,
        fragmentShader: t.fragmentShader
      })), this.fsQuad = new di(this.material);
    }
    render(t, e, n) {
      this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), 
      this.fsQuad.material = this.material, this.renderToScreen ? (t.setRenderTarget(null), 
      this.fsQuad.render(t)) : (t.setRenderTarget(e), this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), 
      this.fsQuad.render(t));
    }
    dispose() {
      this.material.dispose(), this.fsQuad.dispose();
    }
  };
  var Jr = class extends nn {
    constructor(t, e) {
      super(), this.scene = t, this.camera = e, this.clear = !0, this.needsSwap = !1, 
      this.inverse = !1;
    }
    render(t, e, n) {
      let i = t.getContext(), s = t.state;
      s.buffers.color.setMask(!1), s.buffers.depth.setMask(!1), s.buffers.color.setLocked(!0), 
      s.buffers.depth.setLocked(!0);
      let a, o;
      this.inverse ? (a = 0, o = 1) : (a = 1, o = 0), s.buffers.stencil.setTest(!0), s.buffers.stencil.setOp(i.REPLACE, i.REPLACE, i.REPLACE), 
      s.buffers.stencil.setFunc(i.ALWAYS, a, 4294967295), s.buffers.stencil.setClear(o), 
      s.buffers.stencil.setLocked(!0), t.setRenderTarget(n), this.clear && t.clear(), 
      t.render(this.scene, this.camera), t.setRenderTarget(e), this.clear && t.clear(), 
      t.render(this.scene, this.camera), s.buffers.color.setLocked(!1), s.buffers.depth.setLocked(!1), 
      s.buffers.color.setMask(!0), s.buffers.depth.setMask(!0), s.buffers.stencil.setLocked(!1), 
      s.buffers.stencil.setFunc(i.EQUAL, 1, 4294967295), s.buffers.stencil.setOp(i.KEEP, i.KEEP, i.KEEP), 
      s.buffers.stencil.setLocked(!0);
    }
  }, Ml = class extends nn {
    constructor() {
      super(), this.needsSwap = !1;
    }
    render(t) {
      t.state.buffers.stencil.setLocked(!1), t.state.buffers.stencil.setTest(!1);
    }
  };
  var Sl = class {
    constructor(t, e) {
      if (this.renderer = t, this._pixelRatio = t.getPixelRatio(), e === void 0) {
        let n = t.getSize(new X);
        this._width = n.width, this._height = n.height, e = new Me(this._width * this._pixelRatio, this._height * this._pixelRatio, {
          type: Le
        }), e.texture.name = "EffectComposer.rt1";
      } else this._width = e.width, this._height = e.height;
      this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", 
      this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2, this.renderToScreen = !0, 
      this.passes = [], this.copyPass = new Ds(yl), this.copyPass.material.blending = fn, 
      this.clock = new Ps;
    }
    swapBuffers() {
      let t = this.readBuffer;
      this.readBuffer = this.writeBuffer, this.writeBuffer = t;
    }
    addPass(t) {
      this.passes.push(t), t.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
    }
    insertPass(t, e) {
      this.passes.splice(e, 0, t), t.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
    }
    removePass(t) {
      let e = this.passes.indexOf(t);
      e !== -1 && this.passes.splice(e, 1);
    }
    isLastEnabledPass(t) {
      for (let e = t + 1; e < this.passes.length; e++) if (this.passes[e].enabled) return !1;
      return !0;
    }
    render(t) {
      t === void 0 && (t = this.clock.getDelta());
      let e = this.renderer.getRenderTarget(), n = !1;
      for (let i = 0, s = this.passes.length; i < s; i++) {
        let a = this.passes[i];
        if (a.enabled !== !1) {
          if (a.renderToScreen = this.renderToScreen && this.isLastEnabledPass(i), a.render(this.renderer, this.writeBuffer, this.readBuffer, t, n), 
          a.needsSwap) {
            if (n) {
              let o = this.renderer.getContext(), l = this.renderer.state.buffers.stencil;
              l.setFunc(o.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, t), 
              l.setFunc(o.EQUAL, 1, 4294967295);
            }
            this.swapBuffers();
          }
          Jr !== void 0 && (a instanceof Jr ? n = !0 : a instanceof Ml && (n = !1));
        }
      }
      this.renderer.setRenderTarget(e);
    }
    reset(t) {
      if (t === void 0) {
        let e = this.renderer.getSize(new X);
        this._pixelRatio = this.renderer.getPixelRatio(), this._width = e.width, this._height = e.height, 
        t = this.renderTarget1.clone(), t.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
      }
      this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.renderTarget1 = t, 
      this.renderTarget2 = t.clone(), this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2;
    }
    setSize(t, e) {
      this._width = t, this._height = e;
      let n = this._width * this._pixelRatio, i = this._height * this._pixelRatio;
      this.renderTarget1.setSize(n, i), this.renderTarget2.setSize(n, i);
      for (let s = 0; s < this.passes.length; s++) this.passes[s].setSize(n, i);
    }
    setPixelRatio(t) {
      this._pixelRatio = t, this.setSize(this._width, this._height);
    }
    dispose() {
      this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose();
    }
  };
  var bl = class extends nn {
    constructor(t, e, n = null, i = null, s = null) {
      super(), this.scene = t, this.camera = e, this.overrideMaterial = n, this.clearColor = i, 
      this.clearAlpha = s, this.clear = !0, this.clearDepth = !1, this.needsSwap = !1, 
      this._oldClearColor = new ct;
    }
    render(t, e, n) {
      let i = t.autoClear;
      t.autoClear = !1;
      let s, a;
      this.overrideMaterial !== null && (a = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), 
      this.clearColor !== null && (t.getClearColor(this._oldClearColor), t.setClearColor(this.clearColor)), 
      this.clearAlpha !== null && (s = t.getClearAlpha(), t.setClearAlpha(this.clearAlpha)), 
      this.clearDepth == !0 && t.clearDepth(), t.setRenderTarget(this.renderToScreen ? null : n), 
      this.clear === !0 && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), 
      t.render(this.scene, this.camera), this.clearColor !== null && t.setClearColor(this._oldClearColor), 
      this.clearAlpha !== null && t.setClearAlpha(s), this.overrideMaterial !== null && (this.scene.overrideMaterial = a), 
      t.autoClear = i;
    }
  };
  var wp = {
    name: "LuminosityHighPassShader",
    shaderID: "luminosityHighPass",
    uniforms: {
      tDiffuse: {
        value: null
      },
      luminosityThreshold: {
        value: 1
      },
      smoothWidth: {
        value: 1
      },
      defaultColor: {
        value: new ct(0)
      },
      defaultOpacity: {
        value: 0
      }
    },
    vertexShader: `\n\n\t\tvarying vec2 vUv;\n\n\t\tvoid main() {\n\n\t\t\tvUv = uv;\n\n\t\t\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n\t\t}`,
    fragmentShader: `\n\n\t\tuniform sampler2D tDiffuse;\n\t\tuniform vec3 defaultColor;\n\t\tuniform float defaultOpacity;\n\t\tuniform float luminosityThreshold;\n\t\tuniform float smoothWidth;\n\n\t\tvarying vec2 vUv;\n\n\t\tvoid main() {\n\n\t\t\tvec4 texel = texture2D( tDiffuse, vUv );\n\n\t\t\tvec3 luma = vec3( 0.299, 0.587, 0.114 );\n\n\t\t\tfloat v = dot( texel.xyz, luma );\n\n\t\t\tvec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );\n\n\t\t\tfloat alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );\n\n\t\t\tgl_FragColor = mix( outputColor, texel, alpha );\n\n\t\t}`
  };
  var Ns = class r extends nn {
    constructor(t, e, n, i) {
      super(), this.strength = e !== void 0 ? e : 1, this.radius = n, this.threshold = i, 
      this.resolution = t !== void 0 ? new X(t.x, t.y) : new X(256, 256), this.clearColor = new ct(0, 0, 0), 
      this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
      let s = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
      this.renderTargetBright = new Me(s, a, {
        type: Le
      }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = !1;
      for (let u = 0; u < this.nMips; u++) {
        let d = new Me(s, a, {
          type: Le
        });
        d.texture.name = "UnrealBloomPass.h" + u, d.texture.generateMipmaps = !1, this.renderTargetsHorizontal.push(d);
        let f = new Me(s, a, {
          type: Le
        });
        f.texture.name = "UnrealBloomPass.v" + u, f.texture.generateMipmaps = !1, this.renderTargetsVertical.push(f), 
        s = Math.round(s / 2), a = Math.round(a / 2);
      }
      let o = wp;
      this.highPassUniforms = Wn.clone(o.uniforms), this.highPassUniforms.luminosityThreshold.value = i, 
      this.highPassUniforms.smoothWidth.value = .01, this.materialHighPassFilter = new _e({
        uniforms: this.highPassUniforms,
        vertexShader: o.vertexShader,
        fragmentShader: o.fragmentShader
      }), this.separableBlurMaterials = [];
      let l = [ 3, 5, 7, 9, 11 ];
      s = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
      for (let u = 0; u < this.nMips; u++) this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])), 
      this.separableBlurMaterials[u].uniforms.invSize.value = new X(1 / s, 1 / a), s = Math.round(s / 2), 
      a = Math.round(a / 2);
      this.compositeMaterial = this.getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture, 
      this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, 
      this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture, 
      this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, 
      this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture, 
      this.compositeMaterial.uniforms.bloomStrength.value = e, this.compositeMaterial.uniforms.bloomRadius.value = .1;
      let c = [ 1, .8, .6, .4, .2 ];
      this.compositeMaterial.uniforms.bloomFactors.value = c, this.bloomTintColors = [ new A(1, 1, 1), new A(1, 1, 1), new A(1, 1, 1), new A(1, 1, 1), new A(1, 1, 1) ], 
      this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors;
      let h = yl;
      this.copyUniforms = Wn.clone(h.uniforms), this.blendMaterial = new _e({
        uniforms: this.copyUniforms,
        vertexShader: h.vertexShader,
        fragmentShader: h.fragmentShader,
        blending: nr,
        depthTest: !1,
        depthWrite: !1,
        transparent: !0
      }), this.enabled = !0, this.needsSwap = !1, this._oldClearColor = new ct, this.oldClearAlpha = 1, 
      this.basic = new Ze, this.fsQuad = new di(null);
    }
    dispose() {
      for (let t = 0; t < this.renderTargetsHorizontal.length; t++) this.renderTargetsHorizontal[t].dispose();
      for (let t = 0; t < this.renderTargetsVertical.length; t++) this.renderTargetsVertical[t].dispose();
      this.renderTargetBright.dispose();
      for (let t = 0; t < this.separableBlurMaterials.length; t++) this.separableBlurMaterials[t].dispose();
      this.compositeMaterial.dispose(), this.blendMaterial.dispose(), this.basic.dispose(), 
      this.fsQuad.dispose();
    }
    setSize(t, e) {
      let n = Math.round(t / 2), i = Math.round(e / 2);
      this.renderTargetBright.setSize(n, i);
      for (let s = 0; s < this.nMips; s++) this.renderTargetsHorizontal[s].setSize(n, i), 
      this.renderTargetsVertical[s].setSize(n, i), this.separableBlurMaterials[s].uniforms.invSize.value = new X(1 / n, 1 / i), 
      n = Math.round(n / 2), i = Math.round(i / 2);
    }
    render(t, e, n, i, s) {
      t.getClearColor(this._oldClearColor), this.oldClearAlpha = t.getClearAlpha();
      let a = t.autoClear;
      t.autoClear = !1, t.setClearColor(this.clearColor, 0), s && t.state.buffers.stencil.setTest(!1), 
      this.renderToScreen && (this.fsQuad.material = this.basic, this.basic.map = n.texture, 
      t.setRenderTarget(null), t.clear(), this.fsQuad.render(t)), this.highPassUniforms.tDiffuse.value = n.texture, 
      this.highPassUniforms.luminosityThreshold.value = this.threshold, this.fsQuad.material = this.materialHighPassFilter, 
      t.setRenderTarget(this.renderTargetBright), t.clear(), this.fsQuad.render(t);
      let o = this.renderTargetBright;
      for (let l = 0; l < this.nMips; l++) this.fsQuad.material = this.separableBlurMaterials[l], 
      this.separableBlurMaterials[l].uniforms.colorTexture.value = o.texture, this.separableBlurMaterials[l].uniforms.direction.value = r.BlurDirectionX, 
      t.setRenderTarget(this.renderTargetsHorizontal[l]), t.clear(), this.fsQuad.render(t), 
      this.separableBlurMaterials[l].uniforms.colorTexture.value = this.renderTargetsHorizontal[l].texture, 
      this.separableBlurMaterials[l].uniforms.direction.value = r.BlurDirectionY, t.setRenderTarget(this.renderTargetsVertical[l]), 
      t.clear(), this.fsQuad.render(t), o = this.renderTargetsVertical[l];
      this.fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, 
      this.compositeMaterial.uniforms.bloomRadius.value = this.radius, this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, 
      t.setRenderTarget(this.renderTargetsHorizontal[0]), t.clear(), this.fsQuad.render(t), 
      this.fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture, 
      s && t.state.buffers.stencil.setTest(!0), this.renderToScreen ? (t.setRenderTarget(null), 
      this.fsQuad.render(t)) : (t.setRenderTarget(n), this.fsQuad.render(t)), t.setClearColor(this._oldClearColor, this.oldClearAlpha), 
      t.autoClear = a;
    }
    getSeperableBlurMaterial(t) {
      let e = [];
      for (let n = 0; n < t; n++) e.push(.39894 * Math.exp(-.5 * n * n / (t * t)) / t);
      return new _e({
        defines: {
          KERNEL_RADIUS: t
        },
        uniforms: {
          colorTexture: {
            value: null
          },
          invSize: {
            value: new X(.5, .5)
          },
          direction: {
            value: new X(.5, .5)
          },
          gaussianCoefficients: {
            value: e
          }
        },
        vertexShader: `varying vec2 vUv;\n\t\t\t\tvoid main() {\n\t\t\t\t\tvUv = uv;\n\t\t\t\t\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\t\t\t\t}`,
        fragmentShader: `#include <common>\n\t\t\t\tvarying vec2 vUv;\n\t\t\t\tuniform sampler2D colorTexture;\n\t\t\t\tuniform vec2 invSize;\n\t\t\t\tuniform vec2 direction;\n\t\t\t\tuniform float gaussianCoefficients[KERNEL_RADIUS];\n\n\t\t\t\tvoid main() {\n\t\t\t\t\tfloat weightSum = gaussianCoefficients[0];\n\t\t\t\t\tvec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;\n\t\t\t\t\tfor( int i = 1; i < KERNEL_RADIUS; i ++ ) {\n\t\t\t\t\t\tfloat x = float(i);\n\t\t\t\t\t\tfloat w = gaussianCoefficients[i];\n\t\t\t\t\t\tvec2 uvOffset = direction * invSize * x;\n\t\t\t\t\t\tvec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;\n\t\t\t\t\t\tvec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;\n\t\t\t\t\t\tdiffuseSum += (sample1 + sample2) * w;\n\t\t\t\t\t\tweightSum += 2.0 * w;\n\t\t\t\t\t}\n\t\t\t\t\tgl_FragColor = vec4(diffuseSum/weightSum, 1.0);\n\t\t\t\t}`
      });
    }
    getCompositeMaterial(t) {
      return new _e({
        defines: {
          NUM_MIPS: t
        },
        uniforms: {
          blurTexture1: {
            value: null
          },
          blurTexture2: {
            value: null
          },
          blurTexture3: {
            value: null
          },
          blurTexture4: {
            value: null
          },
          blurTexture5: {
            value: null
          },
          bloomStrength: {
            value: 1
          },
          bloomFactors: {
            value: null
          },
          bloomTintColors: {
            value: null
          },
          bloomRadius: {
            value: 0
          }
        },
        vertexShader: `varying vec2 vUv;\n\t\t\t\tvoid main() {\n\t\t\t\t\tvUv = uv;\n\t\t\t\t\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\t\t\t\t}`,
        fragmentShader: `varying vec2 vUv;\n\t\t\t\tuniform sampler2D blurTexture1;\n\t\t\t\tuniform sampler2D blurTexture2;\n\t\t\t\tuniform sampler2D blurTexture3;\n\t\t\t\tuniform sampler2D blurTexture4;\n\t\t\t\tuniform sampler2D blurTexture5;\n\t\t\t\tuniform float bloomStrength;\n\t\t\t\tuniform float bloomRadius;\n\t\t\t\tuniform float bloomFactors[NUM_MIPS];\n\t\t\t\tuniform vec3 bloomTintColors[NUM_MIPS];\n\n\t\t\t\tfloat lerpBloomFactor(const in float factor) {\n\t\t\t\t\tfloat mirrorFactor = 1.2 - factor;\n\t\t\t\t\treturn mix(factor, mirrorFactor, bloomRadius);\n\t\t\t\t}\n\n\t\t\t\tvoid main() {\n\t\t\t\t\tgl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +\n\t\t\t\t\t\tlerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +\n\t\t\t\t\t\tlerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +\n\t\t\t\t\t\tlerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +\n\t\t\t\t\t\tlerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );\n\t\t\t\t}`
      });
    }
  };
  Ns.BlurDirectionX = new X(1, 0);
  Ns.BlurDirectionY = new X(0, 1);
  var Ap = {
    name: "OutputShader",
    uniforms: {
      tDiffuse: {
        value: null
      },
      toneMappingExposure: {
        value: 1
      }
    },
    vertexShader: `\n\t\tprecision highp float;\n\n\t\tuniform mat4 modelViewMatrix;\n\t\tuniform mat4 projectionMatrix;\n\n\t\tattribute vec3 position;\n\t\tattribute vec2 uv;\n\n\t\tvarying vec2 vUv;\n\n\t\tvoid main() {\n\n\t\t\tvUv = uv;\n\t\t\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n\t\t}`,
    fragmentShader: `\n\t\n\t\tprecision highp float;\n\n\t\tuniform sampler2D tDiffuse;\n\n\t\t#include <tonemapping_pars_fragment>\n\t\t#include <colorspace_pars_fragment>\n\n\t\tvarying vec2 vUv;\n\n\t\tvoid main() {\n\n\t\t\tgl_FragColor = texture2D( tDiffuse, vUv );\n\n\t\t\t// tone mapping\n\n\t\t\t#ifdef LINEAR_TONE_MAPPING\n\n\t\t\t\tgl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );\n\n\t\t\t#elif defined( REINHARD_TONE_MAPPING )\n\n\t\t\t\tgl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );\n\n\t\t\t#elif defined( CINEON_TONE_MAPPING )\n\n\t\t\t\tgl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );\n\n\t\t\t#elif defined( ACES_FILMIC_TONE_MAPPING )\n\n\t\t\t\tgl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );\n\n\t\t\t#elif defined( AGX_TONE_MAPPING )\n\n\t\t\t\tgl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );\n\n\t\t\t#endif\n\n\t\t\t// color space\n\n\t\t\t#ifdef SRGB_TRANSFER\n\n\t\t\t\tgl_FragColor = sRGBTransferOETF( gl_FragColor );\n\n\t\t\t#endif\n\n\t\t}`
  };
  var El = class extends nn {
    constructor() {
      super();
      let t = Ap;
      this.uniforms = Wn.clone(t.uniforms), this.material = new Rs({
        name: t.name,
        uniforms: this.uniforms,
        vertexShader: t.vertexShader,
        fragmentShader: t.fragmentShader
      }), this.fsQuad = new di(this.material), this._outputColorSpace = null, this._toneMapping = null;
    }
    render(t, e, n) {
      this.uniforms.tDiffuse.value = n.texture, this.uniforms.toneMappingExposure.value = t.toneMappingExposure, 
      (this._outputColorSpace !== t.outputColorSpace || this._toneMapping !== t.toneMapping) && (this._outputColorSpace = t.outputColorSpace, 
      this._toneMapping = t.toneMapping, this.material.defines = {}, $t.getTransfer(this._outputColorSpace) === ne && (this.material.defines.SRGB_TRANSFER = ""), 
      this._toneMapping === cl ? this.material.defines.LINEAR_TONE_MAPPING = "" : this._toneMapping === hl ? this.material.defines.REINHARD_TONE_MAPPING = "" : this._toneMapping === ul ? this.material.defines.CINEON_TONE_MAPPING = "" : this._toneMapping === dl ? this.material.defines.ACES_FILMIC_TONE_MAPPING = "" : this._toneMapping === fl && (this.material.defines.AGX_TONE_MAPPING = ""), 
      this.material.needsUpdate = !0), this.renderToScreen === !0 ? (t.setRenderTarget(null), 
      this.fsQuad.render(t)) : (t.setRenderTarget(e), this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), 
      this.fsQuad.render(t));
    }
    dispose() {
      this.material.dispose(), this.fsQuad.dispose();
    }
  };
  var Tl = class extends bs {
    constructor(t = null) {
      super();
      let e = new kn;
      e.deleteAttribute("uv");
      let n = new ci({
        side: Ce
      }), i = new ci, s = 5;
      t !== null && t._useLegacyLights === !1 && (s = 900);
      let a = new Cs(16777215, s, 28, 2);
      a.position.set(.418, 16.199, .3), this.add(a);
      let o = new Zt(e, n);
      o.position.set(-.757, 13.219, .717), o.scale.set(31.713, 28.305, 28.591), this.add(o);
      let l = new Zt(e, i);
      l.position.set(-10.906, 2.009, 1.846), l.rotation.set(0, -.195, 0), l.scale.set(2.328, 7.905, 4.651), 
      this.add(l);
      let c = new Zt(e, i);
      c.position.set(-5.607, -.754, -.758), c.rotation.set(0, .994, 0), c.scale.set(1.97, 1.534, 3.955), 
      this.add(c);
      let h = new Zt(e, i);
      h.position.set(6.167, .857, 7.803), h.rotation.set(0, .561, 0), h.scale.set(3.927, 6.285, 3.687), 
      this.add(h);
      let u = new Zt(e, i);
      u.position.set(-2.017, .018, 6.124), u.rotation.set(0, .333, 0), u.scale.set(2.002, 4.566, 2.064), 
      this.add(u);
      let d = new Zt(e, i);
      d.position.set(2.291, -.756, -2.621), d.rotation.set(0, -.286, 0), d.scale.set(1.546, 1.552, 1.496), 
      this.add(d);
      let f = new Zt(e, i);
      f.position.set(-2.193, -.369, -5.547), f.rotation.set(0, .516, 0), f.scale.set(3.875, 3.487, 2.986), 
      this.add(f);
      let m = new Zt(e, Fs(50));
      m.position.set(-16.116, 14.37, 8.208), m.scale.set(.1, 2.428, 2.739), this.add(m);
      let _ = new Zt(e, Fs(50));
      _.position.set(-16.109, 18.021, -8.207), _.scale.set(.1, 2.425, 2.751), this.add(_);
      let g = new Zt(e, Fs(17));
      g.position.set(14.904, 12.198, -1.832), g.scale.set(.15, 4.265, 6.331), this.add(g);
      let p = new Zt(e, Fs(43));
      p.position.set(-.462, 8.89, 14.52), p.scale.set(4.38, 5.441, .088), this.add(p);
      let v = new Zt(e, Fs(20));
      v.position.set(3.235, 11.486, -12.541), v.scale.set(2.5, 2, .1), this.add(v);
      let x = new Zt(e, Fs(100));
      x.position.set(0, 20, 0), x.scale.set(1, .1, 1), this.add(x);
    }
    dispose() {
      let t = new Set;
      this.traverse(e => {
        e.isMesh && (t.add(e.geometry), t.add(e.material));
      });
      for (let e of t) e.dispose();
    }
  };
  function Fs(r) {
    let t = new Ze;
    return t.color.setScalar(r), t;
  }
  var wl = class extends Gr {
    constructor(t) {
      super(t), this.type = Le;
    }
    parse(t) {
      let a = function(L, y) {
        switch (L) {
         case 1:
          throw new Error("THREE.RGBELoader: Read Error: " + (y || ""));

         case 2:
          throw new Error("THREE.RGBELoader: Write Error: " + (y || ""));

         case 3:
          throw new Error("THREE.RGBELoader: Bad File Format: " + (y || ""));

         default:
         case 4:
          throw new Error("THREE.RGBELoader: Memory Error: " + (y || ""));
        }
      }, h = `\n`, u = function(L, y, b) {
        y = y || 1024;
        let V = L.pos, Z = -1, P = 0, N = "", B = String.fromCharCode.apply(null, new Uint16Array(L.subarray(V, V + 128)));
        for (;0 > (Z = B.indexOf(h)) && P < y && V < L.byteLength; ) N += B, P += B.length, 
        V += 128, B += String.fromCharCode.apply(null, new Uint16Array(L.subarray(V, V + 128)));
        return -1 < Z ? (b !== !1 && (L.pos += P + Z + 1), N + B.slice(0, Z)) : !1;
      }, d = function(L) {
        let y = /^#\?(\S+)/, b = /^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/, D = /^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/, V = /^\s*FORMAT=(\S+)\s*$/, Z = /^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/, P = {
          valid: 0,
          string: "",
          comments: "",
          programtype: "RGBE",
          format: "",
          gamma: 1,
          exposure: 1,
          width: 0,
          height: 0
        }, N, B;
        for ((L.pos >= L.byteLength || !(N = u(L))) && a(1, "no header found"), (B = N.match(y)) || a(3, "bad initial token"), 
        P.valid |= 1, P.programtype = B[1], P.string += N + `\n`; N = u(L), N !== !1; ) {
          if (P.string += N + `\n`, N.charAt(0) === "#") {
            P.comments += N + `\n`;
            continue;
          }
          if ((B = N.match(b)) && (P.gamma = parseFloat(B[1])), (B = N.match(D)) && (P.exposure = parseFloat(B[1])), 
          (B = N.match(V)) && (P.valid |= 2, P.format = B[1]), (B = N.match(Z)) && (P.valid |= 4, 
          P.height = parseInt(B[1], 10), P.width = parseInt(B[2], 10)), P.valid & 2 && P.valid & 4) break;
        }
        return P.valid & 2 || a(3, "missing format specifier"), P.valid & 4 || a(3, "missing image size specifier"), 
        P;
      }, f = function(L, y, b) {
        let D = y;
        if (D < 8 || D > 32767 || L[0] !== 2 || L[1] !== 2 || L[2] & 128) return new Uint8Array(L);
        D !== (L[2] << 8 | L[3]) && a(3, "wrong scanline width");
        let V = new Uint8Array(4 * y * b);
        V.length || a(4, "unable to allocate buffer space");
        let Z = 0, P = 0, N = 4 * D, B = new Uint8Array(4), $ = new Uint8Array(N), J = b;
        for (;J > 0 && P < L.byteLength; ) {
          P + 4 > L.byteLength && a(1), B[0] = L[P++], B[1] = L[P++], B[2] = L[P++], B[3] = L[P++], 
          (B[0] != 2 || B[1] != 2 || (B[2] << 8 | B[3]) != D) && a(3, "bad rgbe scanline format");
          let W = 0, K;
          for (;W < N && P < L.byteLength; ) {
            K = L[P++];
            let rt = K > 128;
            if (rt && (K -= 128), (K === 0 || W + K > N) && a(3, "bad scanline data"), rt) {
              let H = L[P++];
              for (let Q = 0; Q < K; Q++) $[W++] = H;
            } else $.set(L.subarray(P, P + K), W), W += K, P += K;
          }
          let tt = D;
          for (let rt = 0; rt < tt; rt++) {
            let H = 0;
            V[Z] = $[rt + H], H += D, V[Z + 1] = $[rt + H], H += D, V[Z + 2] = $[rt + H], H += D, 
            V[Z + 3] = $[rt + H], Z += 4;
          }
          J--;
        }
        return V;
      }, m = function(L, y, b, D) {
        let V = L[y + 3], Z = Math.pow(2, V - 128) / 255;
        b[D + 0] = L[y + 0] * Z, b[D + 1] = L[y + 1] * Z, b[D + 2] = L[y + 2] * Z, b[D + 3] = 1;
      }, _ = function(L, y, b, D) {
        let V = L[y + 3], Z = Math.pow(2, V - 128) / 255;
        b[D + 0] = Is.toHalfFloat(Math.min(L[y + 0] * Z, 65504)), b[D + 1] = Is.toHalfFloat(Math.min(L[y + 1] * Z, 65504)), 
        b[D + 2] = Is.toHalfFloat(Math.min(L[y + 2] * Z, 65504)), b[D + 3] = Is.toHalfFloat(1);
      }, g = new Uint8Array(t);
      g.pos = 0;
      let p = d(g), v = p.width, x = p.height, M = f(g.subarray(g.pos), v, x), C, w, R;
      switch (this.type) {
       case We:
        R = M.length / 4;
        let L = new Float32Array(R * 4);
        for (let b = 0; b < R; b++) m(M, b * 4, L, b * 4);
        C = L, w = We;
        break;

       case Le:
        R = M.length / 4;
        let y = new Uint16Array(R * 4);
        for (let b = 0; b < R; b++) _(M, b * 4, y, b * 4);
        C = y, w = Le;
        break;

       default:
        throw new Error("THREE.RGBELoader: Unsupported type: " + this.type);
      }
      return {
        width: v,
        height: x,
        data: C,
        header: p.string,
        gamma: p.gamma,
        exposure: p.exposure,
        type: w
      };
    }
    setDataType(t) {
      return this.type = t, this;
    }
    load(t, e, n, i) {
      function s(a, o) {
        switch (a.type) {
         case We:
         case Le:
          a.colorSpace = an, a.minFilter = ae, a.magFilter = ae, a.generateMipmaps = !1, a.flipY = !0;
          break;
        }
        e && e(a, o);
      }
      return super.load(t, s, n, i);
    }
  };
  window.AFRO3 = {
    THREE: wu,
    EffectComposer: Sl,
    RenderPass: bl,
    UnrealBloomPass: Ns,
    ShaderPass: Ds,
    OutputPass: El,
    RoomEnvironment: Tl,
    RGBELoader: wl
  };
})();