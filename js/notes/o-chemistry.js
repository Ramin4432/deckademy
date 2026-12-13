/* O Level / International GCSE Chemistry: CIE 5070, Oxford AQA 9202, Edexcel 4CH1 */
(function (N) {
  const cie = (t) => `cie/o/chemistry/-/${t}`;
  const oxa = (t) => `oxaqa/o/chemistry/-/${t}`;
  const edP = (t) => `edexcel/o/chemistry/Principles of Chemistry/${t}`;
  const edI = (t) => `edexcel/o/chemistry/Inorganic Chemistry/${t}`;
  const edPh = (t) => `edexcel/o/chemistry/Physical Chemistry/${t}`;
  const edO = (t) => `edexcel/o/chemistry/Organic Chemistry/${t}`;

  N([cie('States of Matter'), edP('States of Matter')], [
    'Solids have a fixed shape and volume; particles vibrate in fixed positions. Liquids have a fixed volume but flow. Gases fill their container; particles move fast and far apart.',
    'Melting, boiling and sublimation need energy to overcome forces between particles. Freezing and condensing release energy.',
    'A pure substance melts and boils at fixed temperatures. Impurities lower the melting point and widen the range.',
    'Diffusion is the net movement of particles from high to low concentration. It is faster in gases and at higher temperatures.',
    'Lighter gas particles diffuse faster: ammonia (Mr 17) and hydrogen chloride (Mr 36.5) in a tube form a white ring nearer the HCl end.',
    'A heating curve has flat parts at the melting and boiling points, where energy breaks bonds instead of raising temperature.',
    'Gas volume rises with temperature and falls with pressure.'
  ], [
    ['What happens to particles when a solid melts?', 'They gain energy, vibrate more and break free of fixed positions so they can move past each other.'],
    ['Why does a heating curve have flat sections?', 'Energy is being used to change state, not to raise the temperature.'],
    ['Which diffuses faster, NH₃ or HCl?', 'NH₃, because its particles are lighter.'],
    ['How do impurities affect melting point?', 'They lower it and make it melt over a range of temperatures.']
  ], [
    ['Which change of state releases energy?', ['Melting', 'Boiling', 'Condensing', 'Sublimation'], 2, 'Condensing forms forces between particles, releasing energy.'],
    ['Particles that are close together but can slide past each other are in a', ['solid', 'liquid', 'gas', 'plasma'], 1, 'Liquids have close particles that move past each other.'],
    ['Why does diffusion get faster when the temperature rises?', ['Particles get bigger', 'Particles move faster', 'Particles get heavier', 'Forces get stronger'], 1, 'Higher temperature means more kinetic energy.']
  ]);

  N(cie('Atoms, Elements and Compounds'), [
    'Elements contain one type of atom; compounds have two or more elements chemically bonded; mixtures are not chemically joined and can be separated physically.',
    'Atoms: protons (+1, mass 1) and neutrons (0, mass 1) in the nucleus; electrons (−1, almost no mass) in shells (2, 8, 8…).',
    'Isotopes have the same number of protons but different neutrons; they react the same way because they have the same electron arrangement.',
    'Ionic bonding: metals lose electrons and non-metals gain them; the oppositely charged ions attract. Ionic compounds form giant lattices with high melting points and conduct when molten or dissolved.',
    'Covalent bonding: non-metal atoms share pairs of electrons. Simple molecules have low melting points and do not conduct.',
    'Giant covalent structures: diamond (each C bonded to 4, very hard) and graphite (layers, delocalised electrons, conducts, slippery). Silicon dioxide is like diamond.',
    'Metallic bonding: positive ions in a sea of delocalised electrons. Metals conduct and are malleable because layers slide.',
    'Relative atomic mass Ar is the weighted mean mass of an element’s isotopes compared with 1/12 of carbon-12.'
  ], [
    ['How do isotopes of one element differ?', 'They have different numbers of neutrons (so different mass numbers).'],
    ['Why do ionic compounds conduct when molten but not when solid?', 'When molten the ions are free to move and carry charge; in a solid they are fixed.'],
    ['Why does graphite conduct electricity?', 'Each carbon has one delocalised electron that can move between layers.'],
    ['Describe metallic bonding.', 'A lattice of positive metal ions held together by a sea of delocalised electrons.']
  ], [
    ['An atom has 11 protons and 12 neutrons. Its mass number is', ['11', '12', '23', '34'], 2, 'Mass number = protons + neutrons = 23.'],
    ['Which substance has a giant covalent structure?', ['Sodium chloride', 'Diamond', 'Water', 'Magnesium'], 1, 'Diamond is a network of carbon atoms joined by covalent bonds.'],
    ['Chlorine-35 and chlorine-37 are', ['different elements', 'isotopes', 'ions', 'compounds'], 1, 'Same protons, different neutrons.']
  ]);

  N([edP('Atomic Structure'), oxa('Atomic Structure and the Periodic Table')], [
    'Atoms contain a nucleus of protons and neutrons with electrons in shells. Atoms are neutral because protons = electrons.',
    'Atomic (proton) number = protons. Mass number = protons + neutrons. Isotopes differ in neutron number.',
    'Relative atomic mass = Σ(isotope mass × abundance) ÷ 100. For chlorine: (35 × 75 + 37 × 25) ÷ 100 = 35.5.',
    'Electron configuration fills shells 2, 8, 8, then 2 for calcium (e.g. sodium 2.8.1).',
    'The model of the atom developed from Dalton’s solid spheres to Thomson’s plum pudding, Rutherford’s nuclear model, Bohr’s shells and Chadwick’s neutron.',
    'The periodic table is ordered by atomic number. Mendeleev left gaps for undiscovered elements and predicted their properties.',
    'Elements in the same group have the same number of outer electrons, so they react in similar ways. The period number equals the number of shells.'
  ], [
    ['What is the electron arrangement of magnesium (Z = 12)?', '2.8.2'],
    ['How did Mendeleev’s table differ from earlier ones?', 'He left gaps for undiscovered elements and sometimes swapped order to fit properties.'],
    ['What did Chadwick discover?', 'The neutron.'],
    ['Why do group members react similarly?', 'They have the same number of electrons in their outer shell.']
  ], [
    ['Copper is 69% Cu-63 and 31% Cu-65. Its relative atomic mass is about', ['63.0', '63.6', '64.0', '64.4'], 1, '(63 × 69 + 65 × 31) ÷ 100 = 63.62.'],
    ['Which model showed electrons in fixed energy levels?', ['Dalton', 'Thomson', 'Rutherford', 'Bohr'], 3, 'Bohr placed electrons in shells at fixed distances.'],
    ['An element is in group 3, period 3. Its electron arrangement is', ['2.3', '2.8.3', '3.3', '2.8.8.3'], 1, 'Three shells, three outer electrons.']
  ]);

  N(edP('Elements, Compounds and Mixtures'), [
    'Element: one type of atom. Compound: elements chemically combined in fixed proportions. Mixture: substances together but not chemically joined.',
    'Filtration separates an insoluble solid from a liquid. Crystallisation recovers a dissolved solid by evaporating some solvent and cooling.',
    'Simple distillation separates a solvent from a solution. Fractional distillation separates liquids with different boiling points.',
    'Paper chromatography separates dissolved substances. Rf = distance moved by spot ÷ distance moved by solvent.',
    'A pure substance gives one spot and has a sharp melting point. In everyday language “pure” often means natural, which is different.',
    'Use the method that suits the property: solubility, boiling point or how strongly a substance sticks to the paper.'
  ], [
    ['How do you get salt crystals from salt water?', 'Heat to evaporate some water, then leave to cool so crystals form (crystallisation).'],
    ['What does an Rf value measure?', 'Distance moved by the spot ÷ distance moved by the solvent front.'],
    ['How can you tell a substance is pure from its melting point?', 'It melts at a sharp, fixed temperature.'],
    ['Which method separates ethanol from water?', 'Fractional distillation.']
  ], [
    ['A spot moves 3 cm while the solvent moves 6 cm. Rf =', ['0.3', '0.5', '2.0', '3.0'], 1, 'Rf = 3 ÷ 6 = 0.5.'],
    ['Which method separates sand from water?', ['Distillation', 'Filtration', 'Chromatography', 'Crystallisation'], 1, 'Sand is insoluble and is caught by the filter paper.'],
    ['Air is', ['an element', 'a compound', 'a mixture', 'an ion'], 2, 'Air is gases mixed but not bonded together.']
  ]);

  N([edP('Ionic, Covalent and Metallic Bonding'), oxa('Structure, Bonding and the Properties of Matter')], [
    'Ionic bonds: electrons transfer from metal to non-metal, forming ions such as Na⁺ and Cl⁻ held by electrostatic attraction in a giant lattice.',
    'Ionic compounds have high melting points and conduct when molten or in solution, not as solids.',
    'Covalent bonds: shared pairs of electrons between non-metals. Simple molecules (H₂O, CO₂, CH₄) have weak intermolecular forces, so low melting points, and do not conduct.',
    'Giant covalent: diamond (4 bonds per C, very hard, no conduction), graphite (3 bonds, layers, conducts), silicon dioxide.',
    'Graphene is a single layer of graphite; fullerenes such as C₆₀ are hollow cages. Both have uses in nanotechnology.',
    'Metals: positive ions in delocalised electrons. Strong attraction means high melting points; delocalised electrons conduct; layers slide so metals bend.',
    'Alloys contain atoms of different sizes, which stop layers sliding, so alloys are harder than pure metals.',
    'Nanoparticles (1–100 nm) have a very high surface area to volume ratio, useful in catalysts and sun creams.'
  ], [
    ['Why do simple molecular substances have low boiling points?', 'Only weak intermolecular forces must be overcome, not the covalent bonds.'],
    ['Why are alloys harder than pure metals?', 'Different-sized atoms disrupt the layers so they cannot slide easily.'],
    ['Why does diamond not conduct?', 'All four outer electrons of each carbon are used in bonds, so none are free.'],
    ['What is graphene?', 'A single layer of carbon atoms arranged in hexagons, as in one layer of graphite.']
  ], [
    ['Magnesium oxide melts at 2852 °C because', ['it has weak intermolecular forces', 'strong forces act between oppositely charged ions', 'it has delocalised electrons', 'it is a simple molecule'], 1, 'MgO is a giant ionic lattice with 2+ and 2− ions.'],
    ['How many covalent bonds does each carbon form in graphite?', ['1', '2', '3', '4'], 2, 'Three bonds; the fourth electron is delocalised.'],
    ['A substance melts at −95 °C and does not conduct. It is most likely', ['ionic', 'metallic', 'simple molecular', 'giant covalent'], 2, 'Low melting point and no conduction suggest simple molecules.']
  ]);

  N([cie('The Periodic Table'), edP('The Periodic Table'), oxa('Trends within the Periodic Table')], [
    'Elements are arranged by atomic number. Metals are on the left, non-metals on the right; metallic character decreases across a period.',
    'Group 1 (alkali metals) are soft and very reactive with water. Reactivity increases down the group because the outer electron is further from the nucleus and lost more easily.',
    'Group 7 (halogens) are coloured, toxic non-metals that exist as diatomic molecules. Reactivity decreases down the group because it is harder to gain an electron.',
    'A more reactive halogen displaces a less reactive one from its salt: chlorine + potassium bromide → potassium chloride + bromine.',
    'Group 0 (noble gases) have full outer shells, so they are unreactive. Uses: argon in light bulbs, helium in balloons.',
    'Transition metals: high melting points and density, coloured compounds, more than one ion charge, and often act as catalysts (iron in the Haber process).',
    'Across a period atoms get smaller and gain more outer electrons; oxides change from basic (metals) to acidic (non-metals).'
  ], [
    ['Why does reactivity increase down group 1?', 'The outer electron is further from the nucleus and more shielded, so it is lost more easily.'],
    ['What is formed when chlorine water is added to sodium bromide solution?', 'Sodium chloride and bromine (orange solution).'],
    ['Why are noble gases unreactive?', 'They have full outer electron shells.'],
    ['Give two properties of transition metals that group 1 metals lack.', 'Coloured compounds and use as catalysts (also high density and melting point).']
  ], [
    ['Which halogen is most reactive?', ['Fluorine', 'Chlorine', 'Bromine', 'Iodine'], 0, 'Reactivity of halogens decreases down the group.'],
    ['Which mixture reacts?', ['Iodine + potassium chloride', 'Bromine + potassium chloride', 'Chlorine + potassium iodide', 'Iodine + potassium bromide'], 2, 'Only a more reactive halogen displaces a less reactive one.'],
    ['Potassium reacts with water to give', ['potassium oxide and oxygen', 'potassium hydroxide and hydrogen', 'potassium hydride', 'no reaction'], 1, '2K + 2H₂O → 2KOH + H₂.']
  ]);

  N(edI('Group 1'), [
    'Lithium, sodium and potassium are soft metals stored under oil because they react with air and water.',
    'With water they fizz (hydrogen), move around and form an alkaline hydroxide: 2Na + 2H₂O → 2NaOH + H₂.',
    'Lithium fizzes steadily, sodium melts into a ball, potassium bursts into a lilac flame.',
    'Reactivity increases down the group because the outer electron is further from the nucleus and more shielded, so it is lost more easily.',
    'They form ions with a 1+ charge and white, soluble ionic compounds.',
    'Melting points decrease down the group.'
  ], [
    ['Why are group 1 metals stored under oil?', 'To stop them reacting with oxygen and water vapour in the air.'],
    ['What colour is universal indicator after sodium reacts with water?', 'Purple or blue, because sodium hydroxide is alkaline.'],
    ['What charge do group 1 ions have?', '1+'],
    ['How does melting point change down group 1?', 'It decreases.']
  ], [
    ['Which gas forms when lithium reacts with water?', ['Oxygen', 'Hydrogen', 'Carbon dioxide', 'Chlorine'], 1, 'Group 1 metals produce hydrogen with water.'],
    ['Which observation is seen only with potassium?', ['Fizzing', 'Floating', 'Lilac flame', 'Alkaline solution'], 2, 'Potassium reacts so strongly that the hydrogen ignites with a lilac flame.'],
    ['Rubidium is below potassium. Its reaction with water is', ['slower', 'about the same', 'more violent', 'no reaction'], 2, 'Reactivity increases down group 1.']
  ]);

  N(edI('Group 7'), [
    'Halogens: fluorine (pale yellow gas), chlorine (green gas), bromine (red-brown liquid), iodine (grey-black solid, purple vapour).',
    'Melting and boiling points increase down the group as molecules get larger.',
    'Reactivity decreases down the group because the outer shell is further from the nucleus, so gaining an electron is harder.',
    'Displacement: a more reactive halogen pushes a less reactive one out of its compound, e.g. Cl₂ + 2KI → 2KCl + I₂.',
    'In displacement the more reactive halogen is reduced (gains electrons) and the halide ion is oxidised.',
    'Hydrogen halides dissolve in water to form acids; HCl in methylbenzene is not acidic because it does not ionise.'
  ], [
    ['What colour is bromine at room temperature?', 'Red-brown liquid.'],
    ['Why does hydrogen chloride in methylbenzene not act as an acid?', 'It does not ionise into H⁺ ions in methylbenzene.'],
    ['Write the ionic equation for chlorine displacing bromide.', 'Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂'],
    ['How does boiling point change down group 7?', 'It increases.']
  ], [
    ['Astatine is below iodine. It is likely to be', ['a colourless gas', 'a dark solid', 'more reactive than iodine', 'a liquid like bromine'], 1, 'Trends predict a dark solid that is less reactive.'],
    ['In Cl₂ + 2KBr → 2KCl + Br₂, which species is oxidised?', ['Cl₂', 'K⁺', 'Br⁻', 'Cl⁻'], 2, 'Bromide ions lose electrons to form bromine.'],
    ['Which pair does NOT react?', ['Cl₂ + KI', 'Br₂ + KI', 'Cl₂ + KBr', 'I₂ + KBr'], 3, 'Iodine is less reactive than bromine.']
  ]);

  N([cie('Stoichiometry'), oxa('Quantitative Chemistry'), edP('Chemical Formulae')], [
    'Balanced equations have the same number of each atom on both sides. State symbols: (s), (l), (g), (aq).',
    'Relative formula mass Mr is the sum of the relative atomic masses in a formula: Mr of CO₂ = 12 + 2 × 16 = 44.',
    'One mole contains 6.02 × 10²³ particles. Moles = mass ÷ Mr.',
    'Use mole ratios from the balanced equation to find reacting masses.',
    'Concentration (mol/dm³) = moles ÷ volume in dm³. 1 dm³ = 1000 cm³.',
    'At room temperature and pressure one mole of any gas occupies 24 dm³.',
    'Empirical formula: the simplest whole-number ratio of atoms. Find moles of each element, then divide by the smallest.',
    'Percentage yield = actual yield ÷ theoretical yield × 100. Atom economy = Mr of desired product ÷ total Mr of reactants × 100.'
  ], [
    ['How many moles are in 18 g of water (Mr 18)?', '1 mole.'],
    ['What volume does 0.5 mol of gas occupy at room temperature?', '12 dm³.'],
    ['Define empirical formula.', 'The simplest whole-number ratio of atoms of each element in a compound.'],
    ['How do you calculate concentration?', 'Moles of solute ÷ volume of solution in dm³.']
  ], [
    ['What is the Mr of CaCO₃ (Ca 40, C 12, O 16)?', ['68', '84', '100', '116'], 2, '40 + 12 + 48 = 100.'],
    ['A compound has 0.2 mol C and 0.6 mol H. Its empirical formula is', ['CH₂', 'CH₃', 'C₂H₃', 'C₃H'], 1, 'Ratio 0.2 : 0.6 = 1 : 3.'],
    ['0.1 mol of NaOH is in 250 cm³. The concentration is', ['0.025 mol/dm³', '0.25 mol/dm³', '0.4 mol/dm³', '2.5 mol/dm³'], 2, '0.1 ÷ 0.25 dm³ = 0.4 mol/dm³.']
  ]);

  N([cie('Electrochemistry'), edP('Electrolysis')], [
    'Electrolysis uses electricity to break down an ionic compound that is molten or dissolved (the electrolyte).',
    'Positive ions (cations) move to the negative electrode (cathode); negative ions (anions) move to the positive electrode (anode).',
    'Molten lead bromide: lead at the cathode, bromine at the anode.',
    'In aqueous solutions, hydrogen forms at the cathode unless the metal is less reactive than hydrogen (e.g. copper). At the anode, oxygen forms unless a halide is present.',
    'Concentrated sodium chloride (brine) gives hydrogen, chlorine and sodium hydroxide.',
    'Half equations: at the cathode, reduction, e.g. Cu²⁺ + 2e⁻ → Cu; at the anode, oxidation, e.g. 2Cl⁻ → Cl₂ + 2e⁻.',
    'Electroplating coats an object with metal: the object is the cathode and the plating metal is the anode.',
    'Hydrogen fuel cells react hydrogen with oxygen to give electricity, with only water as a product.'
  ], [
    ['To which electrode do positive ions move?', 'The cathode (negative electrode).'],
    ['What forms at each electrode when brine is electrolysed?', 'Hydrogen at the cathode, chlorine at the anode.'],
    ['Is the cathode reaction oxidation or reduction?', 'Reduction (gain of electrons).'],
    ['In electroplating, which electrode is the object being plated?', 'The cathode.']
  ], [
    ['Electrolysis of copper(II) sulfate with inert electrodes gives at the cathode', ['hydrogen', 'oxygen', 'copper', 'sulfur'], 2, 'Copper is less reactive than hydrogen, so copper is deposited.'],
    ['Which half equation happens at the anode in molten NaCl?', ['Na⁺ + e⁻ → Na', '2Cl⁻ → Cl₂ + 2e⁻', '2H⁺ + 2e⁻ → H₂', 'Cl₂ + 2e⁻ → 2Cl⁻'], 1, 'Chloride ions lose electrons at the anode.'],
    ['Why must an ionic compound be molten or dissolved for electrolysis?', ['To make it hotter', 'So the ions can move', 'So electrons can flow through it', 'To make it a metal'], 1, 'Ions must be free to move to carry the current.']
  ]);

  N(oxa('Chemical Changes'), [
    'Metals react with oxygen to form oxides. The reactivity series: K, Na, Ca, Mg, Al, (C), Zn, Fe, (H), Cu, Ag, Au.',
    'A more reactive metal displaces a less reactive one from its compound. Metals above hydrogen react with acids to give hydrogen.',
    'Oxidation is gain of oxygen or loss of electrons; reduction is loss of oxygen or gain of electrons (OIL RIG).',
    'Metals less reactive than carbon are extracted by heating their oxides with carbon; more reactive ones need electrolysis.',
    'Acids react with metals (salt + hydrogen), bases and alkalis (salt + water) and carbonates (salt + water + CO₂).',
    'Soluble salts are made by reacting an acid with an insoluble base, filtering off the excess and crystallising.',
    'Electrolysis of aluminium oxide dissolved in cryolite gives aluminium at the cathode; the carbon anodes burn away and must be replaced.'
  ], [
    ['What does OIL RIG stand for?', 'Oxidation Is Loss (of electrons), Reduction Is Gain.'],
    ['Why is aluminium extracted by electrolysis?', 'It is more reactive than carbon, so carbon cannot reduce its oxide.'],
    ['Name the products of an acid and a metal carbonate.', 'A salt, water and carbon dioxide.'],
    ['Why is cryolite used in aluminium extraction?', 'It lowers the melting point of the electrolyte, saving energy.']
  ], [
    ['Which metal will displace copper from copper sulfate?', ['Silver', 'Gold', 'Zinc', 'Copper'], 2, 'Zinc is more reactive than copper.'],
    ['In Fe₂O₃ + 3CO → 2Fe + 3CO₂, the iron oxide is', ['oxidised', 'reduced', 'neutralised', 'decomposed'], 1, 'It loses oxygen.'],
    ['Magnesium + hydrochloric acid gives', ['MgCl₂ + H₂', 'MgO + H₂O', 'MgCl₂ + H₂O', 'MgH₂ + Cl₂'], 0, 'Metal + acid → salt + hydrogen.']
  ]);

  N([cie('Chemical Energetics'), edPh('Energetics'), oxa('Energy Changes')], [
    'Exothermic reactions release energy to the surroundings, so the temperature rises (combustion, neutralisation, respiration). ΔH is negative.',
    'Endothermic reactions take in energy, so the temperature falls (thermal decomposition, photosynthesis, dissolving ammonium nitrate). ΔH is positive.',
    'Bond breaking needs energy (endothermic); bond making releases energy (exothermic). ΔH = energy to break bonds − energy released making bonds.',
    'Energy level diagrams show products lower than reactants for exothermic reactions and higher for endothermic ones. The activation energy is the hump.',
    'In calorimetry, Q = mcΔT (c of water = 4.2 J/g°C). ΔH = −Q ÷ moles.',
    'Fuels release energy when burned. Hydrogen fuel cells give only water as waste.'
  ], [
    ['Is bond breaking exothermic or endothermic?', 'Endothermic.'],
    ['What sign does ΔH have for an exothermic reaction?', 'Negative.'],
    ['What is activation energy?', 'The minimum energy particles need to collide and react.'],
    ['Give the equation for heat energy change in calorimetry.', 'Q = mcΔT.']
  ], [
    ['Heating 50 g of water from 20 °C to 30 °C needs (c = 4.2 J/g°C)', ['210 J', '420 J', '2100 J', '4200 J'], 2, 'Q = 50 × 4.2 × 10 = 2100 J.'],
    ['Breaking bonds takes 1000 kJ and making bonds gives 1200 kJ. ΔH =', ['+200 kJ', '−200 kJ', '+2200 kJ', '−2200 kJ'], 1, 'ΔH = 1000 − 1200 = −200 kJ (exothermic).'],
    ['Which is endothermic?', ['Burning methane', 'Neutralisation', 'Thermal decomposition of CaCO₃', 'Rusting'], 2, 'Decomposing calcium carbonate needs heat.']
  ]);

  N(cie('Chemical Reactions'), [
    'Physical changes (melting, dissolving) are easily reversed; chemical changes make new substances.',
    'Rate increases with higher temperature, concentration, gas pressure and surface area, and with a catalyst.',
    'Collision theory: particles must collide with at least the activation energy. More frequent or more energetic collisions give a faster rate.',
    'Catalysts speed up reactions without being used up by giving a route with lower activation energy. Enzymes are biological catalysts.',
    'Reversible reactions (⇌) can reach dynamic equilibrium in a closed system: forward and backward rates are equal.',
    'Hydrated copper(II) sulfate (blue) loses water on heating to form anhydrous copper(II) sulfate (white); adding water reverses it.',
    'Haber process: N₂ + 3H₂ ⇌ 2NH₃ at about 450 °C, 200 atm, with an iron catalyst. Contact process makes sulfuric acid via SO₃ using V₂O₅.',
    'Redox: oxidation is gain of oxygen or loss of electrons; reduction is the reverse. An oxidising agent is itself reduced.'
  ], [
    ['Explain why powders react faster than lumps.', 'Larger surface area means more frequent collisions.'],
    ['What is dynamic equilibrium?', 'In a closed system the forward and backward reactions happen at the same rate, so amounts stay constant.'],
    ['Give the conditions of the Haber process.', 'About 450 °C, 200 atm pressure, iron catalyst.'],
    ['How does a catalyst increase rate?', 'It provides a pathway with a lower activation energy.']
  ], [
    ['Raising temperature increases rate mainly because', ['particles get larger', 'more collisions have energy above the activation energy', 'the catalyst works harder', 'the reaction becomes exothermic'], 1, 'More particles have enough energy to react.'],
    ['Adding water to white anhydrous copper(II) sulfate turns it', ['red', 'green', 'blue', 'black'], 2, 'It becomes blue hydrated copper(II) sulfate.'],
    ['In 2Mg + O₂ → 2MgO, magnesium is', ['reduced', 'oxidised', 'a catalyst', 'neutralised'], 1, 'Magnesium gains oxygen and loses electrons.']
  ]);

  N([edPh('Rates of Reaction'), oxa('The Rate and Extent of Chemical Change')], [
    'Rate = amount of reactant used or product formed ÷ time. Measure by gas volume, mass loss or time for a cross to disappear.',
    'On a graph of product against time, the gradient is the rate; it is steepest at the start and falls to zero when the reaction ends.',
    'Higher concentration or pressure, higher temperature, bigger surface area and catalysts all increase rate.',
    'Collision theory: only collisions with energy at least equal to the activation energy are successful.',
    'A catalyst is unchanged at the end and lowers the activation energy. It does not change the amount of product.',
    'In a reversible reaction at equilibrium, changing conditions shifts the position (Le Chatelier): the system opposes the change.',
    'Increasing pressure favours the side with fewer gas molecules; increasing temperature favours the endothermic direction.'
  ], [
    ['How does a catalyst affect the final amount of product?', 'It does not change it; it only makes the reaction faster.'],
    ['What does the gradient of a volume–time graph show?', 'The rate of reaction.'],
    ['State Le Chatelier’s principle.', 'If a condition is changed, the position of equilibrium shifts to oppose the change.'],
    ['Why does the rate fall as a reaction goes on?', 'Reactants are used up, so collisions become less frequent.']
  ], [
    ['Marble chips + acid. Which change does NOT increase the rate?', ['Using powder', 'Heating the acid', 'Using more dilute acid', 'Adding a catalyst'], 2, 'Diluting lowers concentration and slows the reaction.'],
    ['N₂ + 3H₂ ⇌ 2NH₃. Increasing pressure', ['shifts it left', 'shifts it right', 'has no effect', 'stops the reaction'], 1, 'The right has fewer gas molecules (2 vs 4).'],
    ['40 cm³ of gas forms in 20 s. The mean rate is', ['0.5 cm³/s', '2 cm³/s', '20 cm³/s', '800 cm³/s'], 1, '40 ÷ 20 = 2 cm³/s.']
  ]);

  N(edPh('Reversible Reactions and Equilibria'), [
    'Some reactions can go both ways; the symbol ⇌ is used. Example: ammonium chloride ⇌ ammonia + hydrogen chloride on heating.',
    'In a closed system a reversible reaction reaches dynamic equilibrium, where forward and reverse rates are equal and concentrations stay constant.',
    'Raising pressure moves equilibrium towards fewer gas molecules.',
    'Raising temperature moves equilibrium in the endothermic direction; lowering it favours the exothermic direction.',
    'Adding a catalyst makes equilibrium arrive sooner but does not change its position.',
    'The Haber process uses a compromise of about 450 °C: lower temperature gives more ammonia but too slowly.'
  ], [
    ['What does a catalyst do to the position of equilibrium?', 'Nothing; it only speeds up reaching equilibrium.'],
    ['If the forward reaction is exothermic, what does heating do?', 'Shifts the equilibrium to the left (endothermic direction).'],
    ['Why is a closed system needed for equilibrium?', 'So no substances can escape.'],
    ['What happens when ammonium chloride is heated?', 'It breaks down into ammonia and hydrogen chloride, which recombine on cooling.']
  ], [
    ['2SO₂ + O₂ ⇌ 2SO₃ (exothermic). Which gives more SO₃?', ['Higher temperature', 'Lower pressure', 'Lower temperature', 'Removing O₂'], 2, 'Lower temperature favours the exothermic forward reaction.'],
    ['At dynamic equilibrium', ['both reactions stop', 'the forward rate equals the backward rate', 'all reactants become products', 'the rate is zero'], 1, 'Both reactions continue at equal rates.'],
    ['Why is 450 °C used in the Haber process?', ['It gives the highest yield', 'It is a compromise between rate and yield', 'The catalyst melts below it', 'Ammonia boils at 450 °C'], 1, 'Lower temperatures give more yield but are too slow.']
  ]);

  N([cie('Acids, Bases and Salts'), oxa('Acids, Bases and Salts'), edI('Acids, Alkalis and Titrations')], [
    'Acids produce H⁺ ions in water (pH below 7). Alkalis produce OH⁻ ions (pH above 7). Neutralisation: H⁺ + OH⁻ → H₂O.',
    'Strong acids (HCl, H₂SO₄, HNO₃) ionise completely; weak acids (ethanoic acid) ionise only partly. A strong acid has a lower pH at the same concentration.',
    'Acid + metal → salt + hydrogen. Acid + base → salt + water. Acid + carbonate → salt + water + carbon dioxide.',
    'Bases are metal oxides and hydroxides; alkalis are bases that dissolve in water.',
    'Hydrochloric acid gives chlorides, sulfuric acid gives sulfates, nitric acid gives nitrates.',
    'Soluble salts: react acid with an excess of insoluble base, filter, then crystallise. For an alkali, use titration to find exact volumes.',
    'Insoluble salts are made by precipitation: mix two solutions, filter, wash and dry the solid (e.g. barium sulfate).',
    'Titration uses a pipette for a fixed volume, a burette and an indicator; concordant results agree within 0.10 cm³.'
  ], [
    ['Which ion makes a solution acidic?', 'H⁺ (hydrogen ion).'],
    ['What is the difference between a strong and a weak acid?', 'A strong acid fully ionises in water; a weak acid only partly ionises.'],
    ['How do you make an insoluble salt?', 'Mix two solutions to form a precipitate, then filter, wash and dry it.'],
    ['Name the salt formed from sulfuric acid and copper(II) oxide.', 'Copper(II) sulfate.']
  ], [
    ['25 cm³ of 0.1 mol/dm³ NaOH is neutralised by HCl. How many moles of HCl react?', ['0.0025', '0.025', '0.25', '2.5'], 0, 'Moles NaOH = 0.1 × 0.025 = 0.0025; 1 : 1 ratio.'],
    ['Which pH is a weak alkali?', ['1', '4', '9', '14'], 2, 'Weak alkalis have pH a little above 7.'],
    ['Zinc carbonate + nitric acid gives', ['zinc nitrate + water + CO₂', 'zinc nitrate + hydrogen', 'zinc oxide + CO₂', 'zinc nitrate only'], 0, 'Carbonates give salt, water and carbon dioxide.']
  ]);

  N(cie('Metals'), [
    'Metals are good conductors, malleable, ductile and usually have high melting points. They form basic oxides.',
    'Reactivity series: K, Na, Ca, Mg, Al, C, Zn, Fe, H, Cu, Ag, Au. More reactive metals react faster with water, steam and acids.',
    'Aluminium seems unreactive because a thin oxide layer protects it.',
    'Iron is extracted in a blast furnace: coke burns to make CO, which reduces iron(III) oxide: Fe₂O₃ + 3CO → 2Fe + 3CO₂. Limestone removes silica as slag.',
    'Aluminium is extracted by electrolysis of aluminium oxide dissolved in molten cryolite.',
    'Alloys (steel, brass) are harder and stronger. Stainless steel resists corrosion; aluminium alloys are light and strong for aircraft.',
    'Rusting needs both water and oxygen. Prevent it with paint, oil, plastic, galvanising (zinc coating) or sacrificial protection with a more reactive metal.'
  ], [
    ['What two things are needed for iron to rust?', 'Water and oxygen.'],
    ['What reduces iron oxide in the blast furnace?', 'Carbon monoxide.'],
    ['How does galvanising protect iron?', 'Zinc coats the iron, and being more reactive it corrodes instead of the iron.'],
    ['Why is aluminium used for aircraft?', 'It has low density and its alloys are strong and resist corrosion.']
  ], [
    ['Which metal cannot be extracted by heating its oxide with carbon?', ['Iron', 'Zinc', 'Copper', 'Aluminium'], 3, 'Aluminium is more reactive than carbon.'],
    ['What is the purpose of limestone in the blast furnace?', ['To reduce iron oxide', 'To remove acidic impurities as slag', 'To supply heat', 'To make steel'], 1, 'Calcium carbonate decomposes to CaO, which reacts with silica to form slag.'],
    ['Which metal reacts with steam but not cold water?', ['Sodium', 'Potassium', 'Iron', 'Gold'], 2, 'Iron (and magnesium) react with steam.']
  ]);

  N(edI('Reactivity Series'), [
    'Order: potassium, sodium, lithium, calcium, magnesium, aluminium, zinc, iron, copper, silver, gold (with carbon and hydrogen placed for reference).',
    'Reactive metals fizz with water or dilute acid, producing hydrogen; unreactive metals like copper do not react with dilute acids.',
    'A more reactive metal displaces a less reactive one from a salt solution: Zn + CuSO₄ → ZnSO₄ + Cu.',
    'Displacement is redox: the more reactive metal loses electrons (oxidised); the metal ion gains electrons (reduced).',
    'Rusting of iron needs oxygen and water. Barrier methods (paint, oil, grease) and sacrificial protection (zinc, magnesium) prevent it.',
    'Thermit reaction: aluminium displaces iron from iron(III) oxide, releasing a great deal of heat (used to weld rails).'
  ], [
    ['Why can zinc displace copper but copper cannot displace zinc?', 'Zinc is more reactive, so it loses electrons more easily.'],
    ['What is sacrificial protection?', 'Attaching a more reactive metal that corrodes instead of iron.'],
    ['Which metals react with dilute acids to give hydrogen?', 'Those above hydrogen in the reactivity series.'],
    ['What is the thermit reaction used for?', 'Welding railway lines.']
  ], [
    ['Which reaction takes place?', ['Cu + ZnSO₄', 'Ag + CuSO₄', 'Mg + FeSO₄', 'Fe + MgSO₄'], 2, 'Magnesium is more reactive than iron.'],
    ['In Zn + Cu²⁺ → Zn²⁺ + Cu, which is oxidised?', ['Zn', 'Cu²⁺', 'Zn²⁺', 'Cu'], 0, 'Zinc loses electrons.'],
    ['Which method does NOT stop rusting?', ['Painting', 'Galvanising', 'Keeping it in salt water', 'Oiling'], 2, 'Salt water speeds up rusting.']
  ]);

  N(edI('Extraction of Metals'), [
    'Unreactive metals such as gold are found native (uncombined). Most metals are found as ores, compounds mixed with rock.',
    'Metals below carbon (zinc, iron, copper) are extracted by reduction with carbon.',
    'In the blast furnace, coke burns to CO₂, which reacts with more coke to form CO. CO reduces iron(III) oxide to iron.',
    'Calcium carbonate decomposes to calcium oxide, which reacts with silicon dioxide to form slag (calcium silicate).',
    'Metals above carbon (aluminium, magnesium, sodium) are extracted by electrolysis, which uses a lot of energy.',
    'Aluminium: electrolysis of alumina in molten cryolite. Aluminium forms at the cathode; oxygen at the graphite anode reacts to form CO₂, wearing the anode away.',
    'Recycling metals saves energy, ores and landfill space.'
  ], [
    ['Why is gold found uncombined?', 'It is very unreactive.'],
    ['Write the equation for iron oxide reduced by carbon monoxide.', 'Fe₂O₃ + 3CO → 2Fe + 3CO₂'],
    ['Why must the anodes be replaced in aluminium extraction?', 'Oxygen reacts with the carbon anodes, burning them away as CO₂.'],
    ['Give two benefits of recycling aluminium.', 'It uses much less energy than extraction and saves ore reserves.']
  ], [
    ['Which method extracts sodium?', ['Reduction with carbon', 'Electrolysis of molten NaCl', 'Heating alone', 'Displacement with iron'], 1, 'Sodium is too reactive for carbon to reduce.'],
    ['Slag in the blast furnace is', ['iron oxide', 'calcium silicate', 'carbon monoxide', 'calcium carbonate'], 1, 'CaO + SiO₂ → CaSiO₃.'],
    ['Aluminium forms at the', ['anode', 'cathode', 'cryolite surface', 'chimney'], 1, 'Al³⁺ gains electrons at the cathode.']
  ]);

  N([cie('Chemistry of the Environment'), edI('Gases in the Atmosphere')], [
    'Clean dry air is about 78% nitrogen, 21% oxygen, 0.9% argon and 0.04% carbon dioxide.',
    'The oxygen percentage can be found by passing air over heated copper, or by letting iron rust in a measured volume of air.',
    'Carbon dioxide and methane are greenhouse gases that trap heat, causing global warming and climate change.',
    'Carbon monoxide (incomplete combustion) is toxic. Sulfur dioxide (burning sulfur in fuels) and nitrogen oxides (car engines) cause acid rain.',
    'Catalytic converters change CO and NOx into CO₂ and N₂.',
    'Water is treated by filtration and chlorination. Test for water with anhydrous copper(II) sulfate (white to blue); pure water boils at 100 °C.',
    'Fertilisers (NPK) supply nitrogen, phosphorus and potassium; overuse can wash into rivers and harm aquatic life.',
    'Test for carbon dioxide: it turns limewater milky. Test for oxygen: it relights a glowing splint.'
  ], [
    ['What percentage of air is oxygen?', 'About 21%.'],
    ['Which gases cause acid rain?', 'Sulfur dioxide and nitrogen oxides.'],
    ['What does a catalytic converter do?', 'Converts carbon monoxide and nitrogen oxides into carbon dioxide and nitrogen.'],
    ['How do you test for water?', 'It turns white anhydrous copper(II) sulfate blue.']
  ], [
    ['100 cm³ of air is passed over hot copper. About how much gas remains?', ['21 cm³', '50 cm³', '79 cm³', '100 cm³'], 2, 'About 21 cm³ of oxygen is removed.'],
    ['Which gas is formed by incomplete combustion?', ['Carbon dioxide', 'Carbon monoxide', 'Sulfur dioxide', 'Nitrogen'], 1, 'Too little oxygen gives CO.'],
    ['Which is a greenhouse gas?', ['Argon', 'Nitrogen', 'Methane', 'Oxygen'], 2, 'Methane traps infrared radiation.']
  ]);

  N([cie('Organic Chemistry'), oxa('Organic Chemistry')], [
    'Crude oil is a mixture of hydrocarbons separated by fractional distillation into fractions with different boiling points (refinery gas, petrol, kerosene, diesel, fuel oil, bitumen).',
    'A homologous series has the same general formula and functional group, similar chemical properties and a trend in physical properties.',
    'Alkanes (CₙH₂ₙ₊₂) are saturated and fairly unreactive; they burn and react with chlorine in UV light (substitution).',
    'Alkenes (CₙH₂ₙ) have a C=C double bond; they decolourise bromine water (addition). Cracking long alkanes gives shorter alkanes and alkenes.',
    'Structural isomers have the same molecular formula but different structures.',
    'Alcohols (–OH) burn and are oxidised to carboxylic acids. Ethanol is made by fermentation of sugar (yeast, about 30 °C) or by hydration of ethene with steam (300 °C, 60 atm, phosphoric acid catalyst).',
    'Carboxylic acids (–COOH) are weak acids; with alcohols they form esters (sweet smelling) using a concentrated sulfuric acid catalyst.',
    'Addition polymers (poly(ethene)) form from alkenes; condensation polymers (nylon, polyesters) lose water. Non-biodegradable plastics cause pollution.'
  ], [
    ['What is the general formula of alkanes?', 'CₙH₂ₙ₊₂'],
    ['How do you test for an alkene?', 'It turns orange bromine water colourless.'],
    ['What is cracking?', 'Breaking long-chain hydrocarbons into shorter, more useful ones, including alkenes, using heat and a catalyst.'],
    ['What forms when ethanol reacts with ethanoic acid?', 'The ester ethyl ethanoate (and water).']
  ], [
    ['Which compound is an alkene?', ['C₂H₆', 'C₃H₆', 'C₄H₁₀', 'CH₄'], 1, 'C₃H₆ fits CₙH₂ₙ.'],
    ['Which fraction from crude oil has the highest boiling point?', ['Refinery gas', 'Petrol', 'Diesel', 'Bitumen'], 3, 'Bitumen has the longest chains.'],
    ['Fermentation of glucose produces', ['ethene and water', 'ethanol and carbon dioxide', 'ethanoic acid', 'methane'], 1, 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.']
  ]);

  N(edO('Crude Oil'), [
    'Crude oil is a finite mixture of hydrocarbons (compounds of hydrogen and carbon only) formed from ancient marine organisms.',
    'Fractional distillation: the oil is heated and vapour rises up a column that is hotter at the bottom; fractions condense at different heights.',
    'Fractions from the top: refinery gases, gasoline, kerosene, diesel, fuel oil, bitumen.',
    'Longer chains have higher boiling points, are more viscous, darker and harder to ignite.',
    'Complete combustion gives CO₂ and water; incomplete combustion gives toxic carbon monoxide and soot.',
    'Cracking (catalytic, about 600–700 °C with silica or alumina) breaks long alkanes into shorter alkanes and alkenes, matching supply to demand.',
    'Sulfur impurities burn to SO₂, and high engine temperatures make NOx; both cause acid rain.'
  ], [
    ['What is a hydrocarbon?', 'A compound containing only hydrogen and carbon atoms.'],
    ['Why is cracking necessary?', 'There is more demand for short-chain fractions like petrol than crude oil supplies, and it gives alkenes for plastics.'],
    ['What is bitumen used for?', 'Road surfaces and roofing.'],
    ['Why is carbon monoxide dangerous?', 'It binds to haemoglobin and stops blood carrying oxygen.']
  ], [
    ['Which property increases with chain length?', ['Flammability', 'Viscosity', 'Volatility', 'Ease of ignition'], 1, 'Longer chains are thicker and flow less easily.'],
    ['Cracking C₁₀H₂₂ to give C₈H₁₈ also gives', ['C₂H₄', 'C₂H₆', 'CH₄', 'C₃H₈'], 0, 'C₁₀H₂₂ → C₈H₁₈ + C₂H₄ balances.'],
    ['Where in the column do the gases with the lowest boiling points collect?', ['Bottom', 'Middle', 'Top', 'They do not condense'], 2, 'The column is coolest at the top.']
  ]);

  N(edO('Alkanes'), [
    'Alkanes are saturated hydrocarbons with only single C–C bonds; general formula CₙH₂ₙ₊₂ (methane, ethane, propane, butane).',
    'They are fairly unreactive but burn well, making them good fuels.',
    'With bromine or chlorine in UV light they undergo substitution: CH₄ + Br₂ → CH₃Br + HBr.',
    'Isomers: butane and methylpropane both have the formula C₄H₁₀ but different structures.',
    'Names show chain length: meth- (1), eth- (2), prop- (3), but- (4), pent- (5).',
    'Boiling point increases with chain length; branched isomers have lower boiling points than straight ones.'
  ], [
    ['What does “saturated” mean?', 'Only single bonds between carbon atoms.'],
    ['What condition is needed for alkanes to react with bromine?', 'Ultraviolet light.'],
    ['Draw or describe the isomer of butane.', 'Methylpropane: a 3-carbon chain with a CH₃ on the middle carbon.'],
    ['What is the formula of pentane?', 'C₅H₁₂'],
  ], [
    ['Which is an alkane?', ['C₂H₄', 'C₃H₈', 'C₆H₆', 'C₂H₅OH'], 1, 'C₃H₈ fits CₙH₂ₙ₊₂.'],
    ['Methane + chlorine in UV light is a', ['addition reaction', 'substitution reaction', 'neutralisation', 'condensation'], 1, 'A hydrogen atom is replaced by chlorine.'],
    ['How many isomers does C₄H₁₀ have?', ['1', '2', '3', '4'], 1, 'Butane and methylpropane.']
  ]);

  N(edO('Alkenes'), [
    'Alkenes are unsaturated hydrocarbons with a C=C double bond; general formula CₙH₂ₙ (ethene, propene, butene).',
    'They are more reactive than alkanes because of the double bond.',
    'Bromine water test: orange bromine water turns colourless with alkenes (addition across the double bond).',
    'Addition reactions: with hydrogen (nickel catalyst) to give alkanes; with steam to give alcohols; with bromine to give dibromoalkanes.',
    'Alkenes are made by cracking and are used to make polymers such as poly(ethene).',
    'But-1-ene and but-2-ene are isomers with the double bond in different positions.'
  ], [
    ['What is the general formula of alkenes?', 'CₙH₂ₙ'],
    ['What is seen when ethene is bubbled into bromine water?', 'The orange colour disappears (decolourises).'],
    ['Name the product of ethene and bromine.', '1,2-dibromoethane.'],
    ['Why are alkenes useful to industry?', 'They are reactive starting materials for polymers and alcohols.']
  ], [
    ['Which test distinguishes hexane from hexene?', ['Limewater', 'Bromine water', 'Litmus paper', 'Flame test'], 1, 'Only hexene decolourises bromine water.'],
    ['Ethene + steam gives', ['ethane', 'ethanol', 'ethanoic acid', 'ethyl ethanoate'], 1, 'Hydration adds H₂O across the double bond.'],
    ['Which is an alkene?', ['C₄H₈', 'C₄H₁₀', 'C₃H₈', 'CH₄'], 0, 'C₄H₈ fits CₙH₂ₙ.']
  ]);

  N(edO('Alcohols'), [
    'Alcohols contain the –OH functional group; general formula CₙH₂ₙ₊₁OH (methanol, ethanol, propanol, butanol).',
    'Ethanol is made by fermentation: glucose → ethanol + carbon dioxide, using yeast at about 30 °C without oxygen. This gives dilute ethanol from renewable sugar.',
    'Ethanol is also made by hydrating ethene with steam (300 °C, 60–70 atm, phosphoric acid catalyst). It is fast and pure but uses non-renewable crude oil.',
    'Alcohols burn cleanly to give CO₂ and water.',
    'Oxidation (by acidified potassium dichromate, which turns orange to green, or by microbes in air) converts ethanol to ethanoic acid.',
    'Ethanol is used as a fuel, solvent and in drinks.'
  ], [
    ['What is the functional group of an alcohol?', '–OH (hydroxyl).'],
    ['Why is fermentation carried out without oxygen?', 'Oxygen would let microbes oxidise ethanol to ethanoic acid.'],
    ['What colour change shows ethanol being oxidised by acidified dichromate?', 'Orange to green.'],
    ['Give one advantage of fermentation over hydration.', 'It uses renewable sugar crops.']
  ], [
    ['The formula of propanol is', ['C₃H₈', 'C₃H₇OH', 'C₂H₅OH', 'C₃H₆'], 1, 'Propanol is C₃H₇OH.'],
    ['Oxidation of ethanol gives', ['ethene', 'ethanoic acid', 'methanol', 'ethane'], 1, 'Ethanol is oxidised to a carboxylic acid.'],
    ['Which is a condition for fermentation?', ['300 °C', 'Phosphoric acid catalyst', 'Yeast at about 30 °C', 'High pressure'], 2, 'Yeast enzymes work best at warm temperatures.']
  ]);

  N(edO('Carboxylic Acids'), [
    'Carboxylic acids contain the –COOH group: methanoic, ethanoic, propanoic, butanoic acid.',
    'They are weak acids: they partly ionise in water, so solutions have pH about 3–4.',
    'They react with metals (salt + hydrogen), bases (salt + water) and carbonates (salt + water + CO₂). Salts of ethanoic acid are ethanoates.',
    'Ethanoic acid forms when ethanol is oxidised; vinegar is a dilute solution of ethanoic acid.',
    'With alcohols and a concentrated sulfuric acid catalyst they form esters.'
  ], [
    ['What is the functional group of a carboxylic acid?', '–COOH (carboxyl).'],
    ['Why is ethanoic acid a weak acid?', 'It only partly ionises in water.'],
    ['What is vinegar?', 'A dilute solution of ethanoic acid.'],
    ['Name the salt formed from ethanoic acid and sodium hydroxide.', 'Sodium ethanoate.']
  ], [
    ['Ethanoic acid + sodium carbonate gives', ['sodium ethanoate, water and CO₂', 'sodium ethanoate and hydrogen', 'ethanol and CO₂', 'no reaction'], 0, 'Acids and carbonates give a salt, water and carbon dioxide.'],
    ['Compared with HCl of the same concentration, ethanoic acid has', ['a lower pH', 'a higher pH', 'the same pH', 'pH above 7'], 1, 'It releases fewer H⁺ ions.'],
    ['The formula of propanoic acid is', ['C₂H₅COOH', 'CH₃COOH', 'C₃H₇OH', 'C₃H₆'], 0, 'Three carbons in total including the COOH carbon.']
  ]);

  N(edO('Esters'), [
    'Esters form from an alcohol and a carboxylic acid with a concentrated sulfuric acid catalyst; water is also made.',
    'Ethanol + ethanoic acid ⇌ ethyl ethanoate + water.',
    'Esters contain the –COO– group. Names start with the alcohol part (ethyl) and end with the acid part (ethanoate).',
    'Esters are volatile with sweet, fruity smells; used in perfumes and food flavourings.',
    'To prepare: warm the mixture, then add to sodium carbonate solution to neutralise the acid; the ester forms an oily layer that can be smelled.'
  ], [
    ['Which two substances react to make an ester?', 'An alcohol and a carboxylic acid.'],
    ['What catalyst is used to make esters?', 'Concentrated sulfuric acid.'],
    ['Name the ester from methanol and ethanoic acid.', 'Methyl ethanoate.'],
    ['Give two uses of esters.', 'Perfumes and food flavourings.']
  ], [
    ['Ethanol + propanoic acid forms', ['propyl ethanoate', 'ethyl propanoate', 'ethyl ethanoate', 'propyl propanoate'], 1, 'Alcohol part first (ethyl), then acid part (propanoate).'],
    ['The other product of esterification is', ['hydrogen', 'carbon dioxide', 'water', 'oxygen'], 2, 'An –OH and an H combine to form water.'],
    ['Esters are known for their', ['sharp vinegar smell', 'fruity smell', 'blue colour', 'high boiling points'], 1, 'Esters smell sweet and fruity.']
  ]);

  N(edO('Synthetic Polymers'), [
    'Addition polymers form when many alkene monomers join; the double bond opens: n CH₂=CH₂ → –(CH₂–CH₂)ₙ–.',
    'Examples: poly(ethene) for bags, poly(propene) for crates, poly(chloroethene) (PVC) for pipes, PTFE for non-stick pans.',
    'To draw a repeat unit, change C=C to C–C and add bonds sticking out of brackets.',
    'Condensation polymers form when two different monomers join and a small molecule (often water) is lost, e.g. polyesters from a diol and a dicarboxylic acid.',
    'Most addition polymers are not biodegradable, so they persist in landfill and oceans. Burning them can release toxic gases.',
    'Recycling and biodegradable polymers reduce environmental damage.'
  ], [
    ['What is a monomer?', 'A small molecule that joins with many others to form a polymer.'],
    ['Name the polymer made from chloroethene.', 'Poly(chloroethene), PVC.'],
    ['How does condensation polymerisation differ from addition?', 'A small molecule such as water is lost each time a link forms.'],
    ['Why are polymers a problem in landfill?', 'Most are not biodegradable and last for hundreds of years.']
  ], [
    ['Which monomer forms poly(propene)?', ['CH₂=CH₂', 'CH₂=CHCH₃', 'CH₃CH₂CH₃', 'CHCl=CH₂'], 1, 'Propene is CH₂=CHCH₃.'],
    ['A polyester is made from a diol and a', ['dicarboxylic acid', 'diene', 'dialkane', 'halogen'], 0, 'Ester links form between –OH and –COOH groups.'],
    ['Addition polymerisation needs monomers with', ['an –OH group', 'a C=C double bond', 'a –COOH group', 'a benzene ring'], 1, 'The double bond opens to join monomers.']
  ]);

  N([cie('Experimental Techniques and Chemical Analysis'), oxa('Chemical Analysis'), edI('Chemical Tests')], [
    'Measure time with a stopwatch, temperature with a thermometer, mass with a balance and volume with a burette, pipette, measuring cylinder or gas syringe.',
    'Separation: filtration, crystallisation, simple and fractional distillation, chromatography (Rf = spot distance ÷ solvent distance).',
    'Gas tests: hydrogen gives a squeaky pop with a lit splint; oxygen relights a glowing splint; CO₂ turns limewater milky; chlorine bleaches damp litmus; ammonia turns damp red litmus blue.',
    'Flame tests: lithium red (crimson), sodium yellow, potassium lilac, calcium orange-red, copper blue-green.',
    'Hydroxide precipitates with NaOH: Cu²⁺ blue, Fe²⁺ green, Fe³⁺ orange-brown; Al³⁺, Ca²⁺ and Zn²⁺ white (Al³⁺ and Zn²⁺ dissolve in excess).',
    'Anions: carbonate fizzes with acid giving CO₂; sulfate gives a white precipitate with acidified barium chloride; halides with acidified silver nitrate give chloride white, bromide cream, iodide yellow.',
    'Ammonium ions give ammonia gas when warmed with NaOH.',
    'A formulation is a mixture designed for a purpose (medicines, paints). A pure substance has one spot in chromatography and a sharp melting point.'
  ], [
    ['What is the test for hydrogen?', 'A lit splint gives a squeaky pop.'],
    ['What colour is the potassium flame?', 'Lilac.'],
    ['How do you test for sulfate ions?', 'Add dilute HCl then barium chloride solution: a white precipitate forms.'],
    ['What precipitate do iron(III) ions give with sodium hydroxide?', 'Orange-brown.']
  ], [
    ['A solution gives a yellow precipitate with acidified silver nitrate. It contains', ['chloride', 'bromide', 'iodide', 'sulfate'], 2, 'Silver iodide is yellow.'],
    ['Which gas turns damp red litmus blue?', ['Chlorine', 'Ammonia', 'Carbon dioxide', 'Hydrogen'], 1, 'Ammonia is alkaline.'],
    ['A blue precipitate forms with NaOH. The ion is', ['Fe²⁺', 'Fe³⁺', 'Cu²⁺', 'Ca²⁺'], 2, 'Copper(II) hydroxide is blue.']
  ]);
})(window.StudyApp.notes.N);
