/* A2 Level Physics: CIE 9702, Oxford AQA, Edexcel IAL, plus Edexcel AS Practical Skills I */
(function (N) {
  const c = (t) => `cie/a2/physics/-/${t}`;
  const o = (t) => `oxaqa/a2/physics/-/${t}`;
  const e = (t) => `edexcel/a2/physics/-/${t}`;
  const eas = (t) => `edexcel/as/physics/-/${t}`;

  N([c('Motion in a Circle'), o('Circular and Periodic Motion')], [
    'Angular displacement in radians; angular speed ω = Δθ/Δt = 2π/T = 2πf; v = rω.',
    'An object moving in a circle at constant speed accelerates towards the centre: a = v²/r = rω².',
    'A resultant (centripetal) force F = mv²/r = mrω² acts towards the centre; it is provided by tension, friction, gravity or a normal force.',
    'Vertical circles: tension is greatest at the bottom (T = mg + mv²/r) and least at the top (T = mv²/r − mg).',
    'Simple harmonic motion (AQA): a = −ω²x; x = A cos ωt; vmax = ωA; period of a mass–spring T = 2π√(m/k), pendulum T = 2π√(l/g).',
    'Resonance occurs when the driving frequency equals the natural frequency; damping reduces amplitude and broadens the resonance peak.'
  ], [
    ['Formula for centripetal acceleration?', 'a = v²/r = rω²'],
    ['Why is circular motion at constant speed accelerated?', 'Direction of velocity keeps changing.'],
    ['Where is string tension greatest in a vertical circle?', 'At the bottom.'],
    ['Period of a simple pendulum?', 'T = 2π√(l/g)']
  ], [
    ['A 0.2 kg mass moves at 3 m s⁻¹ in a 0.5 m radius circle. Centripetal force:', ['1.2 N', '3.6 N', '0.6 N', '18 N'], 1, '0.2 × 9 ÷ 0.5.'],
    ['ω for a wheel turning at 2 revolutions per second:', ['2 rad s⁻¹', '4π rad s⁻¹', 'π rad s⁻¹', '8π rad s⁻¹'], 1, 'ω = 2πf.'],
    ['Doubling speed in the same circle multiplies the force by', ['2', '4', '½', '√2'], 1, 'F ∝ v².']
  ]);

  N(e('Further Mechanics'), [
    'Momentum is conserved in two dimensions: resolve momentum into components and conserve each.',
    'Elastic collisions conserve kinetic energy; inelastic collisions do not. Ek = p²/2m.',
    'Impulse FΔt = Δp; force–time graphs show the impulse as area.',
    'Circular motion: ω = 2π/T; v = ωr; centripetal force F = mv²/r = mω²r.',
    'Explain apparent weightlessness and the forces on a car rounding a bend or a passenger in a vertical loop.'
  ], [
    ['How is momentum conserved in 2D?', 'Separately in two perpendicular directions.'],
    ['Express kinetic energy in terms of momentum.', 'Ek = p²/2m'],
    ['What provides centripetal force for a car on a flat bend?', 'Friction between tyres and road.'],
    ['Define impulse.', 'Force × time, equal to change in momentum.']
  ], [
    ['A 2 kg mass has momentum 8 kg m s⁻¹. Its kinetic energy:', ['8 J', '16 J', '32 J', '64 J'], 1, 'p²/2m = 64/4.'],
    ['Maximum speed round a 50 m bend with friction 4000 N on a 1000 kg car:', ['10 m s⁻¹', '14 m s⁻¹', '20 m s⁻¹', '200 m s⁻¹'], 1, 'v² = Fr/m = 200.'],
    ['In an explosion of a stationary object, total momentum afterwards is', ['zero', 'positive', 'negative', 'doubled'], 0, 'It was zero before.']
  ]);

  N([c('Gravitational Fields'), o('Gravitational Fields and Satellites')], [
    'Newton’s law of gravitation: F = GMm/r² between point masses.',
    'Gravitational field strength g = F/m = GM/r² (radial field); near Earth’s surface it is roughly uniform.',
    'Gravitational potential φ = −GM/r: work done per unit mass to bring a mass from infinity. It is zero at infinity and negative elsewhere.',
    'Gravitational potential energy = −GMm/r; g = −dφ/dr.',
    'Orbits: GMm/r² = mv²/r gives v = √(GM/r) and T² = (4π²/GM)r³ (Kepler’s third law).',
    'Geostationary orbits: period 24 h, above the equator, moving west to east; used for communications.',
    'Escape velocity v = √(2GM/r).'
  ], [
    ['Why is gravitational potential negative?', 'Zero is defined at infinity and work must be done to move a mass away, so potential is lower nearer.'],
    ['Three features of a geostationary orbit?', 'Period 24 h, above the equator, same rotation direction as Earth.'],
    ['Escape velocity formula?', 'v = √(2GM/r)'],
    ['How does g vary outside a planet?', 'g ∝ 1/r².']
  ], [
    ['Doubling the distance between two masses changes the force by', ['×2', '×½', '×¼', '×4'], 2, 'Inverse square.'],
    ['g at Earth’s surface is 9.8 N kg⁻¹. At 2R from the centre it is', ['9.8', '4.9', '2.45', '19.6'], 2, '9.8 ÷ 4.'],
    ['Orbital speed depends on', ['satellite mass', 'orbital radius', 'satellite shape', 'nothing'], 1, 'v = √(GM/r).']
  ]);

  N(e('Fields'), [
    'Electric field strength E = F/Q. Coulomb’s law F = kQ₁Q₂/r² with k = 1/(4πε₀). Radial field E = kQ/r².',
    'Uniform field between plates E = V/d; electric potential V = kQ/r; equipotentials are perpendicular to field lines.',
    'Capacitance C = Q/V; energy stored W = ½QV; discharge Q = Q₀e^(−t/RC) with time constant RC.',
    'Magnetic flux density B; force on a wire F = BIl sin θ; on a moving charge F = Bqv sin θ (circular paths r = mv/Bq).',
    'Electromagnetic induction: flux Φ = BA; flux linkage NΦ; Faraday’s law ε = −d(NΦ)/dt; Lenz’s law gives the direction.',
    'Gravitational fields and comparisons between electric and gravitational fields.'
  ], [
    ['Time constant of an RC circuit?', 'τ = RC'],
    ['State Lenz’s law.', 'The induced emf opposes the change that produces it.'],
    ['Field between parallel plates?', 'E = V/d, uniform.'],
    ['Radius of a charged particle’s path in a magnetic field?', 'r = mv/(Bq)']
  ], [
    ['Plates 2 cm apart at 100 V. E =', ['50 V m⁻¹', '2 V m⁻¹', '5000 V m⁻¹', '200 V m⁻¹'], 2, '100 ÷ 0.02.'],
    ['A 100 μF capacitor at 10 V stores', ['5 mJ', '1 mJ', '10 mJ', '0.5 mJ'], 0, '½CV² = ½ × 10⁻⁴ × 100.'],
    ['After one time constant, the charge on a discharging capacitor is about', ['0%', '37%', '50%', '63%'], 1, 'e⁻¹ ≈ 0.37.']
  ]);

  N(c('Temperature'), [
    'Thermal equilibrium: no net energy flows between bodies at the same temperature.',
    'The thermodynamic (kelvin) scale does not depend on any substance’s properties; absolute zero is 0 K, where internal energy is minimum.',
    'T(K) = θ(°C) + 273.15.',
    'Practical thermometers use a physical property that varies with temperature: thermistor resistance or thermocouple emf.',
    'Specific heat capacity: E = mcΔθ. Specific latent heat: E = mL (fusion or vaporisation).',
    'Measure c with an electrical heater: c = IVt/(mΔθ); reduce heat loss with insulation.'
  ], [
    ['Why is the kelvin scale called absolute?', 'It does not depend on the property of any particular substance and starts at absolute zero.'],
    ['Define specific latent heat of vaporisation.', 'Energy needed to change 1 kg of liquid to gas at constant temperature.'],
    ['Advantage of a thermocouple?', 'Small, fast response and wide range.'],
    ['Convert 27 °C to K.', '300 K (approximately).']
  ], [
    ['Energy to heat 0.5 kg of water by 20 K (c = 4200):', ['42 kJ', '21 kJ', '4.2 kJ', '420 kJ'], 0, '0.5 × 4200 × 20.'],
    ['Energy to melt 0.2 kg of ice (L = 3.3 × 10⁵ J kg⁻¹):', ['66 kJ', '33 kJ', '6.6 kJ', '660 kJ'], 0, 'mL.'],
    ['Absolute zero in °C:', ['0', '−100', '−273.15', '−373'], 2, '0 K.']
  ]);

  N(c('Ideal Gases'), [
    'The mole and Avogadro constant: N = nNA.',
    'Ideal gas equation pV = nRT = NkT, with k = R/NA (Boltzmann constant).',
    'Kinetic theory assumptions: many particles moving randomly, elastic collisions, negligible volume, no forces except during collisions, collision time negligible.',
    'pV = ⅓Nm⟨c²⟩ derived from momentum changes at the walls.',
    'Mean kinetic energy of a molecule: ½m⟨c²⟩ = (3/2)kT; temperature is proportional to average kinetic energy.',
    'Root-mean-square speed c_rms = √⟨c²⟩.'
  ], [
    ['State three kinetic theory assumptions.', 'Random motion, elastic collisions, negligible molecular volume.'],
    ['Average kinetic energy of a gas molecule?', '(3/2)kT'],
    ['Link between R and k?', 'k = R/NA'],
    ['Kinetic theory pressure equation?', 'pV = ⅓Nm⟨c²⟩']
  ], [
    ['Doubling kelvin temperature changes c_rms by', ['×2', '×√2', '×4', '×½'], 1, 'c_rms ∝ √T.'],
    ['Moles in 0.024 m³ at 100 kPa and 289 K (R = 8.31):', ['1.0', '10', '0.1', '24'], 0, 'pV/RT ≈ 2400/2402.'],
    ['Pressure of a gas rises at constant volume when heated because', ['molecules expand', 'molecules hit walls harder and more often', 'molecules attract', 'more molecules appear'], 1, 'Greater mean speed.']
  ]);

  N(c('Thermodynamics'), [
    'Internal energy is the sum of random kinetic and potential energies of the molecules.',
    'For an ideal gas internal energy is all kinetic, so it depends only on temperature.',
    'First law: ΔU = q + W, where q is heat added to the system and W is work done on the system.',
    'Work done on a gas at constant pressure: W = −pΔV (expansion does work on the surroundings).',
    'Changes of state alter potential energy at constant temperature.',
    'Apply the first law to processes: heating, compression and expansion.'
  ], [
    ['Define internal energy.', 'Sum of the random kinetic and potential energies of all molecules.'],
    ['State the first law using CIE sign convention.', 'ΔU = q + W (heat added plus work done on the system).'],
    ['Why does an ideal gas have no potential energy?', 'There are no intermolecular forces.'],
    ['What happens to internal energy when ice melts at 0 °C?', 'It increases (potential energy rises) at constant temperature.']
  ], [
    ['A gas gains 500 J of heat and does 200 J of work on surroundings. ΔU =', ['700 J', '300 J', '−300 J', '200 J'], 1, 'W on gas = −200 J.'],
    ['Gas compressed by 300 J of work with no heat exchange. ΔU =', ['0', '+300 J', '−300 J', '600 J'], 1, 'Work done on it.'],
    ['Work done by gas expanding by 0.002 m³ at 100 kPa:', ['20 J', '200 J', '2 J', '2000 J'], 1, 'pΔV.']
  ]);

  N([o('Thermal Physics'), e('Thermodynamics')], [
    'Specific heat capacity ΔQ = mcΔθ and specific latent heat Q = mL; continuous-flow heating.',
    'Gas laws: Boyle (pV constant), Charles (V/T constant), pressure law (p/T constant); combined pV = nRT = NkT.',
    'Absolute zero from extrapolating gas law graphs.',
    'Kinetic theory: pV = ⅓Nm(c_rms)²; mean kinetic energy ½m(c_rms)² = 3/2 kT = 3RT/2NA.',
    'Internal energy: random kinetic and potential energies of molecules; it changes with temperature and state.',
    'Black-body radiation (Edexcel): Stefan–Boltzmann L = σAT⁴ and Wien’s law λmax T = 2.898 × 10⁻³ m K.',
    'Brownian motion shows random molecular motion.'
  ], [
    ['State Boyle’s law.', 'For a fixed mass of gas at constant temperature, pV is constant.'],
    ['How is absolute zero found from gas data?', 'Extrapolate a pressure–temperature (or volume–temperature) line to zero.'],
    ['Wien’s law?', 'λmax T = 2.898 × 10⁻³ m K'],
    ['What does Brownian motion show?', 'Molecules move randomly, colliding with visible particles.']
  ], [
    ['Gas at 300 K heated to 600 K at constant volume. Pressure:', ['halves', 'doubles', 'quadruples', 'unchanged'], 1, 'p ∝ T.'],
    ['A star’s peak wavelength is 500 nm. Surface temperature ≈', ['580 K', '5800 K', '58 000 K', '1450 K'], 1, '2.898 × 10⁻³ ÷ 5 × 10⁻⁷.'],
    ['Doubling a star’s temperature multiplies luminosity by', ['2', '4', '8', '16'], 3, 'L ∝ T⁴.']
  ]);

  N([c('Oscillations'), e('Oscillations')], [
    'SHM: acceleration proportional to displacement and directed towards the equilibrium position: a = −ω²x.',
    'x = x₀ sin ωt or x₀ cos ωt; v = ±ω√(x₀² − x²); vmax = ωx₀; amax = ω²x₀.',
    'Energy interchanges between kinetic and potential; total energy = ½mω²x₀².',
    'Mass on a spring T = 2π√(m/k); simple pendulum T = 2π√(l/g) for small angles.',
    'Damping: light (gradually decreasing amplitude), critical (returns to equilibrium fastest without oscillating), heavy (slow return).',
    'Forced oscillations and resonance: maximum amplitude when driving frequency equals natural frequency. Damping lowers and broadens the peak. Examples: bridges, car suspension, radio tuning.'
  ], [
    ['Defining equation of SHM?', 'a = −ω²x'],
    ['Maximum speed in SHM?', 'vmax = ωx₀'],
    ['What is critical damping?', 'Damping that returns the system to equilibrium in the shortest time without oscillating.'],
    ['Effect of damping on resonance?', 'Lower peak amplitude and a broader peak, slightly lower resonant frequency.']
  ], [
    ['Amplitude 0.05 m, ω = 10 rad s⁻¹. vmax =', ['0.5 m s⁻¹', '5 m s⁻¹', '0.05 m s⁻¹', '50 m s⁻¹'], 0, 'ωx₀.'],
    ['Pendulum length quadrupled. Period:', ['halves', 'doubles', '×4', 'unchanged'], 1, 'T ∝ √l.'],
    ['In SHM, kinetic energy is maximum at', ['maximum displacement', 'equilibrium position', 'half amplitude', 'all points equally'], 1, 'Speed is greatest there.']
  ]);

  N(c('Electric Fields'), [
    'Electric field strength E = F/q (N C⁻¹); field lines run from positive to negative.',
    'Uniform field between parallel plates: E = V/d. Charged particles follow parabolic paths across uniform fields.',
    'Coulomb’s law F = Qq/(4πε₀r²); radial field E = Q/(4πε₀r²).',
    'Electric potential V = Q/(4πε₀r): work done per unit positive charge to bring it from infinity.',
    'Electric potential energy of two point charges = Qq/(4πε₀r).',
    'E = −dV/dr: field strength is the negative potential gradient.'
  ], [
    ['Define electric potential.', 'Work done per unit positive charge bringing a small test charge from infinity to the point.'],
    ['Link between field strength and potential?', 'E = −dV/dr'],
    ['Shape of the path of an electron across parallel plates?', 'A parabola.'],
    ['How does force vary with distance between point charges?', 'Inversely with the square of distance.']
  ], [
    ['Force on an electron in a 2000 N C⁻¹ field:', ['3.2 × 10⁻¹⁶ N', '1.6 × 10⁻¹⁹ N', '2000 N', '1.25 × 10²² N'], 0, 'eE.'],
    ['Halving distance between two charges multiplies force by', ['2', '4', '½', '¼'], 1, 'Inverse square.'],
    ['Plates 5 mm apart with 500 V give E =', ['100 V m⁻¹', '10⁵ V m⁻¹', '2500 V m⁻¹', '10 V m⁻¹'], 1, '500 ÷ 0.005.']
  ]);

  N(c('Capacitance'), [
    'Capacitance C = Q/V (farad). A capacitor stores separated charge on two plates.',
    'Series: 1/C = 1/C₁ + 1/C₂. Parallel: C = C₁ + C₂.',
    'Energy stored W = ½QV = ½CV²: area under a Q–V graph.',
    'Discharge through a resistor: Q = Q₀e^(−t/RC), similarly for V and I.',
    'Time constant τ = RC: time for charge to fall to 1/e (about 37%) of its initial value.',
    'Uses: smoothing, timing circuits, camera flashes, backup power.'
  ], [
    ['Define capacitance.', 'Charge stored per unit potential difference.'],
    ['Capacitors in parallel combine how?', 'Add directly: C = C₁ + C₂.'],
    ['Energy stored formula?', 'W = ½CV²'],
    ['Charge after 2 time constants?', 'About 13.5% (e⁻²) of Q₀.']
  ], [
    ['Two 10 μF capacitors in series:', ['5 μF', '10 μF', '20 μF', '100 μF'], 0, '1/C = 2/10.'],
    ['R = 10 kΩ, C = 100 μF. Time constant:', ['1 s', '0.1 s', '10 s', '1000 s'], 0, '10⁴ × 10⁻⁴.'],
    ['Doubling V on a capacitor multiplies stored energy by', ['2', '4', '½', '8'], 1, 'W ∝ V².']
  ]);

  N(o('Electric Fields and Capacitance'), [
    'Coulomb’s law F = Q₁Q₂/(4πε₀r²); field strength E = F/Q; radial E = Q/(4πε₀r²); uniform E = V/d.',
    'Absolute electric potential V = Q/(4πε₀r); equipotentials; work done = QΔV.',
    'Similarities and differences between electric and gravitational fields (gravity only attracts).',
    'Capacitance C = Q/V; parallel plate capacitor C = Aε₀εr/d where εr is the relative permittivity of the dielectric.',
    'Dielectrics: polar molecules align with the field, reducing the field and increasing capacitance.',
    'Charging and discharging through a resistor: exponential curves with time constant RC; energy stored ½CV².'
  ], [
    ['Capacitance of a parallel plate capacitor?', 'C = Aε₀εr/d'],
    ['How does a dielectric increase capacitance?', 'Its molecules polarise, opposing the field so more charge is stored for the same pd.'],
    ['One difference between gravitational and electric fields?', 'Gravitational forces are only attractive; electric forces can attract or repel.'],
    ['Work done moving charge Q through pd ΔV?', 'QΔV']
  ], [
    ['Halving plate separation multiplies capacitance by', ['½', '2', '4', '1'], 1, 'C ∝ 1/d.'],
    ['Voltage on a charging capacitor after one time constant is about', ['37% of supply', '63% of supply', '50%', '100%'], 1, '1 − e⁻¹.'],
    ['Work done moving 2 μC through 500 V:', ['1 mJ', '250 μJ', '1 J', '2.5 mJ'], 0, 'QV = 2 × 10⁻⁶ × 500.']
  ]);

  N([c('Magnetic Fields'), o('Magnetic Fields')], [
    'Force on a current-carrying conductor: F = BIL sin θ; direction from Fleming’s left-hand rule. Magnetic flux density B in tesla.',
    'Force on a moving charge: F = BQv; in a uniform field it moves in a circle with r = mv/(BQ). Used in cyclotrons and mass spectrometers.',
    'Hall effect: a pd across a conductor in a magnetic field, VH = BI/(ntq) (CIE).',
    'Magnetic flux Φ = BA cos θ; flux linkage NΦ.',
    'Faraday’s law: induced emf = rate of change of flux linkage. Lenz’s law: induced current opposes the change.',
    'Applications: generators (emf = BANω sin ωt), transformers (Ns/Np = Vs/Vp), eddy currents and energy losses.'
  ], [
    ['State Faraday’s law.', 'Induced emf equals the rate of change of magnetic flux linkage.'],
    ['Why do charged particles move in circles in a magnetic field?', 'The force is always perpendicular to velocity.'],
    ['Units of magnetic flux?', 'Weber (Wb) = T m²'],
    ['How are eddy current losses reduced in transformers?', 'Using a laminated core.']
  ], [
    ['Wire 0.5 m carrying 2 A at 90° in 0.1 T. Force:', ['0.1 N', '1 N', '0.01 N', '10 N'], 0, 'BIL.'],
    ['Flux through a 0.02 m² coil in 0.5 T, normal to the field:', ['0.01 Wb', '0.04 Wb', '25 Wb', '0.1 Wb'], 0, 'BA.'],
    ['A 100-turn coil’s flux changes by 0.01 Wb in 0.1 s. emf:', ['1 V', '10 V', '0.1 V', '100 V'], 1, 'NΔΦ/Δt.']
  ]);

  N(c('Alternating Currents'), [
    'Alternating current varies sinusoidally: I = I₀ sin ωt; period, frequency and peak values.',
    'Root-mean-square values: Irms = I₀/√2, Vrms = V₀/√2. The rms value gives the same heating as a steady direct current.',
    'Mean power in a resistor = ½I₀²R = Irms²R.',
    'Rectification: half-wave with one diode; full-wave with a bridge of four diodes.',
    'Smoothing with a capacitor in parallel with the load; larger RC gives less ripple.'
  ], [
    ['Define rms current.', 'The steady current that gives the same mean power in a resistor.'],
    ['Peak voltage for 230 V rms?', 'About 325 V.'],
    ['How many diodes in a bridge rectifier?', 'Four.'],
    ['How do you reduce ripple?', 'Use a larger smoothing capacitor or load resistance (bigger RC).']
  ], [
    ['Peak current 4 A. rms current:', ['2 A', '2.83 A', '4 A', '5.66 A'], 1, '4/√2.'],
    ['Mean power for I₀ = 2 A in 10 Ω:', ['20 W', '40 W', '10 W', '80 W'], 0, '½ × 4 × 10.'],
    ['Half-wave rectification passes', ['both halves', 'one half of each cycle', 'no current', 'only peaks'], 1, 'One diode blocks reverse.']
  ]);

  N(c('Quantum Physics'), [
    'Photons: E = hf = hc/λ; photon momentum p = E/c.',
    'Photoelectric effect: hf = Φ + ½mv²max. Below the threshold frequency no electrons are emitted, however intense the light.',
    'Intensity affects the number of emitted electrons, not their maximum energy, supporting the particle model of light.',
    'Wave–particle duality: electron diffraction shows electrons act as waves with λ = h/p (de Broglie).',
    'Energy levels: atoms emit or absorb photons when electrons move between levels; hf = E₁ − E₂. Line spectra are evidence.',
    'The electronvolt: 1 eV = 1.60 × 10⁻¹⁹ J.'
  ], [
    ['Why can’t very bright red light release electrons from some metals?', 'Each photon has too little energy (below threshold frequency).'],
    ['de Broglie wavelength?', 'λ = h/p'],
    ['What evidence shows electrons behave as waves?', 'Electron diffraction through thin crystalline films.'],
    ['Photon energy for a transition from −3.4 eV to −13.6 eV?', '10.2 eV']
  ], [
    ['Photon of 600 nm (h = 6.63 × 10⁻³⁴) has energy', ['3.3 × 10⁻¹⁹ J', '3.3 × 10⁻²⁸ J', '1.1 × 10⁻¹⁹ J', '6.6 × 10⁻¹⁹ J'], 0, 'hc/λ.'],
    ['Work function 2.0 eV, photon 3.5 eV. Max KE:', ['1.5 eV', '5.5 eV', '2.0 eV', '3.5 eV'], 0, 'hf − Φ.'],
    ['Increasing light intensity above threshold increases', ['max KE', 'number of photoelectrons per second', 'threshold frequency', 'work function'], 1, 'More photons per second.']
  ]);

  N([c('Nuclear Physics'), o('Nuclear Energy')], [
    'Mass–energy equivalence E = mc². Mass defect: nucleus mass is less than the sum of its nucleon masses.',
    'Binding energy: energy needed to separate a nucleus into its nucleons. Binding energy per nucleon peaks near iron-56.',
    'Fission of heavy nuclei and fusion of light nuclei both increase binding energy per nucleon and release energy.',
    'Radioactive decay is spontaneous and random. Activity A = λN; N = N₀e^(−λt); half-life t½ = ln 2/λ.',
    'Nuclear reactors: fuel rods (enriched uranium), moderator (slows neutrons), control rods (absorb neutrons), coolant; chain reactions and critical mass.',
    'Safety: shielding, handling and storage of radioactive waste.'
  ], [
    ['Define binding energy.', 'Energy needed to separate a nucleus completely into its individual nucleons.'],
    ['Role of the moderator?', 'Slows fast neutrons so they can cause further fission.'],
    ['Link between decay constant and half-life?', 't½ = ln 2/λ'],
    ['Why do both fission and fusion release energy?', 'Products have higher binding energy per nucleon.']
  ], [
    ['Half-life 10 days. λ ≈', ['0.069 day⁻¹', '0.1 day⁻¹', '6.9 day⁻¹', '10 day⁻¹'], 0, 'ln 2/10.'],
    ['Energy equivalent of 1 × 10⁻³⁰ kg (c = 3 × 10⁸):', ['9 × 10⁻¹⁴ J', '3 × 10⁻²² J', '9 × 10⁻¹⁶ J', '1 × 10⁻¹³ J'], 0, 'mc².'],
    ['Control rods absorb', ['electrons', 'neutrons', 'protons', 'gamma rays only'], 1, 'They control the chain reaction.']
  ]);

  N(e('Radiation'), [
    'Nuclear radiation: alpha (stopped by paper, strongly ionising), beta (a few mm of aluminium), gamma (reduced by thick lead).',
    'Background radiation: subtract it from count rates.',
    'Radioactive decay is random and spontaneous; activity A = λN; dN/dt = −λN; N = N₀e^(−λt); t½ = ln 2/λ.',
    'Measure half-life from a graph of ln A against t (gradient −λ).',
    'Nuclear equations conserve nucleon number and proton number.',
    'Uses and risks: medical tracers, sterilisation, smoke detectors, carbon dating; minimise exposure by time, distance and shielding.'
  ], [
    ['Gradient of ln A against t?', '−λ'],
    ['Why subtract background count?', 'To find the count due to the source alone.'],
    ['Which radiation is most penetrating?', 'Gamma.'],
    ['What is meant by random decay?', 'You cannot predict which nucleus will decay next.']
  ], [
    ['Activity 1600 Bq, half-life 5 min. After 20 min:', ['100 Bq', '200 Bq', '400 Bq', '800 Bq'], 0, 'Four half-lives.'],
    ['A nucleus emits a β⁻ particle. Proton number', ['falls by 1', 'rises by 1', 'unchanged', 'falls by 2'], 1, 'A neutron becomes a proton.'],
    ['Carbon dating measures the ratio of', ['C-12 to C-13', 'C-14 to C-12', 'N-14 to C-14', 'O-16 to C-12'], 1, 'C-14 decays after death.']
  ]);

  N(o('Exponential Change'), [
    'Exponential decay: the rate of change is proportional to the quantity remaining (dN/dt = −λN).',
    'Solutions: N = N₀e^(−λt); half-life constant; logarithmic graphs (ln N against t) are straight lines.',
    'Capacitor discharge: Q = Q₀e^(−t/RC), V and I decay the same way; time constant RC.',
    'Charging: Q = Q₀(1 − e^(−t/RC)); current decays exponentially.',
    'Radioactive decay follows the same mathematics with λ in place of 1/RC.',
    'Use time to halve: t½ = 0.69RC for capacitors and ln 2/λ for nuclei.'
  ], [
    ['What makes a change exponential?', 'Rate of change proportional to the amount present.'],
    ['Half-life of a capacitor discharge?', 't½ = RC ln 2 ≈ 0.69RC'],
    ['Graph that gives a straight line for decay?', 'ln N against t.'],
    ['Charging equation for a capacitor?', 'Q = Q₀(1 − e^(−t/RC))']
  ], [
    ['RC = 2 s. Time for charge to halve:', ['0.69 s', '1.39 s', '2 s', '4 s'], 1, '2 × 0.693.'],
    ['After 3 half-lives the fraction left:', ['1/3', '1/6', '1/8', '1/9'], 2, '(½)³.'],
    ['Gradient of ln V against t for a discharge:', ['RC', '−1/RC', '−RC', '1/RC'], 1, 'ln V = ln V₀ − t/RC.']
  ]);

  N(c('Medical Physics'), [
    'Ultrasound: frequencies above 20 kHz generated by piezoelectric transducers; reflection at boundaries depends on acoustic impedance Z = ρc.',
    'Intensity reflection coefficient = (Z₂ − Z₁)²/(Z₂ + Z₁)²; coupling gel removes air to reduce reflection at the skin.',
    'X-rays: produced by electrons hitting a metal target; attenuation I = I₀e^(−μx). Contrast depends on different absorption by tissues.',
    'CT scans build 3D images from many X-ray slices at different angles.',
    'PET scanning: a tracer emits positrons, which annihilate with electrons to give two gamma photons travelling in opposite directions.',
    'Attenuation coefficients and half-value thickness: x½ = ln 2/μ.'
  ], [
    ['Why is coupling gel used in ultrasound?', 'Air and skin have very different acoustic impedances, causing almost total reflection.'],
    ['Formula for acoustic impedance?', 'Z = ρc'],
    ['How does PET detect a tracer?', 'By detecting pairs of gamma photons from positron annihilation.'],
    ['X-ray attenuation equation?', 'I = I₀e^(−μx)']
  ], [
    ['Z₁ = 1.6, Z₂ = 1.6 (same units). Reflection coefficient:', ['0', '0.5', '1', '1.6'], 0, 'Matched impedances.'],
    ['Half-value thickness with μ = 0.693 cm⁻¹:', ['1 cm', '0.5 cm', '2 cm', '0.693 cm'], 0, 'ln 2/μ.'],
    ['Annihilation photons in PET travel', ['in the same direction', 'in opposite directions', 'at right angles', 'randomly'], 1, 'Momentum conservation.']
  ]);

  N([c('Astronomy and Cosmology'), e('Cosmology')], [
    'Luminosity L is total power output; radiant flux intensity F = L/(4πd²) (inverse square law).',
    'Standard candles (e.g. Cepheid variables, type Ia supernovae) with known luminosity give distances.',
    'Wien’s law λmax T = 2.9 × 10⁻³ m K and Stefan–Boltzmann law L = 4πσr²T⁴ give star temperatures and radii.',
    'Redshift z = Δλ/λ ≈ v/c for galaxies moving away.',
    'Hubble’s law v = H₀d; the age of the Universe ≈ 1/H₀. Evidence for the expanding Universe and the Big Bang.',
    'Hertzsprung–Russell diagrams classify stars; stellar evolution depends on mass (Edexcel).',
    'Dark matter and dark energy are needed to explain galaxy rotation and accelerating expansion (Edexcel).'
  ], [
    ['State Hubble’s law.', 'Recession velocity of a galaxy is proportional to its distance: v = H₀d.'],
    ['What is a standard candle?', 'An object of known luminosity used to find distance.'],
    ['Formula for redshift?', 'z = Δλ/λ ≈ v/c'],
    ['How is the age of the Universe estimated?', 'About 1/H₀.']
  ], [
    ['A line at 500 nm is observed at 510 nm. v ≈', ['6 × 10⁶ m s⁻¹', '3 × 10⁸ m s⁻¹', '6 × 10⁴ m s⁻¹', '1.5 × 10⁷ m s⁻¹'], 0, 'z = 0.02; v = 0.02c.'],
    ['Doubling distance reduces observed intensity to', ['½', '¼', '⅛', 'unchanged'], 1, 'Inverse square law.'],
    ['Two stars at the same temperature; one has twice the radius. Its luminosity is', ['2×', '4×', '8×', '16×'], 1, 'L ∝ r².']
  ]);

  N(o('Energy Sources'), [
    'Primary energy sources: fossil fuels, nuclear, renewables (solar, wind, hydroelectric, tidal, geothermal, biomass).',
    'Power stations convert thermal energy to electrical energy via turbines; overall efficiency limited (heat engines).',
    'Wind turbine power P = ½ρAv³ (maximum available kinetic energy per second); doubling wind speed multiplies power by 8.',
    'Solar cells: photovoltaic effect; efficiency and area determine output.',
    'Hydroelectric power: P = ρQgh efficiency; pumped storage stores energy at off-peak times.',
    'Compare sources by cost, reliability, carbon emissions, land use and environmental impact.'
  ], [
    ['Power available from wind?', 'P = ½ρAv³'],
    ['Why is pumped storage useful?', 'It stores surplus energy and releases it quickly at peak demand.'],
    ['Main disadvantage of solar power?', 'Output depends on weather and daylight.'],
    ['Why are power stations limited in efficiency?', 'Heat engines must reject heat to a cold reservoir.']
  ], [
    ['Wind speed doubles. Available power:', ['×2', '×4', '×8', '×16'], 2, 'P ∝ v³.'],
    ['Water flows 10 m³ s⁻¹ through 50 m height (g = 9.8, ρ = 1000). Power:', ['4.9 MW', '0.49 MW', '49 MW', '490 MW'], 0, 'ρQgh = 4.9 × 10⁶ W.'],
    ['Which source has the lowest operating carbon emissions?', ['Coal', 'Gas', 'Wind', 'Oil'], 2, 'No fuel is burned.']
  ]);

  N(eas('Practical Skills I'), [
    'Use instruments correctly: micrometer (±0.01 mm), vernier callipers (±0.1 mm or better), metre rule, stopwatch, multimeters.',
    'Take repeat readings, average them, and identify anomalous results.',
    'Determine g by free fall with light gates or a pendulum; measure resistivity of a wire; find internal resistance of a cell; measure Young modulus.',
    'Plot graphs with suitable scales, error bars and lines of best fit; find gradients and intercepts.',
    'Calculate percentage uncertainties and combine them for derived quantities.',
    'Identify control variables and safety precautions.'
  ], [
    ['Resolution of a micrometer?', '0.01 mm'],
    ['How is internal resistance found from a V–I graph?', 'The negative gradient.'],
    ['Why take repeat readings?', 'To reduce random error and spot anomalies.'],
    ['How do you measure wire diameter accurately?', 'Micrometer at several points along the wire, then average.']
  ], [
    ['Measuring 2.0 mm with a ruler (±0.5 mm) gives uncertainty', ['2.5%', '25%', '0.25%', '50%'], 1, '0.5 ÷ 2.0.'],
    ['To find resistivity, plot', ['R against L', 'R against A', 'V against L', 'I against L'], 0, 'Gradient = ρ/A.'],
    ['Error bars show', ['the mean', 'uncertainty in each point', 'the gradient', 'anomalies only'], 1, 'Range of likely values.']
  ]);

  N(e('Practical Skills II'), [
    'Plan an investigation: independent, dependent and control variables, apparatus, method and safety.',
    'Linearise relationships (e.g. T² against l, ln A against t) to find constants from gradients.',
    'Use data loggers and sensors for fast or continuous measurements.',
    'Estimate uncertainties from worst lines on graphs.',
    'Evaluate experiments: identify main sources of error and suggest improvements.',
    'Typical A2 experiments: SHM, capacitor discharge, gas laws, specific heat capacity, radioactive decay with a GM tube.'
  ], [
    ['How do you find g from a pendulum experiment?', 'Plot T² against l; gradient = 4π²/g.'],
    ['What is a worst line used for?', 'Estimating the uncertainty in a gradient.'],
    ['Advantage of a data logger?', 'Takes many readings quickly and accurately.'],
    ['Linear graph for capacitor discharge?', 'ln V against t.']
  ], [
    ['Gradient of T² against l is 4.0 s² m⁻¹. g ≈', ['9.87', '4.0', '39.5', '2.5'], 0, '4π²/4.0.'],
    ['Plotting ln y against ln x gives a straight line for', ['y = ae^(bx)', 'y = axⁿ', 'y = a + bx²', 'y = a sin x'], 1, 'ln y = ln a + n ln x.'],
    ['Control variables are', ['measured', 'changed deliberately', 'kept constant', 'ignored'], 2, 'To ensure a fair test.']
  ]);
})(window.StudyApp.notes.N);
