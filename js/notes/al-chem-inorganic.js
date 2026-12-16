/* AS and A Level Chemistry: inorganic chemistry */
(function (N) {
  const cas = (t) => `cie/as/chemistry/-/${t}`;
  const ca2 = (t) => `cie/a2/chemistry/-/${t}`;
  const oasI = (t) => `oxaqa/as/chemistry/Inorganic Chemistry/${t}`;
  const oa2I = (t) => `oxaqa/a2/chemistry/Inorganic Chemistry/${t}`;
  const eas = (t) => `edexcel/as/chemistry/-/${t}`;
  const ea2 = (t) => `edexcel/a2/chemistry/-/${t}`;

  N(cas('The Periodic Table'), [
    'Across period 3 atomic radius decreases (more protons, same shielding); ionisation energy generally increases.',
    'Melting points: rise from Na to Al (stronger metallic bonding), peak at Si (giant covalent), drop for P₄, S₈, Cl₂, Ar (simple molecular).',
    'Period 3 oxides: Na₂O and MgO basic, Al₂O₃ amphoteric, SiO₂ acidic (reacts with hot NaOH), P₄O₁₀ and SO₃ acidic.',
    'Chlorides: NaCl and MgCl₂ ionic (dissolve, pH 7 and about 6.5); AlCl₃, SiCl₄ and PCl₅ hydrolyse to give acidic solutions.',
    'Group 2: reactivity increases down the group; hydroxides become more soluble, sulfates less soluble; carbonates and nitrates need higher temperatures to decompose.',
    'Group 17: volatility decreases down; oxidising power decreases; HX thermal stability decreases. Halide ions with AgNO₃ give white, cream, yellow precipitates.',
    'Chlorine with cold dilute NaOH gives NaCl + NaClO; with hot concentrated NaOH gives NaCl + NaClO₃ (disproportionation).'
  ], [
    ['Why does silicon have the highest melting point in period 3?', 'It has a giant covalent structure with many strong bonds.'],
    ['Which period 3 oxide is amphoteric?', 'Aluminium oxide.'],
    ['Why does thermal stability of group 2 carbonates increase down the group?', 'Larger cations with the same charge have lower charge density, so they polarise the carbonate ion less.'],
    ['Products of Cl₂ and cold dilute NaOH?', 'NaCl, NaClO and water.']
  ], [
    ['SiCl₄ added to water gives a solution with pH about', ['2', '7', '10', '13'], 0, 'Hydrolysis forms HCl.'],
    ['Which group 2 hydroxide is least soluble?', ['Mg(OH)₂', 'Ca(OH)₂', 'Sr(OH)₂', 'Ba(OH)₂'], 0, 'Solubility increases down the group.'],
    ['Silver bromide is', ['white', 'cream', 'yellow', 'black'], 1, 'AgCl white, AgBr cream, AgI yellow.']
  ]);

  N(oasI('Periodicity'), [
    'The periodic table is arranged by atomic number into s, p, d and f blocks.',
    'Across period 3: atomic radius decreases as nuclear charge increases with similar shielding.',
    'First ionisation energy rises across the period, with dips at Al and S.',
    'Melting points: Na, Mg, Al metallic (rising with charge and delocalised electrons), Si giant covalent (highest), P₄, S₈, Cl₂ and Ar simple molecular (low; S₈ highest of these).',
    'Electronegativity increases across a period and decreases down a group.',
    'Trends are explained using nuclear charge, distance and shielding.'
  ], [
    ['Why does atomic radius fall across period 3?', 'Nuclear charge increases while shielding stays similar, pulling electrons closer.'],
    ['Which block is chlorine in?', 'p-block.'],
    ['Why is S₈’s melting point higher than P₄’s?', 'S₈ molecules are larger, so London forces are stronger.'],
    ['How does electronegativity change across a period?', 'It increases.']
  ], [
    ['Highest melting point in period 3:', ['Na', 'Al', 'Si', 'S'], 2, 'Giant covalent.'],
    ['Smallest atomic radius in period 3 (excluding Ar):', ['Na', 'Si', 'Cl', 'P'], 2, 'Greatest nuclear charge.'],
    ['Which element is in the s-block?', ['Al', 'Mg', 'Si', 'Cl'], 1, 'Outer electrons in 3s.']
  ]);

  N(oasI('Group 2'), [
    'Atomic radius increases down the group; first ionisation energy decreases; reactivity increases.',
    'Melting points generally decrease down the group as metallic bonding weakens.',
    'Reaction with water: Mg reacts slowly with water but fast with steam (MgO + H₂); Ca, Sr, Ba react with cold water forming hydroxides and H₂.',
    'Hydroxide solubility increases down; Mg(OH)₂ is used as an antacid; Ca(OH)₂ neutralises acidic soil.',
    'Sulfate solubility decreases down; acidified BaCl₂ tests for sulfate ions (white BaSO₄). BaSO₄ is used in barium meals.',
    'Magnesium extracts titanium from TiCl₄; CaO and CaCO₃ remove SO₂ from flue gases.'
  ], [
    ['Product of Mg with steam?', 'Magnesium oxide and hydrogen.'],
    ['Why is BaSO₄ safe in a barium meal even though Ba²⁺ is toxic?', 'BaSO₄ is insoluble, so it is not absorbed.'],
    ['Test for sulfate ions?', 'Add acidified BaCl₂: white precipitate of BaSO₄.'],
    ['Use of CaO in power stations?', 'Removing SO₂ from flue gases (flue gas desulfurisation).']
  ], [
    ['Most reactive with water:', ['Mg', 'Ca', 'Sr', 'Ba'], 3, 'Reactivity increases down.'],
    ['Why is HCl added before BaCl₂ in the sulfate test?', ['To make BaSO₄ dissolve', 'To remove carbonate ions', 'To make the solution neutral', 'To oxidise the sulfate'], 1, 'Carbonates would also give a white precipitate.'],
    ['Ca + 2H₂O →', ['CaO + H₂', 'Ca(OH)₂ + H₂', 'CaH₂ + O₂', 'Ca(OH)₂ + O₂'], 1, 'Hydroxide and hydrogen.']
  ]);

  N(oasI('Group 7'), [
    'Halogens exist as diatomic molecules. Boiling point increases down the group (stronger London forces).',
    'Electronegativity and oxidising strength decrease down: Cl₂ oxidises Br⁻ and I⁻; Br₂ oxidises I⁻.',
    'Halide ions as reducing agents get stronger down: with concentrated H₂SO₄, NaCl gives HCl; NaBr gives Br₂ and SO₂; NaI gives I₂, S and H₂S.',
    'Test for halides: add nitric acid then AgNO₃: AgCl white, AgBr cream, AgI yellow. AgCl dissolves in dilute NH₃, AgBr in concentrated, AgI not at all.',
    'Chlorine in water forms HCl and HClO (kills bacteria). With cold NaOH it forms bleach (NaClO).',
    'Benefits of water chlorination outweigh risks of toxic chlorine and chlorinated organic compounds.'
  ], [
    ['Why do halide reducing powers increase down the group?', 'Larger ions lose electrons more easily because the outer electrons are further from the nucleus and more shielded.'],
    ['Why add nitric acid before silver nitrate?', 'To remove carbonate or hydroxide ions that would form other precipitates.'],
    ['Products of Cl₂ + H₂O?', 'HCl and HClO.'],
    ['How can you tell AgCl from AgBr?', 'AgCl dissolves in dilute ammonia; AgBr needs concentrated ammonia.']
  ], [
    ['Which halide forms H₂S with concentrated H₂SO₄?', ['NaF', 'NaCl', 'NaBr', 'NaI'], 3, 'Iodide is the strongest reducing agent.'],
    ['Which reaction occurs?', ['Br₂ + 2Cl⁻', 'I₂ + 2Br⁻', 'Cl₂ + 2I⁻', 'I₂ + 2Cl⁻'], 2, 'Chlorine is more oxidising than iodine.'],
    ['AgI is', ['soluble in dilute NH₃', 'soluble in conc. NH₃', 'insoluble in NH₃', 'white'], 2, 'Yellow and insoluble in ammonia.']
  ]);

  N(eas('Group Chemistry'), [
    'Group 2 trends: atomic radius increases, ionisation energy decreases, reactivity with water and oxygen increases down the group.',
    'Group 2 hydroxides become more soluble and more alkaline down; sulfates less soluble.',
    'Thermal stability of group 2 carbonates and nitrates increases down the group because larger cations polarise anions less.',
    'Flame tests: Li red, Na yellow, K lilac, Ca brick red, Sr crimson, Ba apple green.',
    'Group 7: oxidising power decreases down; displacement reactions show the order.',
    'Halide reactions with concentrated sulfuric acid show increasing reducing power from Cl⁻ to I⁻.',
    'Disproportionation of chlorine with water and with cold or hot alkali.'
  ], [
    ['Flame colour of barium?', 'Pale (apple) green.'],
    ['Why does decomposition temperature of group 2 nitrates increase down the group?', 'Larger cations have lower charge density and distort the nitrate ion less.'],
    ['Products of heating Mg(NO₃)₂?', 'MgO, NO₂ and O₂.'],
    ['Which of chlorine, bromine and iodine is the strongest oxidising agent?', 'Chlorine.']
  ], [
    ['Decomposes at the lowest temperature:', ['MgCO₃', 'CaCO₃', 'SrCO₃', 'BaCO₃'], 0, 'Smallest cation, most polarising.'],
    ['Flame test colour for calcium:', ['lilac', 'brick red', 'yellow', 'green'], 1, 'Calcium gives orange-red.'],
    ['Hot concentrated NaOH with Cl₂ gives', ['NaClO', 'NaClO₃', 'NaClO₄', 'HCl'], 1, 'Chlorate(V) forms when hot.']
  ]);

  N(cas('Nitrogen and Sulfur'), [
    'N₂ is unreactive because of its strong triple bond and non-polar nature.',
    'Ammonia is a Brønsted–Lowry base; it forms NH₄⁺ (tetrahedral). Ammonium salts release NH₃ when warmed with alkali.',
    'Nitrogen oxides form in engines from N₂ and O₂ at high temperature; catalytic converters remove them.',
    'NO₂ catalyses the oxidation of SO₂ in the atmosphere, contributing to acid rain.',
    'Nitrates and fertilisers can leach into water, causing eutrophication.',
    'Sulfur dioxide forms from burning sulfur-containing fuels; SO₂ dissolves to form acid rain.'
  ], [
    ['Why is N₂ unreactive?', 'The N≡N triple bond is very strong and the molecule is non-polar.'],
    ['Test for ammonium ions?', 'Warm with NaOH; NH₃ turns damp red litmus blue.'],
    ['Role of NO₂ in acid rain?', 'It catalyses the oxidation of SO₂ to SO₃.'],
    ['What is eutrophication?', 'Excess nutrients cause algal blooms that use up oxygen in water.']
  ], [
    ['Shape of NH₄⁺:', ['pyramidal', 'tetrahedral', 'trigonal planar', 'bent'], 1, 'Four bonding pairs.'],
    ['Catalytic converters change NO into', ['NO₂', 'N₂', 'HNO₃', 'NH₃'], 1, '2NO + 2CO → N₂ + 2CO₂.'],
    ['SO₂ in the atmosphere is mainly from', ['volcanoes only', 'burning fossil fuels containing sulfur', 'fertilisers', 'catalytic converters'], 1, 'Sulfur impurities burn.']
  ]);

  N([ca2('Chemistry of Transition Elements'), oa2I('Transition Metals'), ea2('Transition Metals')], [
    'A transition element forms at least one stable ion with a partially filled d subshell (so Sc and Zn are excluded).',
    'Properties: variable oxidation states, coloured compounds, complex ions and catalytic activity.',
    'Ligands donate lone pairs to form dative bonds: monodentate (H₂O, NH₃, Cl⁻), bidentate (en, C₂O₄²⁻), multidentate (EDTA⁴⁻).',
    'Shapes: octahedral (six ligands), tetrahedral (four large ligands like Cl⁻), square planar (cisplatin), linear ([Ag(NH₃)₂]⁺).',
    'Colour arises from d-orbital splitting: electrons absorb visible light to move to higher d orbitals; the complementary colour is seen.',
    'Ligand substitution and the chelate effect (entropy increases when multidentate ligands replace monodentate ones).',
    'Redox titrations with KMnO₄ (self-indicating, purple to colourless) and dichromate.',
    'Catalysis: heterogeneous (Fe in Haber, V₂O₅ in Contact) and homogeneous (Fe²⁺ in I⁻/S₂O₈²⁻ reaction).'
  ], [
    ['Why is zinc not a transition element?', 'Zn²⁺ has a full 3d¹⁰ subshell.'],
    ['What causes colour in transition metal complexes?', 'Splitting of d orbitals; absorption of certain visible wavelengths.'],
    ['What is the chelate effect?', 'Multidentate ligands form more stable complexes, largely because entropy increases.'],
    ['Shape of [CuCl₄]²⁻?', 'Tetrahedral.']
  ], [
    ['Oxidation state of Cr in Cr₂O₇²⁻:', ['+3', '+6', '+7', '+2'], 1, '2x − 14 = −2.'],
    ['Co-ordination number of [Fe(H₂O)₆]³⁺:', ['3', '4', '6', '9'], 2, 'Six ligands.'],
    ['Moles of Fe²⁺ oxidised by 0.001 mol MnO₄⁻:', ['0.001', '0.002', '0.005', '0.0002'], 2, 'MnO₄⁻ : Fe²⁺ = 1 : 5.']
  ]);

  N(oa2I('Reactions of Ions in Aqueous Solution'), [
    'Metal aqua ions: [M(H₂O)₆]²⁺ and [M(H₂O)₆]³⁺. 3+ ions are more acidic due to higher charge density, polarising water ligands.',
    'With NaOH or NH₃ (small amounts) hydroxide precipitates form: Cu(OH)₂ blue, Fe(OH)₂ green, Fe(OH)₃ brown, Al(OH)₃ white.',
    'Al(OH)₃ is amphoteric: dissolves in excess NaOH to form [Al(OH)₄]⁻.',
    'Excess ammonia: Cu²⁺ forms deep blue [Cu(NH₃)₄(H₂O)₂]²⁺.',
    'With carbonate ions: 2+ ions form MCO₃ precipitates; 3+ ions form M(OH)₃ and CO₂ gas because they are more acidic.',
    'Ligand substitution with Cl⁻ changes coordination number from 6 to 4 (e.g. yellow-green [CuCl₄]²⁻).'
  ], [
    ['Why is [Fe(H₂O)₆]³⁺ more acidic than [Fe(H₂O)₆]²⁺?', 'Fe³⁺ has a higher charge density, polarising O–H bonds more and releasing H⁺.'],
    ['What forms when excess NaOH is added to Al(OH)₃?', '[Al(OH)₄]⁻, a colourless solution.'],
    ['Colour of [Cu(NH₃)₄(H₂O)₂]²⁺?', 'Deep blue.'],
    ['What do 3+ aqua ions give with sodium carbonate?', 'A hydroxide precipitate and CO₂ bubbles.']
  ], [
    ['Fe³⁺(aq) + NaOH gives', ['green precipitate', 'brown precipitate', 'blue precipitate', 'white precipitate'], 1, 'Fe(OH)₃ is orange-brown.'],
    ['Which hydroxide dissolves in excess NaOH?', ['Cu(OH)₂', 'Fe(OH)₂', 'Al(OH)₃', 'Fe(OH)₃'], 2, 'Amphoteric.'],
    ['Adding conc. HCl to [Cu(H₂O)₆]²⁺ forms', ['[CuCl₄]²⁻', '[Cu(NH₃)₄]²⁺', 'Cu(OH)₂', 'CuCO₃'], 0, 'Ligand substitution by chloride.']
  ]);

  N(oa2I('Properties of Period 3 Elements'), [
    'Reactions with oxygen: Na (yellow flame, Na₂O), Mg (white flame, MgO), Al, Si, P (P₄O₁₀) and S (blue flame, SO₂).',
    'Reactions with water: Na reacts vigorously (NaOH, H₂); Mg reacts slowly with cold water, rapidly with steam.',
    'Oxide melting points: high for giant ionic (Na₂O, MgO, Al₂O₃) and giant covalent (SiO₂); low for molecular P₄O₁₀ and SO₂.',
    'Oxides with water: Na₂O gives pH about 14; MgO pH about 9; Al₂O₃ and SiO₂ insoluble; P₄O₁₀ gives H₃PO₄ (pH about 0); SO₂ gives H₂SO₃; SO₃ gives H₂SO₄.',
    'Al₂O₃ is amphoteric: reacts with both acids and bases. SiO₂ reacts with hot concentrated NaOH.',
    'Basic oxides react with acids; acidic oxides react with bases.'
  ], [
    ['Product of sulfur burning in oxygen?', 'SO₂ (with a blue flame).'],
    ['Why is MgO’s melting point higher than Na₂O’s?', 'Mg²⁺ has higher charge, giving stronger ionic attraction.'],
    ['Write the equation for P₄O₁₀ with water.', 'P₄O₁₀ + 6H₂O → 4H₃PO₄'],
    ['Why is SiO₂ classed as acidic though insoluble?', 'It reacts with bases such as hot concentrated NaOH.']
  ], [
    ['pH of Na₂O dissolved in water:', ['1', '7', '9', '14'], 3, 'Forms NaOH.'],
    ['Amphoteric oxide:', ['MgO', 'Al₂O₃', 'SO₃', 'P₄O₁₀'], 1, 'Reacts with acids and bases.'],
    ['Oxide with the lowest melting point:', ['MgO', 'SiO₂', 'SO₂', 'Al₂O₃'], 2, 'Simple molecular.']
  ]);
})(window.StudyApp.notes.N);
