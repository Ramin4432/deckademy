/* AS and A Level Chemistry: organic chemistry and analysis */
(function (N) {
  const cas = (t) => `cie/as/chemistry/-/${t}`;
  const ca2 = (t) => `cie/a2/chemistry/-/${t}`;
  const oasO = (t) => `oxaqa/as/chemistry/Organic Chemistry/${t}`;
  const oa2O = (t) => `oxaqa/a2/chemistry/Organic Chemistry/${t}`;
  const eas = (t) => `edexcel/as/chemistry/-/${t}`;
  const ea2 = (t) => `edexcel/a2/chemistry/-/${t}`;

  N(cas('Introduction to Organic Chemistry'), [
    'Formulae: molecular, empirical, structural, displayed (every bond drawn) and skeletal.',
    'IUPAC naming: find the longest chain, number to give the functional group the lowest number, name substituents alphabetically.',
    'Functional groups: alkene C=C, alcohol –OH, halogenoalkane C–X, aldehyde –CHO, ketone C=O, carboxylic acid –COOH, ester –COO–, amine –NH₂, nitrile –C≡N.',
    'Structural isomers: chain, position and functional group isomers.',
    'Stereoisomers: geometric (cis/trans, E/Z) from restricted rotation about C=C; optical isomers from a chiral centre.',
    'Bond fission: homolytic gives radicals; heterolytic gives ions. Electrophiles accept electron pairs; nucleophiles donate them.',
    'Reaction types: addition, substitution, elimination, hydrolysis, oxidation, reduction, condensation.'
  ], [
    ['What is a displayed formula?', 'A formula showing every atom and every bond.'],
    ['Difference between homolytic and heterolytic fission?', 'Homolytic: each atom gets one electron (radicals). Heterolytic: one atom gets both (ions).'],
    ['What causes E/Z isomerism?', 'Restricted rotation about a C=C with two different groups on each carbon.'],
    ['What is a nucleophile?', 'An electron pair donor.']
  ], [
    ['Name CH₃CH(CH₃)CH₂CH₃.', ['2-methylbutane', '3-methylbutane', 'pentane', '2-ethylpropane'], 0, 'Longest chain 4 carbons, methyl on C2.'],
    ['Which shows E/Z isomerism?', ['But-1-ene', 'But-2-ene', 'Propene', 'Ethene'], 1, 'Each C=C carbon has two different groups.'],
    ['Propanal and propanone are', ['chain isomers', 'functional group isomers', 'positional isomers', 'identical'], 1, 'Same formula, different functional groups.']
  ]);

  N([cas('Hydrocarbons'), eas('Introduction to Organic Chemistry')], [
    'Alkanes (CₙH₂ₙ₊₂) are saturated and burn completely to CO₂ and H₂O; incomplete combustion gives CO and soot.',
    'Free radical substitution with Cl₂ in UV light: initiation (Cl₂ → 2Cl•), propagation, termination. It gives a mixture of products.',
    'Cracking long alkanes gives shorter alkanes and alkenes. Pollutants: CO, NOx, unburnt hydrocarbons; catalytic converters reduce them.',
    'Alkenes (CₙH₂ₙ) undergo electrophilic addition with H₂ (Ni catalyst), HBr, Br₂ and steam (H₃PO₄ catalyst).',
    'Markovnikov: in HBr addition, H attaches to the carbon with more H atoms, via the more stable carbocation (tertiary > secondary > primary).',
    'Bromine water decolourises with alkenes. Cold dilute acidified KMnO₄ gives diols; hot concentrated KMnO₄ cleaves the double bond.',
    'Addition polymerisation of alkenes gives poly(alkenes); disposal options are landfill, incineration and recycling.'
  ], [
    ['Write the initiation step for chlorination of methane.', 'Cl₂ → 2Cl• (UV light).'],
    ['Why is the major product of HBr + propene 2-bromopropane?', 'It forms via the more stable secondary carbocation.'],
    ['Conditions for hydrogenation of alkenes?', 'Nickel catalyst, about 150 °C.'],
    ['What is a termination step?', 'Two radicals combine to form a stable molecule.']
  ], [
    ['Mechanism of Br₂ with ethene:', ['free radical substitution', 'electrophilic addition', 'nucleophilic substitution', 'elimination'], 1, 'Br₂ is polarised and acts as an electrophile.'],
    ['Which carbocation is most stable?', ['primary', 'secondary', 'tertiary', 'methyl'], 2, 'More alkyl groups donate electron density.'],
    ['Product of ethene + steam (H₃PO₄):', ['ethane', 'ethanol', 'ethanoic acid', 'ethanal'], 1, 'Hydration.']
  ]);

  N(oasO('Alkanes'), [
    'Alkanes are saturated hydrocarbons separated from crude oil by fractional distillation.',
    'Thermal cracking (high temperature and pressure) gives mostly alkenes; catalytic cracking (zeolite, slight pressure) gives branched alkanes and aromatics for motor fuels.',
    'Complete combustion gives CO₂ and H₂O; incomplete gives CO and carbon. Sulfur impurities give SO₂, removed by flue gas desulfurisation.',
    'Catalytic converters (Pt, Pd, Rh) convert CO, NOx and unburnt hydrocarbons into CO₂, N₂ and H₂O.',
    'Free radical substitution with chlorine in UV light; CFCs released radicals that deplete ozone.',
    'Chlorine radicals catalyse ozone breakdown: Cl• + O₃ → ClO• + O₂; ClO• + O₃ → 2O₂ + Cl•.'
  ], [
    ['Difference between thermal and catalytic cracking products?', 'Thermal mostly gives alkenes; catalytic gives branched alkanes and aromatics.'],
    ['Why were CFCs banned?', 'UV breaks them into chlorine radicals that catalyse ozone depletion.'],
    ['What metals are in catalytic converters?', 'Platinum, palladium and rhodium.'],
    ['Product of incomplete combustion that is toxic?', 'Carbon monoxide.']
  ], [
    ['Which is a propagation step?', ['Cl₂ → 2Cl•', 'Cl• + CH₄ → HCl + CH₃•', 'CH₃• + Cl• → CH₃Cl', '2CH₃• → C₂H₆'], 1, 'A radical reacts to form another radical.'],
    ['Zeolite catalysts are used in', ['thermal cracking', 'catalytic cracking', 'hydration', 'combustion'], 1, 'Lower temperature process.'],
    ['C₁₂H₂₆ → C₈H₁₈ + 2X. X is', ['CH₄', 'C₂H₄', 'C₂H₆', 'C₄H₈'], 1, 'Balancing C and H.']
  ]);

  N(oasO('Alkenes'), [
    'The C=C double bond is a region of high electron density (one σ and one π bond), so alkenes react with electrophiles.',
    'Electrophilic addition with HBr, Br₂ and H₂SO₄ goes via a carbocation; curly arrows show electron pair movement.',
    'Major products follow carbocation stability: tertiary > secondary > primary.',
    'Bromine water test: orange to colourless.',
    'Hydration of ethene with steam (phosphoric acid catalyst, 300 °C, 60–70 atm) makes ethanol.',
    'Addition polymers (poly(ethene), PVC) are unreactive; plasticisers make PVC flexible. Disposal raises environmental issues.'
  ], [
    ['Why do alkenes react with electrophiles?', 'The π bond is a region of high electron density.'],
    ['Draw the curly arrow first step for HBr + ethene.', 'Arrow from C=C to H; arrow from H–Br bond to Br, forming a carbocation and Br⁻.'],
    ['What is a plasticiser?', 'A small molecule that lets polymer chains slide, making the polymer flexible.'],
    ['Major product of HBr + 2-methylpropene?', '2-bromo-2-methylpropane.']
  ], [
    ['Concentrated H₂SO₄ then water converts ethene into', ['ethane', 'ethanol', 'ethanoic acid', 'ethyl hydrogensulfate only'], 1, 'Hydrolysis gives the alcohol.'],
    ['Repeat unit of poly(propene) has', ['a C=C bond', 'a CH₃ side group', 'an OH group', 'a Cl atom'], 1, 'From CH₂=CHCH₃.'],
    ['In electrophilic addition, the intermediate is a', ['radical', 'carbocation', 'carbanion', 'free electron'], 1, 'Positive carbon.']
  ]);

  N([cas('Halogen Compounds'), oasO('Halogenoalkanes')], [
    'C–X bonds are polar (Cδ+). Halogenoalkanes undergo nucleophilic substitution with OH⁻, CN⁻ and NH₃.',
    'Reactivity depends on bond enthalpy: C–I is weakest, so iodoalkanes react fastest.',
    'SN2 (primary): one step, nucleophile attacks as halide leaves. SN1 (tertiary): carbocation forms first (CIE).',
    'Aqueous NaOH (warm) gives alcohols; ethanolic KCN gives nitriles (adds a carbon); excess ethanolic NH₃ under pressure gives amines.',
    'Hot ethanolic NaOH or KOH causes elimination to alkenes (OH⁻ acts as a base).',
    'Compare hydrolysis rates with aqueous AgNO₃ in ethanol: iodides give yellow precipitate fastest.'
  ], [
    ['Why do iodoalkanes hydrolyse fastest?', 'The C–I bond is the weakest.'],
    ['Conditions for substitution versus elimination with OH⁻?', 'Aqueous and warm for substitution; ethanolic and hot for elimination.'],
    ['Product of bromoethane + KCN?', 'Propanenitrile.'],
    ['Why use excess ammonia?', 'To reduce further substitution giving secondary and tertiary amines.']
  ], [
    ['Fastest precipitate with AgNO₃(aq)/ethanol:', ['1-chlorobutane', '1-bromobutane', '1-iodobutane', '1-fluorobutane'], 2, 'Weakest C–X bond.'],
    ['Hot ethanolic KOH with 2-bromopropane gives', ['propan-2-ol', 'propene', 'propane', 'propanenitrile'], 1, 'Elimination.'],
    ['A tertiary halogenoalkane is hydrolysed mainly by', ['SN1', 'SN2', 'free radical', 'electrophilic addition'], 0, 'Stable tertiary carbocation.']
  ]);

  N(eas('Halogenoalkanes and Alcohols'), [
    'Halogenoalkanes: nucleophilic substitution with OH⁻ (aqueous), NH₃ (ethanolic, sealed tube) and CN⁻; elimination with ethanolic KOH.',
    'Rates of hydrolysis: primary < secondary < tertiary and C–Cl < C–Br < C–I.',
    'Alcohols: primary, secondary, tertiary based on carbons attached to the C–OH carbon.',
    'Oxidation with acidified K₂Cr₂O₇ (orange to green): primary → aldehyde (distil) → carboxylic acid (reflux); secondary → ketone; tertiary resist oxidation.',
    'Alcohols react with PCl₅ (steamy fumes of HCl, test for –OH), with HBr (from KBr + H₂SO₄) to give halogenoalkanes, and dehydrate with H₃PO₄ to alkenes.',
    'Combustion of alcohols releases energy; ethanol is a biofuel.'
  ], [
    ['How do you get an aldehyde rather than an acid from a primary alcohol?', 'Use limited oxidising agent and distil the aldehyde off immediately.'],
    ['Test for an –OH group with PCl₅?', 'Steamy fumes of HCl are produced.'],
    ['Why does a tertiary alcohol resist oxidation?', 'No hydrogen on the carbon bearing the OH group.'],
    ['How is a halogenoalkane made from an alcohol?', 'React with HBr from KBr and concentrated H₂SO₄ (or PCl₅ for chlorides).']
  ], [
    ['Butan-2-ol oxidised gives', ['butanal', 'butanone', 'butanoic acid', 'no reaction'], 1, 'Secondary alcohol → ketone.'],
    ['Colour change of acidified dichromate when oxidising:', ['green to orange', 'orange to green', 'purple to colourless', 'yellow to blue'], 1, 'Cr₂O₇²⁻ reduced to Cr³⁺.'],
    ['2-methylpropan-2-ol is', ['primary', 'secondary', 'tertiary', 'a diol'], 2, 'C–OH carbon bonded to three carbons.']
  ]);

  N([cas('Hydroxy Compounds'), oasO('Alcohols')], [
    'Ethanol is made by hydration of ethene (fast, pure, non-renewable) or by fermentation of sugars (renewable, slower, impure).',
    'Bioethanol is claimed to be carbon neutral, but farming and transport release CO₂.',
    'Classify alcohols as primary, secondary or tertiary. Oxidation by acidified dichromate depends on the class.',
    'Dehydration with concentrated H₃PO₄ or H₂SO₄ (or heated Al₂O₃) forms alkenes; can give a mix of isomers.',
    'Alcohols react with sodium to give alkoxides and hydrogen; with carboxylic acids (acid catalyst) to give esters.',
    'Tests: Tollens’ and Fehling’s distinguish aldehydes produced from primary alcohols; the tri-iodomethane test identifies CH₃CH(OH)– (CIE).'
  ], [
    ['Conditions for fermentation?', 'Yeast, 30–40 °C, anaerobic, aqueous glucose.'],
    ['Why is bioethanol not truly carbon neutral?', 'Energy for farming, processing and transport releases CO₂.'],
    ['Product of ethanol + sodium?', 'Sodium ethoxide and hydrogen.'],
    ['What does a positive iodoform test show?', 'A CH₃CH(OH)– or CH₃CO– group (yellow precipitate of CHI₃).']
  ], [
    ['Dehydration of butan-2-ol can give how many alkene products (including E/Z)?', ['1', '2', '3', '4'], 2, 'But-1-ene and E/Z but-2-ene.'],
    ['Which gives a positive iodoform test?', ['Methanol', 'Ethanol', 'Propan-1-ol', '2-methylpropan-2-ol'], 1, 'Ethanol has CH₃CH(OH)–.'],
    ['Primary alcohol heated under reflux with excess oxidant gives', ['aldehyde', 'ketone', 'carboxylic acid', 'alkene'], 2, 'Full oxidation.']
  ]);

  N([cas('Carbonyl Compounds'), oa2O('Aldehydes and Ketones')], [
    'Aldehydes (–CHO) are oxidised to carboxylic acids; ketones (C=O within the chain) are not easily oxidised.',
    'Tollens’ reagent gives a silver mirror with aldehydes; Fehling’s or Benedict’s gives a brick-red precipitate with aldehydes.',
    'Reduction with NaBH₄ gives alcohols: aldehydes → primary, ketones → secondary (nucleophilic addition by H⁻).',
    'Nucleophilic addition of HCN (KCN with acid) gives hydroxynitriles, adding a carbon; a racemic mixture forms because the planar C=O can be attacked from either side.',
    '2,4-DNPH (Brady’s reagent) gives an orange precipitate with any carbonyl; melting point of the derivative identifies the compound.',
    'Tri-iodomethane test: methyl ketones and ethanal give yellow CHI₃.'
  ], [
    ['How do you distinguish an aldehyde from a ketone?', 'Tollens’ gives a silver mirror (or Fehling’s brick red) only with aldehydes.'],
    ['Product of propanone with NaBH₄?', 'Propan-2-ol.'],
    ['Why does HCN addition give a racemic mixture?', 'The trigonal planar carbonyl is attacked equally from both sides.'],
    ['What does 2,4-DNPH test for?', 'Any carbonyl group (orange precipitate).']
  ], [
    ['Which gives a silver mirror?', ['Propanone', 'Propanal', 'Propan-2-ol', 'Propanoic acid'], 1, 'Aldehydes reduce Ag⁺.'],
    ['Mechanism of HCN + ethanal:', ['electrophilic addition', 'nucleophilic addition', 'nucleophilic substitution', 'elimination'], 1, 'CN⁻ attacks the δ+ carbon.'],
    ['Butanone + NaBH₄ gives', ['butan-1-ol', 'butan-2-ol', 'butanal', 'butanoic acid'], 1, 'Ketone → secondary alcohol.']
  ]);

  N(cas('Carboxylic Acids and Derivatives'), [
    'Carboxylic acids are made by oxidising primary alcohols or aldehydes, or by hydrolysing nitriles with acid.',
    'They are weak acids: react with metals (H₂), carbonates (CO₂) and bases to form salts.',
    'Reduction by LiAlH₄ gives primary alcohols.',
    'Esterification: acid + alcohol with concentrated H₂SO₄ catalyst, heated under reflux; reversible.',
    'Esters are hydrolysed by acid (reversible, giving acid + alcohol) or by alkali (complete, giving carboxylate salt + alcohol).',
    'Ester names: alcohol part first (ethyl) then acid part (ethanoate).'
  ], [
    ['How is a nitrile converted to a carboxylic acid?', 'Heat under reflux with dilute acid.'],
    ['Why is alkaline ester hydrolysis complete?', 'The carboxylate ion formed cannot react back with the alcohol.'],
    ['Name the ester from methanol and propanoic acid.', 'Methyl propanoate.'],
    ['Which reagent reduces carboxylic acids to alcohols?', 'LiAlH₄ in dry ether.']
  ], [
    ['Ethanoic acid + Na₂CO₃ produces', ['H₂', 'CO₂', 'O₂', 'no gas'], 1, 'Acid + carbonate.'],
    ['Ethyl ethanoate + NaOH(aq) gives', ['ethanoic acid + ethanol', 'sodium ethanoate + ethanol', 'ethene', 'sodium ethoxide'], 1, 'Saponification.'],
    ['The catalyst for esterification is', ['NaOH', 'conc. H₂SO₄', 'Ni', 'UV light'], 1, 'Acid catalyst.']
  ]);

  N([ca2('Carboxylic Acids and Acyl Chlorides'), oa2O('Carboxylic Acids and Derivatives')], [
    'Acidity: chloro-substituted acids are stronger (electron withdrawal stabilises the anion); acidity order: carboxylic acid > phenol > alcohol.',
    'Acyl chlorides (RCOCl) are very reactive: with water → acid + HCl; with alcohols → esters; with ammonia → amides; with amines → N-substituted amides.',
    'Mechanism: nucleophilic addition–elimination.',
    'Acid anhydrides react similarly but more slowly, giving a carboxylic acid by-product; used to make aspirin (safer and cheaper than acyl chlorides).',
    'Esters: hydrolysis in acid or base; uses as solvents, perfumes and flavourings. Fats and oils are triesters of glycerol.',
    'Biodiesel is made by reacting vegetable oils with methanol (transesterification); soaps from alkaline hydrolysis of fats.'
  ], [
    ['Why is chloroethanoic acid stronger than ethanoic acid?', 'Cl withdraws electrons, stabilising the carboxylate anion.'],
    ['Product of ethanoyl chloride + methylamine?', 'N-methylethanamide and HCl.'],
    ['Name the mechanism for acyl chloride reactions.', 'Nucleophilic addition–elimination.'],
    ['Why is ethanoic anhydride used industrially for aspirin?', 'Cheaper, less corrosive and reacts less violently than ethanoyl chloride.']
  ], [
    ['Ethanoyl chloride + water gives', ['ethanol + HCl', 'ethanoic acid + HCl', 'ethanal + HCl', 'ethene + HCl'], 1, 'Hydrolysis.'],
    ['Strongest acid:', ['CH₃COOH', 'ClCH₂COOH', 'Cl₂CHCOOH', 'Cl₃CCOOH'], 3, 'Most electron withdrawal.'],
    ['Acyl chloride + ammonia gives', ['an amine', 'a primary amide', 'a nitrile', 'an ester'], 1, 'RCONH₂.']
  ]);

  N(cas('Nitrogen Compounds'), [
    'Primary amines can be made from halogenoalkanes and excess ethanolic ammonia, or by reducing nitriles (H₂/Ni or LiAlH₄).',
    'Amines are bases because the lone pair on N accepts a proton.',
    'Nitriles form from halogenoalkanes with KCN (ethanol) or from aldehydes and ketones with HCN (hydroxynitriles).',
    'Nitriles hydrolyse to carboxylic acids with dilute acid under reflux.',
    'Amides form from acyl chlorides and ammonia or amines; amides are hydrolysed by acid or alkali.',
    'Adding –CN lengthens the carbon chain by one carbon, useful in synthesis.'
  ], [
    ['Why are amines basic?', 'The nitrogen lone pair accepts a proton.'],
    ['Reagent to reduce a nitrile to an amine?', 'H₂ with Ni catalyst or LiAlH₄.'],
    ['Why use excess ammonia to make primary amines?', 'To reduce further substitution.'],
    ['What does nitrile hydrolysis produce?', 'A carboxylic acid (and ammonium ions).']
  ], [
    ['CH₃CH₂Br + KCN gives', ['CH₃CH₂CN', 'CH₃CH₂NH₂', 'CH₃CH₂OH', 'CH₃CN'], 0, 'Propanenitrile.'],
    ['Reducing propanenitrile gives', ['propylamine', 'ethylamine', 'propanamide', 'propanol'], 0, 'CH₃CH₂CH₂NH₂.'],
    ['An amine accepting a proton acts as a', ['acid', 'base', 'oxidising agent', 'radical'], 1, 'Brønsted–Lowry base.']
  ]);

  N([ca2('Organic Nitrogen Compounds'), oa2O('Amines'), ea2('Organic Nitrogen Chemistry')], [
    'Base strength: aliphatic amines > ammonia > phenylamine. Alkyl groups push electron density onto N; in phenylamine the lone pair is delocalised into the ring.',
    'Phenylamine is made by reducing nitrobenzene with tin and concentrated HCl, then adding NaOH.',
    'Diazotisation: phenylamine with HNO₂ (NaNO₂ + HCl) below 10 °C gives a diazonium salt; coupling with phenol in alkali gives azo dyes.',
    'Amines are nucleophiles: react with halogenoalkanes (secondary, tertiary amines, quaternary ammonium salts) and acyl chlorides (amides).',
    'Amides are neutral, not basic, because the lone pair is delocalised over the C=O group.',
    'Amino acids exist as zwitterions; they are amphoteric. Peptide (amide) links form condensation polymers (proteins, polyamides). Electrophoresis separates amino acids by charge.'
  ], [
    ['Why is phenylamine a weaker base than ammonia?', 'Its nitrogen lone pair is delocalised into the benzene ring.'],
    ['Conditions for making a diazonium salt?', 'NaNO₂ and HCl below 10 °C.'],
    ['What is a zwitterion?', 'An ion with both positive and negative charges but no overall charge (e.g. ⁺H₃NCH₂COO⁻).'],
    ['Why are amides not basic?', 'The N lone pair is delocalised into the C=O group.']
  ], [
    ['Strongest base:', ['NH₃', 'CH₃NH₂', 'C₆H₅NH₂', 'CH₃CONH₂'], 1, 'Electron-donating methyl group.'],
    ['Reducing agent for nitrobenzene → phenylamine:', ['NaBH₄', 'Sn and conc. HCl', 'Acidified K₂Cr₂O₇', 'H₂SO₄'], 1, 'Then neutralise with NaOH.'],
    ['Diazonium salt + phenol in alkali forms', ['an ester', 'an azo dye', 'an amide', 'a nitrile'], 1, 'Coupling reaction.']
  ]);

  N(cas('Polymerisation'), [
    'Addition polymers form from alkenes when the C=C opens and monomers join with no other product.',
    'Deduce the repeat unit from the monomer and vice versa by converting C=C to C–C in brackets.',
    'Examples: poly(ethene), poly(propene), poly(chloroethene) (PVC), PTFE.',
    'Addition polymers are non-biodegradable because of strong non-polar C–C and C–H bonds.',
    'Burning polymers produces toxic gases (e.g. HCl from PVC).',
    'Recycling and biodegradable alternatives reduce environmental harm.'
  ], [
    ['Why are poly(alkenes) unreactive?', 'They have strong, non-polar C–C and C–H bonds.'],
    ['Monomer of PVC?', 'Chloroethene, CH₂=CHCl.'],
    ['Repeat unit of poly(ethene)?', '–CH₂–CH₂–'],
    ['Toxic gas from burning PVC?', 'Hydrogen chloride.']
  ], [
    ['Monomer for –CH₂–CH(CN)– repeat unit:', ['CH₂=CHCN', 'CH₃CN', 'CH₂=C(CN)₂', 'CH≡CCN'], 0, 'Acrylonitrile.'],
    ['Addition polymerisation produces', ['water', 'HCl', 'no other product', 'CO₂'], 2, 'Only the polymer forms.'],
    ['PTFE monomer:', ['CF₂=CF₂', 'CH₂=CF₂', 'CCl₂=CCl₂', 'CH₂=CH₂'], 0, 'Tetrafluoroethene.']
  ]);

  N([ca2('Polymerisation'), oa2O('Polymers')], [
    'Condensation polymers form when monomers with two functional groups join and lose a small molecule (water or HCl).',
    'Polyesters: diol + dicarboxylic acid (e.g. PET/Terylene). Polyamides: diamine + dicarboxylic acid or diacyl chloride (e.g. nylon-6,6, Kevlar).',
    'Proteins are natural polyamides formed from amino acids via peptide links.',
    'Condensation polymers can be hydrolysed by acids or bases because ester and amide links are polar; they are biodegradable over time.',
    'Hydrogen bonding between polyamide chains gives strength (Kevlar).',
    'Identify monomers by breaking the ester or amide links and adding back H₂O.'
  ], [
    ['What is lost when a polyester forms?', 'Water.'],
    ['Monomers of nylon-6,6?', 'Hexane-1,6-diamine and hexanedioic acid.'],
    ['Why are polyesters biodegradable while poly(alkenes) are not?', 'Polar ester links can be hydrolysed.'],
    ['What makes Kevlar so strong?', 'Rigid chains with hydrogen bonds between them.']
  ], [
    ['Polyamides contain', ['–COO– links', '–CONH– links', 'C=C bonds', '–O– links only'], 1, 'Amide (peptide) links.'],
    ['Ethane-1,2-diol + benzene-1,4-dicarboxylic acid makes', ['nylon', 'PET (a polyester)', 'Kevlar', 'PVC'], 1, 'A polyester.'],
    ['Hydrolysis of a polyamide with acid gives', ['alcohols', 'carboxylic acid and ammonium salts of the diamine', 'alkenes', 'esters'], 1, 'Amide links break.']
  ]);

  N(cas('Organic Synthesis'), [
    'Plan multi-step routes by identifying the functional groups in the starting material and the target.',
    'Key AS conversions: alkene → alcohol (steam) or halogenoalkane (HX); halogenoalkane → alcohol, nitrile or amine; alcohol → aldehyde, ketone, acid or alkene.',
    'Increase chain length using KCN (nucleophilic substitution) or HCN (addition to carbonyl).',
    'State reagents and conditions precisely (e.g. aqueous NaOH, heat under reflux).',
    'Consider yield, number of steps and hazards when choosing a route.',
    'Identify functional groups from chemical tests and spectra to confirm products.'
  ], [
    ['How do you add one carbon to a chain?', 'React a halogenoalkane with KCN, or a carbonyl with HCN.'],
    ['Route from ethene to ethanoic acid?', 'Hydrate to ethanol, then oxidise with acidified dichromate under reflux.'],
    ['Reagent for alcohol → alkene?', 'Concentrated H₃PO₄ or H₂SO₄, heat.'],
    ['Why minimise the number of steps?', 'Each step lowers the overall yield.']
  ], [
    ['Bromoethane → propanoic acid needs', ['KCN then acid hydrolysis', 'NaOH then oxidation', 'NH₃ then acid', 'H₂/Ni'], 0, 'CN adds the extra carbon.'],
    ['Propan-1-ol → propanal requires', ['reflux with excess oxidant', 'distil with limited oxidant', 'NaBH₄', 'conc. H₂SO₄'], 1, 'Remove the aldehyde quickly.'],
    ['Two steps each with 80% yield give overall', ['64%', '80%', '160%', '40%'], 0, '0.8 × 0.8.']
  ]);

  N([ca2('Organic Synthesis'), oa2O('Organic Synthesis')], [
    'Combine reactions of all functional groups, including aromatic, carbonyl, acid derivative and nitrogen chemistry.',
    'Aromatic routes: nitration, reduction to phenylamine, Friedel–Crafts acylation then reduction.',
    'Protecting and planning: choose reagents that affect only the intended group.',
    'Chiral drugs: synthesis may give racemic mixtures; single enantiomers may need separation or chiral catalysts.',
    'Green chemistry: high atom economy, fewer steps, safer solvents, renewable feedstocks.',
    'Confirm products using IR, mass spectrometry, NMR and chromatography.'
  ], [
    ['Why might a racemic product be a problem in drugs?', 'One enantiomer may be inactive or harmful.'],
    ['Route from benzene to phenylamine?', 'Nitrate (conc. HNO₃/H₂SO₄, 50 °C), then reduce with Sn/HCl.'],
    ['Give two principles of green chemistry.', 'High atom economy and using renewable feedstocks.'],
    ['How can you confirm a ketone product?', 'IR peak at about 1700 cm⁻¹ and no broad O–H; negative Tollens’ test.']
  ], [
    ['Benzene → phenylethanone uses', ['CH₃COCl + AlCl₃', 'CH₃Cl + UV', 'HNO₃ + H₂SO₄', 'NaBH₄'], 0, 'Friedel–Crafts acylation.'],
    ['Which increases atom economy?', ['Substitution', 'Addition', 'Elimination', 'Multi-step routes'], 1, 'All atoms end up in the product.'],
    ['Reduction of a ketone to an alcohol uses', ['NaBH₄', 'KMnO₄', 'Tollens’', 'PCl₅'], 0, 'Hydride donor.']
  ]);

  N([cas('Analytical Techniques'), oasO('Organic Analysis')], [
    'Chemical tests: bromine water (alkenes), acidified dichromate (primary and secondary alcohols, aldehydes), Tollens’ and Fehling’s (aldehydes), NaHCO₃ (carboxylic acids, CO₂).',
    'Infrared spectroscopy identifies bonds by absorption: O–H alcohol broad 3200–3600 cm⁻¹; O–H acid very broad 2500–3300; C=O 1680–1750; C–H 2850–3100.',
    'The fingerprint region (below 1500 cm⁻¹) identifies a specific compound by comparison with known spectra.',
    'Mass spectrometry: the molecular ion peak (M⁺) gives Mr; fragments help identify the structure. An M+1 peak indicates the number of carbons (CIE).',
    'High-resolution mass spectrometry distinguishes compounds with the same nominal Mr by precise masses.',
    'Greenhouse gases absorb IR radiation due to bond vibrations.'
  ], [
    ['IR range for C=O?', '1680–1750 cm⁻¹'],
    ['What does the molecular ion peak show?', 'The relative molecular mass.'],
    ['How do you identify a carboxylic acid by IR?', 'Very broad O–H at 2500–3300 cm⁻¹ plus C=O at about 1700 cm⁻¹.'],
    ['What is the fingerprint region used for?', 'Matching a spectrum to a known compound.']
  ], [
    ['Broad peak at 3350 cm⁻¹ and no C=O suggests', ['alcohol', 'ketone', 'acid', 'ester'], 0, 'O–H alcohol.'],
    ['M⁺ at 58 with a peak at 43 (CH₃CO⁺) suggests', ['butane', 'propanone', 'propanal only', 'ethanol'], 1, 'Mr 58 and an acylium fragment.'],
    ['Which gives CO₂ with NaHCO₃?', ['Ethanol', 'Ethanal', 'Ethanoic acid', 'Propanone'], 2, 'Acids react with carbonates.']
  ]);

  N(ca2('Analytical Techniques (NMR and Chromatography)'), [
    'Thin-layer and paper chromatography: compounds separate by relative affinity for stationary and mobile phases; Rf = distance of spot ÷ distance of solvent.',
    'Gas chromatography: compounds separate by retention time; peak areas show relative amounts.',
    'Carbon-13 NMR: each different carbon environment gives one peak; chemical shift indicates the type of environment.',
    'Proton NMR: number of peaks = number of H environments; integration gives the ratio of H; splitting follows the n + 1 rule.',
    'TMS is the reference (δ = 0); deuterated solvents such as CDCl₃ avoid solvent signals.',
    'D₂O exchange removes O–H and N–H peaks, identifying them.'
  ], [
    ['What is the n + 1 rule?', 'A proton peak splits into n + 1 lines where n is the number of H on adjacent carbons.'],
    ['Why is TMS used?', 'It gives a single, sharp reference peak at δ = 0 and is inert.'],
    ['How do you identify an O–H peak in proton NMR?', 'Shake with D₂O; the O–H peak disappears.'],
    ['What does retention time mean in GC?', 'Time taken for a compound to pass through the column.']
  ], [
    ['Number of ¹³C environments in propanone:', ['1', '2', '3', '4'], 1, 'Two CH₃ identical, one C=O.'],
    ['A CH₂ next to a CH₃ in proton NMR appears as', ['singlet', 'doublet', 'triplet', 'quartet'], 3, '3 + 1 = 4.'],
    ['Rf for a spot at 4.5 cm with solvent front at 9.0 cm:', ['0.5', '2.0', '4.5', '0.45'], 0, '4.5 ÷ 9.0.']
  ]);

  N(oa2O('NMR Spectroscopy'), [
    'Nuclei with spin (¹H, ¹³C) absorb radio waves in a magnetic field; the chemical shift δ (ppm) depends on the chemical environment.',
    'Tetramethylsilane (TMS) is the standard at δ = 0 because it gives one strong peak upfield and is inert and volatile.',
    'Solvents: CDCl₃ or CCl₄ contain no ¹H to interfere.',
    '¹³C NMR: count environments; chemical shift tables identify C=O (about 160–220), C–O (50–90) and alkyl carbons.',
    '¹H NMR: number of peaks, integration ratio, chemical shift and splitting (n + 1 rule) reveal structure.',
    'Symmetry reduces the number of environments.'
  ], [
    ['Why is CDCl₃ used as a solvent?', 'It contains no ¹H atoms that would give peaks.'],
    ['What does the integration trace show?', 'The relative number of H atoms in each environment.'],
    ['Splitting of a CH₃ next to CH₂?', 'Triplet.'],
    ['Why does symmetry matter?', 'Equivalent atoms share an environment, giving fewer peaks.']
  ], [
    ['¹H NMR environments in ethanol:', ['1', '2', '3', '4'], 2, 'CH₃, CH₂ and OH.'],
    ['¹³C peak at δ 200 suggests', ['C–H alkane', 'C=O ketone or aldehyde', 'C–O alcohol', 'aromatic C–H'], 1, 'Carbonyl carbons are far downfield.'],
    ['Ethyl group pattern in ¹H NMR:', ['singlet + singlet', 'quartet + triplet', 'doublet + doublet', 'one multiplet'], 1, 'CH₂ quartet, CH₃ triplet.']
  ]);

  N(oa2O('Chromatography'), [
    'All chromatography uses a stationary phase and a mobile phase; separation depends on relative solubility or adsorption.',
    'TLC: a plate coated with silica or alumina; Rf values compared with standards; visualise with UV or iodine.',
    'Column chromatography: a column packed with stationary phase; the mobile phase (eluent) washes compounds out at different times.',
    'Gas chromatography: an inert carrier gas and a liquid stationary phase on a solid support; retention time identifies compounds.',
    'GC–MS combines separation with identification by mass spectra (used in forensics, airport security, environmental analysis).',
    'Peak areas in GC indicate relative amounts.'
  ], [
    ['What is the mobile phase in GC?', 'An unreactive carrier gas such as nitrogen or helium.'],
    ['How are colourless TLC spots seen?', 'Under UV light or by staining with iodine.'],
    ['What does GC–MS add?', 'Mass spectra that identify each separated compound.'],
    ['What decides how far a substance moves in TLC?', 'Its balance of solubility in the solvent and adsorption to the stationary phase.']
  ], [
    ['A compound strongly adsorbed to silica will have', ['a high Rf', 'a low Rf', 'Rf above 1', 'no spot'], 1, 'It moves little.'],
    ['GC separates compounds by', ['colour', 'retention time', 'mass only', 'charge'], 1, 'Different times through the column.'],
    ['In column chromatography the eluent is the', ['stationary phase', 'mobile phase', 'detector', 'column packing'], 1, 'It carries compounds through.']
  ]);

  N(oa2O('Optical Isomerism'), [
    'A chiral carbon is bonded to four different groups, giving two non-superimposable mirror images (enantiomers).',
    'Enantiomers rotate plane-polarised light equally in opposite directions; otherwise they have identical physical properties.',
    'A racemic mixture contains equal amounts of both enantiomers and has no overall optical activity.',
    'Reactions via planar intermediates (carbocations, carbonyls) give racemic mixtures because attack from either side is equally likely.',
    'Drugs: enantiomers can have different biological effects (e.g. thalidomide), so single-enantiomer synthesis matters.'
  ], [
    ['What is a chiral centre?', 'A carbon with four different groups attached.'],
    ['How do enantiomers differ?', 'They rotate plane-polarised light in opposite directions.'],
    ['What is a racemic mixture?', 'A 50 : 50 mixture of enantiomers, optically inactive.'],
    ['Why does SN1 give a racemate?', 'The planar carbocation is attacked equally from both sides.']
  ], [
    ['Which has a chiral centre?', ['Propan-2-ol', 'Butan-2-ol', 'Ethanol', 'Propanone'], 1, 'C2 bears H, OH, CH₃ and C₂H₅.'],
    ['A racemic mixture rotates plane-polarised light', ['clockwise', 'anticlockwise', 'not at all', 'twice'], 2, 'Effects cancel.'],
    ['Number of chiral centres in 2-hydroxypropanoic acid:', ['0', '1', '2', '3'], 1, 'Lactic acid has one.']
  ]);

  N([ca2('Benzene and its Compounds'), oa2O('Aromatic Chemistry')], [
    'Benzene has a planar ring of six carbons with delocalised π electrons; all C–C bonds are the same length.',
    'Evidence against the Kekulé structure: equal bond lengths and hydrogenation enthalpy less exothermic than predicted (extra stability).',
    'Benzene undergoes electrophilic substitution, not addition, to keep its stable delocalised ring.',
    'Nitration: conc. HNO₃ + conc. H₂SO₄ at 50 °C form NO₂⁺. Friedel–Crafts acylation: RCOCl + AlCl₃ form RCO⁺; halogenation with a halogen carrier.',
    'Phenol is more reactive than benzene: the O lone pair delocalises into the ring. It decolourises bromine water forming 2,4,6-tribromophenol (white precipitate).',
    'Phenol is weakly acidic: reacts with NaOH but not with carbonates.',
    'Side chain oxidation of methylbenzene by hot KMnO₄ gives benzoic acid (CIE).'
  ], [
    ['Why does benzene undergo substitution not addition?', 'Substitution keeps the stable delocalised π system.'],
    ['Electrophile in nitration?', 'NO₂⁺, the nitronium ion.'],
    ['Why is phenol more reactive than benzene?', 'A lone pair on O delocalises into the ring, increasing electron density.'],
    ['Evidence for delocalisation from enthalpy?', 'Hydrogenation of benzene releases less energy than three times cyclohexene.']
  ], [
    ['Catalyst for Friedel–Crafts acylation:', ['FeBr₃ only', 'AlCl₃', 'Ni', 'H₃PO₄'], 1, 'Halogen carrier generates the acylium ion.'],
    ['Phenol + bromine water gives', ['bromobenzene', '2,4,6-tribromophenol', 'no reaction', 'benzoic acid'], 1, 'White precipitate.'],
    ['Phenol reacts with', ['NaOH only', 'Na₂CO₃ to give CO₂', 'neither', 'HCl'], 0, 'It is too weak an acid to react with carbonates.']
  ]);

  N(ea2('Further Organic Chemistry'), [
    'Chirality: a carbon with four different groups gives optical isomers that rotate plane-polarised light in opposite directions.',
    'SN1 gives racemic mixtures; SN2 gives inversion of configuration. Optical activity data can reveal the mechanism.',
    'Carbonyl compounds: reduction with LiAlH₄, nucleophilic addition with HCN, tests with Brady’s, Tollens’ and Fehling’s, iodoform reaction.',
    'Carboxylic acids: preparation by oxidation and hydrolysis of nitriles; reduction with LiAlH₄; reactions with PCl₅ to give acyl chlorides.',
    'Acyl chlorides react with water, alcohols, ammonia and amines; esters undergo acid and base hydrolysis.',
    'Condensation polymers: polyesters from diols and dicarboxylic acids.'
  ], [
    ['What does inversion of configuration indicate?', 'An SN2 mechanism.'],
    ['Reagent to make an acyl chloride from a carboxylic acid?', 'PCl₅ (also SOCl₂).'],
    ['Which reagent reduces carboxylic acids to alcohols?', 'LiAlH₄ in dry ether.'],
    ['Test for a methyl ketone?', 'Iodoform test: I₂ and NaOH give yellow CHI₃.']
  ], [
    ['An optically active product from an optically active reactant suggests', ['SN1', 'SN2', 'free radical', 'addition'], 1, 'One-step attack from the back.'],
    ['Propanoic acid + PCl₅ gives', ['propanoyl chloride', 'chloropropane', 'propanal', 'propyl chloride ester'], 0, 'Replaces –OH with –Cl.'],
    ['Which does NOT react with Tollens’?', ['Methanal', 'Ethanal', 'Propanone', 'Butanal'], 2, 'Ketones are not oxidised.']
  ]);

  N(oa2O('Amino Acids, Proteins and DNA'), [
    'Amino acids have –NH₂ and –COOH on the same carbon; they exist as zwitterions at the isoelectric point.',
    'In acid the amino group is protonated; in alkali the carboxyl group is deprotonated.',
    'Peptide links (–CONH–) join amino acids; proteins have primary (sequence), secondary (α-helix, β-sheet via hydrogen bonds) and tertiary structure.',
    'Enzymes have stereospecific active sites; inhibitors can block them, a basis for drug design.',
    'DNA: nucleotides of phosphate, 2-deoxyribose and a base (A, T, C, G); two strands in a double helix joined by hydrogen bonds between complementary bases (A–T, C–G).',
    'Cisplatin binds to guanine in DNA, preventing replication in cancer cells but also harming healthy cells.'
  ], [
    ['What is a zwitterion?', 'An ion with both a positive and a negative charge, overall neutral.'],
    ['What holds the α-helix together?', 'Hydrogen bonds between C=O and N–H groups.'],
    ['Base pairs in DNA?', 'Adenine–thymine and cytosine–guanine.'],
    ['How does cisplatin act?', 'It binds to guanine bases, stopping DNA replication.']
  ], [
    ['Number of hydrogen bonds between C and G:', ['1', '2', '3', '4'], 2, 'C–G has three, A–T two.'],
    ['In strong acid, glycine exists as', ['H₂NCH₂COO⁻', '⁺H₃NCH₂COOH', '⁺H₃NCH₂COO⁻', 'H₂NCH₂COOH'], 1, 'Both groups protonated.'],
    ['The primary structure of a protein is', ['the helix', 'the amino acid sequence', 'its 3D shape', 'its active site'], 1, 'Order of amino acids.']
  ]);
})(window.StudyApp.notes.N);
