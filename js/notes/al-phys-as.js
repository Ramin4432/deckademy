/* AS Level Physics: CIE 9702, Oxford AQA, Edexcel IAL (plus Edexcel A2 Particles, shared) */
(function (N) {
  const c = (t) => `cie/as/physics/-/${t}`;
  const o = (t) => `oxaqa/as/physics/-/${t}`;
  const e = (t) => `edexcel/as/physics/-/${t}`;
  const e2 = (t) => `edexcel/a2/physics/-/${t}`;

  N([c('Physical Quantities and Units'), o('Measurements and their Errors')], [
    'SI base units: kg, m, s, A, K, mol (and cd). Derived units are combinations, e.g. N = kg m s⁻².',
    'Check equations are homogeneous: both sides must have the same base units.',
    'Prefixes: p 10⁻¹², n 10⁻⁹, μ 10⁻⁶, m 10⁻³, k 10³, M 10⁶, G 10⁹, T 10¹².',
    'Random errors scatter readings (reduce by repeating and averaging); systematic errors shift all readings (e.g. zero error).',
    'Precision is how close repeated readings are; accuracy is how close they are to the true value.',
    'Combining uncertainties: add absolute uncertainties for sums and differences; add percentage uncertainties for products and quotients; multiply by the power for powers.',
    'Scalars have magnitude only; vectors have magnitude and direction. Resolve vectors into perpendicular components: F cos θ and F sin θ.'
  ], [
    ['Base units of the newton?', 'kg m s⁻²'],
    ['How do you reduce random error?', 'Repeat readings and take a mean.'],
    ['Percentage uncertainty in r² if r has 2%?', '4%'],
    ['Difference between precision and accuracy?', 'Precision is consistency of readings; accuracy is closeness to the true value.']
  ], [
    ['Which is a base SI unit?', ['newton', 'ampere', 'joule', 'volt'], 1, 'Current is a base quantity.'],
    ['V = IR with I ±2% and R ±3%. Uncertainty in V:', ['1%', '5%', '6%', '2.5%'], 1, 'Add percentages.'],
    ['A meter that reads 0.02 V with nothing connected shows', ['random error', 'zero (systematic) error', 'parallax', 'precision'], 1, 'All readings are offset.']
  ]);

  N(c('Kinematics'), [
    'Displacement, velocity and acceleration are vectors; distance and speed are scalars.',
    'Velocity = rate of change of displacement; acceleration = rate of change of velocity.',
    'Graphs: gradient of s–t is velocity; gradient of v–t is acceleration; area under v–t is displacement.',
    'Uniform acceleration equations: v = u + at; s = ut + ½at²; v² = u² + 2as; s = ½(u + v)t.',
    'Free fall: acceleration g = 9.81 m s⁻²; measure g using light gates or a falling object with timing.',
    'Projectiles: horizontal and vertical motions are independent; horizontal velocity is constant (no air resistance), vertical acceleration is g.'
  ], [
    ['What does the area under a v–t graph represent?', 'Displacement.'],
    ['Why is horizontal velocity constant for a projectile?', 'No horizontal force acts (ignoring air resistance).'],
    ['Which suvat equation has no time?', 'v² = u² + 2as'],
    ['Acceleration of free fall near Earth?', '9.81 m s⁻²']
  ], [
    ['A ball is thrown horizontally at 10 m s⁻¹ from 20 m high (g = 10). Time to land:', ['1 s', '2 s', '4 s', '√2 s'], 1, '20 = ½ × 10 × t².'],
    ['Horizontal range in the case above:', ['10 m', '20 m', '40 m', '200 m'], 1, '10 × 2.'],
    ['v = 0 at the top of a vertical throw. The acceleration there is', ['0', 'g downward', 'g upward', 'undefined'], 1, 'Gravity still acts.']
  ]);

  N(c('Dynamics'), [
    'Newton’s first law: a body stays at rest or constant velocity unless a resultant force acts.',
    'Second law: F = ma, or more generally F = rate of change of momentum (Δp/Δt).',
    'Third law: if A exerts a force on B, B exerts an equal and opposite force of the same type on A.',
    'Momentum p = mv. Momentum is conserved in all collisions when no external force acts.',
    'Elastic collisions conserve kinetic energy (relative speed of approach = relative speed of separation); inelastic collisions do not.',
    'Weight W = mg acts at the centre of gravity. Drag increases with speed, leading to terminal velocity.'
  ], [
    ['State Newton’s third law.', 'Equal and opposite forces of the same type act on two different bodies.'],
    ['What is conserved in an elastic collision?', 'Momentum and kinetic energy.'],
    ['Define force using momentum.', 'Rate of change of momentum.'],
    ['What is terminal velocity?', 'Constant velocity reached when drag equals weight.']
  ], [
    ['A 2 kg ball at 3 m s⁻¹ hits a wall and rebounds at 3 m s⁻¹. Change in momentum:', ['0', '6 N s', '12 N s', '18 N s'], 2, '2 × 3 − (2 × −3).'],
    ['A 1 kg trolley at 4 m s⁻¹ sticks to a stationary 3 kg trolley. Final speed:', ['1 m s⁻¹', '1.33 m s⁻¹', '4 m s⁻¹', '0.75 m s⁻¹'], 0, '4 = 4v.'],
    ['Force needed to change momentum by 10 N s in 0.5 s:', ['5 N', '10 N', '20 N', '50 N'], 2, 'F = Δp/Δt.']
  ]);

  N(c('Forces, Density and Pressure'), [
    'Friction and drag oppose motion; drag increases with speed.',
    'Moment = force × perpendicular distance from the pivot. A couple is two equal antiparallel forces; torque = one force × separation.',
    'Equilibrium: resultant force zero and resultant moment zero (principle of moments). Use closed vector triangles for three forces.',
    'Density ρ = m/V.',
    'Pressure p = F/A; in a fluid Δp = ρgΔh.',
    'Upthrust is caused by the pressure difference between the top and bottom of an object; it equals the weight of fluid displaced (Archimedes).'
  ], [
    ['Conditions for equilibrium?', 'No resultant force and no resultant moment.'],
    ['What is a couple?', 'A pair of equal, opposite, parallel forces that produce rotation but no translation.'],
    ['What causes upthrust?', 'Greater fluid pressure at the bottom than the top of the object.'],
    ['Pressure at depth h in a fluid?', 'ρgh (plus atmospheric pressure for total).']
  ], [
    ['Pressure at 10 m depth in water (ρ = 1000, g = 9.81) due to the water:', ['9.81 kPa', '98.1 kPa', '981 kPa', '1000 Pa'], 1, '1000 × 9.81 × 10.'],
    ['A 30 N force acts 0.2 m from a pivot. Moment:', ['6 N m', '150 N m', '0.6 N m', '30 N m'], 0, '30 × 0.2.'],
    ['A block of 0.5 kg and volume 2 × 10⁻⁴ m³ has density', ['250', '2500', '1000', '0.0004'], 1, '0.5 ÷ 2 × 10⁻⁴ kg m⁻³.']
  ]);

  N(c('Work, Energy and Power'), [
    'Work done = force × displacement in the direction of the force (W = Fs cos θ).',
    'Energy is conserved; efficiency = useful output ÷ total input.',
    'Kinetic energy Ek = ½mv²; gravitational potential energy change ΔEp = mgΔh.',
    'Power = work done ÷ time = rate of energy transfer. Also P = Fv for a constant force at speed v.',
    'Gas work: W = pΔV when volume changes at constant pressure.',
    'Derive Ek = ½mv² from W = Fs and the equations of motion.'
  ], [
    ['Formula linking power, force and velocity?', 'P = Fv'],
    ['Work done by a gas expanding at constant pressure?', 'W = pΔV'],
    ['Define efficiency.', 'Useful energy output ÷ total energy input.'],
    ['Work done when force is perpendicular to motion?', 'Zero.']
  ], [
    ['A car with 2000 N drive force moves at 25 m s⁻¹. Power:', ['50 kW', '80 W', '5 kW', '500 kW'], 0, 'P = Fv.'],
    ['A 60 kg person climbs 5 m (g = 9.81). Gain in GPE:', ['300 J', '2943 J', '294 J', '29 430 J'], 1, 'mgh.'],
    ['A 1000 kg car at 20 m s⁻¹ has kinetic energy', ['20 kJ', '200 kJ', '400 kJ', '10 kJ'], 1, '½ × 1000 × 400.']
  ]);

  N(e('Mechanics'), [
    'Equations of uniformly accelerated motion; s–t and v–t graphs; projectile motion with independent components.',
    'Resolve and add vectors; free-body force diagrams.',
    'Newton’s laws; F = ma; weight W = mg.',
    'Momentum p = mv; conservation of linear momentum in one dimension.',
    'Moments and centre of gravity; principle of moments.',
    'Work W = FΔs; Ek = ½mv²; ΔEgrav = mgΔh; power P = W/t; efficiency.',
    'Conservation of energy problems, including falling objects and rolling down slopes.'
  ], [
    ['What is a free-body force diagram?', 'A diagram showing all forces acting on one object.'],
    ['How do you treat projectile motion?', 'Resolve into horizontal (constant velocity) and vertical (acceleration g) motion separately.'],
    ['State the principle of moments.', 'For equilibrium, clockwise moments equal anticlockwise moments about any point.'],
    ['Define power.', 'Rate of doing work, P = W/t.']
  ], [
    ['A 0.5 kg ball falls from 5 m (g = 9.81, no air resistance). Speed at the ground:', ['9.9 m s⁻¹', '7.0 m s⁻¹', '49 m s⁻¹', '5 m s⁻¹'], 0, 'v = √(2gh).'],
    ['20 N at 60° above horizontal. Horizontal component:', ['10 N', '17.3 N', '20 N', '34.6 N'], 0, '20 cos 60°.'],
    ['A 3 kg object accelerates at 2 m s⁻². Resultant force:', ['1.5 N', '5 N', '6 N', '9 N'], 2, 'F = ma.']
  ]);

  N(o('Mechanics and Materials'), [
    'Scalars and vectors; resolve forces; equilibrium with moments and couples.',
    'Motion: suvat, graphs, projectiles, terminal speed and the effect of air resistance.',
    'Newton’s laws, momentum, impulse (area under F–t graph), elastic and inelastic collisions.',
    'Work, energy and power: W = Fs cos θ, P = Fv, efficiency.',
    'Density ρ = m/V. Hooke’s law F = kΔL; elastic potential energy = ½FΔL.',
    'Stress = F/A, strain = ΔL/L, Young modulus E = stress/strain. Stress–strain graphs show elastic limit, yield point and breaking stress.',
    'Ductile, brittle and plastic behaviour; loading and unloading curves for rubber show hysteresis.'
  ], [
    ['What does the area under an F–t graph give?', 'Impulse (change in momentum).'],
    ['Define Young modulus.', 'Tensile stress ÷ tensile strain.'],
    ['Elastic potential energy in a stretched spring?', '½FΔL = ½kΔL²'],
    ['What is a brittle material?', 'One that breaks with little or no plastic deformation.']
  ], [
    ['A wire 2 m long stretches 1 mm under 100 N, area 1 × 10⁻⁶ m². Young modulus:', ['2 × 10¹¹ Pa', '1 × 10⁸ Pa', '5 × 10¹⁰ Pa', '2 × 10⁸ Pa'], 0, 'Stress 10⁸, strain 5 × 10⁻⁴.'],
    ['Spring constant 200 N m⁻¹ stretched 0.1 m. Stored energy:', ['1 J', '2 J', '10 J', '20 J'], 0, '½ × 200 × 0.01.'],
    ['Impulse of a 50 N force for 0.2 s:', ['10 N s', '250 N s', '0.004 N s', '50 N s'], 0, 'FΔt.']
  ]);

  N([c('Deformation of Solids'), e('Materials')], [
    'Tensile forces stretch; compressive forces squash.',
    'Hooke’s law: F = kx up to the limit of proportionality. Springs in series and parallel change the effective k.',
    'Stress σ = F/A (Pa); strain ε = x/L (no unit); Young modulus E = σ/ε.',
    'Elastic deformation is reversible; plastic deformation is permanent.',
    'Elastic potential energy = area under the F–x graph = ½Fx (within the Hooke’s law region).',
    'Measure Young modulus with a long wire, a micrometer for diameter and a vernier or travelling microscope for extension.',
    'Fluids (Edexcel): density, upthrust, Stokes’ law F = 6πηrv for small spheres in laminar flow; viscosity falls as temperature rises.'
  ], [
    ['Define strain.', 'Extension ÷ original length.'],
    ['Difference between elastic and plastic deformation?', 'Elastic returns to original shape when unloaded; plastic does not.'],
    ['How is energy stored found from a force–extension graph?', 'Area under the graph.'],
    ['State Stokes’ law.', 'Drag on a sphere F = 6πηrv in laminar flow.']
  ], [
    ['Two springs of k = 100 N m⁻¹ in parallel have effective k', ['50', '100', '200', '400'], 2, 'k adds in parallel.'],
    ['Stress when 500 N acts on 2 × 10⁻⁶ m²:', ['2.5 × 10⁸ Pa', '1 × 10⁻³ Pa', '1000 Pa', '2.5 × 10⁶ Pa'], 0, '500 ÷ 2 × 10⁻⁶.'],
    ['Viscosity of oil as it warms:', ['increases', 'decreases', 'stays the same', 'becomes zero'], 1, 'Warmer liquids flow more easily.']
  ]);

  N([c('Waves'), e('Waves')], [
    'Progressive waves transfer energy without transferring matter. Terms: displacement, amplitude, wavelength, period, frequency, phase difference.',
    'v = fλ and f = 1/T. Intensity ∝ amplitude² and is power per unit area.',
    'Transverse waves can be polarised; longitudinal waves cannot. Malus’s law: I = I₀cos²θ (CIE).',
    'Doppler effect: observed frequency f₀ = fₛv/(v ± vₛ) for a moving source (CIE).',
    'Electromagnetic spectrum: all travel at 3.00 × 10⁸ m s⁻¹ in a vacuum; know orders of wavelength.',
    'Refraction: n = c/v; n₁ sin θ₁ = n₂ sin θ₂; total internal reflection when θ > critical angle (sin C = 1/n) (Edexcel).',
    'Photoelectric effect and wave–particle duality (Edexcel AS): E = hf; hf = φ + ½mv²max.'
  ], [
    ['Relationship between intensity and amplitude?', 'Intensity ∝ amplitude².'],
    ['Why can sound not be polarised?', 'It is longitudinal.'],
    ['Formula for refractive index?', 'n = c/v'],
    ['What happens to observed frequency as a source approaches?', 'It increases.']
  ], [
    ['Amplitude doubles. Intensity becomes', ['2×', '4×', '½×', 'unchanged'], 1, 'I ∝ A².'],
    ['Polarised light at 60° to a polariser: transmitted fraction', ['0.5', '0.25', '0.75', '0.87'], 1, 'cos² 60° = 0.25.'],
    ['Light enters glass (n = 1.5). Speed in glass:', ['2 × 10⁸ m s⁻¹', '4.5 × 10⁸ m s⁻¹', '3 × 10⁸ m s⁻¹', '1.5 × 10⁸ m s⁻¹'], 0, 'c ÷ n.']
  ]);

  N(c('Superposition'), [
    'Principle of superposition: when waves meet, the resultant displacement is the sum of the individual displacements.',
    'Stationary waves form from two waves of the same frequency travelling in opposite directions; nodes and antinodes form, separated by λ/2.',
    'Stationary waves on strings and in air columns; measure speed of sound using resonance tubes.',
    'Diffraction: spreading of waves through gaps or round edges; most noticeable when gap ≈ λ.',
    'Interference needs coherent sources (constant phase difference). Path difference nλ gives constructive, (n + ½)λ destructive.',
    'Double slit: λ = ax/D. Diffraction grating: d sin θ = nλ.'
  ], [
    ['What are coherent sources?', 'Sources with the same frequency and a constant phase difference.'],
    ['Distance between adjacent nodes?', 'λ/2'],
    ['Grating equation?', 'd sin θ = nλ'],
    ['Condition for destructive interference?', 'Path difference of (n + ½)λ.']
  ], [
    ['Slits 0.5 mm apart, screen 2 m, fringe spacing 2.4 mm. λ =', ['600 nm', '480 nm', '240 nm', '1200 nm'], 0, 'λ = ax/D = 0.5×10⁻³ × 2.4×10⁻³ ÷ 2.'],
    ['Grating with 500 lines/mm, λ = 500 nm. First order angle:', ['14.5°', '30°', '15°', '0.25°'], 0, 'd = 2 × 10⁻⁶ m; sin θ = 0.25.'],
    ['A string fixed at both ends vibrating in its fundamental has length', ['λ/4', 'λ/2', 'λ', '2λ'], 1, 'Node to node.']
  ]);

  N(o('Oscillations and Waves'), [
    'Progressive waves: v = fλ; transverse and longitudinal; polarisation shows light is transverse (used in sunglasses and aerials).',
    'Superposition, stationary waves, nodes and antinodes; first harmonic on a string f = (1/2L)√(T/μ).',
    'Interference: Young’s double slit w = λD/s; coherent laser light; safety with lasers.',
    'Diffraction gratings d sin θ = nλ; single-slit diffraction pattern with a wide central maximum.',
    'Refraction, refractive index, Snell’s law, total internal reflection and optical fibres (core and cladding, material and modal dispersion).',
    'Simple harmonic motion basics: a ∝ −x, period independent of amplitude.'
  ], [
    ['Why is cladding used in optical fibres?', 'Its lower refractive index allows total internal reflection and protects the core.'],
    ['First harmonic frequency of a string?', 'f = (1/2L)√(T/μ)'],
    ['What is modal dispersion?', 'Light rays taking different paths arrive at different times, spreading the pulse.'],
    ['Defining condition for SHM?', 'Acceleration ∝ −displacement.']
  ], [
    ['Core n = 1.50, cladding n = 1.45. Critical angle:', ['75.2°', '41.8°', '60°', '14.8°'], 0, 'sin C = 1.45/1.50.'],
    ['Doubling tension on a string makes f multiply by', ['2', '√2', '4', '½'], 1, 'f ∝ √T.'],
    ['Central maximum of single-slit diffraction is', ['same width as others', 'twice as wide as others', 'dark', 'narrowest'], 1, 'It spans between the first minima on each side.']
  ]);

  N([c('Electricity'), o('Electricity'), e('Electricity')], [
    'Current I = ΔQ/Δt; in a conductor I = nAvq. Charge is quantised in units of e = 1.60 × 10⁻¹⁹ C.',
    'Potential difference is energy per unit charge V = W/Q; emf is the energy transferred into electrical energy per unit charge by a source.',
    'Resistance R = V/I; power P = IV = I²R = V²/R.',
    'Resistivity: R = ρL/A. Ohmic conductors have constant R at constant temperature; filament lamps, diodes and thermistors are non-ohmic.',
    'Thermistor (NTC) resistance falls as temperature rises; LDR resistance falls as light intensity rises.',
    'Internal resistance: E = V + Ir, so terminal pd falls as current increases. Plot V against I: gradient −r, intercept E.',
    'Series resistors add; parallel 1/R = 1/R₁ + 1/R₂. Potential dividers give Vout = Vin × R₂/(R₁ + R₂).'
  ], [
    ['Formula for drift velocity?', 'I = nAvq'],
    ['Define emf.', 'Energy transferred to electrical energy per unit charge by the source.'],
    ['How does terminal pd change as current increases?', 'It falls because of the lost volts Ir.'],
    ['Resistivity formula?', 'ρ = RA/L']
  ], [
    ['A 1.5 V cell, r = 0.5 Ω, drives 1 A. Terminal pd:', ['0.5 V', '1.0 V', '1.5 V', '2.0 V'], 1, 'V = E − Ir.'],
    ['Wire: ρ = 1.7 × 10⁻⁸ Ω m, L = 10 m, A = 1 × 10⁻⁶ m². R =', ['0.17 Ω', '1.7 Ω', '17 Ω', '0.017 Ω'], 0, 'ρL/A.'],
    ['Potential divider 2 kΩ and 3 kΩ across 10 V. Pd across 3 kΩ:', ['4 V', '6 V', '3 V', '10 V'], 1, '10 × 3/5.']
  ]);

  N(c('D.C. Circuits'), [
    'Kirchhoff’s first law: sum of currents into a junction equals sum out (conservation of charge).',
    'Kirchhoff’s second law: sum of emfs = sum of pds around any loop (conservation of energy).',
    'Derive series and parallel resistor formulas from Kirchhoff’s laws.',
    'Potential dividers with thermistors or LDRs make sensors; output changes with temperature or light.',
    'Potentiometers compare emfs using a balance point where no current flows in the galvanometer.',
    'Internal resistance reduces terminal pd; maximum power is delivered when the load resistance equals the internal resistance.'
  ], [
    ['Which conservation law gives Kirchhoff’s first law?', 'Conservation of charge.'],
    ['Which gives the second law?', 'Conservation of energy.'],
    ['Why is a potentiometer accurate at balance?', 'No current is drawn from the cell being measured.'],
    ['Condition for maximum power transfer?', 'Load resistance equals internal resistance.']
  ], [
    ['3 A enters a junction; one branch carries 1.2 A. The other branch:', ['1.2 A', '1.8 A', '3 A', '4.2 A'], 1, 'Kirchhoff’s first law.'],
    ['Three 6 Ω resistors in parallel:', ['2 Ω', '3 Ω', '6 Ω', '18 Ω'], 0, '1/R = 3/6.'],
    ['In a thermistor–fixed resistor divider, output across the fixed resistor when temperature rises:', ['rises', 'falls', 'unchanged', 'zero'], 0, 'Thermistor R falls, so it takes a smaller share.']
  ]);

  N([c('Particle Physics'), o('Particles, Radiation and Radioactivity'), e2('Particles')], [
    'Rutherford scattering showed a small, dense, positive nucleus. Nucleon number A, proton number Z; isotopes.',
    'Alpha (helium nucleus), β⁻ (electron and antineutrino), β⁺ (positron and neutrino), γ (photon). Antiparticles have the same mass but opposite charge.',
    'Fundamental particles: quarks (up +⅔e, down −⅓e, strange −⅓e…) and leptons (electron, muon, neutrinos).',
    'Hadrons: baryons (three quarks, e.g. proton uud, neutron udd) and mesons (quark–antiquark).',
    'In β⁻ decay a down quark becomes an up quark (weak interaction).',
    'Conservation laws: charge, baryon number, lepton number and (in strong interactions) strangeness.',
    'Photon energy E = hf; pair production and annihilation. Particle accelerators (linac, cyclotron) and detectors (Edexcel A2).'
  ], [
    ['Quark composition of a neutron?', 'udd'],
    ['What changes in β⁻ decay at quark level?', 'A down quark changes into an up quark.'],
    ['What is a meson?', 'A hadron made of a quark and an antiquark.'],
    ['Which quantity is not conserved in weak interactions?', 'Strangeness.']
  ], [
    ['Charge of a uud combination:', ['0', '+1e', '+2e', '−1e'], 1, '⅔ + ⅔ − ⅓.'],
    ['Particle emitted with a positron in β⁺ decay:', ['antineutrino', 'neutrino', 'proton', 'photon only'], 1, 'Lepton number is conserved.'],
    ['Baryon number of a meson:', ['0', '1', '−1', '⅓'], 0, '+⅓ − ⅓.']
  ]);
})(window.StudyApp.notes.N);
