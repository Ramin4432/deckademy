/* O Level / International GCSE Physics: CIE 5054, Oxford AQA 9203, Edexcel 4PH1 */
(function (N) {
  const cie = (t) => `cie/o/physics/-/${t}`;
  const oxa = (t) => `oxaqa/o/physics/-/${t}`;
  const ed = (t) => `edexcel/o/physics/-/${t}`;

  N(cie('Motion, Forces and Energy'), [
    'Speed = distance ÷ time. Velocity is speed in a stated direction, so it is a vector.',
    'Acceleration = change in velocity ÷ time taken, in m/s². On a velocity–time graph the gradient is acceleration and the area under the line is distance travelled.',
    'Resultant force F = ma. Balanced forces mean constant velocity (or rest); unbalanced forces change speed or direction.',
    'Weight W = mg, with g ≈ 9.8 N/kg on Earth. Mass stays the same everywhere; weight depends on the gravitational field.',
    'Momentum p = mv. In a collision or explosion total momentum is conserved. Impulse = FΔt = change in momentum.',
    'Work done = force × distance moved in the direction of the force. Power = work done ÷ time = energy transferred ÷ time.',
    'Kinetic energy = ½mv². Change in gravitational potential energy = mgΔh. Efficiency = useful energy output ÷ total energy input.',
    'Pressure = force ÷ area. Pressure in a liquid = ρgh, so it increases with depth and density.'
  ], [
    ['What does the gradient of a distance–time graph show?', 'The speed of the object.'],
    ['State the equation linking force, mass and acceleration.', 'F = ma (resultant force = mass × acceleration).'],
    ['What is the principle of conservation of momentum?', 'In a closed system the total momentum before an event equals the total momentum after it.'],
    ['How is the pressure under a liquid calculated?', 'p = ρgh: density × gravitational field strength × depth.']
  ], [
    ['A 2 kg trolley accelerates at 3 m/s². What is the resultant force on it?', ['1.5 N', '5 N', '6 N', '9 N'], 2, 'F = ma = 2 × 3 = 6 N.'],
    ['Which quantity is found from the area under a velocity–time graph?', ['Acceleration', 'Distance travelled', 'Force', 'Momentum'], 1, 'Area under a v–t graph = velocity × time = distance.'],
    ['A 0.5 kg ball moves at 4 m/s. What is its kinetic energy?', ['1 J', '2 J', '4 J', '8 J'], 2, 'KE = ½ × 0.5 × 4² = 4 J.']
  ]);

  N([ed('Forces and Motion'), oxa('Forces and their Effects')], [
    'Scalars have size only (speed, mass, energy); vectors have size and direction (velocity, force, momentum).',
    'Average speed = distance ÷ time; acceleration a = (v − u) ÷ t. Equation for uniform acceleration: v² = u² + 2as.',
    'Newton’s first law: with no resultant force, an object stays at rest or moves at constant velocity. Second law: F = ma.',
    'Weight W = mg. Terminal velocity is reached when air resistance (drag) grows to equal the weight, so the resultant force is zero.',
    'Stopping distance = thinking distance + braking distance. Tiredness, alcohol and phones increase thinking distance; wet roads, worn tyres and speed increase braking distance.',
    'Hooke’s law: extension is proportional to force (F = kx) up to the limit of proportionality.',
    'Moment = force × perpendicular distance from the pivot. In equilibrium, clockwise moments = anticlockwise moments.',
    'Momentum p = mv is conserved in collisions. Force = rate of change of momentum, which is why crumple zones and air bags increase stopping time to reduce force.'
  ], [
    ['What is terminal velocity?', 'The constant top speed reached when drag equals weight, so the resultant force is zero.'],
    ['Give the two parts of stopping distance.', 'Thinking distance and braking distance.'],
    ['State Hooke’s law.', 'The extension of a spring is directly proportional to the force applied, up to the limit of proportionality.'],
    ['How do you calculate a moment?', 'Force × perpendicular distance from the pivot (N m).']
  ], [
    ['A car goes from 0 to 20 m/s in 5 s. What is its acceleration?', ['4 m/s²', '5 m/s²', '25 m/s²', '100 m/s²'], 0, 'a = (20 − 0) ÷ 5 = 4 m/s².'],
    ['A spring has k = 50 N/m. What force stretches it by 0.1 m?', ['0.5 N', '5 N', '50 N', '500 N'], 1, 'F = kx = 50 × 0.1 = 5 N.'],
    ['Why do air bags reduce injuries?', ['They reduce the change in momentum', 'They increase the time to stop, so the force is smaller', 'They increase the mass of the passenger', 'They stop the car sooner'], 1, 'Force = change in momentum ÷ time; a longer time means a smaller force.']
  ]);

  N([cie('Thermal Physics'), oxa('Particle Model of Matter'), ed('Solids, Liquids and Gases')], [
    'Solids: particles close together in a fixed pattern, vibrating. Liquids: close but able to move past each other. Gases: far apart, moving fast and randomly.',
    'Density ρ = mass ÷ volume. Measure irregular solids by displacement of water in a measuring cylinder.',
    'Gas pressure comes from particles hitting the container walls. Heating a gas makes particles move faster, so pressure rises at constant volume.',
    'For a fixed mass of gas at constant temperature, pV = constant (Boyle’s law). Absolute zero is −273 °C (0 K), where particles have least kinetic energy.',
    'Specific heat capacity: energy needed to raise 1 kg by 1 °C. ΔE = mcΔθ.',
    'Specific latent heat: energy needed to change state of 1 kg with no change in temperature. E = mL (fusion for melting, vaporisation for boiling).',
    'Evaporation cools a liquid because the most energetic particles escape from the surface. It is faster with higher temperature, larger surface area and moving air.',
    'Thermal energy moves by conduction (particle vibrations and free electrons), convection (density changes in fluids) and radiation (infrared, needs no medium).'
  ], [
    ['Define specific heat capacity.', 'The energy needed to raise the temperature of 1 kg of a substance by 1 °C.'],
    ['Why does temperature stay constant while ice melts?', 'The energy supplied breaks bonds between particles (latent heat) instead of increasing their kinetic energy.'],
    ['What causes gas pressure?', 'Gas particles colliding with the walls of the container.'],
    ['Convert 27 °C to kelvin.', '300 K (add 273).']
  ], [
    ['How much energy heats 2 kg of water (c = 4200 J/kg°C) by 5 °C?', ['8 400 J', '21 000 J', '42 000 J', '84 000 J'], 2, 'ΔE = mcΔθ = 2 × 4200 × 5 = 42 000 J.'],
    ['A gas at 100 kPa is squeezed to half its volume at constant temperature. The new pressure is', ['50 kPa', '100 kPa', '150 kPa', '200 kPa'], 3, 'pV is constant, so halving V doubles p.'],
    ['Which method of thermal energy transfer can happen through a vacuum?', ['Conduction', 'Convection', 'Radiation', 'Evaporation'], 2, 'Infrared radiation is an electromagnetic wave and needs no medium.']
  ]);

  N([cie('Waves'), oxa('Waves'), ed('Waves')], [
    'Transverse waves vibrate at right angles to the direction of travel (light, water ripples). Longitudinal waves vibrate along it (sound), with compressions and rarefactions.',
    'Wave speed v = fλ. Frequency f = 1 ÷ period T. Amplitude is the maximum displacement from rest.',
    'Reflection: angle of incidence = angle of reflection. Refraction: waves change speed and bend when entering a new medium.',
    'Refractive index n = sin i ÷ sin r. Total internal reflection happens when light in a denser medium meets the boundary above the critical angle, where sin c = 1 ÷ n. Used in optical fibres.',
    'The electromagnetic spectrum, in order of increasing frequency: radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma. All travel at 3 × 10⁸ m/s in a vacuum.',
    'Sound needs a medium. Humans hear about 20 Hz to 20 kHz; ultrasound is above 20 kHz and is used in scanning and sonar.',
    'Converging lenses bring parallel rays to a principal focus. A real image can be projected; a virtual image cannot.',
    'Diffraction is the spreading of waves through a gap or round an obstacle; it is greatest when the gap is about the same size as the wavelength.'
  ], [
    ['State the wave equation.', 'Wave speed = frequency × wavelength (v = fλ).'],
    ['Give two conditions for total internal reflection.', 'Light travels from a denser to a less dense medium, and the angle of incidence is greater than the critical angle.'],
    ['Which electromagnetic waves have the highest frequency?', 'Gamma rays.'],
    ['Is sound transverse or longitudinal?', 'Longitudinal.']
  ], [
    ['A wave has frequency 50 Hz and wavelength 2 m. What is its speed?', ['25 m/s', '52 m/s', '100 m/s', '200 m/s'], 2, 'v = fλ = 50 × 2 = 100 m/s.'],
    ['Glass has refractive index 1.5. What is the critical angle (approximately)?', ['30°', '42°', '48°', '60°'], 1, 'sin c = 1 ÷ 1.5 = 0.667, so c ≈ 42°.'],
    ['Which list is in order of increasing wavelength?', ['Gamma, X-ray, visible, radio', 'Radio, visible, X-ray, gamma', 'Visible, gamma, radio, X-ray', 'X-ray, radio, gamma, visible'], 0, 'Wavelength increases from gamma to radio.']
  ]);

  N([cie('Electricity and Magnetism'), oxa('Electricity and Magnetism')], [
    'Current I is the rate of flow of charge: Q = It. Potential difference V is energy transferred per unit charge: V = W ÷ Q.',
    'Resistance R = V ÷ I. A filament lamp’s resistance rises as it heats; a diode lets current flow one way only; an LDR’s resistance falls in light; a thermistor’s falls as it gets hotter.',
    'Series circuits: same current everywhere, voltages add, total R = R₁ + R₂. Parallel: same voltage across each branch, currents add, total resistance is less than the smallest branch.',
    'Power P = IV = I²R. Energy E = Pt; electricity bills use kilowatt-hours (kW h).',
    'Like magnetic poles repel, unlike attract. Field lines run from N to S. A current in a wire creates a circular magnetic field; a solenoid’s field is like a bar magnet’s.',
    'Motor effect: a current-carrying wire in a magnetic field feels a force. Fleming’s left-hand rule gives the direction. Force increases with current, field strength and length of wire.',
    'Electromagnetic induction: a changing magnetic field through a coil induces a voltage. More turns, a stronger magnet or faster movement give a larger voltage.',
    'Transformers work only with a.c.: Vp ÷ Vs = Np ÷ Ns. Step-up transformers raise voltage for transmission to cut current and energy losses.'
  ], [
    ['Define potential difference.', 'The energy transferred per unit charge between two points (V = W ÷ Q).'],
    ['What happens to an LDR’s resistance as light gets brighter?', 'It decreases.'],
    ['What does Fleming’s left-hand rule show?', 'The direction of the force on a current-carrying wire in a magnetic field (the motor effect).'],
    ['Why is electricity transmitted at high voltage?', 'For the same power, the current is lower, so less energy is lost as heat in the cables.']
  ], [
    ['A 12 V supply drives 2 A through a resistor. What is its resistance?', ['0.17 Ω', '6 Ω', '14 Ω', '24 Ω'], 1, 'R = V ÷ I = 12 ÷ 2 = 6 Ω.'],
    ['Two 4 Ω resistors are in parallel. What is the total resistance?', ['1 Ω', '2 Ω', '4 Ω', '8 Ω'], 1, '1/R = 1/4 + 1/4 = 1/2, so R = 2 Ω.'],
    ['A transformer has 100 primary turns and 500 secondary turns. With 20 V in, the output is', ['4 V', '20 V', '100 V', '500 V'], 2, 'Vs = Vp × Ns ÷ Np = 20 × 5 = 100 V.']
  ]);

  N(ed('Electricity'), [
    'Mains electricity is a.c.; batteries give d.c. Plugs have live (brown), neutral (blue) and earth (green and yellow) wires; fuses and circuit breakers break the circuit if current is too large.',
    'Earthing and double insulation stop metal cases becoming live. A fuse should be rated just above the normal current.',
    'Power P = IV; energy transferred E = IVt.',
    'Charge Q = It; energy transferred = QV. Current is a flow of charge (electrons in metals).',
    'V = IR. Current–voltage graphs: straight line for a fixed resistor, curve for a filament lamp, current one way only for a diode.',
    'Series: current the same, voltages share. Parallel: voltage the same, currents split. Adding resistors in parallel lowers total resistance.',
    'LDR resistance falls with more light; thermistor resistance falls as temperature rises. Both are used in sensing circuits.',
    'Static electricity: rubbing insulators transfers electrons. Like charges repel; unlike charges attract. Uses include photocopiers; sparks can be dangerous when refuelling.'
  ], [
    ['What colour is the live wire in a UK plug?', 'Brown.'],
    ['What does a fuse do?', 'It melts and breaks the circuit when the current is larger than its rating.'],
    ['State the link between charge, current and time.', 'Q = It.'],
    ['How does charging by friction work?', 'Electrons are rubbed off one insulator onto another, leaving one negative and one positive.']
  ], [
    ['A 230 V kettle draws 10 A. What is its power?', ['23 W', '230 W', '2300 W', '23 000 W'], 2, 'P = IV = 10 × 230 = 2300 W.'],
    ['A current of 2 A flows for 30 s. How much charge passes?', ['15 C', '32 C', '60 C', '120 C'], 2, 'Q = It = 2 × 30 = 60 C.'],
    ['Which wire is connected to the metal case of an appliance for safety?', ['Live', 'Neutral', 'Earth', 'Fuse'], 2, 'The earth wire carries current to ground if the case becomes live.']
  ]);

  N(ed('Magnetism and Electromagnetism'), [
    'Magnetic materials include iron, steel, cobalt and nickel. Soft iron magnetises and demagnetises easily (used in electromagnets); steel keeps its magnetism (permanent magnets).',
    'Field lines go from north to south; closer lines mean a stronger field. Plot them with a compass or iron filings.',
    'A current produces a magnetic field. The field round a solenoid is like a bar magnet; adding an iron core makes it much stronger.',
    'Motor effect: force on a current in a magnetic field, direction by Fleming’s left-hand rule. A d.c. motor uses a split-ring commutator to keep it turning.',
    'Loudspeakers use the motor effect: a changing current in a coil moves a cone to make sound.',
    'Electromagnetic induction: moving a wire through a field, or changing the field in a coil, induces a voltage. Generators use slip rings to give a.c.',
    'Transformers: Vp ÷ Vs = Np ÷ Ns. For an ideal transformer, Vp × Ip = Vs × Is (power in = power out).',
    'The National Grid uses step-up transformers for transmission and step-down transformers for homes.'
  ], [
    ['Why is soft iron used in electromagnets?', 'It magnetises strongly and loses its magnetism as soon as the current stops.'],
    ['What does a split-ring commutator do?', 'It reverses the current in the coil every half turn so a d.c. motor keeps turning the same way.'],
    ['Name three ways to increase an induced voltage.', 'Move faster, use a stronger magnet, use more turns of wire.'],
    ['Why do transformers need a.c.?', 'Only a changing current gives the changing magnetic field needed to induce a voltage.']
  ], [
    ['A step-down transformer changes 230 V to 23 V. The turns ratio Np : Ns is', ['1 : 10', '10 : 1', '1 : 23', '23 : 1'], 1, 'Vp ÷ Vs = 230 ÷ 23 = 10, so Np : Ns = 10 : 1.'],
    ['Which device uses the motor effect?', ['Transformer', 'Generator', 'Loudspeaker', 'Microphone'], 2, 'A loudspeaker coil feels a force in the magnet’s field.'],
    ['In an ideal transformer, Vp = 240 V, Ip = 0.5 A, Vs = 12 V. What is Is?', ['0.025 A', '5 A', '10 A', '20 A'], 2, 'Vp Ip = Vs Is, so Is = 240 × 0.5 ÷ 12 = 10 A.']
  ]);

  N([oxa('Energy'), ed('Energy Resources and Energy Transfers')], [
    'Energy is stored as kinetic, gravitational potential, elastic, chemical, thermal, nuclear and so on. It is transferred by heating, forces, electric current and waves.',
    'Energy is conserved: it cannot be created or destroyed, only transferred. Wasted energy usually spreads out as heat.',
    'Efficiency = useful energy output ÷ total energy input (× 100 for %). Sankey diagrams show the useful and wasted parts.',
    'Work done = force × distance; power = work done ÷ time (watts). KE = ½mv²; GPE = mgh.',
    'Non-renewable: coal, oil, gas, nuclear. Reliable, but they run out; fossil fuels release CO₂.',
    'Renewable: wind, solar, hydroelectric, tidal, waves, geothermal, biofuel. They do not run out, but some depend on weather and have high set-up costs.',
    'Reduce heat loss with insulation: loft and cavity wall insulation, double glazing and draught excluders reduce conduction and convection.'
  ], [
    ['State the law of conservation of energy.', 'Energy cannot be created or destroyed, only transferred from one store to another.'],
    ['How is efficiency calculated?', 'Useful energy output ÷ total energy input.'],
    ['Give one advantage and one disadvantage of wind power.', 'Renewable with no fuel cost; but unreliable when the wind drops and can spoil views.'],
    ['What is the unit of power?', 'The watt (W), equal to 1 joule per second.']
  ], [
    ['A motor uses 500 J and gives 400 J of useful work. Its efficiency is', ['20%', '40%', '80%', '125%'], 2, '400 ÷ 500 = 0.8 = 80%.'],
    ['A 2 kg book is lifted 1.5 m (g = 10 N/kg). Its gain in GPE is', ['3 J', '15 J', '20 J', '30 J'], 3, 'GPE = mgh = 2 × 10 × 1.5 = 30 J.'],
    ['Which is a renewable energy resource?', ['Natural gas', 'Uranium', 'Geothermal', 'Coal'], 2, 'Geothermal heat from the Earth will not run out.']
  ]);

  N(oxa('Generating and Distributing Electricity and Household Use'), [
    'Most power stations burn fuel or use nuclear fission to boil water; steam turns a turbine, which turns a generator.',
    'The National Grid links power stations to homes. Step-up transformers raise the voltage (to hundreds of kV) so current, and heat loss in cables, is low; step-down transformers reduce it for homes.',
    'Mains supply is a.c. (in the UK about 230 V, 50 Hz). Batteries give d.c.',
    'Three-core cable: live (brown) carries the voltage, neutral (blue) completes the circuit, earth (green and yellow) is a safety wire.',
    'Fuses and circuit breakers cut the supply if the current gets too high. Earthing prevents a metal case from giving a shock.',
    'Energy transferred E = Pt. In kW h: power in kW × time in hours. Cost = kW h used × price per kW h.',
    'Power P = IV and P = I²R. High current in thin wires causes heating, which is why appliances need correctly rated cables.'
  ], [
    ['What turns the generator in a coal-fired power station?', 'A turbine driven by high-pressure steam.'],
    ['Why does the National Grid use very high voltages?', 'It keeps the current low, so less energy is wasted heating the cables.'],
    ['What is a kilowatt-hour?', 'The energy transferred by a 1 kW appliance in 1 hour (3.6 MJ).'],
    ['What does a circuit breaker do?', 'It switches off the circuit automatically when the current is too large.']
  ], [
    ['A 2 kW heater runs for 3 hours. How many kW h does it use?', ['0.67', '1.5', '5', '6'], 3, 'E = 2 kW × 3 h = 6 kW h.'],
    ['At 15p per kW h, what does 6 kW h cost?', ['9p', '21p', '60p', '90p'], 3, '6 × 15p = 90p.'],
    ['Which wire carries the alternating voltage from the supply?', ['Earth', 'Neutral', 'Live', 'Fuse'], 2, 'The live wire is at the supply voltage.']
  ]);

  N([cie('Nuclear Physics'), oxa('Nuclear Physics'), ed('Radioactivity and Particles')], [
    'An atom has a nucleus of protons and neutrons, with electrons around it. Nucleon number A = protons + neutrons; proton number Z = protons. Isotopes have the same Z but different numbers of neutrons.',
    'Alpha (α): a helium nucleus, highly ionising, stopped by paper. Beta (β): a fast electron, stopped by a few mm of aluminium. Gamma (γ): an electromagnetic wave, reduced by thick lead.',
    'In alpha decay A falls by 4 and Z by 2. In beta decay a neutron becomes a proton: A stays the same and Z rises by 1. Gamma emission changes neither.',
    'Half-life is the time for half the undecayed nuclei (or the activity) to halve. Decay is random, so we can only predict averages.',
    'Background radiation comes from rocks (radon), cosmic rays, food and medical sources. Subtract it from readings.',
    'Uses: smoke alarms (alpha), thickness gauges (beta), sterilising and tracers (gamma). Safety: limit exposure time, keep distance, use shielding.',
    'Fission: a neutron splits a large nucleus (uranium-235), releasing energy and more neutrons for a chain reaction. Fusion joins light nuclei (in stars) and releases even more energy.',
    'Rutherford’s alpha scattering showed the atom is mostly empty space with a small, dense, positive nucleus.'
  ], [
    ['What is an isotope?', 'An atom of the same element with a different number of neutrons.'],
    ['Which radiation is the most ionising?', 'Alpha.'],
    ['Define half-life.', 'The time taken for half the radioactive nuclei in a sample to decay (or for its activity to halve).'],
    ['What did the alpha scattering experiment show?', 'Atoms have a tiny, dense, positively charged nucleus and are mostly empty space.']
  ], [
    ['A sample has activity 800 Bq and half-life 2 days. After 6 days its activity is', ['100 Bq', '200 Bq', '266 Bq', '400 Bq'], 0, 'Three half-lives: 800 → 400 → 200 → 100 Bq.'],
    ['Radium-226 (Z = 88) emits an alpha particle. The new nucleus has', ['A 226, Z 86', 'A 222, Z 86', 'A 222, Z 88', 'A 226, Z 89'], 1, 'Alpha removes 4 from A and 2 from Z.'],
    ['Which radiation can pass through paper but is stopped by aluminium?', ['Alpha', 'Beta', 'Gamma', 'Neutrons'], 1, 'Beta particles are stopped by a few mm of aluminium.']
  ]);

  N([cie('Space Physics'), oxa('Space Physics'), ed('Astrophysics')], [
    'The Earth spins on its axis once a day (day and night) and orbits the Sun once a year. Its tilted axis causes the seasons. The Moon orbits Earth in about a month, showing phases.',
    'The Solar System: the Sun, eight planets, dwarf planets, moons, asteroids and comets. Inner planets are small and rocky; outer planets are large gas giants.',
    'Gravity provides the force for orbits. Orbital speed v = 2πr ÷ T. Comets have very elliptical orbits and move fastest near the Sun.',
    'Stars form from clouds of dust and gas (nebulae) pulled together by gravity until fusion starts. A star like the Sun becomes a red giant, then a white dwarf.',
    'Massive stars become red supergiants, explode as supernovae and leave a neutron star or black hole.',
    'The colour of a star shows its surface temperature: blue stars are hottest, red stars coolest.',
    'Galaxies are huge groups of stars; ours is the Milky Way. Light from distant galaxies is red-shifted, showing they are moving away.',
    'Redshift and the cosmic microwave background radiation support the Big Bang theory: the Universe began about 13.8 billion years ago and is expanding.'
  ], [
    ['What causes the seasons on Earth?', 'The tilt of Earth’s axis, which changes how directly sunlight hits each hemisphere through the year.'],
    ['What starts a star shining?', 'Gravity squeezes gas until the core is hot enough for hydrogen nuclei to fuse.'],
    ['What is redshift?', 'An increase in the wavelength of light from galaxies moving away from us.'],
    ['Give two pieces of evidence for the Big Bang.', 'Red-shift of distant galaxies and the cosmic microwave background radiation.']
  ], [
    ['A satellite orbits at radius 7000 km with period 6000 s. Its speed is about', ['1.2 km/s', '7.3 km/s', '42 km/s', '230 km/s'], 1, 'v = 2πr ÷ T = 2π × 7000 ÷ 6000 ≈ 7.3 km/s.'],
    ['What will the Sun become at the end of its life?', ['A black hole', 'A neutron star', 'A white dwarf', 'A supernova'], 2, 'A Sun-sized star becomes a red giant then a white dwarf.'],
    ['Which star is hottest?', ['Red', 'Orange', 'Yellow', 'Blue'], 3, 'Blue stars have the highest surface temperature.']
  ]);
})(window.StudyApp.notes.N);
