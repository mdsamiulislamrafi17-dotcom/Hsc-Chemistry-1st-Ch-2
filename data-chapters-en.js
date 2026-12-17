// HSC Chemistry 1st Paper — Chapter 2: Qualitative Chemistry (English Version)
// 100% 1-to-1 complete NCTB English Version parity with data-chapters.js (17 Topics, 38 Sections, 21 Tables, 85 Formulas, 2 Flowcharts)

window.CHAPTER_TOPICS_EN = [
  // ==========================================================================
  // TOPIC 1
  // ==========================================================================
  {
    id: "fundamental-particles-and-isotopes",
    order: 1,
    title: "Fundamental Particles, Isotopes & Nuclear Reactions",
    enTitle: "Fundamental Particles, Isotopic Species & Nuclear Reactions",
    icon: "⚛️",
    tags: ["Board", "MAT", "DAT", "BUET"],
    summary: "Mass and charge of permanent, unstable, and composite atomic particles; isotopes, isobars, isotones, isoelectronic species, isosters, and isodiaphers; radioactivity, nuclear fission-fusion, and binding energy.",
    sections: [
      {
        heading: "2.1 Fundamental Particles of an Atom",
        formulas: [
          "Atomic Number (Z) = Number of protons = Number of electrons in a neutral atom",
          "Mass Number (A) = Number of protons (Z) + Number of neutrons (N)  ⇒  N = A − Z",
          "Relative mass of an electron = 1/1836 of a proton's mass (≈ 0.0005485 amu)"
        ],
        points: [
          "<strong>Permanent Fundamental Particles [MAT/Board]:</strong> The 3 permanent particles present in all atoms are the <strong>electron (e⁻)</strong>, <strong>proton (p⁺)</strong>, and <strong>neutron (n⁰)</strong>. Exception: Ordinary hydrogen or protium (<code>¹₁H</code>) has no neutron.",
          "<strong>Discoverers & Years [MAT/DAT]:</strong> The electron was discovered by J. J. Thomson (1897, cathode ray experiment; named by Stoney), the proton by Ernest Rutherford (1919; Goldstein observed anode/canal rays in 1886), and the neutron by James Chadwick (1932, by bombarding beryllium with α-particles).",
          "<strong>Unstable Fundamental Particles [MAT]:</strong> Around 100 unstable particles are formed transiently inside an atom. Major ones include: neutrino, anti-neutrino, positron (e⁺), mesons (pion π, muon μ), graviton, and boson.",
          "<strong>Composite Particles [Board/MAT]:</strong> Heavy particles formed by combining multiple fundamental particles—such as the <strong>deuteron (²₁H⁺)</strong> (1 proton + 1 neutron) and the <strong>alpha particle (⁴₂He²⁺)</strong> (2 protons + 2 neutrons)."
        ],
        table: {
          headers: ["Particle & Symbol", "Discoverer (Year)", "Actual Mass (g & kg)", "Relative Mass (amu)", "Actual Charge (C & esu)"],
          rows: [
            ["Electron (e⁻ / ⁰₋₁e)", "J. J. Thomson (1897)", "9.109 × 10⁻²⁸ g | 9.109 × 10⁻³¹ kg", "0.0005485 amu (0)", "-1.602 × 10⁻¹⁹ C | -4.8 × 10⁻¹⁰ esu"],
            ["Proton (p⁺ / ¹₁H)", "Rutherford (1919)", "1.6726 × 10⁻²⁴ g | 1.6726 × 10⁻²⁷ kg", "1.007276 amu (1)", "+1.602 × 10⁻¹⁹ C | +4.8 × 10⁻¹⁰ esu"],
            ["Neutron (n⁰ / ¹₀n)", "James Chadwick (1932)", "1.6749 × 10⁻²⁴ g | 1.6749 × 10⁻²⁷ kg", "1.008665 amu (1)", "0 C (Electrically Neutral)"]
          ]
        }
      },
      {
        heading: "2.1.2 Isotopes, Isobars, Isotones, Isoelectronic Species, Isosters & Isodiaphers",
        formulas: [
          "Isotope: Same Z, different A | Isobar: Same A, different Z | Isotone: Same N = (A − Z)",
          "Isodiapher: Same (N − Z) = (A − 2Z)"
        ],
        points: [
          "<strong>Isotope [MAT/Board]:</strong> Atoms of the same element with different mass numbers, having the same proton number (Z) but different neutron numbers. Example: The 3 main isotopes of hydrogen—protium (<code>¹₁H</code>), deuterium (<code>²₁H</code>), and tritium (<code>³₁H</code>, radioactive). <strong>Special Exception [MAT]:</strong> Naturally occurring <strong>sodium (²³₁₁Na)</strong> and <strong>gold (¹⁹⁷₇₉Au)</strong> have no other stable isotopes (monoisotopic).",
          "<strong>Isoelectronic Species [BUET/MAT]:</strong> Different elements, ions, or molecules having the same total number of electrons. Example: <code>N₂</code> and <code>CO</code> (both have 14 e⁻); <code>Na⁺, Mg²⁺, Al³⁺, F⁻, O²⁻, Ne</code> (all have 10 e⁻).",
          "<strong>Isoster [Admission]:</strong> Molecules or ions that have <strong>both the same number of atoms and the same total number of electrons</strong>. Example: <code>CO₂</code> and <code>N₂O</code> (3 atoms, 22 e⁻); <code>Cl₂</code> and <code>FeO</code> (2 atoms, 34 e⁻).",
          "<strong>Isodiapher [Admission]:</strong> Nuclides having the same difference between neutron and proton numbers <code>(N − Z)</code>. Example: <code>³⁷₁₇Cl</code> (N−Z = 20−17 = 3) and <code>³⁹₁₈Ar</code> (N−Z = 21−18 = 3). Any daughter atom produced by α-decay is an isodiapher of the parent atom."
        ],
        table: {
          headers: ["Category", "Same Quantity", "Different Quantity", "Important Examples"],
          rows: [
            ["Isotope", "Proton number (Z)", "Mass number (A) & Neutrons (N)", "¹₁H, ²₁H, ³₁H; ¹²₆C, ¹³₆C, ¹⁴₆C; ³⁵₁₇Cl, ³⁷₁₇Cl"],
            ["Isobar", "Mass number (A)", "Protons (Z) & Neutrons (N)", "⁶⁴₂₉Cu & ⁶⁴₃₀Zn; ⁴⁰₁₈Ar, ⁴⁰₁₉K, ⁴⁰₂₀Ca"],
            ["Isotone", "Neutron number (N)", "Protons (Z) & Mass number (A)", "³⁰₁₄Si, ³¹₁₅P, ³²₁₆S (all have N = 16)"],
            ["Isoelectronic", "Total electron count", "Protons & Mass number", "N₂ & CO (14 e⁻); NH₄⁺, CH₄, Na⁺ (10 e⁻)"],
            ["Isoster", "Atom count & Electron count", "Element composition", "CO₂ & N₂O (3 atoms, 22 e⁻); N₂ & CO"],
            ["Isodiapher", "Neutron−Proton difference (N−Z)", "Both Z and A", "³⁷₁₇Cl & ³⁹₁₈Ar (N−Z = 3); ²³⁸₉₂U & ²³⁴₉₀Th"],
            ["Nuclear Isomer", "Both Protons (Z) & Mass number (A)", "Nuclear energy state & Half-life", "⁶⁰ᵐCo & ⁶⁰Co; ⁹⁹ᵐTc & ⁹⁹Tc"]
          ]
        }
      },
      {
        heading: "2.1.3 Radioactivity, Nuclear Reactions, Average Atomic Mass & Binding Energy",
        formulas: [
          "Average Relative Atomic Mass (M_avg) = (m₁×p₁ + m₂×p₂ + ...) / 100",
          "Mass Defect (Δm) = [Z·m_p + (A − Z)·m_n] − M_nucleus",
          "Binding Energy (E) = Δm · c²  |  1 amu = 1.6605 × 10⁻²⁴ g = 1.6605 × 10⁻²⁷ kg ≈ 931.5 MeV",
          "1 eV = 1.602 × 10⁻¹⁹ J  |  1 MeV = 1.602 × 10⁻¹³ J"
        ],
        points: [
          "<strong>Radioactive Rays (α, β, γ) [MAT/Board]:</strong> Emission of 1 α-particle (<code>⁴₂He²⁺</code>) decreases mass number by 4 and atomic number by 2. Emission of 1 β-particle (<code>⁰₋₁e</code>) leaves mass number unchanged and increases atomic number by 1. γ-rays are massless, chargeless electromagnetic waves with the highest penetrating power.",
          "<strong>Nuclear Fission [Board/BUET]:</strong> A heavy nucleus bombarded by a slow neutron splits into two lighter nuclei releasing huge energy: <code>²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n + Energy</code>. This occurs in nuclear reactors and atomic bombs.",
          "<strong>Nuclear Fusion [Board/MAT]:</strong> At extremely high temperatures, light nuclei combine to form a heavier nucleus: <code>²₁H + ³₁H → ⁴₂He + ¹₀n + Energy</code> or <code>¹₁H + ²₁H → ³₂He + Energy</code>. Fusion is the energy source of the Sun, stars, and hydrogen bombs.",
          "<strong>Average Atomic Mass of Chlorine:</strong> In nature, <code>³⁵Cl</code> (75.53%) and <code>³⁷Cl</code> (24.47%) give an average mass = <code>(35 × 75.53 + 37 × 24.47)/100 = 35.49 ≈ 35.5</code>."
        ]
      }
    ]
  },

  // ==========================================================================
  // TOPIC 2
  // ==========================================================================
  {
    id: "atomic-models-rutherford-bohr",
    order: 2,
    title: "Atomic Models: Rutherford & Bohr Atomic Models",
    enTitle: "Atomic Models: Rutherford & Bohr Models",
    icon: "🪐",
    tags: ["Board", "MAT", "DAT"],
    summary: "From Thomson's model to Rutherford's alpha-particle scattering experiment, Bohr's postulates and limitations, Zeeman and Stark effects, and Rutherford vs. Bohr comparison.",
    sections: [
      {
        heading: "2.2 Rutherford's α-Particle Scattering Experiment & Atomic Model (1911)",
        formulas: [
          "Thickness of gold foil = 0.00004 cm (4 × 10⁻⁵ cm = 4 × 10⁻⁷ m)",
          "Diameter of atom ≈ 10⁻⁸ cm (10⁻¹⁰ m)  |  Diameter of nucleus ≈ 10⁻¹³ to 10⁻¹² cm (10⁻¹⁵ to 10⁻¹⁴ m)",
          "Diameter of atom ≈ 10,000 to 100,000 times (10⁴ – 10⁵ times) the diameter of the nucleus"
        ],
        points: [
          "<strong>Chronology of Atomic Models [MAT]:</strong> Plum-Pudding/Watermelon model (Thomson, 1898/1907) → Solar System/Nuclear model (Rutherford, 1911) → Quantum/Stationary Orbit model (Niels Bohr, 1913) → Elliptical Orbit model (Sommerfeld, 1913–16) → Quantum Mechanical model (de Broglie, Heisenberg, Schrödinger, 1924–27).",
          "<strong>Observations & Conclusions of α-Scattering Experiment [Board/CQ]:</strong> α-particles emitted from radioactive radium/polonium were directed at a <code>0.00004 cm</code> thick gold foil with a <strong>ZnS (zinc sulfide)</strong> coated screen behind it. (1) Nearly <strong>99% of α-particles</strong> passed straight through ⇒ most of the atom is empty space. (2) Very few particles deflected at small angles ⇒ there is a positive charge at the center. (3) About <strong>1 in 20,000 particles</strong> bounced straight back (180°) ⇒ almost all the mass and positive charge of the atom are concentrated in an extremely tiny central <strong>nucleus</strong>.",
          "<strong>Major Limitations of Rutherford's Model [Board]:</strong> (1) Planets in the solar system are uncharged, whereas electrons are negatively charged. (2) According to <strong>Maxwell's electromagnetic theory</strong>, a revolving charged electron would continuously radiate energy, spiral inward, and collapse into the nucleus, destroying the atom. (3) Could not explain atomic line spectra. (4) Did not specify orbit size, shape, or rotation in multi-electron atoms."
        ],
        flowchart: ["Radioactive Source (α-particles)", "Gold Foil (0.00004 cm)", "Scintillation on ZnS Screen", "99% Straight → Empty Space | 1/20,000 Rebounds → Dense Positive Nucleus"]
      },
      {
        heading: "2.3 Bohr Atomic Model (1913), Postulates & Limitations",
        formulas: [
          "Angular momentum: L = mvr = n(h / 2π) = nħ  [where n = 1, 2, 3, ... principal energy level]",
          "Absorption or emission of energy: ΔE = E₂ − E₁ = hν = hc / λ = hcν̄"
        ],
        points: [
          "<strong>1st Postulate (Energy Level Postulate):</strong> Electrons revolve around the nucleus in certain permitted circular stationary orbits (K, L, M, N shells) without absorbing or radiating any energy while remaining in a given orbit.",
          "<strong>2nd Postulate (Quantization of Angular Momentum):</strong> The angular momentum of an electron in a permitted orbit is an integral multiple of <code>h/2π</code>, i.e., <code>mvr = nh/2π</code>.",
          "<strong>3rd Postulate (Origin of Spectra):</strong> An electron absorbs a specific quantum of energy when jumping from a lower to a higher energy level (absorption spectrum) and emits the same amount of energy as a photon when returning from a higher to a lower level (emission/line spectrum).",
          "<strong>Limitations of Bohr's Model [Board/MAT/CQ]:</strong> (1) Explains spectra only for one-electron species (<code>H, He⁺, Li²⁺, Be³⁺</code>); fails for multi-electron atoms. (2) Cannot explain fine structure (splitting of spectral lines seen under high-resolution spectroscopes). (3) <strong>Zeeman Effect:</strong> Cannot explain splitting of spectral lines in a magnetic field. (4) <strong>Stark Effect:</strong> Cannot explain splitting of spectral lines in an electric field. (5) Contradicts Heisenberg's uncertainty principle and de Broglie's wave nature. (6) Does not describe the three-dimensional structure of the atom."
        ],
        table: {
          headers: ["Basis of Comparison", "Rutherford Atomic Model (1911)", "Bohr Atomic Model (1913)"],
          rows: [
            ["Core Basis", "α-particle scattering experiment & solar system analogy", "Planck's quantum theory & hydrogen line spectrum"],
            ["Concept of Orbits", "Orbit size and radius are not fixed", "Fixed radius and energy stationary circular orbits (n=1,2,3...)"],
            ["Angular Momentum", "No mathematical condition given", "mvr = nh/2π (Quantized)"],
            ["Atomic Stability", "Fails to explain stability under Maxwell's theory", "Explains stability since no energy is radiated in stationary orbits"],
            ["Line Spectrum", "Predicts a continuous spectrum (experimentally false)", "Explains line spectra of one-electron species H, He⁺, Li²⁺"]
          ]
        }
      }
    ]
  },

  // ==========================================================================
  // TOPIC 3
  // ==========================================================================
  {
    id: "bohr-math-and-quantum-mechanics",
    order: 3,
    title: "Bohr Mathematical Equations & Quantum Mechanics",
    enTitle: "Bohr Mathematical Equations & Quantum Mechanics",
    icon: "📐",
    tags: ["Board", "BUET", "MAT"],
    summary: "Equations for Bohr radius, velocity, energy, orbital frequency, and time period; de Broglie wavelength, Heisenberg uncertainty principle, Schrödinger wave equation, and Orbit vs. Orbital.",
    sections: [
      {
        heading: "2.3.1 Bohr Orbit Radius, Velocity, Energy & Frequency (Bohr Equations)",
        formulas: [
          "Radius (SI): r_n = (ε₀ n² h²) / (π m Z e²) = 0.5292 × (n² / Z) Å = 5.292 × 10⁻¹¹ × (n² / Z) m",
          "Velocity (SI): v_n = (Z e²) / (2 ε₀ n h) = 2.188 × 10⁶ × (Z / n) m/s = 2.188 × 10⁸ × (Z / n) cm/s",
          "Total Energy: E_n = −2.18 × 10⁻¹⁸ × (Z² / n²) J = −13.6 × (Z² / n²) eV = −1312 × (Z² / n²) kJ/mol",
          "Energy Relation: E_p = 2 E_T  |  E_k = −E_T  |  E_T = E_k + E_p  (where E_T < 0, E_k > 0, E_p < 0)",
          "Orbital Frequency: f = v_n / (2π r_n) (rev/s)  |  Time Period: T = 1 / f = (2π r_n) / v_n"
        ],
        points: [
          "<strong>Ratio Shortcuts [BUET/CQ]:</strong> Radius <code>r_n ∝ n²/Z</code>, velocity <code>v_n ∝ Z/n</code>, energy <code>|E_n| ∝ Z²/n²</code>, and frequency <code>f ∝ Z²/n³</code>. Example: For H atom, the ratio of radii of 1st, 2nd, and 3rd orbits is <code>1 : 4 : 9</code> and the ratio of velocities is <code>1 : 1/2 : 1/3</code>.",
          "<strong>Why Is Electron Energy Negative? [Board (b)]:</strong> At infinite distance (<code>n = ∞</code>), attraction between electron and nucleus is zero, so total energy is taken as zero (<code>E_∞ = 0</code>). As the electron approaches the nucleus under attraction and becomes bound in an orbit, energy is released, making its energy less than zero (negative).",
          "<strong>CGS vs. SI Unit Caution [CQ]:</strong> In Hazari & Nag's textbook, CGS values are <code>r_n = 0.5292 × 10⁻⁸ × n²/Z cm</code>, <code>h = 6.626 × 10⁻²⁷ erg·s</code>, <code>m = 9.11 × 10⁻²⁸ g</code>, <code>e = 4.8 × 10⁻¹⁰ esu</code>, and <code>E_n = −2.18 × 10⁻¹¹ × Z²/n² erg</code>. In SI units, <code>1 J = 10⁷ erg</code> and <code>ε₀ = 8.854 × 10⁻¹² C²N⁻¹m⁻²</code>."
        ],
        table: {
          headers: ["Orbit (n)", "H Radius r_n (Å)", "H Velocity v_n (m/s)", "H Energy E_n (eV)", "H Energy E_n (J)"],
          rows: [
            ["n = 1 (K Shell)", "0.5292 Å", "2.188 × 10⁶ m/s", "-13.60 eV", "-2.18 × 10⁻¹⁸ J"],
            ["n = 2 (L Shell)", "2.1168 Å", "1.094 × 10⁶ m/s", "-3.40 eV", "-5.45 × 10⁻¹⁹ J"],
            ["n = 3 (M Shell)", "4.7628 Å", "7.293 × 10⁵ m/s", "-1.51 eV", "-2.42 × 10⁻¹⁹ J"],
            ["n = 4 (N Shell)", "8.4672 Å", "5.470 × 10⁵ m/s", "-0.85 eV", "-1.36 × 10⁻¹⁹ J"]
          ]
        }
      },
      {
        heading: "2.4 de Broglie Equation, Heisenberg Uncertainty Principle & Schrödinger Wave Equation",
        formulas: [
          "de Broglie Wavelength (1924): λ = h / p = h / (mv) = h / √(2 m E_k) = h / √(2 m e V)",
          "Standing Wave Condition in Bohr Orbit: 2πr = nλ  ⇒  mvr = nh / (2π)",
          "Heisenberg Uncertainty Principle (1927): Δx · Δp ≥ h / (4π) = ħ / 2  ⇒  Δx · Δv ≥ h / (4πm)",
          "Schrödinger 3D Wave Equation (1926): ∂²ψ/∂x² + ∂²ψ/∂y² + ∂²ψ/∂z² + (8π²m / h²)(E − V)ψ = 0"
        ],
        points: [
          "<strong>de Broglie Wave-Particle Duality [Board/BUET]:</strong> Just like light exhibits both particle and wave properties, moving microscopic particles (electrons, protons) also show dual particle-wave nature. Larger mass gives a much smaller wavelength <code>λ</code> (which is why wave behavior is negligible for macroscopic objects).",
          "<strong>Heisenberg Uncertainty Principle [Board/MAT]:</strong> It is impossible to determine simultaneously and with complete precision both the <strong>position (x)</strong> and <strong>momentum (p)</strong> of a moving microscopic particle like an electron. Decreasing position uncertainty (<code>Δx</code>) increases momentum uncertainty (<code>Δp</code>).",
          "<strong>Schrödinger Wave Function (ψ and ψ²) [MAT/Board]:</strong> <code>ψ</code> (psi) is the wave amplitude with no direct physical meaning. However, <strong><code>ψ²</code></strong> (or <code>|ψ|²</code>) represents the probability density of finding an electron at a specific point around the nucleus. The 3D region where the probability of finding an electron is <strong>90–95%</strong> is called an <strong>Orbital</strong>."
        ]
      },
      {
        heading: "2.4.1 Orbit vs. Orbital",
        formulas: [
          "Maximum electrons in an Orbit = 2n²  |  Maximum electrons in an Orbital = 2 (with opposite spins)"
        ],
        points: [
          "<strong>Orbit (Shell):</strong> The fixed two-dimensional circular path around the nucleus in which an electron revolves (Bohr's concept). It does not conform to Heisenberg's uncertainty principle.",
          "<strong>Orbital:</strong> The three-dimensional region around the nucleus where the electron cloud density or probability of finding an electron is maximum (90–95%). It is consistent with the Schrödinger equation and Heisenberg's principle."
        ],
        table: {
          headers: ["Property", "Orbit (Energy Level / Shell)", "Orbital (Subshell 3D Region)"],
          rows: [
            ["Dimension", "Two-dimensional (2D) planar circular path", "Three-dimensional (3D) region in space"],
            ["Shape", "Always circular (or elliptical)", "s spherical, p dumbbell, d double-dumbbell, f complex"],
            ["Maximum Electrons", "2n² (e.g., K=2, L=8, M=18, N=32)", "Always maximum 2 (with opposite spins)"],
            ["Designation Symbols", "K, L, M, N or n = 1, 2, 3, 4", "s, p_x, p_y, p_z, d_xy, d_yz, d_zx, d_x²-y², d_z²"],
            ["Directional Character", "Non-directional", "Except s, all p, d, f orbitals have specific directional character"]
          ]
        }
      }
    ]
  },

  // ==========================================================================
  // TOPIC 4
  // ==========================================================================
  {
    id: "quantum-numbers-and-orbitals",
    order: 4,
    title: "Quantum Numbers, Orbital Shapes & Nodes",
    enTitle: "Quantum Numbers, Orbital Shapes & Nodes",
    icon: "🔢",
    tags: ["Board", "MAT", "DAT", "BUET"],
    summary: "Principal (n), azimuthal (l), magnetic (m), and spin (s) quantum numbers; verifying valid sets, 4th-shell CQ table, orbital shapes, and radial vs. angular nodes (nodal planes).",
    sections: [
      {
        heading: "2.5 Four Quantum Numbers (n, l, m, s) & Mathematical Relations",
        formulas: [
          "Subshells in a principal shell = n  |  Total orbitals = n²  |  Max electrons = 2n²",
          "Orbitals in a subshell = (2l + 1)  |  Max electrons in a subshell = 2(2l + 1)",
          "Allowed values: n = 1, 2, 3... | l = 0 to (n−1) | m = −l to +l (including 0) | s = +½ or −½",
          "Orbital angular momentum = √(l(l + 1)) · (h / 2π)"
        ],
        points: [
          "<strong>Principal Quantum Number (n — Bohr):</strong> Indicates the size and energy of the main shell. <code>n = 1(K), 2(L), 3(M), 4(N)</code>.",
          "<strong>Azimuthal / Subsidiary Quantum Number (l — Sommerfeld):</strong> Indicates the shape of the subshell. <code>l = 0 (s = sharp), l = 1 (p = principal), l = 2 (d = diffuse), l = 3 (f = fundamental)</code>. <strong>Important [Board (b)]:</strong> <code>2d</code> or <code>3f</code> orbitals are impossible because for <code>n=2</code>, max <code>l=1</code> (2s, 2p), and for <code>n=3</code>, max <code>l=2</code> (3s, 3p, 3d).",
          "<strong>Magnetic Quantum Number (m — Zeeman):</strong> Indicates the 3D spatial orientation of orbitals in a magnetic field. <code>s</code> has 1, <code>p</code> has 3, <code>d</code> has 5, and <code>f</code> has 7 orbitals.",
          "<strong>Spin Quantum Number (s — Uhlenbeck & Goudsmit, 1925):</strong> Indicates the direction of electron spin about its own axis (clockwise <code>+½</code> or counterclockwise <code>−½</code>). It is not obtained directly from the Schrödinger equation."
        ],
        table: {
          headers: ["Principal Shell (n)", "Azimuthal (l) & Subshells", "Magnetic (m) Values", "Spin (s) Values", "Orbitals/Subshell (2l+1)", "Total Orbitals (n²)", "Max e⁻ (2n²)"],
          rows: [
            ["n = 1 (K)", "l = 0 (1s)", "0", "+½, −½ (2 e⁻ per orbital)", "1", "1", "2"],
            ["n = 2 (L)", "l = 0 (2s), l = 1 (2p)", "0 | 0, ±1", "+½, −½ (8 spins total)", "1, 3", "4", "8"],
            ["n = 3 (M)", "l = 0 (3s), 1 (3p), 2 (3d)", "0 | 0, ±1 | 0, ±1, ±2", "+½, −½ (18 spins total)", "1, 3, 5", "9", "18"],
            ["n = 4 (N)", "l = 0 (4s), 1 (4p), 2 (4d), 3 (4f)", "0 | 0, ±1 | 0, ±1, ±2 | 0, ±1, ±2, ±3", "+½, −½ (32 spins total)", "1, 3, 5, 7", "16", "32"]
          ]
        }
      },
      {
        heading: "2.5 (Board CQ-c Model Table) Determining Maximum Electron Capacity of the 4th Shell (n = 4) Using Quantum Numbers",
        formulas: [
          "Orbitals per subshell = 2l + 1   |   Maximum electrons per subshell = 2(2l + 1)",
          "Total orbitals in 4th shell = 1 + 3 + 5 + 7 = 16   ⇒   Maximum electron capacity = 16 × 2 = 32"
        ],
        points: [
          "<strong>Board Exam CQ-(c) Writing Rule [All Boards]:</strong> To calculate the maximum electron capacity of a given energy level (such as the 4th shell, <code>n = 4</code>) from a stem, directly present the 6-column table below (<code>n, l, m, Number of Orbitals, s, Number of Electrons</code>).",
          "<strong>Conclusion:</strong> ∴ Total orbitals in the 4th shell = <code>1 + 3 + 5 + 7 = 16</code>. Since each orbital can hold a maximum of 2 electrons with opposite spins (<code>+½</code> and <code>−½</code>), the maximum electron capacity of the 4th shell = <code>16 × 2 = 32 electrons</code> (or <code>2 + 6 + 10 + 14 = 32</code>)."
        ],
        table: {
          headers: ["Principal Quantum No. (n)", "Azimuthal Quantum No. (l)", "Magnetic Quantum No. (m)", "No. of Orbitals", "Spin Quantum No. (s)", "No. of Electrons"],
          rows: [
            ["4", "0 (4s)", "0", "1", "±½", "2"],
            ["4", "1 (4p)", "−1, 0, +1", "3", "±½", "6"],
            ["4", "2 (4d)", "−2, −1, 0, +1, +2", "5", "±½", "10"],
            ["4", "3 (4f)", "−3, −2, −1, 0, +1, +2, +3", "7", "±½", "14"],
            ["Total (n = 4)", "4 subshells (4s, 4p, 4d, 4f)", "16 m values total", "1 + 3 + 5 + 7 = 16", "±½ per orbital (2 e⁻)", "16 × 2 = 32"]
          ]
        }
      },
      {
        heading: "2.5.1 Orbital Shapes, Nodes & Nodal Planes",
        formulas: [
          "Radial / Spherical Nodes = n − l − 1",
          "Angular Nodes / Nodal Planes = l",
          "Total Nodes = (n − l − 1) + l = n − 1"
        ],
        points: [
          "<strong>What Is a Node? [MAT/BUET]:</strong> A region or plane inside an orbital (outside the nucleus) where the probability of finding an electron is zero (<code>ψ² = 0</code>).",
          "<strong>Nodal Planes of p-Orbitals:</strong> <code>p_x</code> lies along the x-axis, so its nodal plane is the <strong>yz plane</strong>; <code>p_y</code> has the <strong>zx plane</strong>; <code>p_z</code> has the <strong>xy plane</strong>.",
          "<strong>5 d-Orbitals & Special Exception [BUET/MAT]:</strong> Three <code>t₂g</code> orbitals lie between the axes (at 45°): <code>d_xy, d_yz, d_zx</code> (each has 2 nodal planes). Two <code>e_g</code> orbitals lie along the axes: <code>d_x²-y²</code> (2 nodal planes) and <strong><code>d_z²</code></strong>. <strong>Special Exception:</strong> The <code>d_z²</code> orbital has <strong>0 nodal planes</strong>, but it has <strong>2 conical nodal surfaces</strong>."
        ],
        table: {
          headers: ["Orbital", "Values of n & l", "Shape", "Radial Nodes (n−l−1)", "Angular Nodes (l)", "Total Nodes (n−1)"],
          rows: [
            ["1s", "n=1, l=0", "Spherical", "0", "0", "0"],
            ["2s", "n=2, l=0", "Spherical", "1", "0", "1"],
            ["2p (x, y, z)", "n=2, l=1", "Dumbbell", "0", "1", "1"],
            ["3s", "n=3, l=0", "Spherical", "2", "0", "2"],
            ["3p", "n=3, l=1", "Dumbbell", "1", "1", "2"],
            ["3d (4 + d_z²)", "n=3, l=2", "4 double-dumbbell; d_z² is single dumbbell + central ring", "0", "2 (4 have 2 nodal planes; d_z² has 0 nodal planes & 2 conical nodes)", "2"],
            ["4f (7 orbitals)", "n=4, l=3", "Complex multi-lobed", "0", "3", "3"]
          ]
        }
      }
    ]
  },

  // ==========================================================================
  // TOPIC 5
  // ==========================================================================
  {
    id: "electronic-configuration-principles",
    order: 5,
    title: "Electronic Configuration Principles & Exceptions",
    enTitle: "Electronic Configuration Principles & Exceptions",
    icon: "🧬",
    tags: ["Board", "MAT", "DAT", "BUET"],
    summary: "Aufbau (n+l) principle, Hund's rule, Pauli exclusion principle, stability of half-filled and completely filled orbitals, and exceptional configurations of Cr, Cu, Pd, and ions.",
    sections: [
      {
        heading: "2.6 Aufbau Principle, Hund's Rule & Pauli Exclusion Principle",
        formulas: [
          "Aufbau Energy Order: 1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p < 5s < 4d < 5p < 6s < 4f < 5d < 6p < 7s < 5f < 6d < 7p",
          "Energy Rule: Lower (n + l) means lower energy; if (n + l) is equal, lower n has lower energy."
        ],
        points: [
          "<strong>Aufbau Principle (German for 'building up') [Board/CQ]:</strong> Electrons first enter the lowest-energy orbital and progressively fill higher-energy orbitals. Example: For <code>4s</code>, <code>n+l = 4+0 = 4</code>, while for <code>3d</code>, <code>n+l = 3+2 = 5</code>; hence the 19th electron of potassium (K-19) enters <code>4s</code> before <code>3d</code>.",
          "<strong>Hund's Rule of Maximum Multiplicity [Board/MAT]:</strong> When filling degenerate orbitals (same energy, e.g., <code>p_x, p_y, p_z</code> or the five <code>d</code> orbitals), electrons first occupy each orbital singly with parallel spins before pairing up with opposite spins. <strong>Remember:</strong> Hund's rule does not apply to the <code>s</code> subshell (only 1 orbital).",
          "<strong>Pauli Exclusion Principle [Board/MAT]:</strong> No two electrons in the same atom can have identical values for all four quantum numbers (<code>n, l, m, s</code>); at least the spin quantum number <code>s</code> must differ. Therefore, an orbital can hold at most 2 electrons with opposite spins."
        ]
      },
      {
        heading: "2.6.1 Stability of Half-Filled & Filled Orbitals, Exceptions & Ion Configurations",
        formulas: [
          "Extra-stable subshells: p³, p⁶, d⁵, d¹⁰, f⁷, f¹⁴ (due to symmetrical distribution & higher exchange energy)",
          "Paramagnetic = has unpaired electrons | Diamagnetic = all electrons paired (e.g., Zn²⁺, Cu⁺)"
        ],
        points: [
          "<strong>Exceptions of Cr(24) & Cu(29) [Board (b)]:</strong> Because half-filled <code>d⁵</code> and completely filled <code>d¹⁰</code> subshells have symmetrical electron distributions and greater exchange energy, Cr is <code>[Ar]3d⁵4s¹</code> and Cu is <code>[Ar]3d¹⁰4s¹</code>.",
          "<strong>Electron Removal During Ion Formation [BUET/CQ]:</strong> When d-block elements form cations, electrons are always removed first from the outermost <strong><code>4s</code></strong> orbital and then from <code>3d</code>. Example: <code>Fe(26): [Ar]3d⁶4s²</code> → <code>Fe²⁺: [Ar]3d⁶</code> (4 unpaired e⁻) → <code>Fe³⁺: [Ar]3d⁵</code> (5 unpaired e⁻, more stable due to half-filled d⁵). <code>Cu⁺: [Ar]3d¹⁰</code> (diamagnetic), <code>Cu²⁺: [Ar]3d⁹</code> (1 unpaired e⁻, paramagnetic)."
        ],
        table: {
          headers: ["Element (Atomic No.)", "Expected Configuration", "Actual Exceptional Configuration", "Special Feature"],
          rows: [
            ["Cr (24)", "[Ar] 3d⁴ 4s²", "[Ar] 3d⁵ 4s¹", "Half-filled 3d⁵ (6 unpaired e⁻)"],
            ["Cu (29)", "[Ar] 3d⁹ 4s²", "[Ar] 3d¹⁰ 4s¹", "Completely filled 3d¹⁰ (1 unpaired e⁻)"],
            ["Mo (42)", "[Kr] 4d⁴ 5s²", "[Kr] 4d⁵ 5s¹", "Half-filled 4d⁵"],
            ["Pd (46)", "[Kr] 4d⁸ 5s²", "[Kr] 4d¹⁰ 5s⁰", "Only d-block element with completely empty 5s"],
            ["Ag (47)", "[Kr] 4d⁹ 5s²", "[Kr] 4d¹⁰ 5s¹", "Completely filled 4d¹⁰"],
            ["La (57)", "[Xe] 4f¹ 6s²", "[Xe] 5d¹ 6s²", "1 electron enters 5d before 4f"],
            ["Gd (64)", "[Xe] 4f⁸ 6s²", "[Xe] 4f⁷ 5d¹ 6s²", "Half-filled 4f⁷ stability"],
            ["Au (79)", "[Xe] 4f¹⁴ 5d⁹ 6s²", "[Xe] 4f¹⁴ 5d¹⁰ 6s¹", "Completely filled 5d¹⁰"]
          ]
        }
      }
    ]
  },

  // ==========================================================================
  // TOPIC 6
  // ==========================================================================
  {
    id: "electromagnetic-spectrum-and-rydberg",
    order: 6,
    title: "Electromagnetic Spectrum & Hydrogen Atomic Spectrum",
    enTitle: "Electromagnetic Spectrum & Hydrogen Atomic Spectrum",
    icon: "🌈",
    tags: ["Board", "MAT", "DAT", "BUET"],
    summary: "7 regions of electromagnetic radiation, VIBGYOR visible wavelengths, Rydberg equation, all 6 hydrogen spectral series, and line-count shortcuts.",
    sections: [
      {
        heading: "2.7 Electromagnetic Spectrum & Visible Region",
        formulas: [
          "c = νλ  |  Wave number: ν̄ = 1 / λ  |  Photon Energy: E = hν = hc / λ = hcν̄",
          "c = 3 × 10⁸ m/s = 3 × 10¹⁰ cm/s  |  h = 6.626 × 10⁻³⁴ J·s  |  1 nm = 10⁻⁹ m  |  1 Å = 10⁻¹⁰ m = 0.1 nm"
        ],
        points: [
          "<strong>Order of Energy & Frequency [MAT/Board]:</strong> Increasing order of wavelength (<code>λ</code>): <code>Cosmic < Gamma (γ) < X-ray < UV < Visible < Infrared (IR) < Microwave < Radio wave</code>. Frequency (<code>ν</code>) and energy (<code>E</code>) follow the exact reverse order (gamma highest, radio lowest).",
          "<strong>Visible Light Region [MAT/CQ]:</strong> <code>380 nm – 780 nm</code> (<code>3800 Å – 7800 Å</code>). Violet has the shortest wavelength (highest energy) and red has the longest wavelength (lowest energy)."
        ],
        table: {
          headers: ["Radiation Region", "Wavelength (λ)", "Frequency (Hz)", "Primary Applications"],
          rows: [
            ["Cosmic & Gamma (γ)", "< 0.01 nm (Gamma: 0.0005–0.01 nm)", "> 3 × 10¹⁹ Hz", "Cancer radiotherapy"],
            ["X-ray", "0.01 – 10 nm", "3 × 10¹⁶ – 3 × 10¹⁹ Hz", "Bone fracture detection & crystal structure"],
            ["Ultraviolet (UV)", "10 – 380 nm", "7.9 × 10¹⁴ – 3 × 10¹⁶ Hz", "Fake currency/passport detection, sterilization"],
            ["Visible Light", "380 – 780 nm", "3.8 × 10¹⁴ – 7.9 × 10¹⁴ Hz", "Vision, photosynthesis, Balmer series"],
            ["Infrared (IR)", "780 nm – 1 mm (10⁶ nm)", "3 × 10¹¹ – 3.8 × 10¹⁴ Hz", "Medical therapy, organic functional group ID"],
            ["Microwave", "1 mm – 1 m", "3 × 10⁸ – 3 × 10¹¹ Hz", "Radar, ovens, Wi-Fi & mobile signals"],
            ["Radio & TV Waves", "1 m – 100 km", "< 3 × 10⁸ Hz", "Radio, television & MRI RF pulses"]
          ]
        }
      },
      {
        heading: "2.7.1 Wavelengths of 7 Visible Colors (VIBGYOR — Hazari & Nag)",
        formulas: [
          "Visible spectrum range: 380 nm (Violet) to 780 nm (Red)"
        ],
        points: [
          "<strong>Mandatory CQ & MAT Table:</strong> After calculating the wavelength of a Balmer series transition, match it against the Hazari & Nag table below to identify the exact emitted color."
        ],
        table: {
          headers: ["Color", "Symbol", "Wavelength Range (nm)", "Key Balmer Line (H)"],
          rows: [
            ["Violet", "V", "380 – 424 nm", "H_δ (6 → 2): 410.2 nm"],
            ["Indigo", "I", "424 – 450 nm", "H_γ (5 → 2): 434.1 nm"],
            ["Blue", "B", "450 – 500 nm", "H_β (4 → 2): 486.1 nm (Bluish-green)"],
            ["Green", "G", "500 – 575 nm", "—"],
            ["Yellow", "Y", "575 – 590 nm", "Na flame ~589 nm"],
            ["Orange", "O", "590 – 647 nm", "—"],
            ["Red", "R", "647 – 780 nm", "H_α (3 → 2): 656.3 nm"]
          ]
        }
      },
      {
        heading: "2.8 Rydberg Equation & 6 Hydrogen Spectral Series",
        formulas: [
          "Rydberg Equation: ν̄ = 1 / λ = R_H · (1/n₁² − 1/n₂²) · Z²   [where n₂ > n₁]",
          "R_H = 109678 cm⁻¹ = 1.09678 × 10⁷ m⁻¹ = 1.09678 × 10⁻² nm⁻¹",
          "Longest wavelength (λ_max / lowest energy): n₂ = n₁ + 1  |  Shortest (λ_min / highest energy): n₂ = ∞",
          "k-th line of a series: n₂ = n₁ + k  |  Total possible spectral lines = (n₂ − n₁)(n₂ − n₁ + 1) / 2"
        ],
        points: [
          "<strong>Spectral Line Count Shortcut [BUET/CQ]:</strong> When an electron drops from <code>n₂</code> to <code>n₁</code>, the maximum number of distinct spectral lines is <code>N = (n₂ − n₁)(n₂ − n₁ + 1) / 2</code>. Example: From <code>n = 5</code> to <code>n = 1</code>, total lines = <code>(5−1)(5−1+1)/2 = 10</code>.",
          "<strong>Hydrogen-Like Ions (He⁺, Li²⁺) [CQ/BUET]:</strong> Never forget to substitute <code>Z = 2</code> (<code>Z² = 4</code>) for <code>He⁺</code> and <code>Z = 3</code> (<code>Z² = 9</code>) for <code>Li²⁺</code>."
        ],
        table: {
          headers: ["Series Name", "Lower Level (n₁)", "Upper Levels (n₂)", "EM Region", "λ_max (n₁+1 → n₁)", "λ_min (∞ → n₁)"],
          rows: [
            ["Lyman", "1 (K)", "2, 3, 4 ... ∞", "Ultraviolet (UV)", "121.6 nm", "91.2 nm"],
            ["Balmer", "2 (L)", "3, 4, 5 ... ∞", "Visible", "656.3 nm (Red)", "364.6 nm"],
            ["Paschen", "3 (M)", "4, 5, 6 ... ∞", "Infrared (Near-IR)", "1875 nm", "820.4 nm"],
            ["Brackett", "4 (N)", "5, 6, 7 ... ∞", "Infrared (IR)", "4051 nm", "1458 nm"],
            ["Pfund", "5 (O)", "6, 7, 8 ... ∞", "Infrared (Far-IR)", "7458 nm", "2279 nm"],
            ["Humphreys", "6 (P)", "7, 8, 9 ... ∞", "Infrared (Far-IR)", "12368 nm", "3281 nm"]
          ]
        }
      }
    ]
  },

  // ==========================================================================
  // TOPIC 7
  // ==========================================================================
  {
    id: "uv-ir-mri-medical-applications",
    order: 7,
    title: "Medical & Real-World Applications of UV, IR & MRI",
    enTitle: "Medical & Real-World Applications of UV, IR & MRI",
    icon: "🏥",
    tags: ["Board", "MAT", "DAT"],
    summary: "UV light in counterfeit currency and passport detection, fluorescence vs. phosphorescence, Near/Middle/Far-IR medical and analytical uses, and MRI principles.",
    sections: [
      {
        heading: "2.9 UV Rays in Fake Note & Passport Detection, Fluorescence & Phosphorescence",
        formulas: [
          "UV range for currency/passport detection: 230 – 375 nm (emitted fluorescence: 380 – 780 nm visible)"
        ],
        points: [
          "<strong>Counterfeit Currency & Passport Detection [Board/MAT]:</strong> Genuine banknotes and passports contain special <strong>phosphor</strong> fluorescent ink in their security threads and hidden markings. When irradiated with <code>230 – 375 nm</code> UV light, phosphor molecules absorb UV and rapidly emit bright visible light (<code>380 – 780 nm</code>) via fluorescence; fake notes do not.",
          "<strong>Fluorescence vs. Phosphorescence [MAT]:</strong> In fluorescence, excited electrons return immediately (<code>10⁻⁸ s</code>) from a singlet state to the ground state, so the glow stops as soon as the UV source is removed. In phosphorescence, electrons return slowly from a triplet state, so the glow persists briefly after removing the source (e.g., <code>ZnS</code>).",
          "<strong>Other Key UV Ranges [MAT — Hazari & Nag]:</strong> <code>240 – 280 nm</code> for germicidal sterilization and water purification; <code>270 – 360 nm</code> for protein and DNA analysis; <code>300 – 320 nm</code> for Vitamin-D synthesis in skin and medical phototherapy."
        ]
      },
      {
        heading: "2.10 Medical & Chemical Applications of Infrared (IR) Radiation",
        formulas: [
          "Near-IR: 780 – 2500 nm  |  Middle-IR: 2500 – 25000 nm (2.5–25 μm)  |  Far-IR: 25000 nm – 1 mm"
        ],
        points: [
          "<strong>Near-IR [MAT/Board]:</strong> Has higher penetration depth. Used in <strong>DOT (Diffuse Optical Tomography)</strong> to monitor brain oxygen levels in newborn/premature infants, measure oxyhemoglobin-to-deoxyhemoglobin ratios, and detect brain injuries.",
          "<strong>Middle-IR [Board/MAT]:</strong> Used in IR spectroscopy (including the fingerprint region) to identify organic functional groups (<code>-OH, -COOH, >C=O, -NH₂</code>).",
          "<strong>Far-IR [MAT/Board]:</strong> Has strong thermal effects; used in physiotherapy, arthritis pain relief, frozen shoulder, muscle stiffness, and improving blood circulation (penetrates up to 4 cm into tissue)."
        ],
        table: {
          headers: ["IR Region", "Wavelength (nm)", "Wave Number (cm⁻¹)", "Primary Applications"],
          rows: [
            ["Near-IR", "780 – 2500 nm", "12800 – 4000 cm⁻¹", "DOT, infant brain O₂ monitoring, hemoglobin analysis"],
            ["Middle-IR / Mid-IR", "2500 – 25000 nm", "4000 – 400 cm⁻¹", "Identification of organic functional groups (IR Spectroscopy)"],
            ["Far-IR", "25000 – 10⁶ nm", "400 – 10 cm⁻¹", "Physiotherapy, joint & muscle pain relief, thermal therapy"]
          ]
        }
      },
      {
        heading: "2.11 MRI (Magnetic Resonance Imaging) in Medical Diagnosis",
        formulas: [
          "NMR-Active Nuclei (odd proton or mass number): ¹₁H, ¹³₆C, ¹⁷₈O, ¹⁹₉F, ³¹₁₅P"
        ],
        points: [
          "<strong>Principle of MRI [Board/MAT]:</strong> MRI is the medical application of <strong>NMR (Nuclear Magnetic Resonance)</strong> spectroscopy. About 70% of the human body is water and organic molecules rich in <code>¹H</code> protons. Inside a strong magnetic field (1.5–3 Tesla), protons align either parallel (lower energy, α-spin) or antiparallel (higher energy, β-spin) to the field.",
          "<strong>Radio Waves & Image Formation:</strong> Applying a specific frequency <strong>radio-wave pulse</strong> causes parallel protons to absorb energy and flip to the antiparallel state (Resonance). When the pulse stops, protons relax back and emit signals (Relaxation); a computer reconstructs 3D tissue images from these signals.",
          "<strong>Advantages [MAT/Board]:</strong> Does not use harmful ionizing X-rays or γ-rays. Ideal for high-resolution diagnosis of soft tissues—brain, spinal cord, ligaments, and tumors."
        ]
      }
    ]
  },

  // ==========================================================================
  // TOPIC 8
  // ==========================================================================
  {
    id: "solubility-and-factors",
    order: 8,
    title: "Solubility, Solubility Curves & Controlling Factors",
    enTitle: "Solubility, Solubility Curves & Controlling Factors",
    icon: "🧪",
    tags: ["Board", "MAT", "BUET"],
    summary: "Definition and units of solubility, temperature effect on endothermic and exothermic solutions, Glauber's salt transition point, cooling crystallization mass formula, and Henry's law.",
    sections: [
      {
        heading: "2.12 Solubility & Effect of Temperature",
        formulas: [
          "Solubility (g / 100 g solvent): S = [m / (M − m)] × 100  [m = solute mass, M = saturated solution mass]",
          "Molar Solubility: S (mol/L) = S (g/L) / Molar Mass (M_w)",
          "Mass crystallized/precipitated on cooling: Δm = [(S₁ − S₂) / (100 + S₁)] × M_saturated"
        ],
        points: [
          "<strong>Definition of Solubility [Board (a)]:</strong> The maximum mass in grams of a solute that can dissolve in <code>100 g</code> of solvent at a given temperature to form a saturated solution (unitless number or <code>g/100g solvent</code>). Also expressed in <code>g/L</code> and <code>mol/L</code>.",
          "<strong>Endothermic Dissolution (ΔH > 0) [MAT/Board]:</strong> Solubility increases with rising temperature. Examples: <code>KNO₃, NaNO₃, NH₄Cl, KCl, KI, Pb(NO₃)₂, glucose</code>.",
          "<strong>Exothermic Dissolution (ΔH < 0) [MAT/Board]:</strong> Solubility decreases with rising temperature. Examples: <code>Ca(OH)₂, Li₂SO₄, Ce₂(SO₄)₃, CaSO₄, Na₂SO₄ (anhydrous)</code>. <strong>Exception:</strong> Solubility of <code>NaCl</code> changes very little with temperature (~35.7 g at <code>0°C</code>, ~39.1 g at <code>100°C</code>)."
        ]
      },
      {
        heading: "2.12.1 Transition Point of Hydrated Salts & Henry's Law",
        formulas: [
          "Henry's Law (Gas solubility in liquids): S = K_H · P  [P = partial pressure of gas, K_H = Henry's constant]"
        ],
        points: [
          "<strong>Transition Point of Glauber's Salt [MAT/CQ]:</strong> The solubility of <code>Na₂SO₄·10H₂O</code> (Glauber's salt) rises rapidly up to <strong><code>32.4°C</code></strong>. At <code>32.4°C</code>, it loses its 10 molecules of water of crystallization to become anhydrous <code>Na₂SO₄</code>, after which its solubility decreases with further heating. Similarly, <code>FeSO₄·7H₂O</code>, <code>CuSO₄·5H₂O</code>, and <code>ZnSO₄·7H₂O</code> show breaks in their solubility curves when losing hydration water.",
          "<strong>Effect of Pressure & Henry's Law [Board/MAT]:</strong> Pressure has negligible effect on solid or liquid solutes, but gas solubility in liquids is directly proportional to partial pressure (<code>S ∝ P</code>). Example: <code>CO₂</code> is dissolved under high pressure in soft drinks; opening the bottle lowers pressure and <code>CO₂</code> escapes as bubbles."
        ]
      }
    ]
  },

  // ==========================================================================
  // TOPIC 9
  // ==========================================================================
  {
    id: "solubility-product-ksp-kip",
    order: 9,
    title: "Solubility Product (Ksp), Ionic Product (Kip) & Precipitation",
    enTitle: "Solubility Product (Ksp), Ionic Product (Kip) & Precipitation",
    icon: "⚖️",
    tags: ["Board", "BUET", "MAT"],
    summary: "Ksp expressions for sparingly soluble electrolytes, Hg₂Cl₂ exception, Kip vs. Ksp precipitation criteria, mixing dilution calculation, and selective precipitation.",
    sections: [
      {
        heading: "2.13 Solubility Product (Ksp) & Ionic Product (Kip)",
        formulas: [
          "General salt A_x B_y (s) ⇌ x A^{y+} (aq) + y B^{x−} (aq)  ⇒  K_sp = [A^{y+}]^x [B^{x−}]^y = x^x · y^y · S^{x+y}",
          "K_ip < K_sp → Unsaturated solution (No precipitation)",
          "K_ip = K_sp → Saturated solution (Equilibrium, no precipitation)",
          "K_ip > K_sp → Supersaturated solution (Precipitation occurs)"
        ],
        points: [
          "<strong>Solubility Product (K_sp) [Board (a)]:</strong> The maximum product of the molar concentrations of the ions of a sparingly soluble salt in its saturated solution at a fixed temperature, each raised to its stoichiometric power. It depends <strong>only on temperature</strong>.",
          "<strong>Special Exception [MAT/BUET]:</strong> Mercurous chloride (<code>Hg₂Cl₂</code>) and mercurous iodide (<code>Hg₂I₂</code>) exist in solution as dimeric ions <code>Hg₂²⁺</code>: <code>Hg₂Cl₂ ⇌ Hg₂²⁺ + 2Cl⁻</code>. Therefore, <code>K_sp = 4S³</code> (never <code>16S⁴</code> or <code>27S⁴</code>!)."
        ],
        table: {
          headers: ["Salt Type", "Examples", "Ion Dissociation", "K_sp & S Relation", "Unit of K_sp"],
          rows: [
            ["AB (1:1)", "AgCl, BaSO₄, CaCO₃, FeS", "A⁺ + B⁻", "K_sp = S²  ⇒  S = √K_sp", "mol² L⁻²"],
            ["AB₂ / A₂B (1:2)", "CaF₂, PbCl₂, Mg(OH)₂, Ag₂CrO₄, Hg₂Cl₂*", "A²⁺ + 2B⁻", "K_sp = 4S³  ⇒  S = (K_sp/4)^(1/3)", "mol³ L⁻³"],
            ["AB₃ / A₃B (1:3)", "Al(OH)₃, Fe(OH)₃, Ag₃PO₄", "A³⁺ + 3B⁻", "K_sp = 27S⁴  ⇒  S = (K_sp/27)^(1/4)", "mol⁴ L⁻⁴"],
            ["A₂B₃ / A₃B₂ (2:3)", "Ca₃(PO₄)₂, Al₂(SO₄)₃, Bi₂S₃", "3A²⁺ + 2B³⁻", "K_sp = 108S⁵  ⇒  S = (K_sp/108)^(1/5)", "mol⁵ L⁻⁵"]
          ]
        }
      },
      {
        heading: "2.13.1 Precipitation Check in Mixtures & Selective Precipitation",
        formulas: [
          "Diluted concentration after mixing: C_mix = (V₁ · C₁) / (V₁ + V₂)",
          "If volumes are equal (V₁ = V₂), each solution's concentration becomes half (C/2) after mixing."
        ],
        points: [
          "<strong>4-Step Board CQ Solution Method [Board (c)/(d)]:</strong> (1) Identify the sparingly soluble salt formed on mixing. (2) Calculate total volume <code>V_total = V₁ + V₂</code> and find the mixed concentrations <code>[A]</code> and <code>[B]</code> (e.g., from <code>AlCl₃</code>, <code>[Cl⁻] = 3 × C_mix</code>). (3) Compute <code>K_ip = [A]^x [B]^y</code>. (4) Compare with given <code>K_sp</code>: if <code>K_ip > K_sp</code>, conclude that precipitation will occur.",
          "<strong>Selective Precipitation [BUET/CQ]:</strong> When multiple anions (e.g., <code>Cl⁻</code> and <code>CrO₄²⁻</code>) coexist in a solution and <code>Ag⁺</code> is added externally, the salt requiring the <strong>lowest <code>[Ag⁺]</code> concentration</strong> precipitates first. (Caution: For salts of different stoichiometries, compare required ion concentrations rather than raw <code>K_sp</code> values.)"
        ]
      }
    ]
  },

  // ==========================================================================
  // TOPIC 10
  // ==========================================================================
  {
    id: "common-ion-ph-hydration-enthalpy",
    order: 10,
    title: "Common Ion Effect, pH Effect & Hydration vs. Lattice Enthalpy",
    enTitle: "Common Ion Effect, pH Effect & Hydration vs Lattice Enthalpy",
    icon: "🧲",
    tags: ["Board", "BUET", "MAT"],
    summary: "Calculating solubility reduction by common ion effect, HCl-H₂S group analysis, pH effect on hydroxides, and hydration vs. lattice enthalpy trends.",
    sections: [
      {
        heading: "2.14 Common Ion Effect & Industrial Applications",
        formulas: [
          "Adding C molar common ion (e.g., B⁻) to AB salt: K_sp = S' · (S' + C) ≈ S' · C  ⇒  S' ≈ K_sp / C",
          "Adding C molar B⁻ common ion to AB₂ salt: K_sp = S' · (2S' + C)² ≈ S' · C²  ⇒  S' ≈ K_sp / C²"
        ],
        points: [
          "<strong>Common Ion Effect [Board (a)/(b)/(d)]:</strong> When a strong electrolyte sharing a common ion is added to a weak electrolyte or sparingly soluble salt solution, the degree of dissociation and solubility of the weak electrolyte decrease according to Le Chatelier's principle. <strong>Remember:</strong> Adding a common ion reduces solubility (<code>S</code>), but <code>K_sp</code> remains unchanged (at constant temperature).",
          "<strong>Practical Applications [Board/MAT]:</strong> (1) Passing <code>HCl</code> gas through saturated impure table salt (<code>NaCl</code>) precipitates pure <code>NaCl</code> via the <code>Cl⁻</code> common ion effect. (2) Salting out soap by adding <code>NaCl</code>. (3) In Group-2 cation analysis (<code>Cu²⁺, Pb²⁺</code>), adding <code>HCl</code> with <code>H₂S</code> suppresses <code>[S²⁻]</code> via the <code>H⁺</code> common ion so Group-4 cations (<code>Zn²⁺, Fe²⁺</code>) do not precipitate prematurely."
        ]
      },
      {
        heading: "2.14.1 Effect of pH & Hydration vs. Lattice Enthalpy",
        formulas: [
          "pH + pOH = 14 (25°C)  |  [OH⁻] = 10⁻ᵖᴼᴴ  |  [H⁺] = 10⁻ᵖᴴ",
          "Enthalpy of Solution: ΔH_sol = ΔH_lattice (+) + ΔH_hydration (−)",
          "Solubility Condition: An ionic compound dissolves in water when |ΔH_hydration| > ΔH_lattice."
        ],
        points: [
          "<strong>pH & Solubility of Hydroxides [Board CQ/BUET]:</strong> For basic hydroxides like <code>Mg(OH)₂</code>, <code>Fe(OH)₃</code>, and <code>Al(OH)₃</code>, increasing <code>pH</code> raises <code>[OH⁻]</code>, reducing solubility via the common ion effect and causing precipitation. Conversely, lowering <code>pH</code> by adding acid decreases <code>[OH⁻]</code> and increases solubility.",
          "<strong>Hydration vs. Lattice Enthalpy Exceptions [MAT/Board (b)]:</strong> <code>AgF</code> is soluble in water whereas <code>AgCl, AgBr, AgI</code> are insoluble—because the tiny <code>F⁻</code> ion has hydration enthalpy exceeding lattice enthalpy. <code>PbCl₂</code> is insoluble in cold water but soluble in hot water.",
          "<strong>Group-2 Solubility Trends [MAT/BUET]:</strong> Hydroxide solubility <strong>increases</strong> down the group: <code>Be(OH)₂ < Mg(OH)₂ < Ca(OH)₂ < Sr(OH)₂ < Ba(OH)₂</code>. Sulfate and carbonate solubility <strong>decreases</strong> down the group: <code>BeSO₄ > MgSO₄ > CaSO₄ > SrSO₄ > BaSO₄</code> (because for large anions lattice enthalpy stays nearly constant while hydration enthalpy drops sharply as cation size increases)."
        ]
      }
    ]
  },

  // ==========================================================================
  // TOPIC 11
  // ==========================================================================
  {
    id: "flame-test-and-dry-analysis",
    order: 11,
    title: "Flame Test & Dry Analysis",
    enTitle: "Flame Test & Dry Analysis",
    icon: "🔥",
    tags: ["Board", "MAT", "DAT"],
    summary: "Principle of the flame test, role of conc. HCl and platinum wire, why Be and Mg give no flame color, cobalt blue glass, and complete metal ion flame color table.",
    sections: [
      {
        heading: "2.15 Principle of Flame Test & Key Exceptions",
        formulas: [
          "Metal Salt + Conc. HCl → Volatile Metal Chloride (MCl_n) → Electron excitation in non-luminous Bunsen flame → Visible emission"
        ],
        points: [
          "<strong>Why Is Conc. HCl Used? [Board (b)/MAT]:</strong> Conc. <code>HCl</code> converts non-volatile metal salts (sulfates, carbonates) into <strong>more volatile metal chlorides</strong>, which easily vaporize and atomize in the Bunsen flame to produce bright characteristic colors. Using <code>H₂SO₄</code> or <code>HNO₃</code> forms non-volatile sulfates/oxides.",
          "<strong>Why Is Platinum Wire Used? [Board (b)]:</strong> Platinum is highly inert, has a very high melting point, and imparts no flame color of its own.",
          "<strong>Why Do Be and Mg Not Give a Flame Test? [Board (b)/MAT]:</strong> Beryllium (<code>Be</code>) and magnesium (<code>Mg</code>) have very small atomic radii and extremely high ionization energies. Bunsen flame heat cannot excite their valence electrons into the visible emission range (their emission lies in the UV region).",
          "<strong>Cobalt Blue Glass [MAT/Board]:</strong> Sodium's intense golden-yellow flame masks potassium's pale lilac flame. Cobalt blue glass absorbs sodium's yellow light, making potassium's <strong>pinkish-red</strong> flame clearly visible."
        ],
        table: {
          headers: ["Metal Ion", "Flame Color (Naked Eye)", "Color Through Cobalt Blue Glass", "Exam Importance"],
          rows: [
            ["Li⁺ (Lithium)", "Crimson Red / Deep Red", "Violet", "MAT / Board"],
            ["Na⁺ (Sodium)", "Golden Yellow", "Colorless (Absorbed)", "Board ★★★ / MAT"],
            ["K⁺ (Potassium)", "Pale Violet / Lilac", "Pinkish Red", "Board ★★★ / MAT"],
            ["Rb⁺ (Rubidium)", "Reddish Violet", "Violet", "Admission"],
            ["Cs⁺ (Cesium)", "Blue", "Blue", "Admission"],
            ["Be²⁺ & Mg²⁺", "No color (Do not give flame test)", "No color", "Board (b) ★★★ / MAT"],
            ["Ca²⁺ (Calcium)", "Brick Red", "Light Green", "Board ★★★ / MAT"],
            ["Sr²⁺ (Strontium)", "Crimson / Scarlet Red", "Reddish Violet", "MAT"],
            ["Ba²⁺ (Barium)", "Yellowish Green / Apple Green", "Bluish Green", "MAT / Board"],
            ["Cu²⁺ (Copper)", "Bright Bluish Green", "Bluish Green", "Board ★★★ / MAT"],
            ["Pb²⁺ (Lead)", "Whitish Blue", "Blue", "MAT"]
          ]
        }
      }
    ]
  },

  // ==========================================================================
  // TOPIC 12
  // ==========================================================================
  {
    id: "wet-ion-identification-cations-anions",
    order: 12,
    title: "Wet Identification of Cations & Anions",
    enTitle: "Wet Identification of Cations & Anions",
    icon: "🧬",
    tags: ["Board", "MAT", "DAT", "BUET"],
    summary: "Wet tests, confirmatory reactions, and precipitate colors for 8 basic radicals (Cu²⁺, Zn²⁺, Fe²⁺, Fe³⁺, Al³⁺, Ca²⁺, Na⁺, NH₄⁺) and 4 acidic radicals (Cl⁻, SO₄²⁻, CO₃²⁻, NO₃⁻).",
    sections: [
      {
        heading: "2.16 Wet Tests for Basic Radicals (Cations)",
        formulas: [
          "Nessler's Reagent: Alkaline (KOH/NaOH) potassium tetraiodomercurate(II), K₂[HgI₄]",
          "Al³⁺ Confirmation (Hazari & Nag): NaAl(OH)₄ + NH₄Cl (heat) → Al(OH)₃↓ (White ppt) + NaCl + NH₃↑ + H₂O"
        ],
        points: [
          "<strong>Copper Ion (Cu²⁺) [Board ★★★]:</strong> (1) Small <code>NH₄OH</code> gives a pale blue <code>Cu(OH)₂·CuSO₄</code> precipitate, which dissolves in excess <code>NH₄OH</code> to form a <strong>deep blue</strong> tetraamminecopper(II) complex solution <code>[Cu(NH₃)₄]SO₄</code>. (2) With <code>K₄[Fe(CN)₆]</code>, it yields a <strong>reddish-brown</strong> <code>Cu₂[Fe(CN)₆]</code> precipitate.",
          "<strong>Distinguishing Zinc (Zn²⁺) vs. Aluminum (Al³⁺) [Board CQ]:</strong> Both form white precipitates with <code>NaOH</code> (<code>Zn(OH)₂</code> and <code>Al(OH)₃</code>) that dissolve in excess <code>NaOH</code> (forming <code>Na₂ZnO₂</code> and <code>NaAl(OH)₄</code>). However, in excess <code>NH₄OH</code>, only <code>Zn(OH)₂</code> dissolves (<code>[Zn(NH₃)₄]²⁺</code>), while <code>Al(OH)₃</code> remains insoluble. Heating <code>NaAl(OH)₄</code> with <code>NH₄Cl</code> re-precipitates <strong>white <code>Al(OH)₃</code></strong>. Also, <code>Zn²⁺</code> with <code>K₄[Fe(CN)₆]</code> gives a white <code>Zn₂[Fe(CN)₆]</code> precipitate.",
          "<strong>Ferrous (Fe²⁺) vs. Ferric (Fe³⁺) [Board ★★★/MAT]:</strong> With <code>K₄[Fe(CN)₆]</code>, <code>Fe²⁺</code> gives a pale blue precipitate whereas <code>Fe³⁺</code> gives a <strong>deep Prussian blue</strong> <code>Fe₄[Fe(CN)₆]₃</code> precipitate. With <code>NH₄CNS</code>, <code>Fe²⁺</code> shows no change, while <code>Fe³⁺</code> forms a <strong>blood-red</strong> <code>Fe(CNS)₃</code> solution.",
          "<strong>Ammonium (NH₄⁺), Sodium (Na⁺) & Calcium (Ca²⁺) [MAT/Board]:</strong> <code>NH₄⁺</code> + Nessler's reagent → <strong>brown precipitate</strong> <code>NH₂Hg₂I₃</code> (amino mercuric iodide). <code>Na⁺</code> + potassium pyroantimonate (<code>K₂H₂Sb₂O₇</code>) → <strong>white</strong> <code>Na₂H₂Sb₂O₇</code>. <code>Ca²⁺</code> + ammonium oxalate <code>(NH₄)₂C₂O₄</code> → <strong>white</strong> <code>CaC₂O₄</code> (insoluble in acetic acid, soluble in mineral acids)."
        ],
        table: {
          headers: ["Cation", "Reagent", "Product / Precipitate", "Color & Key Property"],
          rows: [
            ["Cu²⁺", "NH₄OH (excess)", "[Cu(NH₃)₄]²⁺", "Deep blue solution (pale blue ppt with little NH₄OH)"],
            ["Cu²⁺", "K₄[Fe(CN)₆]", "Cu₂[Fe(CN)₆]↓", "Reddish-brown precipitate"],
            ["Zn²⁺", "K₄[Fe(CN)₆] / NaOH", "Zn₂[Fe(CN)₆]↓ / Zn(OH)₂↓", "White ppt (Zn(OH)₂ soluble in excess NaOH & NH₄OH)"],
            ["Al³⁺", "NaOH → excess → NH₄Cl", "Al(OH)₃↓ → NaAl(OH)₄ → Al(OH)₃↓", "White gelatinous ppt (insoluble in excess NH₄OH)"],
            ["Fe²⁺", "NH₄OH / K₄[Fe(CN)₆]", "Fe(OH)₂↓ / K₂Fe[Fe(CN)₆]↓", "Green ppt / Pale blue ppt (colorless with NH₄CNS)"],
            ["Fe³⁺", "K₄[Fe(CN)₆] / NH₄CNS", "Fe₄[Fe(CN)₆]₃↓ / Fe(CNS)₃", "Deep Prussian blue ppt / Blood-red solution"],
            ["Ca²⁺", "(NH₄)₂C₂O₄", "CaC₂O₄↓", "White ppt (soluble in HCl, insoluble in CH₃COOH)"],
            ["Na⁺", "K₂H₂Sb₂O₇", "Na₂H₂Sb₂O₇↓", "White granular precipitate"],
            ["NH₄⁺", "Nessler's reagent (KOH+K₂[HgI₄])", "NH₂Hg₂I₃↓ / HgO·Hg(NH₂)I↓", "Brown precipitate"],
            ["Pb²⁺", "KI / K₂CrO₄ solution", "PbI₂↓ / PbCrO₄↓", "Golden yellow (PbI₂) / Yellow (PbCrO₄) ppt"]
          ]
        }
      },
      {
        heading: "2.16.1 Identification of Acidic Radicals (Anions): Cl⁻, SO₄²⁻, CO₃²⁻ & NO₃⁻",
        formulas: [
          "Cl⁻: Ag⁺ + Cl⁻ → AgCl↓ (White)  |  AgCl + 2NH₄OH → [Ag(NH₃)₂]Cl (Soluble) + 2H₂O",
          "NO₃⁻ Ring Test: [Fe(H₂O)₆]²⁺ + NO → [Fe(H₂O)₅(NO)]²⁺ (Brown Ring) + H₂O"
        ],
        points: [
          "<strong>Chloride (Cl⁻) [Board ★★★]:</strong> Adding <code>AgNO₃</code> solution produces a curdy <strong>white <code>AgCl</code></strong> precipitate, insoluble in dilute <code>HNO₃</code> but soluble in <code>NH₄OH</code> forming diamminesilver(I) chloride <code>[Ag(NH₃)₂]Cl</code>.",
          "<strong>Sulfate (SO₄²⁻) vs. Carbonate (CO₃²⁻) [Board ★★★]:</strong> Both give white precipitates (<code>BaSO₄</code> and <code>BaCO₃</code>) with <code>Ba(NO₃)₂</code> or <code>BaCl₂</code>. On adding dilute <code>HCl</code>, <strong><code>BaSO₄</code> remains insoluble</strong>, whereas <strong><code>BaCO₃</code> dissolves with brisk effervescence of <code>CO₂</code> gas</strong> (which turns limewater milky).",
          "<strong>Nitrate (NO₃⁻) — Brown Ring Test [MAT/Board]:</strong> Mixing freshly prepared <code>FeSO₄</code> with nitrate solution and slowly pouring conc. <code>H₂SO₄</code> down the side of the test tube forms a <strong>brown ring</strong> of <code>[Fe(H₂O)₅(NO)]SO₄</code> (nitroso ferrous sulfate) at the junction of the two liquid layers."
        ],
        table: {
          headers: ["Anion", "Reagent", "Initial Observation", "Confirmatory Test"],
          rows: [
            ["Cl⁻", "Silver nitrate (AgNO₃) solution", "White AgCl precipitate", "Insoluble in dil. HNO₃, soluble in NH₄OH"],
            ["SO₄²⁻", "Barium nitrate Ba(NO₃)₂ or BaCl₂", "White BaSO₄ precipitate", "Completely insoluble in dilute HCl"],
            ["CO₃²⁻", "Barium nitrate Ba(NO₃)₂ or BaCl₂", "White BaCO₃ precipitate", "Dissolves in dil. HCl with CO₂ effervescence (turns limewater milky)"],
            ["NO₃⁻", "Freshly prepared FeSO₄ + conc. H₂SO₄", "Brown ring at liquid junction", "Forms complex [Fe(H₂O)₅(NO)]SO₄; disappears on shaking"]
          ]
        }
      }
    ]
  },

  // ==========================================================================
  // TOPIC 13
  // ==========================================================================
  {
    id: "purity-criteria-and-crystallization",
    order: 13,
    title: "Purity Criteria & Crystallization",
    enTitle: "Purity Criteria & Crystallization",
    icon: "💎",
    tags: ["Board", "MAT"],
    summary: "5 criteria of purity for solids and liquids, effect of impurities on melting and boiling points, crystallization, recrystallization, and fractional crystallization.",
    sections: [
      {
        heading: "2.17 Criteria of Purity of Compounds",
        formulas: [
          "Pure solid → Sharp melting point (range ≤ 0.5–1°C)  |  Impurities lower MP by 1–2°C and widen the range.",
          "Pure liquid → Sharp constant boiling point  |  Non-volatile impurities elevate the boiling point."
        ],
        points: [
          "<strong>5 Key Criteria of Purity [Board/MAT]:</strong> (1) Sharp, fixed Melting Point, (2) Fixed Boiling Point, (3) Fixed density or specific gravity, (4) Fixed Refractive Index, and (5) Chromatographic/spectroscopic purity (single spot on TLC).",
          "<strong>Mixed Melting Point Test [MAT]:</strong> Mixing an unknown solid with a known pure sample and measuring the melting point confirms identity if there is no depression in melting point. (Textbook correction: Non-volatile impurities lower vapor pressure and therefore raise—not lower—the boiling point.)"
        ]
      },
      {
        heading: "2.17.1 Crystallization, Recrystallization & Fractional Crystallization",
        formulas: [
          "Crystallization = Impure solid + suitable hot solvent → Hot filtration → Slow cooling → Pure crystals"
        ],
        points: [
          "<strong>Requirements for a Suitable Solvent [Board (b)]:</strong> The solute must be highly soluble in hot solvent but sparingly soluble in cold solvent; impurities must be either completely insoluble or highly soluble; the solvent must not react chemically with the solute and should be easily volatile.",
          "<strong>Fractional Crystallization [MAT/Board]:</strong> Used to separate two solids with different solubilities in the same solvent (e.g., sugar & molasses or <code>KNO₃</code> & <code>NaCl</code>). The less soluble component crystallizes out first.",
          "<strong>Purification of Table Salt (NaCl):</strong> Passing <code>HCl</code> gas through a saturated solution of impure <code>NaCl</code> precipitates pure <code>NaCl</code> crystals via the common ion effect while <code>MgCl₂</code> and <code>CaCl₂</code> remain dissolved."
        ],
        flowchart: ["Impure Solid", "Saturated Solution in Hot Solvent", "Rapid Hot Filtration", "Slow Cooling & Crystallization", "Washing with Cold Solvent & Drying"]
      }
    ]
  },

  // ==========================================================================
  // TOPIC 14
  // ==========================================================================
  {
    id: "distillation-and-sublimation",
    order: 14,
    title: "Distillation Methods & Sublimation",
    enTitle: "Distillation Methods & Sublimation",
    icon: "⚗️",
    tags: ["Board", "MAT", "DAT"],
    summary: "Simple, fractional, steam, vacuum, and azeotropic distillation; preparing absolute alcohol from rectified spirit; and sublimable solids.",
    sections: [
      {
        heading: "2.18 Types of Distillation & Azeotropic Mixtures",
        formulas: [
          "Distillation = Vaporization + Condensation",
          "Azeotropic mixture (Ethanol): 95.6% C₂H₅OH + 4.4% H₂O (BP 78.15°C)  |  Pure Ethanol: 78.3°C",
          "Azeotropic mixture (Nitric Acid): 68.4% HNO₃ + 31.6% H₂O (BP 120.5°C)"
        ],
        points: [
          "<strong>Simple vs. Fractional Distillation [Board/MAT]:</strong> If two miscible liquids differ in boiling point by <strong>more than <code>40°C</code></strong>, use simple distillation; if <strong>less than <code>40°C</code></strong>, use <strong>fractional distillation</strong> with a fractionating column (e.g., crude petroleum refining, benzene <code>80°C</code> + toluene <code>110.6°C</code>).",
          "<strong>Azeotropic Distillation [MAT/Board (b)]:</strong> A mixture of <code>95.6%</code> ethanol and <code>4.4%</code> water (Rectified Spirit) boils at a constant <code>78.15°C</code> and cannot be separated by fractional distillation. Adding quicklime (<code>CaO</code>) to absorb water or using benzene for azeotropic distillation yields <code>100%</code> Absolute Alcohol (BP <code>78.3°C</code>).",
          "<strong>Steam Distillation [MAT]:</strong> Used to purify water-insoluble, steam-volatile, high-boiling organic compounds (e.g., aniline, nitrobenzene, chlorobenzene, essential flower oils). The mixture boils below <code>100°C</code>.",
          "<strong>Vacuum (Reduced-Pressure) Distillation [MAT/Board]:</strong> Used for liquids that decompose before reaching their normal boiling point (e.g., glycerin decomposes at <code>290°C</code> at 1 atm, so it is distilled at <strong><code>180°C</code> under <code>12 mmHg</code> pressure</strong> without decomposition). Also used to concentrate sugarcane juice."
        ],
        table: {
          headers: ["Distillation Method", "Key Condition", "Major Examples"],
          rows: [
            ["Simple Distillation", "BP difference > 40°C or non-volatile solute", "Pure water from brine; Ether (35°C) + Benzene (80°C)"],
            ["Fractional Distillation", "BP difference < 40°C (with fractionating column)", "Petroleum refining; Benzene (80°C) + Toluene (110.6°C)"],
            ["Azeotropic Distillation", "Constant-boiling azeotropic mixture", "95.6% Ethanol + 4.4% Water → 100% Absolute Alcohol (CaO/Benzene)"],
            ["Steam Distillation", "Water-insoluble, steam-volatile", "Aniline, floral essential oils, o-nitrophenol"],
            ["Vacuum Distillation", "Decomposes at normal boiling point", "Glycerin (180°C at 12 mmHg), sugarcane juice, soap glycerol"]
          ]
        }
      },
      {
        heading: "2.18.1 Sublimation",
        formulas: [
          "Sublimation: Solid ⇌ Vapor  [Direct phase change without passing through the liquid state]"
        ],
        points: [
          "<strong>Sublimable Solids [MAT ★★★]:</strong> Ammonium chloride (<code>NH₄Cl</code>), camphor (<code>C₁₀H₁₆O</code>), naphthalene (<code>C₁₀H₈</code>), iodine (<code>I₂</code>), benzoic acid (<code>C₆H₅COOH</code>), solid <code>CO₂</code> (dry ice), anhydrous <code>AlCl₃</code>, and anhydrous <code>FeCl₃</code>. Sublimation separates these from non-volatile impurities such as sand or <code>NaCl</code>."
        ]
      }
    ]
  },

  // ==========================================================================
  // TOPIC 15
  // ==========================================================================
  {
    id: "solvent-extraction",
    order: 15,
    title: "Solvent Extraction & Nernst Distribution Law",
    enTitle: "Solvent Extraction & Nernst Distribution Law",
    icon: "🧴",
    tags: ["Board", "BUET", "MAT"],
    summary: "Principle of solvent extraction, separating funnel, Nernst distribution coefficient (K_D), and mathematical proof of single-step vs. multi-step extraction.",
    sections: [
      {
        heading: "2.19 Solvent Extraction & Nernst Distribution Law",
        formulas: [
          "Nernst Distribution Law: K_D = C₁ / C₂  [where C₁ = concentration in 1st (aqueous) solvent, C₂ = in 2nd (organic) solvent]",
          "Solute remaining in aqueous layer after n extractions (when K_D = C_water / C_org): w_n = w · [ (K_D · V₁) / (K_D · V₁ + V₂) ]^n",
          "When K_D' = C_org / C_water: w_n = w · [ V₁ / (V₁ + K_D' · V₂) ]^n",
          "Total solute extracted = (w − w_n)  |  Percentage extracted = [(w − w_n) / w] × 100%"
        ],
        points: [
          "<strong>Principle [Board/CQ]:</strong> To separate an organic solute from aqueous solution, it is shaken in a separating funnel with a water-immiscible volatile organic solvent (e.g., diethyl ether, chloroform <code>CHCl₃</code>, carbon tetrachloride <code>CCl₄</code>, benzene) in which the solute is much more soluble than in water.",
          "<strong>Why Is Multiple Small-Portion Extraction Better Than One Large Extraction? [Board (d)/BUET]:</strong> Dividing the same total organic solvent volume <code>V</code> into <code>n</code> equal portions (<code>V/n</code> each) and extracting <code>n</code> times yields a significantly smaller remaining mass <code>w_n</code>, thereby increasing extraction efficiency markedly.",
          "<strong>Iodine Extraction Constant [MAT/CQ]:</strong> Between water and <code>CCl₄</code>, the distribution coefficient of iodine is <code>C_water / C_CCl4 = 1/80</code> (or <code>C_CCl4 / C_water = 80</code>). That is, iodine is 80 times more soluble in <code>CCl₄</code> than in water."
        ]
      }
    ]
  },

  // ==========================================================================
  // TOPIC 16
  // ==========================================================================
  {
    id: "chromatography-complete",
    order: 16,
    title: "Chromatography Classification & R_f Value",
    enTitle: "Chromatography Classification & R_f Value",
    icon: "📊",
    tags: ["Board", "MAT", "DAT", "BUET"],
    summary: "History of chromatography, stationary and mobile phases, adsorption vs. partition chromatography (CC, TLC, PC, GC, HPLC), functional group polarity order, and R_f calculations.",
    sections: [
      {
        heading: "2.20 Principles & Classification of Chromatography",
        formulas: [
          "Polarity & Adsorption Tendency Order: Alkane < Alkene < Ether < Ester < Ketone < -CHO < -NH₂ < -OH < -COOH"
        ],
        points: [
          "<strong>Discovery & Naming [MAT]:</strong> Discovered in 1903 by Russian botanist <strong>Mikhail Tsvet</strong> while separating plant leaf pigments (chlorophyll, xanthophyll) (Greek: <em>Chroma</em> = color, <em>Graphein</em> = writing).",
          "<strong>Two Principal Phases:</strong> (1) <strong>Stationary Phase</strong> — a solid or a liquid adsorbed on a solid (e.g., silica gel <code>SiO₂</code>, alumina <code>Al₂O₃</code>, <code>MgO</code>, <code>CaCO₃</code>, starch, water trapped in filter paper). (2) <strong>Mobile Phase</strong> — a liquid solvent or inert carrier gas (e.g., <code>N₂, He, Ar</code>).",
          "<strong>Adsorption vs. Partition Chromatography [MAT/Board]:</strong> When the stationary phase is <strong>solid</strong>, it is Adsorption Chromatography—e.g., Column (CC) and Thin-Layer (TLC). When the stationary phase is <strong>liquid</strong>, it is Partition Chromatography—e.g., Paper (PC) and Gas (GC) chromatography."
        ],
        table: {
          headers: ["Chromatography Type", "Principle", "Stationary Phase", "Mobile Phase", "Key Applications"],
          rows: [
            ["Column (CC)", "Adsorption", "Solid (Al₂O₃, SiO₂, MgO)", "Liquid solvent", "Separating organic compounds & plant pigments"],
            ["Thin-Layer (TLC)", "Adsorption", "SiO₂ or Al₂O₃ coated on glass/Al plate", "Liquid solvent", "Rapid purity check, pharmaceuticals & forensics"],
            ["Paper (PC)", "Partition", "Water trapped in filter paper cellulose (liquid)", "Liquid organic solvent", "Amino acids, ink dyes, food colorings"],
            ["Gas (GC)", "Partition / Adsorption", "High-BP liquid or solid column", "Inert gas (He, N₂, Ar)", "Volatile organic mixtures, dope testing, gas analysis"],
            ["HPLC", "High-pressure Partition/Adsorption", "Ultra-fine solid/liquid column", "High-pressure liquid", "Pharmaceuticals, proteins & trace analysis"]
          ]
        }
      },
      {
        heading: "2.20.1 Retardation Factor (R_f Value)",
        formulas: [
          "R_f = (Distance traveled by component, a) / (Distance traveled by solvent front, c) = a / c",
          "Condition: Always 0 < R_f < 1 (dimensionless number, since a solute can never travel ahead of the solvent)"
        ],
        points: [
          "<strong>Significance of R_f Value [Board (b)/CQ/MAT]:</strong> A more polar component binds more strongly to a polar stationary phase, moves more slowly, and has a <strong>lower <code>R_f</code> value</strong>. A less polar component moves faster and has a <strong>higher <code>R_f</code> value</strong>. For a given solvent, stationary phase, and temperature, <code>R_f</code> is a constant characteristic of each pure compound."
        ]
      }
    ]
  },

  // ==========================================================================
  // TOPIC 17
  // ==========================================================================
  {
    id: "board-suggestion-shortcuts-and-exceptions",
    order: 17,
    title: "Board Suggestion Matrix, Admission Shortcuts, Constants & Exceptions",
    enTitle: "Board Suggestion Matrix, Admission Shortcuts, Constants & Exceptions",
    icon: "🏆",
    tags: ["Board", "MAT", "DAT", "BUET"],
    summary: "Board & admission analysis-based CQ/MCQ suggestion matrix, complete SI/CGS constants reference table, and the top 15 chapter exam traps and exceptions.",
    sections: [
      {
        heading: "2.21 HSC Board Suggestion Matrix (CQ & MCQ Priority Guide)",
        formulas: [
          "2 Guaranteed Board CQs: (1) Bohr Model + Spectrum + Quantum Numbers  AND  (2) Solubility + Ksp/Kip + Common Ion / Ion Identification"
        ],
        points: [
          "<strong>Highest Priority (★★★ — 95%+ Common):</strong> Verifying 4 quantum number sets and orbital/electron counts, Bohr radius-velocity-energy & Rydberg spectral color identification, <code>K_ip > K_sp</code> precipitation checks, common-ion solubility reduction, and wet cation-anion identification.",
          "<strong>Medium Priority (★★):</strong> Aufbau/Hund/Pauli applications, flame test principles and colors, mathematical proof of multi-step solvent extraction, and chromatography <code>R_f</code> values & distillation methods."
        ],
        table: {
          headers: ["Topic Code", "Chapter Segment", "CQ Priority", "MCQ / MAT Priority", "Most Frequent Question Types"],
          rows: [
            ["T-01", "Fundamental Particles, Isotopes & Rutherford Model", "★★", "★★★", "Electron-neutron counts, isotones/isoelectronic, α-scattering"],
            ["T-02", "Bohr Model, de Broglie & Hydrogen Spectrum", "★★★", "★★★", "Color ID (λ), ΔE/ν/f math, Balmer-Lyman comparison"],
            ["T-03", "Quantum Numbers, Orbitals, Nodes & Configuration", "★★★", "★★★", "Valid n,l,m,s sets, max e⁻, Cr/Cu/Fe³⁺ configs, nodal planes"],
            ["T-04", "Applications of UV, IR & MRI", "★", "★★★", "UV fake note (230–375 nm), Near/Mid/Far-IR, MRI protons"],
            ["T-05", "Solubility, K_sp, K_ip & Common Ion Effect", "★★★", "★★★", "Mixture precipitation (K_ip vs K_sp), common-ion reduction, pH"],
            ["T-06", "Flame Test & Wet Ion Identification", "★★★", "★★★", "Cu²⁺/Fe²⁺/Fe³⁺/Al³⁺/Zn²⁺/NH₄⁺/Cl⁻/SO₄²⁻/CO₃²⁻ tests"],
            ["T-07", "Purification: Crystallization, Distillation, Extraction & TLC", "★★", "★★★", "Azeotrope (95.6%), vacuum glycerin, w_n formula, R_f value"]
          ]
        }
      },
      {
        heading: "2.22 All Chapter Mathematical Constants & Unit Conversions (SI & CGS)",
        formulas: [
          "1 Å = 10⁻¹⁰ m = 10⁻⁸ cm = 0.1 nm  |  1 nm = 10⁻⁹ m = 10⁻⁷ cm = 10 Å",
          "1 J = 10⁷ erg  |  1 eV = 1.602 × 10⁻¹⁹ J  |  1 amu = 1.6605 × 10⁻²⁷ kg = 931.5 MeV"
        ],
        points: [
          "<strong>Calculation Tip [BUET/CQ]:</strong> Using <code>R_H = 1.09678 × 10⁷ m⁻¹</code> in the Rydberg equation gives <code>λ</code> directly in meters (<code>m</code>); multiply by <code>10⁹</code> to convert immediately to <code>nm</code>."
        ],
        table: {
          headers: ["Constant Name", "Symbol", "SI Value", "CGS / Practical Value"],
          rows: [
            ["Planck's Constant", "h", "6.626 × 10⁻³⁴ J·s", "6.626 × 10⁻²⁷ erg·s"],
            ["Speed of Light", "c", "3.0 × 10⁸ m/s", "3.0 × 10¹⁰ cm/s"],
            ["Rydberg Constant (H)", "R_H", "1.09678 × 10⁷ m⁻¹", "109678 cm⁻¹ / 1.09678 × 10⁻² nm⁻¹"],
            ["Mass of Electron", "m_e", "9.109 × 10⁻³¹ kg", "9.109 × 10⁻²⁸ g"],
            ["Charge of Electron", "e", "1.602 × 10⁻¹⁹ C", "4.8 × 10⁻¹⁰ esu"],
            ["Bohr Radius (n=1, H)", "a₀ / r₁", "5.292 × 10⁻¹¹ m", "0.5292 Å / 0.05292 nm"],
            ["1st Orbit Velocity (H)", "v₁", "2.188 × 10⁶ m/s", "2.188 × 10⁸ cm/s"],
            ["1st Orbit Energy (H)", "E₁", "-2.18 × 10⁻¹⁸ J", "-13.6 eV / -1312 kJ/mol"],
            ["Avogadro's Number", "N_A", "6.022 × 10²³ mol⁻¹", "6.023 × 10²³ mol⁻¹"]
          ]
        }
      },
      {
        heading: "2.23 Top 15 Chapter Exceptions & Exam Traps",
        formulas: [
          "Remember: Master every single exception below to score 100% accuracy in Board & Admission exams."
        ],
        points: [
          "<strong>1. Neutron-Free Atom:</strong> Ordinary hydrogen or protium (<code>¹₁H</code>) contains zero neutrons.",
          "<strong>2. Monoisotopic Elements:</strong> Naturally occurring <code>Na</code> (²³Na) and <code>Au</code> (¹⁹⁷Au) have only 1 stable natural isotope each.",
          "<strong>3. Nodal Planes of d_z² Orbital:</strong> While the other four d-orbitals each have 2 nodal planes, <code>d_z²</code> has <strong>0 nodal planes</strong> (but 2 conical nodal surfaces).",
          "<strong>4. Electronic Configuration of Pd(46):</strong> The only d-block element whose outermost s-orbital is completely empty (<code>[Kr]4d¹⁰5s⁰</code>).",
          "<strong>5. Hund's Rule Exception:</strong> Hund's rule does not apply to the <code>s</code> orbital.",
          "<strong>6. Bohr Energy Relations:</strong> Total energy <code>E_T</code> is negative, kinetic energy <code>E_k = −E_T</code> (positive), and potential energy <code>E_p = 2E_T</code> (twice as negative).",
          "<strong>7. K_sp of Hg₂Cl₂ & Hg₂I₂:</strong> Mercurous halides dissociate as dimeric <code>Hg₂²⁺ + 2X⁻</code>, so <code>K_sp = 4S³</code> (whereas <code>CuCl ⇌ Cu⁺ + Cl⁻ ⇒ K_sp = S²</code>).",
          "<strong>8. Glauber's Salt (Na₂SO₄·10H₂O):</strong> <code>32.4°C</code> is its transition point (solubility decreases above this temperature).",
          "<strong>9. AgF vs. AgCl:</strong> <code>AgF</code> is water-soluble (high hydration enthalpy), whereas <code>AgCl, AgBr, AgI</code> are insoluble.",
          "<strong>10. Be & Mg Flame Test:</strong> Due to tiny atomic size and very high ionization energy, they give no visible flame color.",
          "<strong>11. Al³⁺ Re-precipitation (Textbook Correction):</strong> Heating <code>NaAl(OH)₄ + NH₄Cl</code> gives a white precipitate of <strong><code>Al(OH)₃</code></strong> (not <code>AlCl₃</code>, which is soluble).",
          "<strong>12. K_sp Under Common Ion Effect:</strong> Adding a common ion lowers solubility (<code>S</code>), but <code>K_sp</code> stays constant at fixed temperature.",
          "<strong>13. Effect of Impurities on MP/BP:</strong> Non-volatile impurities <strong>lower</strong> a solid's melting point, but <strong>raise</strong> a liquid's boiling point.",
          "<strong>14. Rectified Spirit:</strong> <code>95.6%</code> ethanol + <code>4.4%</code> water (<code>78.15°C</code>) is an azeotrope and cannot be separated by fractional distillation.",
          "<strong>15. Bounds of R_f Value:</strong> <code>R_f</code> is always less than 1 (<code>0 < R_f < 1</code>) and dimensionless."
        ]
      }
    ]
  }
];

window.VIDEO_LECTURES_EN = [
  {
    id: "v1",
    ytId: "y7NJqUQ5F9o",
    category: "Full Chapter One-Shot",
    title: "Qualitative Chemistry One-Shot 🔥 | Complete Chemistry 1st Paper Chapter 2",
    channel: "AloronXYZ (HSC & Admission) — Mottasin Pahlovi",
    duration: "9h 33m",
    url: "https://youtu.be/y7NJqUQ5F9o",
    topics: ["Atomic Models & Spectrum", "Quantum Numbers", "Solubility & Ksp", "Ion Identification & Purification"]
  },
  {
    id: "v2",
    ytId: "avqukwFnfM4",
    category: "One-Shot CQ",
    title: "🔥 Complete Qualitative Chemistry CQ Preparation in One Class || HSC",
    channel: "RMH — Hasan Anam",
    duration: "3h 14m",
    url: "https://youtu.be/avqukwFnfM4",
    topics: ["Bohr & Rydberg CQ", "Quantum Numbers CQ", "Ksp & Precipitation CQ", "Board CQ Solutions"]
  },
  {
    id: "v3",
    ytId: "oldXZWGNpJo",
    category: "One-Shot MCQ",
    title: "🔥 Complete Qualitative Chemistry MCQ Preparation in One Class || HSC",
    channel: "RMH — Hasan Anam",
    duration: "1h 35m",
    url: "https://youtu.be/oldXZWGNpJo",
    topics: ["Board MCQ Shortcuts", "MAT & DAT Targets", "Spectrum & Nodes MCQ", "Flame & Wet Test MCQ"]
  }
];

window.LAB_EN_META = {
  "rutherford-alpha-scattering": {
    title: "Rutherford's α-Particle Scattering Lab",
    description: "Observe the relationship between the scattering angle of α-particles (⁴₂He²⁺) and impact parameter (b) near a gold nucleus.",
    controls: {
      Z: "Nuclear Proton Number (Z)",
      E: "α-Particle Kinetic Energy (E)",
      b: "Impact Parameter (b)"
    }
  },
  "bohr-hydrogen-spectrum": {
    title: "Bohr Atom & Hydrogen Spectrum Lab",
    description: "Visualize electron transitions from a higher shell (n₂) to a lower shell (n₁), showing wavelength (λ), spectral series, color, and photon energy.",
    controls: {
      n2: "Upper Energy Level (n₂)",
      n1: "Lower Energy Level (n₁)",
      Z: "Atomic Number (Z: H=1, He⁺=2, Li²⁺=3)"
    }
  },
  "quantum-orbital-nodes": {
    title: "Orbital Shapes & Nodal Planes Lab",
    description: "Vary n and l to inspect 2D shapes of s, p, d, f orbitals, radial nodes (n−l−1), angular nodes (l), and the d_z² exception.",
    controls: {
      n: "Principal Quantum Number (n)",
      l: "Azimuthal Quantum Number (l: 0=s, 1=p, 2=d, 3=f)",
      dz2Mode: "d-Orbital Mode (0 = standard d_xy, 1 = exception d_z²)"
    }
  },
  "solubility-cooling-curve": {
    title: "Solubility Curve & Cooling Crystallization Lab",
    description: "Explore solubility curves of KNO₃, Glauber's salt (Na₂SO₄·10H₂O — 32.4°C transition point), and NaCl, and calculate precipitated crystal mass on cooling.",
    controls: {
      salt: "Select Salt (0=KNO₃, 1=Glauber's Salt, 2=NaCl)",
      T1: "Initial Temperature (T₁)",
      T2: "Cooled Temperature (T₂)",
      M: "Mass of Saturated Solution (M)"
    }
  },
  "ksp-kip-precipitation-mixer": {
    title: "K_sp vs. K_ip Precipitation Mixer Lab",
    description: "Adjust volumes and molarities of two solutions to compare mixed K_ip against K_sp and observe instant precipitation.",
    controls: {
      salt: "Salt (0=AgCl, 1=CaF₂, 2=BaSO₄, 3=Mg(OH)₂)",
      V1: "Beaker-1 Volume (V₁)",
      C1: "Beaker-1 Molarity (×10⁻⁴ M)",
      V2: "Beaker-2 Volume (V₂)",
      C2: "Beaker-2 Molarity (×10⁻⁴ M)"
    }
  },
  "flame-test-burner": {
    title: "Virtual Flame Test & Cobalt Blue Glass Lab",
    description: "Compare flame colors of metal cations with the naked eye vs. through cobalt blue glass, including the Be²⁺/Mg²⁺ exception.",
    controls: {
      ion: "Metal Cation (0=Na⁺, 1=K⁺, 2=Ca²⁺, 3=Cu²⁺, 4=Ba²⁺, 5=Li⁺, 6=Be²⁺/Mg²⁺)",
      cobalt: "Cobalt Blue Glass (0 = Naked Eye, 1 = Cobalt Glass)"
    }
  },
  "solvent-extraction-lab": {
    title: "Solvent Extraction & Multi-Step Efficiency Lab",
    description: "Compare extracting a solute with the same total organic solvent in 1 step vs. n divided steps using Nernst's distribution law.",
    controls: {
      w: "Initial Solute Mass (w)",
      V1: "Aqueous Volume (V₁)",
      Vtot: "Total Organic Solvent (V_total)",
      KD: "Distribution Coefficient (K_D = C_org / C_water)",
      n: "Number of Extraction Steps (n)"
    }
  },
  "chromatography-tlc-rf": {
    title: "TLC Chromatography & R_f Value Simulator",
    description: "Adjust distances traveled by 3 components on polar silica gel (SiO₂) to compute R_f values and verify polarity order.",
    controls: {
      c: "Solvent Front Distance (c)",
      a1: "Component A Distance (a₁)",
      a2: "Component B Distance (a₂)",
      a3: "Component C Distance (a₃)"
    }
  }
};
