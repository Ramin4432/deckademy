/* O Level / International GCSE Mathematics and Additional Mathematics */
(function (N) {
  const cm = (t) => `cie/o/math/-/${t}`;
  const om = (t) => `oxaqa/o/math/-/${t}`;
  const em = (t) => `edexcel/o/math/-/${t}`;
  const ca = (t) => `cie/o/addmath/-/${t}`;
  const ea = (t) => `edexcel/o/addmath/-/${t}`;

  /* ---------- Mathematics ---------- */

  N([cm('Number and Operations'), om('Number'), em('Numbers and the Number System')], [
    'Know the number types: natural numbers, integers, primes, rational numbers (can be written as a fraction) and irrational numbers (√2, π).',
    'Every integer above 1 is a product of primes. Use prime factors to find the HCF (common primes, lowest powers) and LCM (all primes, highest powers).',
    'Order of operations: brackets, indices, division and multiplication, then addition and subtraction.',
    'Round to decimal places or significant figures. Upper and lower bounds are half a unit either side of the rounded value.',
    'Standard form: A × 10ⁿ with 1 ≤ A < 10. Multiply by multiplying the A parts and adding the powers.',
    'Percentage change = change ÷ original × 100. Reverse percentages: divide by the multiplier (e.g. 1.2 for a 20% rise).',
    'Compound interest: final amount = P(1 + r/100)ⁿ. Simple interest = P × r × t ÷ 100.',
    'Ratio and proportion: share in a ratio by finding one part. Direct proportion y = kx; inverse proportion y = k/x.'
  ], [
    ['Write 0.000 52 in standard form.', '5.2 × 10⁻⁴'],
    ['How do you find the LCM from prime factors?', 'Take every prime that appears, each to its highest power, and multiply.'],
    ['A price rose 20% to $60. What was the original?', '$60 ÷ 1.2 = $50.'],
    ['Length is 8 cm to the nearest cm. Give the bounds.', 'Lower 7.5 cm, upper 8.5 cm.']
  ], [
    ['What is the HCF of 36 and 60?', ['6', '12', '18', '180'], 1, '36 = 2²×3², 60 = 2²×3×5, so HCF = 2²×3 = 12.'],
    ['$2000 is invested at 5% compound interest for 2 years. The total is', ['$2200', '$2205', '$2210', '$2100'], 1, '2000 × 1.05² = 2205.'],
    ['Which number is irrational?', ['0.75', '√16', '√7', '22/7'], 2, '√7 cannot be written as a fraction of integers.']
  ]);

  N([cm('Algebra and Graphs'), om('Algebra'), em('Equations, Formulae and Identities')], [
    'Expand brackets by multiplying every term; factorise by taking out common factors, using difference of two squares a² − b² = (a + b)(a − b), or splitting quadratics.',
    'Solve linear equations by doing the same to both sides. Change the subject of a formula with the same inverse steps.',
    'Quadratics ax² + bx + c = 0: factorise, complete the square, or use x = (−b ± √(b² − 4ac)) ÷ 2a.',
    'Simultaneous equations: elimination or substitution. With one linear and one quadratic, substitute the linear one into the quadratic.',
    'Inequalities: solve like equations but reverse the sign when multiplying or dividing by a negative. Show solutions on a number line or as shaded regions.',
    'Laws of indices: aᵐ × aⁿ = aᵐ⁺ⁿ, aᵐ ÷ aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁰ = 1, a⁻ⁿ = 1/aⁿ, a^(1/n) = ⁿ√a.',
    'Straight lines: y = mx + c, gradient m = rise ÷ run. Recognise quadratic, cubic, reciprocal and exponential graph shapes.',
    'Algebraic fractions: factorise first, then cancel, add over a common denominator or multiply across.'
  ], [
    ['Factorise x² − 49.', '(x + 7)(x − 7)'],
    ['State the quadratic formula.', 'x = (−b ± √(b² − 4ac)) ÷ 2a'],
    ['What happens to an inequality when you divide by −2?', 'The inequality sign reverses.'],
    ['Simplify 8^(2/3).', '4 (cube root of 8 is 2, then square).']
  ], [
    ['Solve 3x − 7 = 11.', ['x = 4/3', 'x = 6', 'x = 18', 'x = 1.33'], 1, '3x = 18, so x = 6.'],
    ['Factorise x² + 5x + 6.', ['(x + 1)(x + 6)', '(x + 2)(x + 3)', '(x − 2)(x − 3)', '(x + 5)(x + 1)'], 1, '2 × 3 = 6 and 2 + 3 = 5.'],
    ['Solve −2x > 8.', ['x > −4', 'x < −4', 'x > 4', 'x < 4'], 1, 'Dividing by −2 reverses the sign.']
  ]);

  N(em('Sequences, Functions and Graphs'), [
    'Arithmetic (linear) sequences have a common difference d: nth term = dn + (first term − d).',
    'Quadratic sequences have a constant second difference; the n² coefficient is half the second difference.',
    'Function notation: f(x) = 2x + 1 means input x, output 2x + 1. Composite fg(x) means apply g first, then f.',
    'Inverse function f⁻¹: swap x and y and rearrange. It undoes f.',
    'Domain: allowed inputs (e.g. x ≠ 0 for 1/x). Range: possible outputs.',
    'Gradients of curves are found from tangents; area under a speed–time graph is distance.',
    'Solve equations graphically by reading where two graphs intersect.',
    'Know shapes: y = x² (U-shaped parabola), y = x³, y = 1/x (two branches with asymptotes), y = aˣ (exponential).'
  ], [
    ['Find the nth term of 5, 8, 11, 14…', '3n + 2'],
    ['If f(x) = x + 3 and g(x) = 2x, what is fg(x)?', '2x + 3 (apply g first).'],
    ['How do you find an inverse function?', 'Write y = f(x), swap x and y, then make y the subject.'],
    ['What value must be excluded from the domain of f(x) = 1/(x − 2)?', 'x = 2'],
  ], [
    ['The nth term of 2, 9, 16, 23… is', ['7n + 2', '7n − 5', '2n + 7', 'n + 7'], 1, 'Difference 7; 7(1) − 5 = 2.'],
    ['If f(x) = 3x − 1, then f⁻¹(x) =', ['(x + 1)/3', '3x + 1', '(x − 1)/3', '1/(3x − 1)'], 0, 'y = 3x − 1 → x = (y + 1)/3.'],
    ['Sequence 3, 6, 11, 18, 27… has second difference 2. Its nth term is', ['n² + 2', '2n² + 1', 'n² + 1', '3n'], 0, 'Half of 2 gives n²; n² gives 1, 4, 9…, add 2.']
  ]);

  N(cm('Coordinate Geometry'), [
    'Gradient between (x₁, y₁) and (x₂, y₂): m = (y₂ − y₁) ÷ (x₂ − x₁).',
    'Length of a segment: √((x₂ − x₁)² + (y₂ − y₁)²). Midpoint: ((x₁ + x₂)/2, (y₁ + y₂)/2).',
    'Equation of a line: y = mx + c, or y − y₁ = m(x − x₁). Find c by substituting a known point.',
    'Parallel lines have equal gradients. Perpendicular lines have gradients that multiply to −1.',
    'To find where two lines cross, solve their equations simultaneously.',
    'Rearrange ax + by = c into y = mx + c to read the gradient and intercept.'
  ], [
    ['What is the gradient of a line perpendicular to one with gradient 2/3?', '−3/2'],
    ['State the midpoint formula.', '((x₁ + x₂)/2, (y₁ + y₂)/2)'],
    ['What is the gradient of 2x + y = 7?', '−2'],
    ['How do you find the y-intercept of a line through a point?', 'Substitute the point and the gradient into y = mx + c and solve for c.']
  ], [
    ['Distance between (1, 2) and (4, 6) is', ['3', '4', '5', '7'], 2, '√(3² + 4²) = 5.'],
    ['Line through (2, 5) with gradient 3 is', ['y = 3x + 5', 'y = 3x − 1', 'y = 3x + 1', 'y = 2x + 3'], 1, '5 = 3(2) + c, so c = −1.'],
    ['Which line is parallel to y = 4x − 3?', ['y = −4x + 1', 'y = x/4', 'y = 4x + 9', 'y = −x/4'], 2, 'Parallel lines share gradient 4.']
  ]);

  N(cm('Geometry'), [
    'Angles on a straight line sum to 180°; around a point 360°; vertically opposite angles are equal.',
    'Parallel lines: alternate angles equal, corresponding angles equal, co-interior angles sum to 180°.',
    'Interior angles of an n-sided polygon sum to (n − 2) × 180°. Exterior angles of any polygon sum to 360°.',
    'Circle theorems: angle in a semicircle is 90°; angle at centre is twice the angle at circumference; angles in the same segment are equal; opposite angles of a cyclic quadrilateral sum to 180°.',
    'A tangent meets a radius at 90°; tangents from an external point are equal; alternate segment theorem.',
    'Similar shapes: lengths scale by k, areas by k², volumes by k³. Congruent triangles: SSS, SAS, ASA, RHS.',
    'Symmetry: line symmetry and order of rotational symmetry. Constructions use compass and ruler (bisectors, loci).'
  ], [
    ['Sum of interior angles of a hexagon?', '720°'],
    ['Angle in a semicircle?', '90°'],
    ['Two similar solids have length ratio 1 : 3. What is the volume ratio?', '1 : 27'],
    ['State the four congruence conditions.', 'SSS, SAS, ASA (or AAS), RHS.']
  ], [
    ['Each exterior angle of a regular polygon is 30°. How many sides?', ['6', '10', '12', '15'], 2, '360 ÷ 30 = 12.'],
    ['Angle at the centre is 140°. The angle at the circumference on the same arc is', ['40°', '70°', '140°', '280°'], 1, 'Half of the angle at the centre.'],
    ['In a cyclic quadrilateral one angle is 75°. The opposite angle is', ['75°', '95°', '105°', '115°'], 2, 'Opposite angles sum to 180°.']
  ]);

  N(cm('Mensuration'), [
    'Area: rectangle lw, triangle ½bh or ½ab sin C, parallelogram bh, trapezium ½(a + b)h, circle πr².',
    'Circumference = 2πr. Arc length = (θ/360) × 2πr; sector area = (θ/360) × πr².',
    'Volume: prism and cylinder = cross-section area × length (πr²h); pyramid = ⅓ base × height; cone = ⅓πr²h; sphere = 4/3 πr³.',
    'Surface area: cylinder 2πr² + 2πrh; cone curved surface πrl; sphere 4πr².',
    'Convert units carefully: 1 m² = 10 000 cm², 1 m³ = 1 000 000 cm³, 1 litre = 1000 cm³.',
    'Composite shapes: split into simple parts, then add or subtract.'
  ], [
    ['Formula for the volume of a cone?', '⅓πr²h'],
    ['How many cm² in 1 m²?', '10 000'],
    ['Arc length for angle θ and radius r?', '(θ/360) × 2πr'],
    ['Surface area of a sphere?', '4πr²']
  ], [
    ['A cylinder has r = 3 cm, h = 10 cm. Its volume is', ['30π cm³', '60π cm³', '90π cm³', '300π cm³'], 2, 'πr²h = π × 9 × 10 = 90π.'],
    ['Sector area with r = 6 and θ = 60° is', ['π', '3π', '6π', '12π'], 2, '(60/360) × 36π = 6π.'],
    ['Area of a trapezium with parallel sides 5 and 9, height 4?', ['18', '28', '36', '56'], 1, '½(5 + 9) × 4 = 28.']
  ]);

  N(cm('Trigonometry'), [
    'Right-angled triangles: SOH CAH TOA. sin θ = opp/hyp, cos θ = adj/hyp, tan θ = opp/adj.',
    'Pythagoras: a² + b² = c², where c is the hypotenuse.',
    'Sine rule: a/sin A = b/sin B = c/sin C. Use it with a matching side–angle pair.',
    'Cosine rule: a² = b² + c² − 2bc cos A. Use it with two sides and the included angle, or three sides.',
    'Area of any triangle = ½ab sin C.',
    'Bearings are measured clockwise from north as three figures (e.g. 045°). Angles of elevation and depression are measured from the horizontal.',
    'In 3D problems, find the right-angled triangle that contains the required length or angle.'
  ], [
    ['When do you use the cosine rule?', 'When you know two sides and the angle between them, or all three sides.'],
    ['Write the area of a triangle using sine.', '½ab sin C'],
    ['How are bearings measured?', 'Clockwise from north, written with three figures.'],
    ['What does SOH CAH TOA stand for?', 'sin = opp/hyp, cos = adj/hyp, tan = opp/adj.']
  ], [
    ['In a right triangle, opp = 5 and hyp = 10. The angle is', ['30°', '45°', '60°', '90°'], 0, 'sin θ = 0.5, so θ = 30°.'],
    ['b = 5, c = 8, A = 60°. Then a² =', ['39', '49', '89', '129'], 1, '25 + 64 − 2(5)(8)(0.5) = 49.'],
    ['The bearing of A from B is 070°. The bearing of B from A is', ['070°', '110°', '250°', '290°'], 2, 'Add 180°: 250°.']
  ]);

  N([cm('Vectors and Transformations'), em('Vectors and Transformation Geometry')], [
    'A vector has size and direction, written as a column (x over y), bold a, or AB with an arrow.',
    'Add vectors tip to tail; AB = AO + OB = b − a. Multiplying by a scalar changes length, not direction (unless negative).',
    'Magnitude of vector (x, y) is √(x² + y²).',
    'Parallel vectors are scalar multiples of each other. Use this to prove points are collinear.',
    'Translation: moves by a column vector. Reflection: in a line (y = x, x = 2…). Rotation: centre, angle and direction.',
    'Enlargement: centre and scale factor. A negative factor gives an inverted image on the other side; a fraction makes it smaller.',
    'To describe a transformation fully, give every detail (e.g. rotation 90° clockwise about (1, 2)).'
  ], [
    ['If OA = a and OB = b, what is AB?', 'b − a'],
    ['Magnitude of the vector (6, 8)?', '10'],
    ['What three facts describe a rotation?', 'Centre, angle, direction.'],
    ['How do you show three points are collinear with vectors?', 'Show two of the vectors between them are parallel (scalar multiples) and share a point.']
  ], [
    ['(3, −1) + 2(1, 4) =', ['(5, 7)', '(4, 3)', '(5, 3)', '(6, 6)'], 0, '(3 + 2, −1 + 8) = (5, 7).'],
    ['Enlargement scale factor 3 multiplies area by', ['3', '6', '9', '27'], 2, 'Area scales by k².'],
    ['Reflecting (2, 5) in y = x gives', ['(−2, 5)', '(5, 2)', '(2, −5)', '(−5, −2)'], 1, 'Reflection in y = x swaps coordinates.']
  ]);

  N(cm('Probability'), [
    'Probability runs from 0 (impossible) to 1 (certain). P(not A) = 1 − P(A).',
    'Relative frequency = number of times event occurs ÷ number of trials; it estimates probability. Expected frequency = P × trials.',
    'Mutually exclusive events: P(A or B) = P(A) + P(B).',
    'Independent events: P(A and B) = P(A) × P(B).',
    'Tree diagrams: multiply along branches, add the results of different paths. Without replacement, change the second-stage fractions.',
    'Venn diagrams and sample space diagrams list outcomes. Conditional probability P(A | B) = P(A and B) ÷ P(B).'
  ], [
    ['If P(rain) = 0.3, what is P(no rain)?', '0.7'],
    ['When do you add probabilities?', 'For mutually exclusive outcomes (“or”).'],
    ['What changes on a tree diagram “without replacement”?', 'The total and the count drop by one for the second pick.'],
    ['How do you estimate how often an event occurs in 200 trials?', 'Multiply the probability by 200.']
  ], [
    ['A bag has 3 red and 2 blue. Two are taken without replacement. P(both red) =', ['9/25', '3/10', '6/25', '1/2'], 1, '3/5 × 2/4 = 6/20 = 3/10.'],
    ['Two fair dice are rolled. P(total 7) =', ['1/12', '1/6', '1/36', '7/36'], 1, '6 favourable outcomes out of 36.'],
    ['P(A) = 0.4, P(B) = 0.5, independent. P(A and B) =', ['0.9', '0.2', '0.1', '0.45'], 1, '0.4 × 0.5 = 0.2.']
  ]);

  N(cm('Statistics'), [
    'Discrete data are counted; continuous data are measured.',
    'Mean = sum ÷ number of values. For grouped data, use midpoints × frequencies, then divide by total frequency (an estimate).',
    'Median is the middle value; mode is the most common; range = largest − smallest.',
    'Cumulative frequency curves give the median (½n), quartiles (¼n, ¾n) and interquartile range = Q3 − Q1.',
    'Histograms with unequal widths plot frequency density = frequency ÷ class width; the area of a bar is the frequency.',
    'Scatter diagrams show correlation (positive, negative, none). A line of best fit allows estimates within the data range.',
    'Pie charts: angle = frequency ÷ total × 360°.'
  ], [
    ['What is frequency density?', 'Frequency ÷ class width.'],
    ['How do you find the median from a cumulative frequency graph?', 'Read across at half the total frequency.'],
    ['Why is the mean of grouped data only an estimate?', 'Midpoints are used, not the actual values.'],
    ['What is interpolation?', 'Using a line of best fit to estimate within the range of the data.']
  ], [
    ['The values 3, 7, 7, 9, 14 have mean', ['7', '8', '9', '10'], 1, '40 ÷ 5 = 8.'],
    ['A class 10–20 has frequency 30. Frequency density is', ['3', '10', '30', '300'], 0, '30 ÷ 10 = 3.'],
    ['A pie chart sector for 15 out of 60 people has angle', ['15°', '60°', '90°', '120°'], 2, '15/60 × 360 = 90°.']
  ]);

  N([om('Statistics and Probability'), em('Statistics and Probability')], [
    'Averages: mean, median and mode; spread: range and interquartile range. Grouped data mean uses midpoints.',
    'Cumulative frequency graphs and box plots show median and quartiles; compare distributions using an average and a measure of spread.',
    'Histograms use frequency density = frequency ÷ class width.',
    'Scatter graphs show correlation; correlation does not prove causation.',
    'P(not A) = 1 − P(A). Mutually exclusive: add. Independent: multiply.',
    'Tree and Venn diagrams organise outcomes; conditional probability P(A | B) = P(A ∩ B) ÷ P(B).',
    'Expected frequency = probability × number of trials.'
  ], [
    ['How do you compare two distributions?', 'Compare an average (e.g. median) and a measure of spread (e.g. IQR) in context.'],
    ['What does a box plot show?', 'Minimum, lower quartile, median, upper quartile and maximum.'],
    ['Write the formula for conditional probability.', 'P(A | B) = P(A ∩ B) ÷ P(B).'],
    ['Does strong correlation prove one thing causes the other?', 'No.']
  ], [
    ['Q1 = 12, Q3 = 30. The IQR is', ['12', '18', '21', '42'], 1, '30 − 12 = 18.'],
    ['In a Venn diagram, n(A ∩ B) = 4 and n(B) = 10. P(A | B) =', ['0.4', '0.25', '0.1', '0.6'], 0, '4 ÷ 10.'],
    ['A biased coin has P(H) = 0.6. In 50 throws the expected number of heads is', ['20', '25', '30', '60'], 2, '0.6 × 50 = 30.']
  ]);

  N(om('Geometry and Measures'), [
    'Angle facts: straight line 180°, point 360°, triangle 180°; parallel lines give alternate and corresponding angles.',
    'Polygon interior angle sum = (n − 2) × 180°; exterior angles total 360°.',
    'Circle theorems: angle in a semicircle 90°; centre angle double the circumference angle; cyclic quadrilateral opposite angles 180°; tangent ⟂ radius.',
    'Pythagoras and SOH CAH TOA for right triangles; sine and cosine rules for any triangle.',
    'Perimeter, area and volume formulas for 2D and 3D shapes, including arcs, sectors, cones and spheres.',
    'Similar shapes: length factor k, area k², volume k³.',
    'Transformations: translation, reflection, rotation, enlargement; constructions and loci with ruler and compass.',
    'Compound measures: speed = distance ÷ time; density = mass ÷ volume; pressure = force ÷ area.'
  ], [
    ['Name the angle relationship that gives equal angles in a Z shape.', 'Alternate angles.'],
    ['What does a tangent make with the radius at the point of contact?', '90°.'],
    ['State the density formula.', 'Density = mass ÷ volume.'],
    ['Two similar shapes have areas 4 and 36. What is the length ratio?', '1 : 3']
  ], [
    ['A regular pentagon’s interior angle is', ['72°', '108°', '120°', '540°'], 1, 'Sum 540° ÷ 5 = 108°.'],
    ['A car travels 150 km in 2.5 h. Its speed is', ['37.5 km/h', '60 km/h', '75 km/h', '375 km/h'], 1, '150 ÷ 2.5 = 60.'],
    ['Volume of a sphere of radius 3 is', ['12π', '27π', '36π', '108π'], 2, '4/3 × π × 27 = 36π.']
  ]);

  N(em('Geometry and Trigonometry'), [
    'Angle rules: straight line, around a point, triangles, parallel lines (alternate, corresponding, co-interior).',
    'Polygons: interior sum (n − 2) × 180°, exterior sum 360°.',
    'Circle theorems including the alternate segment theorem and intersecting chords.',
    'Pythagoras in 2D and 3D: in a cuboid the diagonal is √(a² + b² + c²).',
    'SOH CAH TOA, sine rule, cosine rule and area = ½ab sin C. Know the ambiguous case of the sine rule.',
    'Mensuration of arcs, sectors, prisms, cylinders, cones, pyramids and spheres.',
    'Similarity: k, k², k³. Bearings and angles of elevation and depression.'
  ], [
    ['Diagonal of a cuboid with sides a, b, c?', '√(a² + b² + c²)'],
    ['What is the alternate segment theorem?', 'The angle between a tangent and a chord equals the angle in the alternate segment.'],
    ['Why can the sine rule give two answers?', 'sin θ = sin(180° − θ), so an obtuse angle may also fit.'],
    ['Formula for curved surface area of a cone?', 'πrl, where l is the slant height.']
  ], [
    ['Diagonal of a 3 × 4 × 12 cuboid is', ['13', '15', '17', '19'], 0, '√(9 + 16 + 144) = 13.'],
    ['Area of a triangle with a = 6, b = 10, C = 30° is', ['15', '30', '60', '7.5'], 0, '½ × 6 × 10 × 0.5 = 15.'],
    ['tan θ = 1 for an acute angle θ =', ['30°', '45°', '60°', '90°'], 1, 'tan 45° = 1.']
  ]);

  N(om('Extension tier: Functions, Calculus basics, Vectors and Trigonometry'), [
    'Functions: f(x) notation, composite fg(x) (g first), inverse f⁻¹(x), domain and range.',
    'Differentiation: if y = axⁿ then dy/dx = naxⁿ⁻¹. dy/dx gives the gradient of the curve.',
    'Turning points occur where dy/dx = 0; check maximum or minimum with the second derivative or gradient either side.',
    'Equation of a tangent: find the gradient from dy/dx at the point, then use y − y₁ = m(x − x₁).',
    'Vectors: add, subtract, scale; prove parallel or collinear results.',
    'Trigonometric graphs: y = sin x and y = cos x repeat every 360° with range −1 to 1; y = tan x repeats every 180°.',
    'Solve trig equations in a range by using the graph symmetry, e.g. sin x = 0.5 gives 30° and 150°.'
  ], [
    ['Differentiate y = 4x³.', 'dy/dx = 12x²'],
    ['At a turning point, what is dy/dx?', '0'],
    ['Solve sin x = 0.5 for 0° ≤ x ≤ 360°.', 'x = 30°, 150°'],
    ['What is the period of y = tan x?', '180°']
  ], [
    ['y = x² − 6x + 1 has a turning point at x =', ['−3', '1', '3', '6'], 2, 'dy/dx = 2x − 6 = 0, x = 3.'],
    ['Gradient of y = x³ at x = 2 is', ['4', '6', '8', '12'], 3, 'dy/dx = 3x² = 12.'],
    ['If f(x) = 2x and g(x) = x − 1, then gf(3) =', ['4', '5', '6', '7'], 1, 'f(3) = 6, g(6) = 5.']
  ]);

  /* ---------- Additional Mathematics ---------- */

  N(ca('Functions'), [
    'A function maps each input to exactly one output. One-one functions have inverses.',
    'Domain: set of inputs. Range: set of outputs. Sketch the graph to find the range.',
    'Composite fg(x) = f(g(x)). Order matters: fg is usually not gf.',
    'Inverse f⁻¹: swap x and y, rearrange. The graph of f⁻¹ is the reflection of f in y = x. Domain of f⁻¹ = range of f.',
    'Modulus |x| is the distance from 0. To sketch y = |f(x)|, reflect any part below the x-axis upward.',
    'Solve |ax + b| = c by solving ax + b = c and ax + b = −c.'
  ], [
    ['How is the graph of f⁻¹ related to f?', 'It is the reflection of f in the line y = x.'],
    ['What is the domain of f⁻¹?', 'The range of f.'],
    ['How do you sketch y = |f(x)|?', 'Draw y = f(x) and reflect parts below the x-axis in the x-axis.'],
    ['Solve |x − 3| = 5.', 'x = 8 or x = −2']
  ], [
    ['f(x) = x² (x ≥ 0), g(x) = x + 4. fg(1) =', ['5', '9', '25', '17'], 2, 'g(1) = 5, f(5) = 25.'],
    ['f(x) = (x + 2)/3. f⁻¹(x) =', ['3x − 2', '3x + 2', '(x − 2)/3', '3/(x + 2)'], 0, 'x = (y + 2)/3 → y = 3x − 2.'],
    ['The range of f(x) = x² + 3 for all real x is', ['f(x) ≥ 0', 'f(x) ≥ 3', 'f(x) > 3', 'all real numbers'], 1, 'x² ≥ 0, so f(x) ≥ 3.']
  ]);

  N([ca('Quadratic Functions'), ea('The Quadratic Function')], [
    'Completing the square: ax² + bx + c = a(x + p)² + q. The vertex (turning point) is (−p, q).',
    'The discriminant b² − 4ac: > 0 two real roots, = 0 one repeated root, < 0 no real roots.',
    'A line meets a curve: substitute, form a quadratic, use the discriminant (= 0 means the line is a tangent).',
    'Sum of roots α + β = −b/a; product αβ = c/a. Use these to form new equations.',
    'Quadratic inequalities: find roots, sketch the parabola, and read off where it is above or below the axis.',
    'The graph y = ax² + bx + c is U-shaped if a > 0, ∩-shaped if a < 0.'
  ], [
    ['What does a zero discriminant mean?', 'One repeated root: the graph touches the x-axis.'],
    ['Complete the square: x² + 6x + 2.', '(x + 3)² − 7'],
    ['Sum and product of roots of ax² + bx + c = 0?', 'α + β = −b/a, αβ = c/a.'],
    ['Solve x² − 4 < 0.', '−2 < x < 2']
  ], [
    ['x² + kx + 9 = 0 has equal roots when k =', ['±3', '±6', '±9', '±18'], 1, 'k² − 36 = 0, k = ±6.'],
    ['The vertex of y = (x − 2)² + 5 is', ['(2, 5)', '(−2, 5)', '(2, −5)', '(5, 2)'], 0, 'Turning point at x = 2, y = 5.'],
    ['Roots α, β of 2x² − 8x + 3 = 0. α + β =', ['−4', '4', '3/2', '8'], 1, '−b/a = 8/2 = 4.']
  ]);

  N(ca('Equations, Inequalities and Graphs'), [
    'Modulus equations: |f(x)| = k splits into f(x) = k or f(x) = −k; check each answer.',
    'Modulus inequalities: |x − a| < b means a − b < x < a + b; |x − a| > b means x < a − b or x > a + b.',
    'Sketch cubic graphs from factorised form: roots at the factors, shape from the sign of x³.',
    'Solve inequalities graphically by comparing where one graph lies above another.',
    'Equations in quadratic form (e.g. x⁴ − 5x² + 4 = 0) can be solved by substitution u = x².',
    'Use graphs of y = |f(x)| to count solutions.'
  ], [
    ['Solve |x − 1| < 3.', '−2 < x < 4'],
    ['How do you solve x⁴ − 13x² + 36 = 0?', 'Let u = x²: u² − 13u + 36 = 0, so u = 4 or 9, x = ±2, ±3.'],
    ['Where does y = (x − 1)(x + 2)(x − 4) cross the x-axis?', 'x = 1, −2, 4'],
    ['Why must modulus solutions be checked?', 'Squaring or splitting can introduce answers that do not satisfy the original.']
  ], [
    ['Solve |2x + 1| = 7.', ['x = 3 only', 'x = 3 or −4', 'x = −3 or 4', 'x = 4 only'], 1, '2x + 1 = 7 or −7.'],
    ['|x| > 5 means', ['−5 < x < 5', 'x > 5 only', 'x < −5 or x > 5', 'x ≠ 5'], 2, 'Distance from 0 more than 5.'],
    ['y = −x³ for large positive x is', ['large positive', 'large negative', 'zero', 'undefined'], 1, 'The negative x³ term dominates.']
  ]);

  N(ca('Indices and Surds'), [
    'Index laws: aᵐaⁿ = aᵐ⁺ⁿ, aᵐ/aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁰ = 1, a⁻ⁿ = 1/aⁿ, a^(m/n) = (ⁿ√a)ᵐ.',
    'Simplify surds: √(ab) = √a × √b, e.g. √50 = 5√2.',
    'Add surds only when the surd part matches: 3√2 + 5√2 = 8√2.',
    'Rationalise 1/√a by multiplying by √a/√a. For 1/(a + √b), multiply by (a − √b)/(a − √b).',
    'Solve index equations by writing both sides with the same base, e.g. 4ˣ = 8 → 2²ˣ = 2³, so x = 1.5.'
  ], [
    ['Simplify √72.', '6√2'],
    ['Rationalise 3/√3.', '√3'],
    ['What is 27^(−2/3)?', '1/9'],
    ['How do you rationalise 1/(2 + √3)?', 'Multiply top and bottom by 2 − √3 to get 2 − √3.']
  ], [
    ['(√5 + 1)(√5 − 1) =', ['4', '5', '6', '2√5'], 0, '5 − 1 = 4.'],
    ['Solve 9ˣ = 27.', ['x = 1', 'x = 1.5', 'x = 2', 'x = 3'], 1, '3²ˣ = 3³, x = 1.5.'],
    ['√12 + √27 =', ['√39', '5√3', '6√3', '13√3'], 1, '2√3 + 3√3 = 5√3.']
  ]);

  N(ca('Factors of Polynomials'), [
    'Factor theorem: if f(a) = 0 then (x − a) is a factor of f(x).',
    'Remainder theorem: when f(x) is divided by (x − a), the remainder is f(a). For (ax − b), the remainder is f(b/a).',
    'To factorise a cubic, find one root by trial (try factors of the constant), then divide or compare coefficients to get a quadratic.',
    'Polynomial long division or synthetic division gives the quotient.',
    'Unknown coefficients can be found by setting up simultaneous equations from given factors or remainders.'
  ], [
    ['State the factor theorem.', 'If f(a) = 0, then (x − a) is a factor of f(x).'],
    ['Remainder when f(x) is divided by (2x − 1)?', 'f(½)'],
    ['Which values should you try first to find a root of x³ − 6x² + 11x − 6?', 'Factors of 6: ±1, ±2, ±3, ±6.'],
    ['Factorise x³ − 6x² + 11x − 6.', '(x − 1)(x − 2)(x − 3)']
  ], [
    ['f(x) = x³ − 2x + 4. Remainder on division by (x + 2) is', ['−8', '0', '4', '8'], 1, 'f(−2) = −8 + 4 + 4 = 0.'],
    ['(x − 1) is a factor of x³ + kx − 5. k =', ['−4', '4', '5', '6'], 1, '1 + k − 5 = 0, k = 4.'],
    ['Remainder of 2x² + 3x − 1 ÷ (x − 2) is', ['9', '13', '1', '−3'], 1, '8 + 6 − 1 = 13.']
  ]);

  N(ca('Simultaneous Equations'), [
    'Two linear equations: use elimination (make coefficients equal and add or subtract) or substitution.',
    'One linear and one non-linear: rearrange the linear equation and substitute into the other, giving a quadratic.',
    'A quadratic gives up to two solution pairs: find both x values, then substitute back for y.',
    'Graphically, solutions are intersection points of the two graphs.',
    'If the resulting quadratic has a zero discriminant, the line is a tangent to the curve.'
  ], [
    ['How many solution pairs can a line and a circle have?', '0, 1 or 2.'],
    ['What does a zero discriminant mean here?', 'The line touches the curve at exactly one point (tangent).'],
    ['First step for y = x + 1 and x² + y² = 25?', 'Substitute y = x + 1 into the circle equation.'],
    ['What do solutions represent on a graph?', 'The intersection points of the two graphs.']
  ], [
    ['Solve x + y = 7, x − y = 1.', ['x = 4, y = 3', 'x = 3, y = 4', 'x = 5, y = 2', 'x = 6, y = 1'], 0, 'Add: 2x = 8.'],
    ['y = 2x and x² + y² = 20. Positive x is', ['1', '2', '4', '5'], 1, 'x² + 4x² = 20, x² = 4.'],
    ['y = x + c touches y = x² when c =', ['−1/4', '0', '1/4', '1'], 0, 'x² − x − c = 0, 1 + 4c = 0.']
  ]);

  N([ca('Logarithmic and Exponential Functions'), ea('Logarithmic Functions and Indices')], [
    'If y = aˣ then x = logₐ y. Logs and exponentials are inverse functions.',
    'Log laws: log(xy) = log x + log y; log(x/y) = log x − log y; log xⁿ = n log x; logₐ a = 1; logₐ 1 = 0.',
    'Change of base: logₐ x = log_b x ÷ log_b a.',
    'Solve aˣ = b by taking logs: x = log b ÷ log a.',
    'Natural logarithm ln x is log base e; eˣ and ln x are inverses (e ≈ 2.718).',
    'Index laws still apply: aᵐ × aⁿ = aᵐ⁺ⁿ, a⁻ⁿ = 1/aⁿ, a^(1/n) = ⁿ√a.',
    'Graphs: y = aˣ passes through (0, 1) with asymptote y = 0; y = logₐ x passes through (1, 0) with asymptote x = 0.'
  ], [
    ['Write log₂ 8 = 3 in index form.', '2³ = 8'],
    ['State the change of base rule.', 'logₐ x = log_b x ÷ log_b a'],
    ['Solve eˣ = 5.', 'x = ln 5'],
    ['Where does y = logₐ x cross the x-axis?', '(1, 0)']
  ], [
    ['log₃ 81 =', ['3', '4', '9', '27'], 1, '3⁴ = 81.'],
    ['log 2 + log 50 =', ['log 52', '2', '100', '1'], 1, 'log 100 = 2 (base 10).'],
    ['Solve 2ˣ = 10 (3 s.f.).', ['3.32', '5.00', '2.30', '0.301'], 0, 'x = log 10 ÷ log 2 ≈ 3.32.']
  ]);

  N([ca('Straight Line Graphs'), ea('Rectangular Cartesian Coordinates')], [
    'Gradient m = (y₂ − y₁)/(x₂ − x₁); distance √((x₂ − x₁)² + (y₂ − y₁)²); midpoint as the mean of coordinates.',
    'Equation of a line: y − y₁ = m(x − x₁). Parallel lines share m; perpendicular gradients multiply to −1.',
    'Dividing a line in ratio m : n: point = (nx₁ + mx₂)/(m + n), (ny₁ + my₂)/(m + n).',
    'Area of a triangle or polygon from coordinates: use the shoelace method or split into shapes.',
    'Convert non-linear relations to straight lines: y = axⁿ becomes log y = n log x + log a; y = abˣ becomes log y = x log b + log a.',
    'From a straight-line graph of transformed variables, read gradient and intercept to find constants.'
  ], [
    ['What graph turns y = axⁿ into a straight line?', 'Plot log y against log x: gradient n, intercept log a.'],
    ['Gradient of a line perpendicular to y = −2x + 3?', '½'],
    ['Point dividing (0, 0) to (6, 9) in ratio 1 : 2?', '(2, 3)'],
    ['Equation of the perpendicular bisector of AB needs which two things?', 'The midpoint of AB and the negative reciprocal of AB’s gradient.']
  ], [
    ['Line through (1, 3) perpendicular to y = 2x + 1 is', ['y = 2x + 1', 'y = −½x + 3.5', 'y = −2x + 5', 'y = ½x + 2.5'], 1, 'm = −½: 3 = −½ + c, c = 3.5.'],
    ['ln y against x gives a straight line for', ['y = ax²', 'y = aeᵇˣ', 'y = a/x', 'y = ax + b'], 1, 'ln y = ln a + bx.'],
    ['Midpoint of (−2, 5) and (6, 1) is', ['(2, 3)', '(4, 6)', '(2, 2)', '(8, −4)'], 0, '(4/2, 6/2).']
  ]);

  N(ca('Circular Measure'), [
    'A radian is the angle subtended at the centre by an arc equal in length to the radius. π radians = 180°.',
    'Convert degrees to radians by multiplying by π/180; radians to degrees by multiplying by 180/π.',
    'Arc length s = rθ (θ in radians).',
    'Sector area A = ½r²θ (θ in radians).',
    'Segment area = sector area − triangle area = ½r²θ − ½r² sin θ.',
    'Combine with trigonometry to find chord lengths: chord = 2r sin(θ/2).'
  ], [
    ['Convert 60° to radians.', 'π/3'],
    ['Formula for arc length in radians?', 's = rθ'],
    ['Formula for sector area in radians?', '½r²θ'],
    ['How do you find the area of a segment?', 'Sector area minus triangle area: ½r²(θ − sin θ).']
  ], [
    ['r = 5, θ = 1.2 rad. Arc length =', ['4.2', '6', '15', '30'], 1, 's = 5 × 1.2 = 6.'],
    ['r = 4, θ = π/2. Sector area =', ['2π', '4π', '8π', '16π'], 1, '½ × 16 × π/2 = 4π.'],
    ['3π/4 radians in degrees =', ['45°', '120°', '135°', '270°'], 2, '3/4 × 180 = 135°.']
  ]);

  N([ca('Trigonometry'), ea('Trigonometry')], [
    'Know sin, cos and tan for 30°, 45°, 60° exactly (e.g. sin 30° = ½, cos 45° = 1/√2, tan 60° = √3).',
    'Graphs: sin and cos have period 360° (2π), tan has period 180° (π). y = a sin bx has amplitude |a| and period 360°/b.',
    'Identities: tan θ = sin θ/cos θ; sin²θ + cos²θ = 1; also sec, cosec and cot with 1 + tan²θ = sec²θ and 1 + cot²θ = cosec²θ.',
    'Solve equations in a given range: find the principal value, then use symmetry (CAST diagram) for others.',
    'Use identities to turn equations into one trig function, often a quadratic in sin θ or cos θ.',
    'Sine rule, cosine rule and area ½ab sin C apply to non-right triangles, including 3D problems.'
  ], [
    ['Prove-ready identity linking sin and cos?', 'sin²θ + cos²θ = 1'],
    ['What is the period of y = sin 2x?', '180° (π radians).'],
    ['Exact value of cos 30°?', '√3/2'],
    ['What does the CAST diagram show?', 'Which trig functions are positive in each quadrant.']
  ], [
    ['Solve cos x = −½ for 0° ≤ x ≤ 360°.', ['60°, 300°', '120°, 240°', '150°, 210°', '30°, 330°'], 1, 'Reference 60°, cos negative in quadrants 2 and 3.'],
    ['1 + tan²θ =', ['cos²θ', 'sec²θ', 'cosec²θ', 'sin²θ'], 1, 'Divide sin² + cos² = 1 by cos²θ.'],
    ['Amplitude of y = 3 sin 2x is', ['2', '3', '6', '½'], 1, 'Amplitude = |a| = 3.']
  ]);

  N(ca('Permutations and Combinations'), [
    'n! = n × (n − 1) × … × 1, and 0! = 1. It counts the arrangements of n different objects in a line.',
    'Permutations (order matters): ⁿPᵣ = n!/(n − r)!.',
    'Combinations (order does not matter): ⁿCᵣ = n!/(r!(n − r)!).',
    'Items that must stay together: treat them as one block, then multiply by their internal arrangements.',
    'Restrictions: deal with them first (e.g. fix the first position), then arrange the rest.',
    'For “at least one”, it is often easier to subtract the “none” case from the total.'
  ], [
    ['When do you use combinations rather than permutations?', 'When order does not matter, e.g. choosing a team.'],
    ['What is 0!?', '1'],
    ['Formula for ⁿCᵣ?', 'n! / (r!(n − r)!)'],
    ['How do you handle two people who must sit together?', 'Treat them as one unit, then multiply by 2! for their order.']
  ], [
    ['How many ways can 5 books be arranged on a shelf?', ['25', '60', '120', '3125'], 2, '5! = 120.'],
    ['⁶C₂ =', ['12', '15', '30', '36'], 1, '6!/(2!4!) = 15.'],
    ['How many 3-letter arrangements from 7 different letters?', ['35', '210', '343', '5040'], 1, '⁷P₃ = 7 × 6 × 5 = 210.']
  ]);

  N([ca('Series'), ea('Series')], [
    'Arithmetic progression: uₙ = a + (n − 1)d; Sₙ = n/2 (2a + (n − 1)d) = n/2 (a + l).',
    'Geometric progression: uₙ = arⁿ⁻¹; Sₙ = a(1 − rⁿ)/(1 − r).',
    'A geometric series converges if |r| < 1; sum to infinity S∞ = a/(1 − r).',
    'Sigma notation Σ shows a sum; write out a few terms to identify the series.',
    'Binomial expansion: (a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ for positive integer n. Use Pascal’s triangle for small n.',
    'Find a specific term or coefficient using the general term ⁿCᵣ aⁿ⁻ʳ bʳ.'
  ], [
    ['Sum to infinity of a geometric series?', 'a/(1 − r), valid only when |r| < 1.'],
    ['nth term of an arithmetic progression?', 'a + (n − 1)d'],
    ['General term of (a + b)ⁿ?', 'ⁿCᵣ aⁿ⁻ʳ bʳ'],
    ['Sum of the first 100 positive integers?', '5050']
  ], [
    ['AP with a = 3, d = 4. The 10th term is', ['39', '40', '43', '36'], 0, '3 + 9 × 4 = 39.'],
    ['GP 8, 4, 2, … sum to infinity =', ['12', '14', '16', '32'], 2, '8/(1 − ½) = 16.'],
    ['Coefficient of x² in (1 + 2x)⁵ is', ['10', '20', '40', '80'], 2, '⁵C₂ × 2² = 10 × 4 = 40.']
  ]);

  N(ea('The Binomial Series'), [
    'For positive integer n: (1 + x)ⁿ = 1 + nx + n(n − 1)x²/2! + n(n − 1)(n − 2)x³/3! + … ending after n + 1 terms.',
    'For negative or fractional n the series is infinite and valid only for |x| < 1.',
    'For (a + bx)ⁿ, take out aⁿ first: aⁿ(1 + bx/a)ⁿ, valid for |bx/a| < 1.',
    'Use the first few terms to approximate values, e.g. √1.02 using (1 + x)^½ with x = 0.02.',
    'Find a missing constant by comparing a given coefficient with the expansion.'
  ], [
    ['Expand (1 + x)⁻¹ up to x³.', '1 − x + x² − x³'],
    ['When is the expansion of (1 + x)^½ valid?', 'For |x| < 1.'],
    ['First step for (4 + x)^½?', 'Write it as 2(1 + x/4)^½.'],
    ['How many terms in (1 + x)⁶?', '7']
  ], [
    ['Coefficient of x in (1 − 3x)⁴ is', ['−12', '−3', '4', '12'], 0, 'nx = 4 × (−3x).'],
    ['(1 + x)^(1/2) ≈', ['1 + x/2 − x²/8', '1 + x/2 + x²/8', '1 − x/2 + x²/8', '1 + 2x'], 0, 'n(n − 1)/2 = (½)(−½)/2 = −1/8.'],
    ['The expansion of (2 + x)⁻² is valid for', ['|x| < 1', '|x| < 2', '|x| < ½', 'all x'], 1, '|x/2| < 1 means |x| < 2.']
  ]);

  N([ca('Vectors in Two Dimensions'), ea('Scalar and Vector Quantities')], [
    'Scalars have magnitude only; vectors have magnitude and direction. Write vectors as xi + yj or as columns.',
    'Magnitude |xi + yj| = √(x² + y²). A unit vector is the vector divided by its magnitude.',
    'Position vectors: OA = a. AB = b − a. The midpoint of AB has position vector ½(a + b).',
    'Parallel vectors are scalar multiples. Points are collinear if two connecting vectors are parallel and share a point.',
    'Relative velocity and constant velocity problems: position = initial position + t × velocity.',
    'Vector geometry proofs: express unknown vectors in terms of a and b, then compare coefficients.'
  ], [
    ['Unit vector in the direction of 3i + 4j?', '(3i + 4j)/5'],
    ['Position vector of the midpoint of AB?', '½(a + b)'],
    ['Give two examples of scalars.', 'Speed and mass (also distance, time, energy).'],
    ['Position at time t with start r₀ and velocity v?', 'r = r₀ + tv']
  ], [
    ['|5i − 12j| =', ['7', '13', '17', '60'], 1, '√(25 + 144) = 13.'],
    ['Particle starts at 2i + j with velocity 3i − j. At t = 2 it is at', ['8i − j', '5i', '6i − 2j', '7i + j'], 0, '(2 + 6)i + (1 − 2)j.'],
    ['Which is a vector?', ['Speed', 'Mass', 'Displacement', 'Temperature'], 2, 'Displacement has direction.']
  ]);

  N([ca('Differentiation and Integration'), ea('Calculus (Differentiation and Integration)')], [
    'Differentiate: d/dx(xⁿ) = nxⁿ⁻¹; d/dx(eᵏˣ) = keᵏˣ; d/dx(ln x) = 1/x; d/dx(sin x) = cos x; d/dx(cos x) = −sin x.',
    'Chain rule dy/dx = dy/du × du/dx; product rule (uv)′ = u′v + uv′; quotient rule (u/v)′ = (u′v − uv′)/v².',
    'Stationary points where dy/dx = 0; d²y/dx² > 0 minimum, < 0 maximum.',
    'Tangent gradient = dy/dx at the point; normal gradient = −1 ÷ tangent gradient.',
    'Rates of change: dy/dt = dy/dx × dx/dt. Small changes: δy ≈ (dy/dx) δx.',
    'Integrate: ∫xⁿ dx = xⁿ⁺¹/(n + 1) + c (n ≠ −1). Definite integrals give the area under a curve.',
    'Kinematics: v = ds/dt, a = dv/dt; displacement = ∫v dt.'
  ], [
    ['Differentiate (2x + 1)⁵.', '10(2x + 1)⁴'],
    ['How do you test the nature of a stationary point?', 'Find d²y/dx²: positive for a minimum, negative for a maximum.'],
    ['∫x³ dx =', 'x⁴/4 + c'],
    ['Gradient of the normal if the tangent gradient is 4?', '−¼']
  ], [
    ['d/dx (x² sin x) =', ['2x cos x', '2x sin x + x² cos x', 'x² cos x', '2x sin x − x² cos x'], 1, 'Product rule.'],
    ['∫₀² 3x² dx =', ['4', '6', '8', '12'], 2, '[x³]₀² = 8.'],
    ['y = x³ − 3x. A maximum occurs at x =', ['−1', '0', '1', '3'], 0, 'dy/dx = 3x² − 3 = 0, x = ±1; d²y/dx² = 6x < 0 at −1.']
  ]);

  N(ea('Identities and Inequalities'), [
    'An identity (≡) is true for every value of x; compare coefficients to find unknowns.',
    'Factor theorem: f(a) = 0 means (x − a) is a factor. Remainder theorem: remainder on dividing by (x − a) is f(a).',
    'Algebraic division gives quotient and remainder: f(x) ≡ (x − a)q(x) + r.',
    'Simultaneous equations: one linear and one quadratic by substitution.',
    'Linear inequalities: reverse the sign when multiplying or dividing by a negative.',
    'Quadratic inequalities: find critical values, sketch, choose the regions. Graph regions are shown by shading.'
  ], [
    ['What is the difference between = and ≡?', '≡ means true for all values of the variable.'],
    ['Solve x² − x − 6 > 0.', 'x < −2 or x > 3'],
    ['Remainder when x³ + 1 is divided by (x + 1)?', '0'],
    ['How do you find constants in an identity?', 'Expand and compare coefficients, or substitute convenient values.']
  ], [
    ['Solve x² − 5x + 4 ≤ 0.', ['1 ≤ x ≤ 4', 'x ≤ 1 or x ≥ 4', '−4 ≤ x ≤ −1', 'x ≥ 4'], 0, 'Roots 1 and 4; the parabola is below the axis between them.'],
    ['If x² + 6x + 5 ≡ (x + a)² + b, then b =', ['−4', '4', '5', '9'], 0, '(x + 3)² − 9 + 5.'],
    ['Remainder of x³ − 2x² + 4 ÷ (x − 2) is', ['0', '2', '4', '8'], 2, 'f(2) = 8 − 8 + 4 = 4.']
  ]);

  N(ea('Graphs'), [
    'Sketch polynomial graphs from factors: roots, y-intercept and end behaviour.',
    'Reciprocal graphs y = a/x have asymptotes on both axes.',
    'Exponential y = aˣ passes through (0, 1); logarithmic y = log x passes through (1, 0).',
    'Transformations: y = f(x) + a (up a), y = f(x + a) (left a), y = af(x) (stretch in y), y = f(ax) (stretch in x by 1/a), y = −f(x), y = f(−x).',
    'Solve equations graphically: rearrange so one side matches a drawn graph and add a straight line.',
    'Find gradients by drawing tangents and areas by counting or the trapezium rule.'
  ], [
    ['What does y = f(x − 3) do to the graph?', 'Translates it 3 units to the right.'],
    ['Asymptotes of y = 2/x?', 'x = 0 and y = 0.'],
    ['What does y = −f(x) do?', 'Reflects the graph in the x-axis.'],
    ['How do you solve x² − 3x − 1 = 0 from a graph of y = x²?', 'Draw y = 3x + 1 and read the x-values of the intersections.']
  ], [
    ['y = f(2x) is a stretch of', ['scale factor 2 in y', 'scale factor ½ in x', 'scale factor 2 in x', 'scale factor ½ in y'], 1, 'Inputs are doubled, so the graph squashes horizontally.'],
    ['y = (x − 1)²(x + 3) touches the x-axis at', ['x = 1', 'x = −3', 'x = 3', 'x = −1'], 0, 'A repeated root gives a touching point.'],
    ['y = x² + 4 is y = x² translated', ['4 right', '4 left', '4 up', '4 down'], 2, 'Adding outside moves it up.']
  ]);
})(window.StudyApp.notes.N);
