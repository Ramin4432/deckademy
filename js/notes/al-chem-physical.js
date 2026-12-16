/* AS and A Level Chemistry: physical chemistry and practical skills */
(function (N) {
  const cas = (t) => `cie/as/chemistry/-/${t}`;
  const ca2 = (t) => `cie/a2/chemistry/-/${t}`;
  const oasP = (t) => `oxaqa/as/chemistry/Physical Chemistry/${t}`;
  const oa2P = (t) => `oxaqa/a2/chemistry/Physical Chemistry/${t}`;
  const eas = (t) => `edexcel/as/chemistry/-/${t}`;
  const ea2 = (t) => `edexcel/a2/chemistry/-/${t}`;

  N([cas('Atomic Structure'), oasP('Atomic Structure')], [
    'Protons (relative mass 1, charge +1), neutrons (1, 0) and electrons (1/1836, −1). Isotopes differ in neutron number.',
    'Electrons fill subshells in order of energy: 1s 2s 2p 3s 3p 4s 3d 4p. Chromium is [Ar]3d⁵4s¹ and copper [Ar]3d¹⁰4s¹.',
    'Orbitals hold two electrons of opposite spin; s orbitals are spherical, p orbitals dumbbell shaped.',
    'First ionisation energy: energy to remove one mole of electrons from one mole of gaseous atoms: X(g) → X⁺(g) + e⁻.',
    'Ionisation energy depends on nuclear charge, distance from the nucleus and shielding. It generally rises across a period and falls down a group.',
    'Dips across period 3: Al (3p electron is higher in energy) and S (paired 3p electrons repel).',
    'Successive ionisation energies show big jumps when a new, inner shell is entered, revealing the group.',
    'Mass spectrometry (time of flight): ionisation, acceleration, flight, detection. Relative atomic mass = Σ(m/z × abundance) ÷ Σabundance.'
  ], [
    ['Write the electron configuration of Fe.', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s²'],
    ['Why does first ionisation energy drop from Mg to Al?', 'Al’s outer electron is in a 3p subshell, higher in energy and slightly shielded by 3s.'],
    ['Why does it drop from P to S?', 'Sulfur has a paired 3p electron; repulsion makes it easier to remove.'],
    ['What does a big jump between the 3rd and 4th ionisation energies show?', 'The element has 3 outer electrons (group 13 / 3).']
  ], [
    ['Which has the highest first ionisation energy?', ['Na', 'Mg', 'Ar', 'Cl'], 2, 'Noble gases have the highest in their period.'],
    ['Peaks at m/z 35 (75%) and 37 (25%). Ar =', ['35.5', '36', '35.0', '36.5'], 0, '(35 × 75 + 37 × 25)/100.'],
    ['Cu⁺ has configuration', ['[Ar]3d¹⁰', '[Ar]3d⁹4s¹', '[Ar]3d⁸4s²', '[Ar]4s¹3d⁹'], 0, '4s is lost first from [Ar]3d¹⁰4s¹.']
  ]);

  N([cas('Atoms, Molecules and Stoichiometry'), oasP('Amount of Substance')], [
    'Relative atomic mass Ar is the weighted mean mass of an atom relative to 1/12 of a carbon-12 atom.',
    'Amount n = mass ÷ M. One mole contains 6.02 × 10²³ particles (Avogadro constant).',
    'Solutions: n = c × V (V in dm³). Gases at RTP: 24 dm³ mol⁻¹. Ideal gas equation pV = nRT (SI units: Pa, m³, K).',
    'Empirical formula: simplest whole number ratio; molecular formula is a multiple of it, found from Mr.',
    'Percentage yield = actual ÷ theoretical × 100. Atom economy = Mr of desired product ÷ total Mr of products × 100.',
    'Titrations: use the mole ratio from the balanced equation to find unknown concentrations.',
    'Water of crystallisation can be found by heating to constant mass.'
  ], [
    ['Units in pV = nRT?', 'p in Pa, V in m³, T in K, R = 8.31 J mol⁻¹ K⁻¹.'],
    ['Convert 250 cm³ to m³.', '2.5 × 10⁻⁴ m³'],
    ['How do you find a molecular formula from an empirical one?', 'Divide Mr by the empirical formula mass, multiply the formula by that number.'],
    ['Define atom economy.', 'Mass of desired product ÷ total mass of products × 100.']
  ], [
    ['25.0 cm³ of 0.100 mol dm⁻³ NaOH reacts with H₂SO₄. Moles of H₂SO₄:', ['0.00125', '0.0025', '0.005', '0.025'], 0, 'NaOH : H₂SO₄ = 2 : 1.'],
    ['A compound is 40% C, 6.7% H, 53.3% O. Empirical formula:', ['CH₂O', 'CHO', 'C₂H₄O', 'CH₃O'], 0, 'Ratio 3.33 : 6.7 : 3.33 = 1 : 2 : 1.'],
    ['Moles of gas in 1.00 m³ at 100 kPa and 300 K (R = 8.31):', ['40.1', '4.01', '401', '0.401'], 0, 'n = 100 000 ÷ (8.31 × 300).']
  ]);

  N([cas('Chemical Bonding'), oasP('Bonding'), eas('Structure and Bonding')], [
    'Ionic bonding: electrostatic attraction between oppositely charged ions in a giant lattice.',
    'Covalent bonding: a shared pair of electrons. Dative (coordinate) bonds: both electrons from one atom, e.g. NH₄⁺.',
    'Metallic bonding: lattice of cations in a sea of delocalised electrons.',
    'VSEPR: electron pairs repel to be as far apart as possible; lone pairs repel more. Shapes: linear 180°, trigonal planar 120°, tetrahedral 109.5°, pyramidal 107°, bent 104.5°, trigonal bipyramidal, octahedral 90°.',
    'Electronegativity differences create polar bonds; symmetrical molecules can be non-polar overall.',
    'Intermolecular forces: induced dipole (London) forces, permanent dipole–dipole and hydrogen bonds (H bonded to N, O or F).',
    'Hydrogen bonding explains water’s high boiling point and ice being less dense than water.',
    'Sigma bonds form by head-on overlap; pi bonds by sideways overlap of p orbitals. Hybridisation sp, sp², sp³ (CIE).'
  ], [
    ['Bond angle in NH₃?', 'About 107°.'],
    ['Conditions for hydrogen bonding?', 'H bonded to N, O or F interacting with a lone pair on N, O or F.'],
    ['Why is CO₂ non-polar?', 'Its polar bonds are arranged symmetrically so the dipoles cancel.'],
    ['What is a dative bond?', 'A covalent bond where both shared electrons come from the same atom.']
  ], [
    ['Shape of SF₆:', ['tetrahedral', 'octahedral', 'trigonal bipyramidal', 'square planar'], 1, 'Six bonding pairs, no lone pairs.'],
    ['Which has hydrogen bonding?', ['CH₄', 'HCl', 'CH₃OH', 'CH₃Cl'], 2, 'O–H group.'],
    ['Boiling points rise from F₂ to I₂ because', ['hydrogen bonding increases', 'more electrons give stronger London forces', 'bond strength increases', 'polarity increases'], 1, 'Larger electron clouds.']
  ]);

  N(cas('States of Matter'), [
    'Ideal gases: particles have negligible volume and no intermolecular forces; collisions are elastic.',
    'Real gases deviate most at high pressure and low temperature, when particle volume and attractions matter.',
    'pV = nRT links pressure, volume, amount and temperature; use it to find Mr (M = mRT/pV).',
    'Lattice structures: giant ionic (NaCl), simple molecular (I₂, ice), giant molecular (diamond, graphite, SiO₂), giant metallic (Cu).',
    'Properties such as melting point, conductivity and solubility follow from the bonding and structure.'
  ], [
    ['When do real gases behave least ideally?', 'At high pressure and low temperature.'],
    ['Two assumptions of the ideal gas model?', 'Negligible particle volume and no intermolecular forces.'],
    ['How do you find Mr of a volatile liquid with pV = nRT?', 'M = mRT/(pV).'],
    ['Why is graphite a good conductor?', 'Delocalised electrons between layers can move.']
  ], [
    ['0.20 g of gas occupies 1.0 × 10⁻⁴ m³ at 100 kPa and 300 K. Mr ≈', ['16', '50', '32', '100'], 1, 'M = 0.20 × 8.31 × 300 ÷ 10 ≈ 49.9.'],
    ['Which is a giant molecular structure?', ['Iodine', 'Silicon dioxide', 'Sodium chloride', 'Ice'], 1, 'SiO₂ is a covalent network.'],
    ['Real gases deviate from ideal behaviour because of', ['elastic collisions', 'intermolecular forces', 'random motion', 'kinetic energy'], 1, 'Attractions reduce pressure.']
  ]);

  N([cas('Chemical Energetics'), oasP('Energetics'), eas('Energetics')], [
    'Enthalpy change ΔH is heat exchanged at constant pressure. Exothermic ΔH negative; endothermic positive.',
    'Standard conditions: 100 kPa, 298 K, 1 mol dm⁻³ solutions, substances in standard states.',
    'Standard enthalpies of formation, combustion and neutralisation each have precise definitions per mole.',
    'Calorimetry: q = mcΔT; ΔH = −q/n. Sources of error: heat loss, incomplete combustion.',
    'Hess’s law: total enthalpy change is independent of route. Use cycles with ΔHf or ΔHc data.',
    'Mean bond enthalpy: ΔH = Σ(bonds broken) − Σ(bonds made). Values are averages, so results are approximate.'
  ], [
    ['Define standard enthalpy of formation.', 'Enthalpy change when one mole of a compound forms from its elements in their standard states under standard conditions.'],
    ['State Hess’s law.', 'The enthalpy change of a reaction is independent of the route taken.'],
    ['Why are mean bond enthalpy calculations approximate?', 'Bond enthalpies vary between molecules; mean values are used.'],
    ['Give two sources of error in calorimetry.', 'Heat loss to the surroundings and incomplete combustion.']
  ], [
    ['ΔH using ΔHf: CH₄ (−75), CO₂ (−394), H₂O (−286). ΔHc of CH₄ =', ['−891', '−605', '−755', '+891'], 0, '(−394 + 2(−286)) − (−75) = −891 kJ mol⁻¹.'],
    ['50 g water rises 6 °C (c = 4.18). q =', ['1254 J', '300 J', '125 J', '2508 J'], 0, '50 × 4.18 × 6.'],
    ['Bonds broken 2000 kJ, bonds made 2400 kJ. ΔH =', ['+400', '−400', '+4400', '−4400'], 1, 'Broken − made.']
  ]);

  N([cas('Electrochemistry'), oasP('Oxidation and Reduction')], [
    'Oxidation is loss of electrons or increase in oxidation number; reduction is gain of electrons or decrease in oxidation number.',
    'Oxidation number rules: elements 0; sum in a compound 0; O usually −2 (−1 in peroxides); H usually +1 (−1 in metal hydrides); F always −1.',
    'Oxidising agents accept electrons and are reduced; reducing agents donate electrons and are oxidised.',
    'Half equations balance atoms, then oxygen with H₂O, hydrogen with H⁺, then charge with electrons.',
    'Combine half equations so electrons cancel to get the overall redox equation.',
    'Disproportionation: the same element is both oxidised and reduced (e.g. Cl₂ + 2NaOH → NaCl + NaClO + H₂O).'
  ], [
    ['Oxidation number of Mn in MnO₄⁻?', '+7'],
    ['What is an oxidising agent?', 'A species that accepts electrons and is reduced.'],
    ['Define disproportionation.', 'A reaction where one element is simultaneously oxidised and reduced.'],
    ['Half equation for MnO₄⁻ to Mn²⁺ in acid?', 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O']
  ], [
    ['Oxidation number of S in SO₄²⁻:', ['+4', '+6', '−2', '+2'], 1, 'x + 4(−2) = −2.'],
    ['In Zn + Cu²⁺ → Zn²⁺ + Cu, the reducing agent is', ['Cu²⁺', 'Zn', 'Zn²⁺', 'Cu'], 1, 'Zn donates electrons.'],
    ['Oxidation number of Cl in NaClO:', ['−1', '0', '+1', '+3'], 2, '+1 + x − 2 = 0.']
  ]);

  N([cas('Equilibria'), oasP('Chemical Equilibria')], [
    'Dynamic equilibrium: in a closed system forward and reverse rates are equal and concentrations stay constant.',
    'Le Chatelier: a change in conditions shifts the position of equilibrium to oppose it.',
    'Temperature changes the value of Kc; concentration and pressure changes shift position but not Kc. Catalysts change neither.',
    'Kc = [products]^coefficients ÷ [reactants]^coefficients, using equilibrium concentrations.',
    'Kp uses partial pressures; partial pressure = mole fraction × total pressure (CIE AS).',
    'Brønsted–Lowry: acids donate protons, bases accept protons. Strong acids fully dissociate (CIE AS).',
    'Industrial compromises: Haber process (Fe catalyst, about 450 °C, 200 atm), Contact process (V₂O₅).'
  ], [
    ['What changes the value of Kc?', 'Only temperature.'],
    ['Write Kc for N₂ + 3H₂ ⇌ 2NH₃.', 'Kc = [NH₃]² / ([N₂][H₂]³)'],
    ['Effect of a catalyst on equilibrium?', 'Reached faster; position and Kc unchanged.'],
    ['What is a Brønsted–Lowry base?', 'A proton acceptor.']
  ], [
    ['For an exothermic forward reaction, raising temperature makes Kc', ['larger', 'smaller', 'unchanged', 'zero'], 1, 'Equilibrium shifts towards reactants.'],
    ['H₂ + I₂ ⇌ 2HI, [H₂] = [I₂] = 0.1, [HI] = 0.8. Kc =', ['8', '64', '80', '0.64'], 1, '0.64 ÷ 0.01.'],
    ['Increasing pressure for 2SO₂ + O₂ ⇌ 2SO₃', ['shifts right', 'shifts left', 'no change', 'stops reaction'], 0, 'Fewer gas moles on the right.']
  ]);

  N([cas('Reaction Kinetics'), oasP('Kinetics')], [
    'Rate is the change in concentration per unit time; collisions must have energy ≥ activation energy and the correct orientation.',
    'Maxwell–Boltzmann distribution: area under the curve is the total number of molecules; no molecules have zero energy and there is no maximum.',
    'At higher temperature the peak moves right and lowers; many more molecules exceed Ea, so rate rises greatly.',
    'Catalysts provide an alternative route with lower Ea; more molecules have enough energy.',
    'Homogeneous catalysts are in the same phase as reactants; heterogeneous catalysts are in a different phase.',
    'Measure rate by gas volume, mass loss, colour change or titration of samples.'
  ], [
    ['How does a catalyst affect the Maxwell–Boltzmann curve?', 'The curve is unchanged; Ea moves left so more molecules exceed it.'],
    ['Why does a small temperature rise greatly increase rate?', 'Many more molecules have energy above Ea.'],
    ['What is a heterogeneous catalyst?', 'One in a different phase from the reactants, e.g. solid Fe with gases.'],
    ['Two conditions for a successful collision?', 'Energy at least Ea and correct orientation.']
  ], [
    ['Raising temperature makes the Maxwell–Boltzmann peak', ['taller and further left', 'lower and further right', 'unchanged', 'taller and right'], 1, 'Energies spread out.'],
    ['Which increases rate without changing Ea?', ['Catalyst', 'Higher concentration', 'Enzyme', 'Inhibitor'], 1, 'More frequent collisions.'],
    ['The area under the Maxwell–Boltzmann curve represents', ['total energy', 'total number of molecules', 'activation energy', 'rate'], 1, 'It stays constant at fixed amount.']
  ]);

  N([ca2('Chemical Energetics (Lattice Energy and Entropy)'), oa2P('Thermodynamics')], [
    'Lattice enthalpy: enthalpy change when one mole of ionic solid forms from gaseous ions (formation, exothermic) or is separated into gaseous ions (dissociation, endothermic), depending on the definition used.',
    'Born–Haber cycles combine atomisation, ionisation energies, electron affinities, enthalpy of formation and lattice enthalpy.',
    'Lattice enthalpy is more exothermic for smaller ions with higher charges.',
    'Enthalpy of solution = lattice dissociation enthalpy + sum of hydration enthalpies.',
    'Entropy S measures disorder; gases > liquids > solids. ΔS = ΣS(products) − ΣS(reactants).',
    'Gibbs free energy: ΔG = ΔH − TΔS. A reaction is feasible when ΔG ≤ 0. Find the temperature where feasibility changes from T = ΔH/ΔS.',
    'Units: ΔH in kJ mol⁻¹ but ΔS in J K⁻¹ mol⁻¹, so convert before combining.'
  ], [
    ['Why is MgO’s lattice enthalpy larger than NaCl’s?', 'Mg²⁺ and O²⁻ have higher charges and are small, so attraction is stronger.'],
    ['Condition for feasibility?', 'ΔG = ΔH − TΔS ≤ 0'],
    ['What is enthalpy of hydration?', 'Enthalpy change when one mole of gaseous ions dissolves in water.'],
    ['Which state has the highest entropy?', 'Gas.']
  ], [
    ['ΔH = +50 kJ mol⁻¹, ΔS = +100 J K⁻¹ mol⁻¹. Feasible above', ['50 K', '200 K', '500 K', '5000 K'], 2, 'T = 50 000 ÷ 100.'],
    ['Which change has positive ΔS?', ['H₂O(g) → H₂O(l)', 'CaCO₃(s) → CaO(s) + CO₂(g)', 'N₂ + 3H₂ → 2NH₃', 'Freezing'], 1, 'A gas is produced.'],
    ['The second electron affinity of oxygen is', ['exothermic', 'endothermic', 'zero', 'the same as the first'], 1, 'Adding an electron to O⁻ needs energy against repulsion.']
  ]);

  N([ca2('Electrochemistry (Standard Electrode Potentials)'), oa2P('Electrode Potentials')], [
    'Standard electrode potential E° is measured against the standard hydrogen electrode (0.00 V) at 298 K, 100 kPa, 1 mol dm⁻³.',
    'A more positive E° means a stronger oxidising agent (more easily reduced).',
    'Cell emf: E°cell = E°(right, reduction) − E°(left, oxidation). Positive E°cell means the reaction is feasible.',
    'Cell diagram: Zn | Zn²⁺ || Cu²⁺ | Cu, with the salt bridge shown by ||.',
    'Non-standard conditions change E (Nernst equation in CIE: E = E° + (0.059/z) log([ox]/[red])).',
    'Electrochemical cells: batteries and fuel cells (hydrogen–oxygen) convert chemical energy into electrical energy.',
    'Electrolysis (CIE): Faraday constant F = Le; mass deposited relates to charge Q = It.'
  ], [
    ['E°cell formula?', 'E°(reduction electrode) − E°(oxidation electrode)'],
    ['What is the standard hydrogen electrode?', 'H₂ at 100 kPa bubbling over platinum in 1 mol dm⁻³ H⁺ at 298 K, defined as 0.00 V.'],
    ['What does a positive E°cell indicate?', 'The reaction is feasible under standard conditions.'],
    ['Why is a salt bridge needed?', 'To complete the circuit by allowing ion movement without mixing solutions.']
  ], [
    ['Zn²⁺/Zn −0.76 V, Cu²⁺/Cu +0.34 V. E°cell =', ['−0.42', '+0.42', '+1.10', '−1.10'], 2, '0.34 − (−0.76).'],
    ['Strongest oxidising agent: Ag⁺/Ag +0.80, Fe³⁺/Fe²⁺ +0.77, Cl₂/Cl⁻ +1.36', ['Ag⁺', 'Fe³⁺', 'Cl₂', 'Cl⁻'], 2, 'Most positive E°.'],
    ['Charge passed by 2.0 A for 5 minutes:', ['10 C', '600 C', '1200 C', '300 C'], 1, '2 × 300.']
  ]);

  N([ca2('Equilibria (Acids, Bases and Partition Coefficients)'), oa2P('Acids and Bases')], [
    'pH = −log[H⁺]. For strong acids [H⁺] equals the acid concentration (×2 for diprotic).',
    'Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ mol² dm⁻⁶ at 298 K. Use it for strong bases.',
    'Weak acids: Ka = [H⁺][A⁻]/[HA]; [H⁺] ≈ √(Ka × c). pKa = −log Ka.',
    'Buffers resist pH change: a weak acid and its salt (or weak base and its salt). [H⁺] = Ka[HA]/[A⁻].',
    'Titration curves: choose an indicator whose range lies on the steep part. At half-neutralisation pH = pKa.',
    'Ksp (solubility product) for sparingly soluble salts; common ion effect lowers solubility (CIE).',
    'Partition coefficient Kpc = [X in solvent 1]/[X in solvent 2] at equilibrium (CIE).'
  ], [
    ['pH of 0.01 mol dm⁻³ HCl?', '2'],
    ['How does a buffer resist added acid?', 'A⁻ ions react with added H⁺ to form HA.'],
    ['pH at half-neutralisation of a weak acid?', 'pH = pKa'],
    ['Expression for Ksp of AgCl?', 'Ksp = [Ag⁺][Cl⁻]']
  ], [
    ['pH of 0.10 mol dm⁻³ NaOH (Kw = 10⁻¹⁴):', ['1', '7', '13', '14'], 2, '[H⁺] = 10⁻¹³.'],
    ['Ka = 1.0 × 10⁻⁵, c = 0.10. pH ≈', ['1', '3', '5', '2'], 1, '[H⁺] = √10⁻⁶ = 10⁻³.'],
    ['Indicator for weak acid–strong base titration:', ['Methyl orange', 'Phenolphthalein', 'Litmus', 'Universal indicator'], 1, 'Equivalence point is above 7.']
  ]);

  N(oa2P('Equilibrium Constant Kp'), [
    'Kp is the equilibrium constant expressed with partial pressures of gases.',
    'Mole fraction = moles of gas ÷ total moles; partial pressure = mole fraction × total pressure.',
    'Kp = (p_C)ᶜ(p_D)ᵈ ÷ (p_A)ᵃ(p_B)ᵇ. Units depend on the equation.',
    'Only temperature changes Kp. Raising temperature increases Kp for endothermic forward reactions.',
    'Changing total pressure shifts position but Kp stays the same.',
    'Heterogeneous equilibria: solids are left out of the Kp expression.'
  ], [
    ['Define partial pressure.', 'Mole fraction × total pressure.'],
    ['What changes Kp?', 'Temperature only.'],
    ['Are solids included in Kp?', 'No.'],
    ['Units of Kp for N₂ + 3H₂ ⇌ 2NH₃?', 'kPa⁻² (or Pa⁻²).']
  ], [
    ['2 mol A and 3 mol B at 500 kPa total. p_A =', ['200 kPa', '250 kPa', '300 kPa', '100 kPa'], 0, '2/5 × 500.'],
    ['N₂O₄ ⇌ 2NO₂, p(N₂O₄) = 50, p(NO₂) = 100 kPa. Kp =', ['2 kPa', '200 kPa', '0.5 kPa', '100 kPa'], 1, '100² ÷ 50.'],
    ['For CaCO₃(s) ⇌ CaO(s) + CO₂(g), Kp =', ['p(CO₂)', 'p(CaO)p(CO₂)/p(CaCO₃)', '1/p(CO₂)', 'p(CaCO₃)'], 0, 'Solids are omitted.']
  ]);

  N(ea2('Equilibria'), [
    'Kc and Kp expressions for homogeneous and heterogeneous equilibria; units depend on the equation.',
    'Only temperature changes K; Le Chatelier predicts shifts in position.',
    'Brønsted–Lowry acids and bases and conjugate acid–base pairs.',
    'pH = −log[H⁺]; Kw = 1.0 × 10⁻¹⁴; Ka and pKa for weak acids.',
    'Buffer solutions resist pH change; calculate their pH using Ka.',
    'Titration curves and choice of indicators.',
    'Entropy and Gibbs free energy explain why K changes with temperature (ΔG = −RT ln K).'
  ], [
    ['What is a conjugate base?', 'The species formed when an acid loses a proton.'],
    ['Link between ΔG and K?', 'ΔG = −RT ln K'],
    ['How do you calculate buffer pH?', 'pH = pKa + log([A⁻]/[HA])'],
    ['What changes Kc?', 'Temperature only.']
  ], [
    ['Conjugate base of H₂SO₄:', ['SO₄²⁻', 'HSO₄⁻', 'H₃SO₄⁺', 'H₂O'], 1, 'Loses one proton.'],
    ['Buffer with [HA] = [A⁻] and pKa 4.8 has pH', ['4.8', '7.0', '9.2', '2.4'], 0, 'log 1 = 0.'],
    ['If K is large, ΔG is', ['large and positive', 'negative', 'zero', 'undefined'], 1, 'ln K > 0 gives negative ΔG.']
  ]);

  N([ca2('Reaction Kinetics (Rate Equations)'), oa2P('Rate Equations'), ea2('Rates of Reaction')], [
    'Rate equation: rate = k[A]ᵐ[B]ⁿ. Orders are found by experiment, not from the equation.',
    'Zero order: rate independent of concentration. First order: rate ∝ [A]. Second order: rate ∝ [A]².',
    'Initial rates method: compare experiments where one concentration changes.',
    'Concentration–time graphs: zero order straight line; first order has constant half-life.',
    'The rate-determining step is the slowest step; species in it appear in the rate equation.',
    'Arrhenius equation: k = Ae^(−Ea/RT); plot ln k against 1/T, gradient = −Ea/R.',
    'Units of k depend on the overall order (e.g. second order: mol⁻¹ dm³ s⁻¹).'
  ], [
    ['How is the order with respect to A found?', 'Experimentally, e.g. by the initial rates method.'],
    ['Feature of a first order reaction?', 'Constant half-life.'],
    ['Arrhenius plot gradient?', '−Ea/R'],
    ['Units of k for a first order reaction?', 's⁻¹']
  ], [
    ['Doubling [A] quadruples rate. Order in A:', ['0', '1', '2', '4'], 2, '2² = 4.'],
    ['rate = k[A][B]². Overall order:', ['1', '2', '3', '4'], 2, '1 + 2.'],
    ['rate = k[A]², rate = 0.02 when [A] = 0.1. k =', ['0.2', '2', '20', '0.002'], 1, '0.02 ÷ 0.01.']
  ]);

  N(eas('Practical Skills I'), [
    'Measure volumes accurately with burettes and pipettes; read the bottom of the meniscus at eye level.',
    'Titration: rough titre first, then repeat until concordant titres agree within 0.10 cm³.',
    'Percentage uncertainty = (uncertainty ÷ measurement) × 100; burette readings use two readings.',
    'Enthalpy experiments: insulate the cup, stir, extrapolate the temperature–time graph to correct for heat loss.',
    'Prepare standard solutions by dissolving a weighed solid and making up to the mark in a volumetric flask.',
    'Identify hazards and control risks: goggles, fume cupboard for toxic gases, no flames near volatile organics.',
    'Qualitative tests: flame tests, halide ions with silver nitrate, carbonates with acid, alkenes with bromine water.'
  ], [
    ['What are concordant titres?', 'Titres within 0.10 cm³ of each other.'],
    ['Why extrapolate the temperature curve?', 'To estimate the maximum temperature change, correcting for heat loss.'],
    ['Uncertainty of a burette reading (±0.05 cm³) on a titre?', '±0.10 cm³, as two readings are taken.'],
    ['Why rinse a burette with the solution?', 'So water does not dilute the solution.']
  ], [
    ['Titre 25.00 cm³, uncertainty ±0.10 cm³. Percentage uncertainty:', ['0.2%', '0.4%', '4%', '0.04%'], 1, '0.10 ÷ 25.00 × 100.'],
    ['Which is used to make up a standard solution?', ['Measuring cylinder', 'Volumetric flask', 'Beaker', 'Burette'], 1, 'Most accurate fixed volume.'],
    ['Which test shows an alkene?', ['Limewater', 'Bromine water decolourised', 'Flame test', 'Silver nitrate'], 1, 'Addition across C=C.']
  ]);

  N(ea2('Practical Skills II'), [
    'Plan experiments: identify variables, control others, choose suitable apparatus and quantities.',
    'Rate experiments: continuous monitoring (gas syringe, colorimeter) or initial rates (clock reactions).',
    'Organic preparations: heating under reflux, distillation, separation with a separating funnel, drying with anhydrous salts.',
    'Purify solids by recrystallisation; check purity with melting point.',
    'Electrochemical cells: measure E with a high-resistance voltmeter and a salt bridge.',
    'Analyse data: plot graphs, draw lines of best fit, calculate gradients, evaluate errors and improvements.'
  ], [
    ['Why heat under reflux?', 'To heat volatile mixtures for a long time without losing vapour.'],
    ['Steps of recrystallisation?', 'Dissolve in minimum hot solvent, filter hot, cool, filter crystals, wash and dry.'],
    ['How is purity checked?', 'Sharp melting point matching the data book value.'],
    ['What is a clock reaction?', 'A reaction timed until a sudden visible change, used to find initial rates.']
  ], [
    ['To separate two immiscible liquids use', ['filtration', 'a separating funnel', 'reflux', 'recrystallisation'], 1, 'Layers can be run off.'],
    ['Which dries an organic liquid?', ['Anhydrous MgSO₄', 'Water', 'Conc. HCl', 'Sodium chloride solution'], 0, 'It absorbs water.'],
    ['An impure solid melts', ['sharply above the true value', 'over a range below the true value', 'exactly at the true value', 'not at all'], 1, 'Impurities lower and broaden the melting point.']
  ]);
})(window.StudyApp.notes.N);
