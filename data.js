// Dad's results, typed from his GP printouts (22 Mar 2024, 8 Jul 2025, 1 Sep 2026).
// No name, date of birth, NHS number or address is kept here on purpose.
// To add readings permanently, add them to HOME_READINGS below.

window.HEALTH = {
  age: 67,
  dates: ["2024-03-22", "2025-07-08", "2026-09-01"],

  // Blood pressure and weight
  bp: [
    { date: "2025-07-08", sys: 154, dia: 100, where: "GP surgery" }
  ],
  weight: [{ date: "2025-07-08", kg: 101 }],
  bmi: 31.5,
  heightM: 1.79,          // worked out from the GP's weight and BMI
  gpIdealWeight: 73.7,    // "Ideal weight" on the July 2025 printout
  alcoholUnits: 14,       // units a week, July 2025
  bowelScreen: { date: "2025-07-07", result: "Normal, no action needed" },

  // Medicines, from photos of the boxes Dad sent on 17 Dec 2026 (pharmacy labels dated 14 Dec 2026).
  // Wording on what each does and side effects follows the NHS medicines pages.
  medsDate: "2026-12-14",
  meds: [
    { name: "Felodipine", brand: "Neofel XL", dose: "5 mg", form: "Slow-release tablet",
      when: "One each morning",
      how: "Swallow it whole. Don't crush or chew it. Take it on an empty stomach or with a light meal.",
      what: "Widens the blood vessels so blood flows through more easily, which lowers blood pressure.",
      watch: "Avoid grapefruit and grapefruit juice. It can make felodipine too strong." },
    { name: "Ramipril", dose: "2.5 mg", form: "Capsule",
      when: "One each day",
      how: "Take it at about the same time each day.",
      what: "Relaxes and widens the blood vessels, which lowers blood pressure and takes strain off the heart.",
      watch: "Don't use salt swaps such as LoSalt. They contain potassium, which can build up with ramipril." }
  ],

  // Readings added later (by Tom, from what Dad sends). Same shape as the log:
  // { date: "2026-12-20", sys: 145, dia: 92, pulse: 70, kg: 100 }
  // Sent on WhatsApp, 17 Dec 2026 (home monitor). Kept in the order taken each day.
  HOME_READINGS: [
    { date: "2026-12-11", sys: 192, dia: 128 },
    { date: "2026-12-11", sys: 180, dia: 117 },
    { date: "2026-12-11", sys: 188, dia: 115 },
    { date: "2026-12-15", sys: 158, dia: 97 },
    { date: "2026-12-15", sys: 158, dia: 99 },
    { date: "2026-12-16", sys: 148, dia: 90 },
    { date: "2026-12-16", sys: 130, dia: 79 },
    { date: "2026-12-17", sys: 125, dia: 76 }
  ],

  // Blood tests. v = [2024, 2025, 2026]; null = not tested that time.
  // lo / hi = the lab's normal range printed on the results.
  groups: [
    {
      id: "heart", title: "Heart and cholesterol",
      intro: "Cholesterol is a fat in the blood. Too much of the wrong kind can clog arteries over time.",
      tests: [
        { name: "Total cholesterol", unit: "mmol/L", v: [4.0, 4.4, 4.7], hi: 5, rangeText: "Healthy: under 5 (NHS)", what: "All the cholesterol in your blood added together." },
        { name: "“Bad” (non-HDL) cholesterol", unit: "mmol/L", v: [2.9, 3.3, 3.5], hi: 4, rangeText: "Healthy: under 4 (NHS)", what: "The kinds that can build up in artery walls. Lower is better." },
        { name: "LDL cholesterol", unit: "mmol/L", v: [1.9, 2.3, 2.4], hi: 3, rangeText: "Healthy: under 3 (NHS)", what: "The main “bad” cholesterol." },
        { name: "“Good” (HDL) cholesterol", unit: "mmol/L", v: [1.1, 1.1, 1.2], lo: 1.0, rangeText: "Healthy: above 1.0", what: "Carries cholesterol away from your arteries. Higher is better." },
        { name: "Triglycerides", unit: "mmol/L", v: [2.1, 2.1, 2.5], hi: 2.0, rangeText: "Lab range: under 2.0", what: "Another blood fat. Goes up with alcohol, sugary food and extra weight. This was a non-fasting test, which reads a bit higher.", gpNote: "Your GP marked the cholesterol results “satisfactory, no action”." },
        { name: "Cholesterol ratio", unit: "", v: [3.6, 4.0, 3.9], hi: 4, rangeText: "Ideally 4 or under", what: "Total cholesterol divided by good cholesterol. Lower is better." }
      ]
    },
    {
      id: "sugar", title: "Blood sugar",
      intro: "Shows your average blood sugar over the last 2 to 3 months.",
      tests: [
        { name: "HbA1c (diabetes check)", unit: "mmol/mol", v: [34, 36, 34], hi: 41, rangeText: "Normal: under 42. Pre-diabetes: 42 to 47. Diabetes: 48 or more", what: "Comfortably in the normal range all three times." }
      ]
    },
    {
      id: "kidney", title: "Kidneys",
      intro: "How well your kidneys filter your blood.",
      tests: [
        { name: "Kidney function (eGFR)", unit: "", v: [81, 88, 85], lo: 60, rangeText: "Normal: over 60. Typical for 60 to 69: about 85", typical: 85, what: "Right on the average for your age." },
        { name: "Creatinine", unit: "µmol/L", v: [83, 77, 79], lo: 58, hi: 110, what: "A waste product the kidneys clear." },
        { name: "Sodium", unit: "mmol/L", v: [142, 141, 140], lo: 133, hi: 146, what: "Salt balance in the blood." },
        { name: "Potassium", unit: "mmol/L", v: [4.7, 4.2, 4.2], lo: 3.5, hi: 5.3, what: "Important for heart rhythm and muscles." }
      ]
    },
    {
      id: "liver", title: "Liver",
      intro: "These show whether the liver is under strain.",
      tests: [
        { name: "ALT", unit: "U/L", v: [20, 30, 31], hi: 50, rangeText: "Lab range: under 50", what: "Rises if liver cells are irritated." },
        { name: "Gamma GT", unit: "U/L", v: [27, 31, 34], hi: 60, rangeText: "Lab range: under 60", what: "Often rises with alcohol. Still normal, but creeping up a little each time." },
        { name: "Alkaline phosphatase", unit: "U/L", v: [60, 64, 58], lo: 30, hi: 130, what: "Liver and bone enzyme." },
        { name: "Bilirubin", unit: "µmol/L", v: [6, 9, 13], hi: 21, rangeText: "Lab range: under 21", what: "A yellow pigment the liver clears." },
        { name: "Albumin", unit: "g/L", v: [40, 38, 40], lo: 35, hi: 50, what: "A protein made by the liver." },
        { name: "Total protein", unit: "g/L", v: [69, 71, 75], lo: 60, hi: 80, what: "All the protein in the blood." }
      ]
    },
    {
      id: "prostate", title: "Prostate",
      intro: "PSA is a protein made by the prostate.",
      tests: [
        { name: "PSA", unit: "µg/L", v: [0.4, 0.4, 0.7], hi: 4.6, rangeText: "Lab range: under 4.6", what: "Well below the limit." }
      ]
    },
    {
      id: "thyroid", title: "Thyroid and hormones",
      intro: "The thyroid controls how fast your body uses energy.",
      tests: [
        { name: "TSH", unit: "mU/L", v: [1.85, 1.91, 1.82], lo: 0.27, hi: 4.2, what: "The signal that tells the thyroid to work." },
        { name: "Free T4", unit: "pmol/L", v: [14.1, 14.1, 14.7], lo: 11, hi: 25, what: "The main thyroid hormone." },
        { name: "Testosterone", unit: "nmol/L", v: [11.8, null, null], lo: 9, hi: 31, what: "Only tested in 2024." }
      ]
    },
    {
      id: "blood", title: "Blood count",
      intro: "Red cells carry oxygen, white cells fight infection, platelets help clotting.",
      tests: [
        { name: "Haemoglobin", unit: "g/L", v: [153, 158, 162], lo: 130, hi: 180, what: "Carries oxygen. No sign of anaemia." },
        { name: "White cells", unit: "×10⁹/L", v: [6.3, 6.5, 6.1], lo: 4, hi: 11, what: "Infection fighters." },
        { name: "Platelets", unit: "×10⁹/L", v: [206, 229, 225], lo: 150, hi: 400, what: "Help blood clot." },
        { name: "Red cells", unit: "×10¹²/L", v: [4.64, 4.9, 4.96], lo: 4.5, hi: 6.0, more: true },
        { name: "Haematocrit", unit: "L/L", v: [0.45, 0.48, 0.49], lo: 0.40, hi: 0.52, more: true },
        { name: "Red cell size (MCV)", unit: "fL", v: [97, 97, 98], lo: 80, hi: 100, more: true },
        { name: "MCH", unit: "pg", v: [33, 32.2, 32.7], lo: 27, hi: 33, more: true },
        { name: "Red cell spread (RDW)", unit: "%", v: [12.6, 12.5, 12.4], lo: 11, hi: 14.8, more: true },
        { name: "Neutrophils", unit: "×10⁹/L", v: [3.4, 3.6, 3.5], lo: 1.7, hi: 7.5, more: true },
        { name: "Lymphocytes", unit: "×10⁹/L", v: [2.2, 2.2, 2.0], lo: 1.0, hi: 4.5, more: true },
        { name: "Monocytes", unit: "×10⁹/L", v: [0.6, 0.4, 0.4], lo: 0.2, hi: 0.8, more: true },
        { name: "Eosinophils", unit: "×10⁹/L", v: [0.2, 0.2, 0.1], lo: 0, hi: 0.4, more: true },
        { name: "Basophils", unit: "×10⁹/L", v: [0, 0.1, 0], lo: 0, hi: 0.1, more: true }
      ]
    }
  ]
};
