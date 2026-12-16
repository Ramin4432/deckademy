/* AS and A Level Mathematics: Pure units (CIE 9709 P1/P3, Oxford AQA P1/P2, Edexcel IAL P1–P4) */
(function (N) {
  const c1 = (t) => `cie/as/math/Pure Mathematics 1/${t}`;
  const c3 = (t) => `cie/a2/math/Pure Mathematics 3/${t}`;
  const op1 = (t) => `oxaqa/as/math/Unit P1/${t}`;
  const opsm = (t) => `oxaqa/as/math/Unit PSM1/${t}`;
  const op2 = (t) => `oxaqa/a2/math/Unit P2/${t}`;
  const e1 = (t) => `edexcel/as/math/Pure Mathematics 1/${t}`;
  const e2 = (t) => `edexcel/as/math/Pure Mathematics 2/${t}`;
  const e3 = (t) => `edexcel/a2/math/Pure Mathematics 3/${t}`;
  const e4 = (t) => `edexcel/a2/math/Pure Mathematics 4/${t}`;

  N(c1('Quadratics'), [
    'Complete the square: ax² + bx + c = a(x + b/2a)² + (c − b²/4a). The vertex is at (−b/2a, c − b²/4a).',
    'Discriminant b² − 4ac decides the roots: positive two distinct, zero one repeated, negative none (real).',
    'Solve quadratic inequalities by finding the critical values and sketching the parabola.',
    'Line and curve: substitute to get a quadratic. b² − 4ac > 0 two intersections, = 0 tangent, < 0 no intersection.',
    'Equations in disguise: substitute u = x², u = √x or u = eˣ to reveal a quadratic.',
    'Find the range of a quadratic function from its vertex.'
  ], [
    ['Condition for y = mx + c to be tangent to a parabola?', 'The resulting quadratic has discriminant zero.'],
    ['Vertex of y = 2(x − 3)² − 5?', '(3, −5), a minimum.'],
    ['Solve x − 5√x + 6 = 0.', 'Let u = √x: u = 2 or 3, so x = 4 or 9.'],
    ['When is ax² + bx + c always positive?', 'When a > 0 and b² − 4ac < 0.']
  ], [
    ['kx² + 4x + k = 0 has two distinct roots when', ['|k| < 2, k ≠ 0', 'k > 2', 'k = ±2', 'k < −2 only'], 0, '16 − 4k² > 0 gives −2 < k < 2.'],
    ['x² − 8x + 3 written as (x − p)² + q has q =', ['−13', '3', '−61', '19'], 0, '(x − 4)² − 16 + 3.'],
    ['Solve 2x² − x − 3 > 0.', ['−1 < x < 1.5', 'x < −1 or x > 1.5', 'x > 1.5 only', 'all x'], 1, 'Roots −1 and 1.5; positive outside them.']
  ]);

  N([c1('Functions'), op2('Functions'), e3('Algebra and Functions')], [
    'Domain is the set of inputs, range the set of outputs. A function must give one output per input.',
    'One-one functions have inverses; restrict the domain of many-one functions to make an inverse exist.',
    'Composite fg(x) = f(g(x)); the range of g must lie inside the domain of f.',
    'f⁻¹ reflects f in y = x; domain of f⁻¹ = range of f and vice versa.',
    'Transformations: f(x) + a, f(x + a), af(x), f(ax), −f(x), f(−x). Apply in a careful order for combinations.',
    'Modulus: y = |f(x)| reflects negative parts upward; y = f(|x|) reflects the right-hand part in the y-axis. Solve |f(x)| = |g(x)| by squaring or by cases.',
    'Simplify rational expressions by factorising and cancelling.'
  ], [
    ['When does a function have an inverse?', 'When it is one-one over its domain.'],
    ['How is y = f(|x|) drawn?', 'Draw the part for x ≥ 0 and reflect it in the y-axis.'],
    ['Range of f⁻¹?', 'Equal to the domain of f.'],
    ['What does y = 2f(x − 1) do?', 'Translates 1 right, then stretches vertically by factor 2.']
  ], [
    ['f(x) = 3x − 2, g(x) = x². gf(1) =', ['1', '3', '7', '9'], 0, 'f(1) = 1, g(1) = 1.'],
    ['Solve |2x − 1| = |x + 4|.', ['x = 5 or x = −1', 'x = 5 only', 'x = −1 only', 'x = 3'], 0, '2x − 1 = x + 4 or 2x − 1 = −(x + 4).'],
    ['f(x) = (x − 2)² + 1 for x ≥ 2. Range of f⁻¹ is', ['x ≥ 1', 'x ≥ 2', 'all x', 'x ≤ 2'], 1, 'Range of f⁻¹ = domain of f.']
  ]);

  N([c1('Coordinate Geometry'), op1('Coordinate Geometry')], [
    'Gradient, distance and midpoint formulas connect points; parallel lines share a gradient and perpendicular gradients multiply to −1.',
    'Line equations: y − y₁ = m(x − x₁) or ax + by + c = 0.',
    'Circle with centre (a, b) and radius r: (x − a)² + (y − b)² = r². Complete the square to find the centre and radius from x² + y² + 2gx + 2fy + c = 0.',
    'The tangent to a circle is perpendicular to the radius at the point of contact.',
    'The perpendicular bisector of a chord passes through the centre.',
    'Intersection of a line and a circle: substitute and use the discriminant (two, one or no points).'
  ], [
    ['Centre and radius of x² + y² − 6x + 4y − 3 = 0?', 'Centre (3, −2), radius 4.'],
    ['Gradient of the tangent at a point where the radius has gradient 2?', '−½'],
    ['What passes through the centre of a circle?', 'The perpendicular bisector of any chord.'],
    ['How do you test whether a line meets a circle?', 'Substitute the line into the circle and check the discriminant.']
  ], [
    ['Radius of (x + 1)² + (y − 4)² = 49 is', ['4', '7', '49', '1'], 1, 'r² = 49.'],
    ['Perpendicular to 3x + 2y = 6 has gradient', ['−3/2', '2/3', '3/2', '−2/3'], 1, 'Line gradient −3/2; perpendicular 2/3.'],
    ['Point (5, 1) and circle centre (2, −3) radius 5. The point is', ['inside', 'on', 'outside', 'the centre'], 1, 'Distance √(9 + 16) = 5.']
  ]);

  N(e1('Coordinate Geometry'), [
    'Equation of a straight line: y = mx + c, y − y₁ = m(x − x₁) or ax + by + c = 0 with integers a, b, c.',
    'Gradient m = (y₂ − y₁)/(x₂ − x₁). Parallel: same gradient. Perpendicular: m₁m₂ = −1.',
    'Find intersection points by solving equations simultaneously.',
    'Distance between points: √((x₂ − x₁)² + (y₂ − y₁)²). Midpoint: average of coordinates.',
    'Find the area of a triangle formed by lines and axes using intercepts and coordinates.',
    'Sketch graphs of y = kxⁿ, cubic graphs and reciprocal graphs with asymptotes.'
  ], [
    ['Write y = ⅔x − 4 in the form ax + by + c = 0.', '2x − 3y − 12 = 0'],
    ['Where does 3x + 4y = 12 cross the axes?', '(4, 0) and (0, 3).'],
    ['Condition for perpendicular lines?', 'Product of gradients is −1.'],
    ['How do you find where two lines meet?', 'Solve the two equations simultaneously.']
  ], [
    ['Line through (−1, 4) and (3, −4) has gradient', ['−2', '−½', '2', '½'], 0, '−8 ÷ 4.'],
    ['Area of the triangle formed by 3x + 4y = 12 and the axes is', ['6', '12', '7', '24'], 0, '½ × 4 × 3.'],
    ['Perpendicular to y = −¼x passing through the origin is', ['y = 4x', 'y = −4x', 'y = ¼x', 'y = x + 4'], 0, 'Gradient 4.']
  ]);

  N(e2('Coordinate Geometry'), [
    'Circle: (x − a)² + (y − b)² = r² has centre (a, b) and radius r.',
    'From the expanded form, complete the square in x and y to find centre and radius.',
    'Angle in a semicircle is 90°, so a triangle with a diameter as one side is right-angled.',
    'Tangent ⟂ radius at the point of contact; use this to find tangent equations.',
    'Perpendicular bisector of a chord passes through the centre; use two chords to locate the centre.',
    'Line–circle intersections come from substitution and the discriminant.'
  ], [
    ['Equation of a circle centre (2, −1), radius 3?', '(x − 2)² + (y + 1)² = 9'],
    ['How can you prove a triangle in a circle is right-angled?', 'Show one side is a diameter, or that two sides are perpendicular.'],
    ['Method to find the tangent at a point P on a circle?', 'Find the radius gradient to P, take the negative reciprocal, use y − y₁ = m(x − x₁).'],
    ['How do you find the centre from three points?', 'Intersect perpendicular bisectors of two chords.']
  ], [
    ['x² + y² + 8x − 2y = 8 has radius', ['3', '5', '8', '√8'], 1, '(x + 4)² + (y − 1)² = 25.'],
    ['A line meets a circle with discriminant < 0. It', ['is a tangent', 'cuts twice', 'misses the circle', 'passes through the centre'], 2, 'No real intersections.'],
    ['Tangent at (3, 4) to x² + y² = 25 has gradient', ['4/3', '−3/4', '3/4', '−4/3'], 1, 'Radius gradient 4/3; tangent −3/4.']
  ]);

  N(c1('Circular Measure'), [
    'Radians: π rad = 180°. 1 rad ≈ 57.3°.',
    'Arc length s = rθ and sector area A = ½r²θ, with θ in radians.',
    'Chord length = 2r sin(θ/2). Segment area = ½r²(θ − sin θ).',
    'Combine sectors, triangles and segments to find shaded areas and perimeters.',
    'Make sure your calculator is in radian mode when θ is in radians.'
  ], [
    ['Convert 150° to radians.', '5π/6'],
    ['Formula for sector area?', '½r²θ'],
    ['Formula for segment area?', '½r²(θ − sin θ)'],
    ['Perimeter of a sector?', '2r + rθ']
  ], [
    ['r = 10, θ = 0.8. Sector area =', ['8', '40', '80', '4'], 1, '½ × 100 × 0.8.'],
    ['Perimeter of a sector with r = 6 and θ = π/3 is', ['12 + 2π', '6 + π', '12 + π', '2π'], 0, '2(6) + 6(π/3).'],
    ['Chord length for r = 5 and θ = π/3 is', ['2.5', '5', '5√3', '10'], 1, '2 × 5 × sin(π/6) = 5.']
  ]);

  N([c1('Trigonometry'), opsm('Trigonometry'), e2('Trigonometry')], [
    'Exact values: sin 30° = ½, cos 30° = √3/2, tan 45° = 1, sin 60° = √3/2.',
    'Graphs of sin, cos and tan; transformations such as y = a sin(bx + c).',
    'Identities: tan θ ≡ sin θ/cos θ and sin²θ + cos²θ ≡ 1.',
    'Solve equations in a given interval: find the principal value, then use symmetry or the CAST diagram; adjust intervals for multiple angles like sin 2x.',
    'Quadratic trig equations: replace cos²θ with 1 − sin²θ (or similar) to make one function.',
    'Inverse functions sin⁻¹, cos⁻¹, tan⁻¹ give principal values with restricted ranges.',
    'Sine and cosine rules and ½ab sin C for non-right triangles.'
  ], [
    ['Principal range of sin⁻¹x?', '−90° to 90° (−π/2 to π/2).'],
    ['Identity linking sin²θ and cos²θ?', 'sin²θ + cos²θ ≡ 1'],
    ['How do you solve sin 2x = ½ for 0 ≤ x ≤ 360°?', 'Solve for 2x in 0 to 720°: 30°, 150°, 390°, 510°, then halve.'],
    ['Exact value of tan 30°?', '1/√3']
  ], [
    ['2cos²θ − cos θ − 1 = 0, 0° ≤ θ < 360°. Solutions:', ['0°, 120°, 240°', '60°, 300°', '0°, 180°', '90°, 270°'], 0, 'cos θ = 1 or −½.'],
    ['Solve tan x = √3 for 0 ≤ x < 2π.', ['π/3, 4π/3', 'π/6, 7π/6', 'π/3, 2π/3', 'π/4, 5π/4'], 0, 'tan repeats every π.'],
    ['sin θ = 0.6 with θ obtuse. cos θ =', ['0.8', '−0.8', '0.4', '−0.6'], 1, 'cos² = 0.64; negative in the second quadrant.']
  ]);

  N(e1('Trigonometry'), [
    'Sine rule a/sin A = b/sin B and the ambiguous case when an obtuse angle is possible.',
    'Cosine rule a² = b² + c² − 2bc cos A; area = ½ab sin C.',
    'Radian measure: arc length rθ and sector area ½r²θ.',
    'Graphs of y = sin x, cos x, tan x with periods 2π, 2π, π; symmetry properties.',
    'Transformations of trig graphs, e.g. y = sin(x + π/4), y = 2cos x.'
  ], [
    ['When does the ambiguous case arise?', 'With the sine rule when given two sides and a non-included angle; an obtuse answer may also fit.'],
    ['Period of y = cos 3x?', '2π/3'],
    ['Formula for sector area?', '½r²θ (θ in radians)'],
    ['Where does y = tan x have asymptotes?', 'At x = π/2 + nπ.']
  ], [
    ['a = 7, b = 5, c = 3. Angle A =', ['60°', '90°', '120°', '150°'], 2, 'cos A = (25 + 9 − 49)/30 = −½.'],
    ['The graph y = sin(x − π/2) equals', ['cos x', '−cos x', 'sin x', '−sin x'], 1, 'sin(x − π/2) = −cos x.'],
    ['Arc length with r = 4 and θ = 1.5 is', ['2.67', '6', '12', '24'], 1, '4 × 1.5 = 6.']
  ]);

  N([c1('Series'), e2('Sequences and Series'), op2('Sequences and Series')], [
    'Sequences can be given by an nth term or a recurrence relation uₙ₊₁ = f(uₙ). They may be increasing, decreasing or periodic.',
    'Arithmetic: uₙ = a + (n − 1)d; Sₙ = ½n(2a + (n − 1)d).',
    'Geometric: uₙ = arⁿ⁻¹; Sₙ = a(1 − rⁿ)/(1 − r); S∞ = a/(1 − r) for |r| < 1.',
    'Sigma notation: Σ from r = 1 to n; Σ1 = n and Σr = ½n(n + 1).',
    'Binomial expansion for positive integer n: (a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ.',
    'For rational n, (1 + x)ⁿ = 1 + nx + n(n − 1)x²/2! + … valid for |x| < 1.'
  ], [
    ['Condition for a geometric series to converge?', '|r| < 1'],
    ['What is a periodic sequence?', 'One whose terms repeat in a cycle.'],
    ['Sum of the first n natural numbers?', '½n(n + 1)'],
    ['Term in x³ of (2 + x)⁵?', '⁵C₃ × 2² × x³ = 40x³']
  ], [
    ['AP: S₁₀ = 155, a = 2. Then d =', ['2', '3', '4', '5'], 1, '155 = 5(4 + 9d), d = 3.'],
    ['GP: a = 81, r = ⅓. S∞ =', ['108', '121.5', '243', '27'], 1, '81 ÷ (2/3) = 121.5.'],
    ['uₙ₊₁ = 3 − uₙ, u₁ = 1. Then u₄ =', ['1', '2', '3', '−1'], 1, '1, 2, 1, 2.']
  ]);

  N([c1('Differentiation'), op1('Differentiation'), e1('Differentiation')], [
    'The derivative dy/dx is the gradient of the tangent; from first principles it is the limit of (f(x + h) − f(x))/h as h → 0.',
    'Power rule: d/dx(kxⁿ) = knxⁿ⁻¹ for any rational n. Rewrite roots and fractions as powers first.',
    'Second derivative d²y/dx² measures how the gradient changes.',
    'Tangent: y − y₁ = m(x − x₁) with m = dy/dx at the point. Normal: gradient −1/m.',
    'Stationary points: dy/dx = 0. Classify by d²y/dx² (positive minimum, negative maximum).',
    'Chain rule for (ax + b)ⁿ: n·a·(ax + b)ⁿ⁻¹. Connected rates of change: dy/dt = dy/dx × dx/dt.'
  ], [
    ['Differentiate y = 4√x.', '2x^(−½) = 2/√x'],
    ['Normal gradient if tangent gradient is −3?', '⅓'],
    ['Write the first principles definition.', 'f′(x) = lim (h→0) [f(x + h) − f(x)] / h'],
    ['d/dx (3x − 1)⁴?', '12(3x − 1)³']
  ], [
    ['y = 2x³ − 5x. dy/dx at x = 1 is', ['1', '−3', '6', '11'], 0, '6x² − 5 = 1.'],
    ['d/dx(1/x²) =', ['−2/x³', '2/x', '−1/x', '1/(2x)'], 0, 'x⁻² → −2x⁻³.'],
    ['Radius increases at 0.5 cm/s. Rate of area increase of a circle when r = 4:', ['2π', '4π', '8π', '16π'], 1, 'dA/dt = 2πr × 0.5 = 4π.']
  ]);

  N(e2('Differentiation'), [
    'Increasing functions have dy/dx > 0; decreasing functions have dy/dx < 0.',
    'Stationary points occur where dy/dx = 0; classify with the second derivative or sign changes.',
    'Optimisation: write a quantity in one variable, differentiate, set equal to zero, check it is a max or min.',
    'Typical problems: maximum volume of an open box, minimum surface area of a can.',
    'Points of inflection (where the curve changes concavity) may occur where d²y/dx² = 0.'
  ], [
    ['How do you show a function is increasing for all x?', 'Show dy/dx > 0 for all x.'],
    ['How do you check a stationary point is a maximum?', 'Show d²y/dx² < 0 there.'],
    ['First step in an optimisation problem?', 'Express the quantity in terms of one variable.'],
    ['Is a stationary point always a max or min?', 'No, it can be a point of inflection.']
  ], [
    ['y = x³ − 12x is decreasing for', ['x < −2', '−2 < x < 2', 'x > 2', 'all x'], 1, 'dy/dx = 3x² − 12 < 0.'],
    ['A rectangle has perimeter 20. Its maximum area is', ['20', '24', '25', '100'], 2, 'Square of side 5.'],
    ['At x = 1 on y = x⁴ − 2x², d²y/dx² =', ['8', '−4', '0', '12'], 0, '12x² − 4 = 8, a minimum.']
  ]);

  N([c1('Integration'), op1('Integration'), e1('Integration')], [
    'Integration reverses differentiation: ∫xⁿ dx = xⁿ⁺¹/(n + 1) + c for n ≠ −1.',
    'Always include the constant of integration for indefinite integrals; find it using a given point.',
    'Rewrite roots and fractions as powers before integrating.',
    '∫(ax + b)ⁿ dx = (ax + b)ⁿ⁺¹/(a(n + 1)) + c.',
    'Definite integral ∫ₐᵇ f(x) dx = F(b) − F(a) gives the signed area under a curve.',
    'Area between curves = ∫(upper − lower) dx. Volume of revolution about x-axis: π∫y² dx.'
  ], [
    ['∫ 6x² dx =', '2x³ + c'],
    ['How do you find c?', 'Substitute a known point on the curve.'],
    ['Formula for volume of revolution about the x-axis?', 'V = π∫ y² dx'],
    ['Area under the x-axis gives what sign?', 'Negative.']
  ], [
    ['∫₁⁴ √x dx =', ['14/3', '7/3', '28/3', '2'], 0, '[⅔x^(3/2)]₁⁴ = 16/3 − 2/3.'],
    ['dy/dx = 2x + 1 and (1, 5) lies on the curve. y =', ['x² + x + 3', 'x² + x + 5', 'x² + 3', '2x² + 1'], 0, '5 = 1 + 1 + c, c = 3.'],
    ['∫(2x + 1)³ dx =', ['(2x + 1)⁴/8 + c', '(2x + 1)⁴/4 + c', '3(2x + 1)² + c', '(2x + 1)⁴ + c'], 0, 'Divide by 4 × 2.']
  ]);

  N(e2('Integration'), [
    'Definite integrals: ∫ₐᵇ f(x) dx = [F(x)]ₐᵇ = F(b) − F(a).',
    'Area between a curve and the x-axis: split at roots when the curve crosses the axis.',
    'Area between a line and a curve: integrate (top − bottom) between intersection points.',
    'Trapezium rule: ∫ ≈ ½h[y₀ + yₙ + 2(y₁ + … + yₙ₋₁)] with strip width h.',
    'The trapezium rule overestimates for curves that bend upward (convex) and underestimates for curves bending downward.'
  ], [
    ['State the trapezium rule.', '½h[y₀ + yₙ + 2(sum of middle ordinates)]'],
    ['Why split an area at the roots?', 'Parts below the axis give negative values that cancel positive parts.'],
    ['How do you improve trapezium accuracy?', 'Use more, narrower strips.'],
    ['When does the trapezium rule overestimate?', 'When the curve is convex (bends upward).']
  ], [
    ['Area between y = x² and y = 4 is', ['16/3', '32/3', '8', '16'], 1, '∫₋₂²(4 − x²) dx = 32/3.'],
    ['Trapezium rule with h = 1, y-values 1, 2, 5: estimate =', ['5', '8', '10', '4'], 0, '½(1 + 5 + 2×2) = 5.'],
    ['∫₀² (3x² − 2x) dx =', ['4', '6', '8', '12'], 0, '[x³ − x²]₀² = 8 − 4.']
  ]);

  N([opsm('Exponentials and Logarithms'), e2('Exponentials and Logarithms')], [
    'y = aˣ (a > 0) passes through (0, 1); y = eˣ has gradient equal to its value.',
    'logₐ x = y means aʸ = x. Laws: log(xy) = log x + log y; log(x/y) = log x − log y; log xᵏ = k log x.',
    'Solve aˣ = b by taking logs of both sides.',
    'ln x is log base e; eˡⁿˣ = x and ln(eˣ) = x.',
    'Exponential models: growth N = N₀eᵏᵗ (k > 0) or decay (k < 0). Discuss limitations of models.',
    'Linearise: y = axⁿ gives log y = n log x + log a; y = abˣ gives log y = x log b + log a.'
  ], [
    ['Solve 3ˣ = 20 (3 s.f.).', 'x = ln 20 ÷ ln 3 ≈ 2.73'],
    ['What does the gradient of log y against log x give for y = axⁿ?', 'The power n.'],
    ['Simplify 2 log 5 + log 4.', 'log 100 = 2 (base 10).'],
    ['In N = 500e^(−0.2t), what is N at t = 0?', '500']
  ], [
    ['Solve e^(2x) = 7.', ['ln 7 / 2', '2 ln 7', 'e⁷/2', '7/2'], 0, '2x = ln 7.'],
    ['log₂ x + log₂ (x − 2) = 3 gives x =', ['2', '4', '−2 or 4', '8'], 1, 'x(x − 2) = 8; reject −2.'],
    ['A graph of ln y against x has gradient 0.3, intercept 2. Then y =', ['e²e^(0.3x)', '2x^0.3', '0.3e^(2x)', '2 + 0.3x'], 0, 'ln y = 2 + 0.3x.']
  ]);

  N([e2('Proof'), op2('Proof')], [
    'Proof by deduction: start from known facts and reach the result through logical steps.',
    'Proof by exhaustion: check every possible case (e.g. all integers mod 3).',
    'Disproof by counter-example: one example that breaks the statement is enough.',
    'Proof by contradiction: assume the statement is false and show this leads to an impossibility.',
    'Use algebra for even (2n) and odd (2n + 1) integers and consecutive integers (n, n + 1).',
    'Write a clear concluding statement linking back to what was to be proved.'
  ], [
    ['How do you disprove “all primes are odd”?', 'Counter-example: 2 is prime and even.'],
    ['Algebraic form of an odd number?', '2n + 1'],
    ['What is proof by exhaustion?', 'Showing a statement holds for every possible case.'],
    ['What is the first step in proof by contradiction?', 'Assume the opposite of what you want to prove.']
  ], [
    ['Which disproves “n² + n + 41 is always prime”?', ['n = 1', 'n = 10', 'n = 40', 'n = 41 is not needed'], 2, '40² + 40 + 41 = 41².'],
    ['The sum of two odd numbers 2a + 1 and 2b + 1 is', ['odd', 'even', 'prime', 'a multiple of 4'], 1, '2(a + b + 1) is even.'],
    ['Proving √2 is irrational normally uses', ['exhaustion', 'contradiction', 'counter-example', 'induction'], 1, 'Assume √2 = p/q in lowest terms.']
  ]);

  N(e4('Proof'), [
    'Proof by contradiction assumes the negation and derives a contradiction.',
    '√2 is irrational: assume √2 = a/b in lowest terms, so a² = 2b², making a even, then b even, contradicting lowest terms.',
    'Infinitely many primes: assume a finite list, multiply them and add 1; the result has a prime factor not on the list.',
    'There is no greatest even number: if n were the greatest, n + 2 would be larger and even.',
    'If n² is even then n is even: assume n odd, then n² = (2k + 1)² is odd, a contradiction.'
  ], [
    ['What is assumed when proving √2 irrational?', '√2 = a/b with a, b integers having no common factor.'],
    ['Why does p₁p₂…pₙ + 1 lead to a contradiction?', 'It leaves remainder 1 when divided by each listed prime, so it has a prime factor not on the list.'],
    ['How do you show “if n² is odd then n is odd”?', 'Assume n is even; then n² = 4k² is even, a contradiction.'],
    ['What must the contradiction show?', 'That the assumption leads to something impossible, so the original statement is true.']
  ], [
    ['To prove “there is no largest prime”, assume', ['all numbers are prime', 'there are finitely many primes', '2 is not prime', 'primes are even'], 1, 'Then build a new prime.'],
    ['In the √2 proof, a² = 2b² shows a is', ['odd', 'even', 'prime', 'zero'], 1, 'a² is even, so a is even.'],
    ['Contradiction proves a statement by showing its negation is', ['true', 'false', 'irrelevant', 'unproven'], 1, 'A false negation means the statement holds.']
  ]);

  N([e1('Algebra and Functions'), op1('Algebra')], [
    'Index laws for rational powers; simplify and rationalise surds, e.g. 1/(√3 − 1) = (√3 + 1)/2.',
    'Quadratics: factorise, complete the square, quadratic formula, discriminant.',
    'Simultaneous equations: one linear, one quadratic by substitution.',
    'Linear and quadratic inequalities; represent them on graphs as regions.',
    'Polynomials: expand, factorise and use the factor theorem.',
    'Sketch cubic, quartic and reciprocal graphs and apply transformations y = f(x + a), af(x), f(ax).'
  ], [
    ['Rationalise 2/(√5 + 1).', '(√5 − 1)/2'],
    ['Simplify 16^(−3/4).', '1/8'],
    ['What does y = f(x) + 3 do?', 'Translates the graph 3 units up.'],
    ['When are the roots of a quadratic real and equal?', 'When b² − 4ac = 0.']
  ], [
    ['(3 + √2)(3 − √2) =', ['7', '9', '11', '5'], 0, '9 − 2.'],
    ['Solve y = x + 2 and y = x². x =', ['−1 or 2', '1 or −2', '2 only', '0 or 2'], 0, 'x² − x − 2 = 0.'],
    ['The region y > x² is', ['below the curve', 'above the curve', 'on the curve', 'empty'], 1, 'Points with larger y lie above.']
  ]);

  N(e2('Algebra and Functions'), [
    'Algebraic long division divides a polynomial by (x ± p).',
    'Factor theorem: (x − a) is a factor of f(x) if f(a) = 0.',
    'Remainder theorem: the remainder when f(x) is divided by (ax − b) is f(b/a).',
    'Fully factorise cubics by finding one factor, then dividing to get a quadratic.',
    'Find unknown coefficients using given factors and remainders simultaneously.'
  ], [
    ['Remainder when f(x) is divided by (2x + 1)?', 'f(−½)'],
    ['Steps to factorise a cubic?', 'Find a root by trial, divide by that factor, factorise the quadratic.'],
    ['If f(3) = 0, what is a factor?', '(x − 3)'],
    ['What is the quotient of (x³ − 1) ÷ (x − 1)?', 'x² + x + 1']
  ], [
    ['f(x) = 2x³ − 3x² − 11x + 6. Which is a factor?', ['(x − 1)', '(x − 3)', '(x + 1)', '(x − 2)'], 1, 'f(3) = 54 − 27 − 33 + 6 = 0.'],
    ['Remainder of x³ + 2x² − 5 ÷ (x + 3):', ['−14', '4', '−5', '14'], 0, '−27 + 18 − 5.'],
    ['(x − 2) is a factor of x³ + ax − 6. a =', ['−1', '1', '3', '−3'], 0, '8 + 2a − 6 = 0.']
  ]);

  N(c3('Algebra'), [
    'Modulus: solve |f(x)| = |g(x)| by squaring both sides; sketch y = |ax + b|.',
    'Polynomial division, factor theorem and remainder theorem.',
    'Partial fractions for denominators of the forms (ax + b)(cx + d), (ax + b)(cx + d)² and (ax + b)(x² + c²).',
    'Improper fractions: divide first so the numerator degree is lower than the denominator degree.',
    'Binomial expansion of (1 + x)ⁿ for rational n, valid for |x| < 1; for (a + bx)ⁿ take out aⁿ.',
    'Use partial fractions before expanding or integrating.'
  ], [
    ['Partial fraction form for (3x + 1)/((x − 1)(x + 2)²)?', 'A/(x − 1) + B/(x + 2) + C/(x + 2)²'],
    ['Validity of (1 − 2x)^(−1) expansion?', '|x| < ½'],
    ['How do you solve |x − 2| < |2x + 1|?', 'Square both sides and solve the quadratic inequality.'],
    ['What must you do with an improper fraction?', 'Divide first to get a polynomial plus a proper fraction.']
  ], [
    ['(1 + x)^(−2) ≈', ['1 − 2x + 3x²', '1 + 2x + 3x²', '1 − 2x + x²', '1 − x + x²'], 0, 'n = −2: 1 − 2x + 3x².'],
    ['5/((x + 1)(x − 4)) = A/(x + 1) + B/(x − 4). A =', ['−1', '1', '5', '−5'], 0, 'x = −1: 5 = A(−5).'],
    ['Solve |x − 1| = |x + 3|.', ['x = −1', 'x = 1', 'x = 2', 'no solution'], 0, 'Squaring: −2x + 1 = 6x + 9.']
  ]);

  N([c3('Logarithmic and Exponential Functions'), e3('Exponentials and Logarithms')], [
    'eˣ and ln x are inverse functions; ln(eˣ) = x and e^(ln x) = x for x > 0.',
    'Laws of logarithms apply to ln: ln ab = ln a + ln b, ln(a/b) = ln a − ln b, ln aᵏ = k ln a.',
    'Solve equations such as 3e^(2x) = 5 or ln(x + 1) = 2 by applying the inverse function.',
    'Exponential growth and decay models: y = Aeᵏˣ; find constants from data.',
    'Graphs: y = eˣ, y = e^(−x), y = ln x and transformations of them, with asymptotes.',
    'Linear forms: plot ln y against x (y = Aeᵏˣ) or ln y against ln x (y = Axⁿ).'
  ], [
    ['Solve ln(2x − 1) = 3.', 'x = (e³ + 1)/2'],
    ['Asymptote of y = 3 + e^(−x)?', 'y = 3'],
    ['Inverse of f(x) = e^(2x)?', 'f⁻¹(x) = ½ ln x'],
    ['Domain of ln x?', 'x > 0']
  ], [
    ['Solve e^(2x) − 5eˣ + 6 = 0.', ['x = ln 2 or ln 3', 'x = 2 or 3', 'x = ln 5', 'x = ln 6'], 0, 'Quadratic in eˣ.'],
    ['Half-life of y = 100e^(−0.1t) is about', ['0.69', '6.9', '10', '69'], 1, 't = ln 2 ÷ 0.1.'],
    ['ln 8 − ln 2 =', ['ln 4', 'ln 6', 'ln 16', '3'], 0, 'ln(8/2).']
  ]);

  N([c3('Trigonometry'), e3('Trigonometry'), op2('Trigonometry')], [
    'sec θ = 1/cos θ, cosec θ = 1/sin θ, cot θ = 1/tan θ. Identities: 1 + tan²θ = sec²θ, 1 + cot²θ = cosec²θ.',
    'Compound angles: sin(A ± B) = sin A cos B ± cos A sin B; cos(A ± B) = cos A cos B ∓ sin A sin B; tan(A ± B) = (tan A ± tan B)/(1 ∓ tan A tan B).',
    'Double angles: sin 2A = 2 sin A cos A; cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A; tan 2A = 2tan A/(1 − tan²A).',
    'R-form: a sin θ + b cos θ = R sin(θ + α) with R = √(a² + b²), tan α = b/a. Use it to solve equations and find max and min.',
    'Inverse trig functions arcsin, arccos, arctan have restricted domains and ranges.',
    'Prove identities by working on one side only.'
  ], [
    ['Express cos 2A in terms of sin A.', '1 − 2sin²A'],
    ['R and α for 3 sin θ + 4 cos θ = R sin(θ + α)?', 'R = 5, tan α = 4/3, α ≈ 53.1°'],
    ['Identity with sec²θ?', '1 + tan²θ = sec²θ'],
    ['Range of arccos x?', '0 to π']
  ], [
    ['Maximum of 5 sin θ − 12 cos θ is', ['5', '12', '13', '17'], 2, 'R = √(25 + 144).'],
    ['sin 75° =', ['(√6 + √2)/4', '(√6 − √2)/4', '√3/2', '½'], 0, 'sin(45° + 30°).'],
    ['cos²x − sin²x =', ['1', 'cos 2x', 'sin 2x', '2cos x'], 1, 'Double angle identity.']
  ]);

  N([c3('Differentiation'), e3('Differentiation')], [
    'Standard derivatives: eᵏˣ → keᵏˣ; ln x → 1/x; sin kx → k cos kx; cos kx → −k sin kx; tan kx → k sec²kx.',
    'Chain rule: dy/dx = dy/du × du/dx, e.g. d/dx ln(f(x)) = f′(x)/f(x).',
    'Product rule: d(uv)/dx = u dv/dx + v du/dx.',
    'Quotient rule: d(u/v)/dx = (v du/dx − u dv/dx)/v².',
    'dy/dx = 1 ÷ (dx/dy). Use derivatives for stationary points, tangents and normals.',
    'Implicit and parametric differentiation (CIE P3): for parametric, dy/dx = (dy/dt) ÷ (dx/dt).'
  ], [
    ['d/dx(ln(3x² + 1))?', '6x/(3x² + 1)'],
    ['d/dx(x e^(2x))?', 'e^(2x)(1 + 2x)'],
    ['d/dx(tan x)?', 'sec²x'],
    ['dy/dx for x = t², y = 2t?', '1/t']
  ], [
    ['d/dx (sin x / x) =', ['(x cos x − sin x)/x²', 'cos x', '(sin x − x cos x)/x²', 'cos x / x'], 0, 'Quotient rule.'],
    ['d/dx e^(sin x) =', ['cos x e^(sin x)', 'e^(cos x)', 'sin x e^(sin x)', 'e^(sin x)'], 0, 'Chain rule.'],
    ['y = x ln x has a stationary point at x =', ['1/e', '1', 'e', '0'], 0, 'ln x + 1 = 0.']
  ]);

  N(e4('Differentiation'), [
    'Implicit differentiation: differentiate each term with respect to x; d/dx(y²) = 2y dy/dx and d/dx(xy) = x dy/dx + y.',
    'Rearrange to make dy/dx the subject; find tangents and stationary points of implicit curves.',
    'Parametric differentiation: dy/dx = (dy/dt) ÷ (dx/dt).',
    'Derivative of aˣ is aˣ ln a.',
    'Connected rates of change: link quantities with the chain rule, e.g. dV/dt = dV/dr × dr/dt.',
    'Form simple differential equations from statements like “rate of decrease is proportional to the amount”.'
  ], [
    ['d/dx(y³)?', '3y² dy/dx'],
    ['d/dx(2ˣ)?', '2ˣ ln 2'],
    ['How do you find dy/dx from x = cos t, y = sin t?', 'dy/dx = cos t / (−sin t) = −cot t'],
    ['Write “rate of growth is proportional to N” as an equation.', 'dN/dt = kN']
  ], [
    ['x² + y² = 25. dy/dx at (3, 4) is', ['−3/4', '3/4', '−4/3', '4/3'], 0, '2x + 2y dy/dx = 0.'],
    ['x = t², y = t³. dy/dx at t = 2 is', ['3', '6', '12', '1.5'], 0, '3t²/2t = 1.5t = 3.'],
    ['V = r³ and dr/dt = 2. dV/dt when r = 1 is', ['2', '3', '6', '8'], 2, '3r² × 2.']
  ]);

  N([c3('Integration'), e4('Integration')], [
    'Integration by substitution: change variable, change dx, and change limits for definite integrals.',
    'Integration by parts: ∫u dv/dx dx = uv − ∫v du/dx dx. Choose u as the part that simplifies when differentiated (e.g. x, ln x).',
    'Use partial fractions to integrate rational functions, giving ln terms.',
    '∫f′(x)/f(x) dx = ln|f(x)| + c.',
    'Use trig identities to integrate sin²x, cos²x and tan²x (e.g. cos²x = ½(1 + cos 2x)).',
    'Volumes of revolution and solving first-order separable differential equations with given conditions.'
  ], [
    ['∫x eˣ dx?', 'xeˣ − eˣ + c (by parts).'],
    ['∫2x/(x² + 1) dx?', 'ln(x² + 1) + c'],
    ['∫sin²x dx?', '½x − ¼ sin 2x + c'],
    ['When using substitution in a definite integral, what else must change?', 'The limits.']
  ], [
    ['∫ ln x dx =', ['x ln x − x + c', '1/x + c', 'x ln x + c', '(ln x)²/2 + c'], 0, 'By parts with u = ln x, dv = 1.'],
    ['∫₀¹ 1/(x + 1) dx =', ['ln 2', '1', '½', 'ln 3'], 0, '[ln(x + 1)]₀¹.'],
    ['∫ 1/((x)(x + 1)) dx =', ['ln|x/(x + 1)| + c', 'ln|x(x + 1)| + c', '1/(x + 1) + c', 'ln|x + 1| + c'], 0, 'Partial fractions 1/x − 1/(x + 1).']
  ]);

  N(e3('Integration'), [
    'Standard integrals: ∫eᵏˣ dx = eᵏˣ/k; ∫1/x dx = ln|x|; ∫cos kx dx = sin kx/k; ∫sin kx dx = −cos kx/k; ∫sec²kx dx = tan kx/k.',
    'Reverse chain rule: ∫(ax + b)ⁿ dx and ∫e^(ax + b) dx divide by a.',
    '∫1/(ax + b) dx = (1/a) ln|ax + b| + c.',
    'Use trig identities to rewrite before integrating.',
    'Evaluate definite integrals involving e and ln, giving exact answers.'
  ], [
    ['∫e^(3x) dx?', '⅓e^(3x) + c'],
    ['∫1/(2x + 1) dx?', '½ ln|2x + 1| + c'],
    ['∫sec²(2x) dx?', '½ tan 2x + c'],
    ['∫cos 4x dx?', '¼ sin 4x + c']
  ], [
    ['∫₀^(π/2) cos x dx =', ['0', '1', 'π/2', '−1'], 1, '[sin x]₀^(π/2).'],
    ['∫₁ᵉ 1/x dx =', ['0', '1', 'e', '1/e'], 1, 'ln e − ln 1.'],
    ['∫ 4e^(−2x) dx =', ['−2e^(−2x) + c', '2e^(−2x) + c', '−8e^(−2x) + c', '4e^(−2x) + c'], 0, '4 ÷ (−2).']
  ]);

  N(op2('Calculus'), [
    'Differentiate eˣ, ln x, sin x, cos x, tan x and use the chain, product and quotient rules.',
    'Implicit and parametric differentiation; connected rates of change.',
    'Integrate standard functions; use substitution and integration by parts.',
    'Partial fractions for integrating rational functions.',
    'Areas between curves and volumes of revolution.',
    'Separable differential equations: separate variables, integrate both sides, use initial conditions.'
  ], [
    ['Product rule?', 'd(uv)/dx = u v′ + v u′'],
    ['How do you solve dy/dx = ky?', 'Separate: ∫dy/y = ∫k dx, so y = Aeᵏˣ.'],
    ['∫x cos x dx?', 'x sin x + cos x + c'],
    ['Parametric dy/dx?', '(dy/dt) ÷ (dx/dt)']
  ], [
    ['d/dx(x² eˣ) =', ['eˣ(x² + 2x)', '2x eˣ', 'x² eˣ', 'eˣ(2x)'], 0, 'Product rule.'],
    ['Solution of dy/dx = 2y with y(0) = 3:', ['y = 3e^(2x)', 'y = 2e^(3x)', 'y = e^(2x) + 3', 'y = 3 + 2x'], 0, 'y = Ae^(2x), A = 3.'],
    ['∫ 3/(3x − 1) dx =', ['ln|3x − 1| + c', '3 ln|3x − 1| + c', '⅓ ln|3x − 1| + c', '1/(3x − 1) + c'], 0, 'f′/f form.']
  ]);

  N([c3('Numerical Solution of Equations'), op2('Numerical Methods'), e3('Numerical Methods')], [
    'A sign change of f(x) between a and b (with f continuous) shows a root lies between them.',
    'Iteration xₙ₊₁ = g(xₙ): rearrange f(x) = 0 as x = g(x). It converges if |g′(x)| < 1 near the root.',
    'Newton–Raphson: xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ). It fails if f′(xₙ) is close to zero.',
    'Staircase and cobweb diagrams show convergence or divergence of iterations.',
    'State answers to the required accuracy and verify with a sign change on the interval.',
    'Numerical integration: the trapezium rule (and mid-ordinate or Simpson’s rule in some specifications).'
  ], [
    ['State the Newton–Raphson formula.', 'xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)'],
    ['When does a sign change fail to show a root?', 'When f has a discontinuity (asymptote) in the interval.'],
    ['Convergence condition for x = g(x)?', '|g′(x)| < 1 near the root.'],
    ['How do you confirm a root to 2 d.p.?', 'Check for a sign change over the interval of width 0.01 around it.']
  ], [
    ['f(x) = x³ − 2x − 5: f(2) = −1, f(3) = 16. A root lies in', ['(1, 2)', '(2, 3)', '(3, 4)', 'none'], 1, 'Sign change.'],
    ['Newton–Raphson on x² − 2 from x₀ = 1 gives x₁ =', ['1.5', '1.414', '2', '1.25'], 0, '1 − (−1)/2 = 1.5.'],
    ['xₙ₊₁ = 1 + 1/xₙ, x₀ = 1. x₂ =', ['1.5', '2', '1.6', '1.67'], 0, 'x₁ = 2, x₂ = 1.5.']
  ]);

  N([c3('Vectors'), op2('Vectors'), e4('Vectors')], [
    'Vectors in 3D: ai + bj + ck; magnitude √(a² + b² + c²); unit vector = vector ÷ magnitude.',
    'Scalar (dot) product a·b = |a||b|cos θ = a₁b₁ + a₂b₂ + a₃b₃. Perpendicular vectors have a·b = 0.',
    'Vector equation of a line: r = a + λd, where a is a point and d a direction.',
    'Two lines in 3D may be parallel, intersecting or skew (neither). Solve for λ and μ to test.',
    'Angle between lines uses direction vectors only.',
    'Foot of perpendicular from a point to a line: find λ so that the connecting vector is perpendicular to d.'
  ], [
    ['Condition for perpendicular vectors?', 'Their scalar product is zero.'],
    ['What are skew lines?', 'Lines that are not parallel and do not intersect.'],
    ['Write the vector equation of a line through (1, 2, 3) parallel to i − j.', 'r = (i + 2j + 3k) + λ(i − j)'],
    ['How do you find the angle between two lines?', 'Use cos θ = (d₁·d₂)/(|d₁||d₂|).']
  ], [
    ['(1, 2, 2)·(2, −1, 0) =', ['0', '2', '4', '−2'], 0, '2 − 2 + 0.'],
    ['|2i − j + 2k| =', ['3', '5', '√5', '9'], 0, '√(4 + 1 + 4).'],
    ['Lines with directions (1, 2, 3) and (2, 4, 6) are', ['perpendicular', 'parallel', 'skew', 'intersecting'], 1, 'One is a multiple of the other.']
  ]);

  N(c3('Differential Equations'), [
    'A first-order differential equation links x, y and dy/dx.',
    'Separable equations: write as g(y) dy = f(x) dx, integrate both sides, include one constant.',
    'Use a given condition to find the constant (particular solution).',
    'Form equations from context: “rate proportional to” gives dN/dt = kN.',
    'Interpret the solution in context, e.g. long-term behaviour as t → ∞.'
  ], [
    ['General solution of dy/dx = y?', 'y = Aeˣ'],
    ['First step to solve dy/dx = xy?', 'Separate: (1/y) dy = x dx.'],
    ['How many constants are needed?', 'One, on one side after integrating.'],
    ['“Temperature falls at a rate proportional to its excess over 20” as an equation?', 'dθ/dt = −k(θ − 20)']
  ], [
    ['dy/dx = 2xy, y(0) = 1. y =', ['e^(x²)', 'e^(2x)', 'x² + 1', '2e^x'], 0, 'ln y = x² + c, c = 0.'],
    ['dP/dt = −0.5P, P(0) = 100. P(2) ≈', ['36.8', '50', '60.7', '13.5'], 0, '100e^(−1).'],
    ['dy/dx = x/y has solution family', ['y² − x² = c', 'y = x + c', 'xy = c', 'y = cx'], 0, '∫y dy = ∫x dx.']
  ]);

  N(c3('Complex Numbers'), [
    'i² = −1. A complex number z = x + iy has real part x and imaginary part y.',
    'Add, subtract and multiply as with brackets; divide by multiplying by the conjugate z* = x − iy.',
    'Modulus |z| = √(x² + y²); argument arg z is the angle from the positive real axis (−π < θ ≤ π).',
    'Polar form z = r(cos θ + i sin θ) = re^(iθ). Multiply: multiply moduli and add arguments.',
    'Argand diagrams show z as a point; loci such as |z − a| = r (circle), |z − a| = |z − b| (perpendicular bisector), arg(z − a) = θ (half-line).',
    'Complex roots of real polynomials come in conjugate pairs; square roots of complex numbers found by equating parts.'
  ], [
    ['Conjugate of 3 − 4i?', '3 + 4i'],
    ['|3 + 4i|?', '5'],
    ['Locus of |z − 2i| = 3?', 'A circle centre (0, 2) radius 3.'],
    ['If 2 + i is a root of a real quadratic, what is the other?', '2 − i']
  ], [
    ['(2 + 3i)(1 − i) =', ['5 + i', '−1 + i', '5 − i', '2 − 3i'], 0, '2 − 2i + 3i + 3.'],
    ['arg(−1 + i) =', ['π/4', '3π/4', '−π/4', '−3π/4'], 1, 'Second quadrant.'],
    ['1/(1 + i) =', ['(1 − i)/2', '1 − i', '(1 + i)/2', 'i'], 0, 'Multiply by the conjugate.']
  ]);

  N(e4('Coordinate Geometry'), [
    'Parametric equations give x and y in terms of a parameter t, e.g. x = t², y = 2t.',
    'Convert to Cartesian form by eliminating t, using substitution or trig identities.',
    'Find points where a parametric curve meets lines or axes by solving for t.',
    'Gradient: dy/dx = (dy/dt)/(dx/dt); tangents and normals then follow.',
    'Area under a parametric curve: ∫y (dx/dt) dt with t-limits.'
  ], [
    ['Cartesian form of x = cos t, y = sin t?', 'x² + y² = 1'],
    ['Cartesian form of x = t², y = 2t?', 'y² = 4x'],
    ['Area under a parametric curve?', '∫ y (dx/dt) dt'],
    ['How do you find where the curve crosses the x-axis?', 'Set y = 0 and solve for t.']
  ], [
    ['x = 2t, y = t². Cartesian equation:', ['y = x²/4', 'y = 2x²', 'y = x/2', 'x = y²'], 0, 't = x/2.'],
    ['x = 3 cos t, y = 3 sin t is a circle of radius', ['1', '3', '6', '9'], 1, 'x² + y² = 9.'],
    ['x = t + 1, y = t². When x = 3, y =', ['2', '4', '9', '3'], 1, 't = 2.']
  ]);

  N(e4('Algebra and Functions'), [
    'Partial fractions split a rational function into simpler fractions.',
    'Linear factors: (px + q)/((x − a)(x − b)) = A/(x − a) + B/(x − b).',
    'Repeated factors: include A/(x − a) + B/(x − a)².',
    'Improper fractions: divide first so the remainder is a proper fraction.',
    'Find constants by substituting convenient x values or comparing coefficients.',
    'Partial fractions make binomial expansion and integration easier.'
  ], [
    ['Form for 1/(x(x + 1)²)?', 'A/x + B/(x + 1) + C/(x + 1)²'],
    ['What is an improper fraction here?', 'A rational function whose numerator degree is at least the denominator degree.'],
    ['Fastest way to find A in A/(x − 2)?', 'Substitute x = 2 into the cover-up identity.'],
    ['Why use partial fractions?', 'To integrate or expand rational functions more easily.']
  ], [
    ['(x + 5)/((x + 1)(x + 2)) = A/(x + 1) + B/(x + 2). A =', ['4', '−3', '3', '1'], 0, 'x = −1: 4 = A(1).'],
    ['In the same identity, B =', ['−3', '3', '4', '−4'], 0, 'x = −2: 3 = B(−1).'],
    ['(x² + 1)/(x² − 1) is', ['proper', 'improper', 'a polynomial', 'undefined'], 1, 'Equal degrees.']
  ]);

  N(e4('Binomial Expansion'), [
    '(1 + x)ⁿ = 1 + nx + n(n − 1)x²/2! + n(n − 1)(n − 2)x³/3! + … for rational n.',
    'For non-integer or negative n the series is infinite and valid for |x| < 1.',
    '(a + bx)ⁿ = aⁿ(1 + bx/a)ⁿ, valid for |x| < |a/b|.',
    'Combine with partial fractions to expand rational functions.',
    'Use the expansion for approximations by choosing small x.'
  ], [
    ['Expand (1 − x)^(−1) to x³.', '1 + x + x² + x³'],
    ['Validity of (2 + 3x)^(−2)?', '|x| < 2/3'],
    ['Coefficient of x² in (1 + x)^(½)?', '−1/8'],
    ['How do you approximate √(0.98)?', 'Use (1 − x)^(½) with x = 0.02.']
  ], [
    ['(1 + 2x)^(−1) ≈', ['1 − 2x + 4x²', '1 + 2x + 4x²', '1 − 2x + 2x²', '1 − x + x²'], 0, 'Replace x with 2x in 1 − x + x².'],
    ['(4 − x)^(½) = 2(1 − x/4)^(½). Valid for', ['|x| < 1', '|x| < 4', '|x| < ¼', 'all x'], 1, '|x/4| < 1.'],
    ['First two terms of (1 + x)^(1/3):', ['1 + x/3', '1 + 3x', '1 − x/3', '1 + x'], 0, 'nx = x/3.']
  ]);
})(window.StudyApp.notes.N);
