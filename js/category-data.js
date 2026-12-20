window.CATEGORY = {
  id: "lab",
  name: "Laboratory",
  index: 1,
  total: 6,
  subs: [ {
    id: "centrifuges",
    name: "Centrifuges"
  }, {
    id: "incubators",
    name: "Incubators"
  }, {
    id: "water-baths",
    name: "Water baths"
  }, {
    id: "balances",
    name: "Balances"
  } ],
  products: [ {
    id: "lt-bsc101",
    name: "Blood Serum Centrifuge",
    sub: "centrifuges",
    file: "../assets/products/lab/lt-bsc101.webp",
    specs: [ [ "Maximum speed", "4000 rpm" ], [ "Deceleration rate", "1 to 9 grades" ], [ "Maximum RCF", "3840 × g" ], [ "Acceleration rate", "1 to 9 grades" ], [ "Motor", "Converter motor" ], [ "Timer range", "0 to 99 mins" ] ],
    href: "#",
    order: 0,
    variant: ""
  }, {
    id: "lt-cwc101",
    name: "Cell Washer Centrifuge",
    sub: "centrifuges",
    file: "../assets/products/lab/lt-cwc101.webp",
    specs: [ [ "Maximum speed", "4000 rpm" ], [ "Maximum RCF", "2000 × g" ], [ "Maximum capacity", "12 × 7 ml" ], [ "Timer range", "0 to 99 min" ], [ "Speed accuracy", "± 20 rpm" ], [ "Noise level", "≤ 55 dB" ] ],
    href: "description.html",
    order: 1,
    variant: ""
  }, {
    id: "lt-hc101",
    name: "High-Speed Centrifuge",
    sub: "centrifuges",
    file: "../assets/products/lab/lt-hc101.webp",
    specs: [ [ "Maximum speed", "16000 rpm" ], [ "Maximum RCF", "19040 × g" ], [ "Maximum capacity", "10 × 5 ml" ], [ "Speed accuracy", "± 20 rpm" ], [ "Timer range", "0-99 min" ], [ "Noise level", "≤ 58 dB" ] ],
    href: "subcategory.html",
    order: 2,
    variant: ""
  }, {
    id: "lt-gc102",
    name: "Gel Card Centrifuge",
    sub: "centrifuges",
    file: "../assets/products/lab/lt-gc102.webp",
    specs: [ [ "Capacity", "24 Gel Cards (6 column/8 column)" ], [ "Speed range", "500 to 2200 rpm" ], [ "RCF range", "28 to 540 g" ], [ "Timer range", "1 min to 30 min" ], [ "Auto resume to run", "Yes" ], [ "Automatic unbalance detection", "Yes" ] ],
    href: "#",
    order: 3,
    variant: ""
  }, {
    id: "lt-bi101",
    name: "Biochemical Incubator",
    sub: "incubators",
    file: "../assets/products/lab/lt-bi101.webp",
    specs: [ [ "Capacity", "100 L" ], [ "Temperature range", "0 to 60°C" ], [ "Temperature accuracy", "± 0.5°C" ], [ "Ambient temperature", "0 to 60°C" ], [ "Temperature fluctuation", "± 0.5°C" ], [ "Temperature uniformity", "± 1°C" ] ],
    href: "#",
    order: 4,
    variant: ""
  }, {
    id: "lt-ai101",
    name: "Anaerobic Incubator",
    sub: "incubators",
    file: "../assets/products/lab/lt-ai101.webp",
    specs: [ [ "Anaerobic class", "≤0.1%" ], [ "Operation mode", "Automatic" ], [ "Anaerobic formation time", "≤ 1.5 h (operation room)" ], [ "Oxygen display range", "0 to 21%" ], [ "Co₂ display range", "0 to 20%" ], [ "Co₂ control range", "0 to 20%" ] ],
    href: "#",
    order: 5,
    variant: ""
  }, {
    id: "lt-ci201",
    name: "Carbon Dioxide Incubator",
    sub: "incubators",
    file: "../assets/products/lab/lt-ci201.webp",
    specs: [ [ "Capacity", "80 L" ], [ "Temperature range", "RT +5 to 60 °C" ], [ "Temperature resolution", "0.1°C" ], [ "Temperature fluctuation （37℃）", "±0.3" ], [ "Temperature uniformity （37℃）", "±0.5" ], [ "Co₂ range", "0 to 20%" ] ],
    href: "#",
    order: 6,
    variant: ""
  }, {
    id: "lt-bi601",
    name: "Biological Indicator Incubator",
    sub: "incubators",
    file: "../assets/products/lab/lt-bi601.webp",
    specs: [ [ "Temperature range", "RT +5 to 100 °C" ], [ "Temperature accuracy", "≤±0.3°C" ], [ "Temperature uniformity", "≤±0.3°C" ], [ "Heating time", "≤6min( 20°C~56°C)" ], [ "Timer range", "1min~99h" ], [ "Display accuracy", "0.1°C" ] ],
    href: "#",
    order: 7,
    variant: ""
  }, {
    id: "lt-ctb101",
    name: "Constant Temperature Water Bath",
    sub: "water-baths",
    file: "../assets/products/lab/lt-ctb101.webp",
    specs: [ [ "Temperature range", "RT to 300 °C" ], [ "Temperature accuracy", "≤1°C" ], [ "Water temperature fluctuation", "≤1°C" ], [ "Circulatory system", "None" ], [ "Chamber material", "Stainless Steel" ], [ "Heating technology", "Infrared Heating" ] ],
    href: "#",
    order: 8,
    variant: "Up to 300 °C"
  }, {
    id: "lt-ctb201",
    name: "Constant Temperature Water Bath",
    sub: "water-baths",
    file: "../assets/products/lab/lt-ctb201.webp",
    specs: [ [ "Temperature range", "RT to 100°C" ], [ "Temperature fluctuation", "±0.5°C" ], [ "Resolution", "0.1°C" ], [ "Heating method", "U-shaped immersion heater for high efficiency" ], [ "Temperature control method", "Bimetallic thermostat for precise regulation" ], [ "Chamber material", "Stainless steel (corrosion-resistant)" ] ],
    href: "#",
    order: 9,
    variant: "Up to 100 °C"
  }, {
    id: "lt-ssb301",
    name: "Stainless Steel Water Bath",
    sub: "water-baths",
    file: "../assets/products/lab/lt-ssb301.webp",
    specs: [ [ "Capacity", "36 L" ], [ "Temperature range", "RT +5 to 100 °C" ], [ "Temperature stability", "± 0.5 °C" ], [ "Timer range", "0 to 999 min" ], [ "Controller type", "Digital" ], [ "Power consumption", "2000 W" ] ],
    href: "#",
    order: 10,
    variant: ""
  }, {
    id: "lt-swb101",
    name: "Shaking Water Bath",
    sub: "water-baths",
    file: "../assets/products/lab/lt-swb101.webp",
    specs: [ [ "Capacity", "30 L" ], [ "Temperature range", "+5 to 100 °C" ], [ "Temperature fluctuation", "±1°C" ], [ "Shaking mode", "Orbital" ], [ "Rotation speed", "280 rpm" ], [ "Timer", "0-999m" ] ],
    href: "#",
    order: 11,
    variant: ""
  }, {
    id: "lt-ab100",
    name: "Analytical Balance",
    sub: "balances",
    file: "../assets/products/lab/lt-ab100.webp",
    specs: [ [ "Capacity", "210 g" ], [ "Readability", "0.01 g" ], [ "Repeatability", "± 0.02 g" ], [ "Linearity", "±0.03g" ], [ "Size", "Φ130mm" ], [ "Dimension", "310*230*13 mm" ] ],
    href: "#",
    order: 12,
    variant: "210 g · 0.01 g"
  }, {
    id: "lt-msb101",
    name: "Magnetic Sensor Analytical Balance",
    sub: "balances",
    file: "../assets/products/lab/lt-msb101.webp",
    specs: [ [ "Capacity", "210 g" ], [ "Calibration weight", "200 g" ], [ "Minimum weighing", "0.004 g" ], [ "Resolution", "0.001g" ], [ "Repeatability", "0.002g" ], [ "Linearity", "±0.003g" ] ],
    href: "#",
    order: 13,
    variant: ""
  }, {
    id: "lt-pb301",
    name: "Precision Balance",
    sub: "balances",
    file: "../assets/products/lab/lt-pb301.webp",
    specs: [ [ "Capacity", "2100 g" ], [ "Minimum weighing", "0.5 g" ], [ "Readability", "0.01 g" ], [ "Pan size", "Փ 130 mm" ], [ "Stabilization period", "Up to 2 s" ], [ "Repeatability", "±0.02 g" ] ],
    href: "#",
    order: 14,
    variant: ""
  }, {
    id: "lt-ab103",
    name: "Analytical Balance",
    sub: "balances",
    file: "../assets/products/lab/lt-ab103.webp",
    specs: [ [ "Capacity", "310 g" ], [ "Readability", "0.001 g" ], [ "Minimum weighing", "0.02 g" ], [ "Repeatability", "±0.002 g" ], [ "Linearity", "±0.003 g" ], [ "Stabilization time", "≤3 s" ] ],
    href: "#",
    order: 15,
    variant: "310 g · 0.001 g"
  } ]
};