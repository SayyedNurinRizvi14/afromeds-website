window.AFRO_BLOG = [ {
  slug: "rpm-vs-rcf",
  topic: "Centrifuges",
  color: 6271743,
  mins: 4,
  products: [ "lt-cwc101", "lt-hc104", "lt-bsc101" ],
  title: "RPM or RCF? How to read a centrifuge datasheet",
  dek: "Protocols ask for force, not speed. Here is how to turn one into the other, and why the rotor decides.",
  body: `<p>Open any centrifuge datasheet and two numbers sit side by side: the speed in revolutions per minute (rpm) and the relative centrifugal force (RCF), in × g. Protocols are written in × g, because force is what the sample actually feels.</p>\n<h2>The formula</h2>\n<p>RCF = 1.118 × 10<sup>−5</sup> × r × n², where r is the rotor radius in centimetres and n is the speed in rpm. Force grows with the square of speed: double the rpm and you get four times the force.</p>\n<h2>Why the rotor matters</h2>\n<p>The same speed gives different forces on different rotors. The Cell Washer Centrifuge LT-CWC101 reaches 2,000 × g at 4,000 rpm, which works out to a radius of about 11 cm. The High-Speed Centrifuge LT-HC104 reaches 30,910 × g at 21,000 rpm on a rotor of about 6 cm. A larger radius gives more force at the same speed; a faster motor gives more force on the same radius.</p>\n<h2>What to check before you buy</h2>\n<ul><li>The highest × g your protocols need, on the rotor you will use</li><li>The tube sizes and how many at once (12 × 7 ml on the LT-CWC101, 6 × 100 ml on the LT-HC104)</li><li>Whether the samples must stay cool while they spin</li><li>Safety: imbalance detection and a lid lock</li></ul>\n<p>Most of our centrifuges convert between rpm and RCF on the display, so you can set the force your protocol asks for directly.</p>`
}, {
  slug: "voltage-and-frequency",
  topic: "Installation",
  color: 10275327,
  mins: 3,
  products: [ "lt-cwc101", "stuf-a11", "lt-gc102" ],
  title: "220 V or 110 V, 50 or 60 Hz: matching equipment to your power",
  dek: "An instrument built for the wrong supply can run badly or not at all. Two numbers in your quote prevent that.",
  body: `<p>Mains power is not the same everywhere. India, most of Africa, Europe and the Gulf use 220 to 240 V at 50 Hz; much of the Americas uses 110 to 120 V at 60 Hz. Large instruments may need three-phase power at 380 to 415 V.</p>\n<h2>Why voltage matters</h2>\n<p>Heaters, motors and power supplies are designed for a voltage. Too low and a compressor struggles to start; too high and components run hot. Many instruments are offered in both versions: the Cell Washer Centrifuge LT-CWC101 is listed for AC 220 V / 110 V, 50 / 60 Hz, and the Gel Card Centrifuge LT-GC102 for AC 220 V or AC 110 V, 50 to 60 Hz.</p>\n<h2>Why frequency matters</h2>\n<p>Motors and refrigeration compressors turn at a speed set by the supply frequency. On the wrong frequency a centrifuge motor or a freezer compressor works away from its design point, which affects speed, cooling and the life of the part.</p>\n<h2>Unstable supply</h2>\n<p>Where the supply drops or surges, protect compressors and electronics with a stabiliser or a UPS of the right rating. The −86 °C freezer STUF-A11 raises an alarm on power failure and abnormal voltage, but prevention is better than an alarm.</p>\n<h2>What to tell us</h2>\n<ul><li>The voltage at the socket (for example 230 V)</li><li>The frequency (50 or 60 Hz)</li><li>Single or three phase, for large equipment</li></ul>\n<p>Every Afromeds quote form asks for these, so the instrument is specified for the power you have.</p>`
}, {
  slug: "biosafety-cabinet-vs-laminar-flow",
  topic: "Sterilization",
  color: 8376831,
  mins: 3,
  products: [ "lt-bsc201", "lt-vlb201" ],
  title: "Biosafety cabinet or laminar flow bench? They protect different things",
  dek: "Both blow HEPA-filtered air. Only one of them protects the person sitting in front of it.",
  body: `<p>A biosafety cabinet and a laminar flow clean bench can look alike: a work surface, a glass sash, a HEPA filter overhead. The difference is in where the air goes, and so who is protected.</p>\n<h2>Laminar flow clean bench: protects the sample</h2>\n<p>Filtered air flows across the work and out towards the operator. The sample stays clean, but anything released from it is blown at the person working. The Vertical Laminar Flow Clean Bench LT-VLB201 uses an H14 HEPA filter, at least 99.997% efficient at 0.3 µm. Use it for sterile work with harmless material: media preparation, plant tissue culture, assembling sterile parts.</p>\n<h2>Class II biosafety cabinet: protects the operator, the sample and the room</h2>\n<p>Air is drawn in at the front, which stops anything escaping towards the operator; filtered air falls down over the work; and part of the air is exhausted through a HEPA filter. On the Class II A2 cabinet LT-BSC201 the inflow is 0.50 m/s, the downflow 0.33 m/s, and 30% of the air is exhausted. Use it for infectious or potentially hazardous material.</p>\n<h2>The rule</h2>\n<p>Never use a laminar flow bench for pathogens or hazardous material. If the work could harm the person doing it, it belongs in a biosafety cabinet.</p>`
}, {
  slug: "choosing-cold-storage",
  topic: "Cold chain",
  color: 6740479,
  mins: 4,
  products: [ "sbbr-a10", "stpr-a10", "stuf-a11", "ssfd-a10" ],
  title: "4 °C, 2–8 °C or −86 °C: choosing cold storage for the lab",
  dek: "Blood, vaccines and long-term samples each need a different kind of cold, held steadily.",
  body: `<p>Cold storage is chosen by what you keep and how long you keep it. Just as important as the temperature is how steadily it is held: a household refrigerator swings several degrees between cycles, which is too much for blood or vaccines.</p>\n<h2>Blood: 4 °C</h2>\n<p>Whole blood and red cells are kept around 4 °C. The Blood Bank Refrigerator SBBR-A10 holds 4 ± 1 °C in 108 L, with forced-air cooling so every shelf stays at the same temperature, and automatic defrost.</p>\n<h2>Vaccines and medicines: 2 to 8 °C</h2>\n<p>Most vaccines and many medicines are kept between 2 and 8 °C. The Pharmacy Refrigerator STPR-A10 holds that range in 226 L, again with forced-air cooling.</p>\n<h2>Long-term samples: −86 °C</h2>\n<p>At ultra-low temperatures, enzymes and chemical reactions all but stop, so DNA, RNA, cells and plasma keep for years. The ULT Upright Freezer STUF-A11 runs from −40 to −86 °C in 408 L, with alarms for high and low temperature, power failure and abnormal voltage, and data export by USB.</p>\n<h2>Without cold at all: freeze drying</h2>\n<p>Some materials are better dried than frozen. A freeze dryer removes the ice under vacuum; the Standard Freeze Dryer SSFD-A10 has a −60 °C cold trap and collects 3 to 4 kg of water in 24 hours.</p>\n<h2>Before you choose</h2>\n<ul><li>The room temperature (these units are rated for 10 to 32 °C)</li><li>Space around the unit for air to flow</li><li>A stable power supply, or a stabiliser</li></ul>`
}, {
  slug: "autoclave-121-or-134",
  topic: "Sterilization",
  color: 9417983,
  mins: 3,
  products: [ "lt-bta101", "lt-ha101", "lt-bi601" ],
  title: "Autoclaving at 121 °C or 134 °C, and how to know it worked",
  dek: "Two common cycles, two kinds of load, and the small incubator that proves the cycle killed what it should.",
  body: `<p>Steam sterilisation works by holding the whole load at temperature for long enough. Two cycles are in common use.</p>\n<h2>121 °C, held longer</h2>\n<p>Commonly used for culture media, liquids and waste, where a gentler temperature with a longer hold suits the load.</p>\n<h2>134 °C, held briefly</h2>\n<p>Commonly used for wrapped instruments and glassware that tolerate the higher temperature, with a much shorter hold.</p>\n<p>Whatever the cycle, follow the validated cycle for your load and your autoclave.</p>\n<h2>Choosing the size</h2>\n<p>The Bench Top Autoclave LT-BTA101 has an 8 L chamber and works from 116 to 134 °C, for clinics and small labs. The Horizontal Autoclave LT-HA101 has a 150 L chamber, reaches 134 °C and sets the sterilisation time from 0 to 60 minutes, for larger loads.</p>\n<h2>Proving it worked</h2>\n<p>A biological indicator is a vial of hardy spores placed in the load. After the cycle it is incubated: if nothing grows, the cycle did its job. The Biological Indicator Incubator LT-BI601 holds the vials from room temperature +5 up to 100 °C, within ±0.3 °C.</p>`
}, {
  slug: "pcr-or-real-time-pcr",
  topic: "Diagnostics",
  color: 12901887,
  mins: 3,
  products: [ "lt-gtc101", "lt-rtp101" ],
  title: "Thermal cycler or real-time PCR: what is the difference?",
  dek: "Both amplify DNA. Only one measures how much there was to begin with.",
  body: `<p>PCR copies a stretch of DNA again and again by cycling the sample between temperatures. Both instruments do that; they differ in what they tell you.</p>\n<h2>Thermal cycler</h2>\n<p>A thermal cycler runs the temperature program; you check the result afterwards, for example on a gel. A gradient block lets you test several annealing temperatures on one plate, which is how you optimise a new assay. The Gradient Thermal Cycler LT-GTC101 holds 96 × 0.2 ml tubes or a 96-well plate, heats and cools at 6 °C per second, and holds the block uniform within ±0.1 °C.</p>\n<h2>Real-time PCR</h2>\n<p>A real-time instrument also reads fluorescence in every cycle, so you watch the product build up and can measure how much target was in the sample. That is what diagnostics and gene expression need. The Real Time PCR LT-RTP101 runs 1 to 96 samples on 4 fluorescence channels, so several targets can be measured in one well.</p>\n<h2>Which one?</h2>\n<ul><li>Research, cloning, assay development: a gradient thermal cycler</li><li>Diagnostics and quantification: real-time PCR</li><li>Many labs use both: the cycler to develop, the real-time instrument to measure</li></ul>`
}, {
  slug: "choosing-a-balance",
  topic: "Laboratory",
  color: 6271743,
  mins: 3,
  products: [ "lt-ab103", "lt-pb301", "lt-msb101" ],
  title: "Readability is not accuracy: choosing a laboratory balance",
  dek: "The last digit on the display is only part of the story. Minimum weighing tells you what the balance can really do.",
  body: `<p>A balance that reads to 0.001 g does not weigh every sample to 0.001 g. Three figures on the datasheet tell you what it can really do.</p>\n<h2>Readability</h2>\n<p>The smallest step the display shows. The Analytical Balance LT-AB103 reads to 0.001 g; the Precision Balance LT-PB301 reads to 0.01 g.</p>\n<h2>Repeatability</h2>\n<p>How closely repeated weighings of the same object agree. The LT-AB103 is rated at ±0.002 g.</p>\n<h2>Minimum weighing</h2>\n<p>The smallest sample you can weigh with acceptable error. Below it, the error is too large a share of the result. The LT-AB103 lists a minimum weighing of 0.02 g; the LT-PB301, 0.5 g.</p>\n<h2>Capacity</h2>\n<p>The heaviest load: 310 g on the LT-AB103, 2,100 g on the LT-PB301.</p>\n<h2>Choosing</h2>\n<ul><li>Start from the smallest amount you weigh, and check it is above the minimum weighing</li><li>Then check the heaviest container plus sample is within capacity</li><li>Place the balance on a stable bench, away from drafts and vibration, and calibrate it regularly</li></ul>`
} ];