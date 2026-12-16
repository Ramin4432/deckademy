/* AS and A Level Mathematics: Statistics and Mechanics units */
(function (N) {
  const s1 = (t) => `cie/as/math/Probability and Statistics 1/${t}`;
  const s2 = (t) => `cie/a2/math/Probability and Statistics 2/${t}`;
  const opsm = (t) => `oxaqa/as/math/Unit PSM1/${t}`;
  const os2 = (t) => `oxaqa/a2/math/Unit S2/${t}`;
  const es1 = (t) => `edexcel/as/math/Statistics 1/${t}`;
  const es2 = (t) => `edexcel/a2/math/Statistics 2/${t}`;

  N([s1('Representation of Data'), opsm('Data Presentation'), es1('Representation and Summary of Data')], [
    'Displays: stem-and-leaf, box plots, histograms (frequency density = frequency ÷ class width), cumulative frequency graphs.',
    'Measures of location: mean, median, mode. Measures of spread: range, interquartile range, variance and standard deviation.',
    'Variance σ² = Σx²/n − (Σx/n)²; standard deviation is its square root. For grouped data use midpoints.',
    'Coding: if y = (x − a)/b then mean of x = a + b × mean of y, and sd of x = b × sd of y.',
    'Outliers are often defined as values more than 1.5 × IQR beyond the quartiles.',
    'Skew: positive when the tail is to the right (mean > median); negative when the tail is to the left.',
    'Choose median and IQR when data has outliers or is skewed; mean and standard deviation for symmetric data.'
  ], [
    ['Formula for variance from summary statistics?', 'Σx²/n − (Σx/n)²'],
    ['How is frequency density calculated?', 'Frequency ÷ class width.'],
    ['What does positive skew look like?', 'A long tail to the right; mean is greater than median.'],
    ['Outlier rule using quartiles?', 'Below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR.']
  ], [
    ['n = 10, Σx = 50, Σx² = 290. Standard deviation =', ['2', '4', '√29', '5'], 0, 'Variance = 29 − 25 = 4.'],
    ['Q1 = 20, Q3 = 30. Which is an outlier?', ['3', '10', '40', '44'], 0, 'Fences are 20 − 15 = 5 and 30 + 15 = 45, so only 3 lies outside.'],
    ['Coded y = x − 100 has mean 3. Mean of x =', ['3', '97', '103', '300'], 2, 'Add 100 back.']
  ]);

  N(s1('Permutations and Combinations'), [
    'n distinct objects can be arranged in n! ways. With repeated items divide by the factorial of each repeat count.',
    'Permutations of r from n: ⁿPᵣ = n!/(n − r)!. Combinations: ⁿCᵣ = n!/(r!(n − r)!).',
    'Objects together: treat as one unit, then multiply by their internal arrangements.',
    'Objects apart: arrange the others first, then place the separated items in the gaps, or subtract the “together” cases from the total.',
    'Arrangements in a circle: (n − 1)!.',
    'Selections with conditions: consider separate cases and add them.'
  ], [
    ['Arrangements of the letters of LEVEL?', '5!/(2!2!) = 30'],
    ['How many ways to arrange n people around a round table?', '(n − 1)!'],
    ['How do you count arrangements where two people are not together?', 'Total arrangements minus those with them together.'],
    ['Formula for ⁿCᵣ?', 'n!/(r!(n − r)!)']
  ], [
    ['A committee of 3 from 8 people:', ['24', '56', '336', '512'], 1, '⁸C₃ = 56.'],
    ['Arrangements of BANANA:', ['60', '120', '360', '720'], 0, '6!/(3!2!) = 60.'],
    ['5 people in a row with A and B together:', ['24', '48', '96', '120'], 1, '4! × 2!.']
  ]);

  N([s1('Probability'), opsm('Probability'), es1('Probability')], [
    'P(A′) = 1 − P(A). Addition rule: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
    'Mutually exclusive events cannot both occur: P(A ∩ B) = 0.',
    'Independent events: P(A ∩ B) = P(A)P(B), equivalently P(A | B) = P(A).',
    'Conditional probability: P(A | B) = P(A ∩ B)/P(B).',
    'Tree diagrams multiply along branches; Venn diagrams show overlaps and complements.',
    'Use sample spaces and counting methods (combinations) when outcomes are equally likely.'
  ], [
    ['Test for independence?', 'Check whether P(A ∩ B) = P(A) × P(B).'],
    ['What is P(A ∩ B) for mutually exclusive events?', '0'],
    ['Formula for P(A | B)?', 'P(A ∩ B) ÷ P(B)'],
    ['Addition rule?', 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)']
  ], [
    ['P(A) = 0.5, P(B) = 0.4, P(A ∪ B) = 0.7. P(A ∩ B) =', ['0.1', '0.2', '0.3', '0.9'], 1, '0.5 + 0.4 − 0.7.'],
    ['Using the values above, are A and B independent?', ['Yes', 'No', 'Cannot tell', 'They are exclusive'], 0, '0.5 × 0.4 = 0.2 = P(A ∩ B).'],
    ['P(B) = 0.4, P(A ∩ B) = 0.1. P(A | B) =', ['0.04', '0.25', '0.4', '0.5'], 1, '0.1 ÷ 0.4.']
  ]);

  N([s1('Discrete Random Variables'), opsm('Discrete Random Variables'), es1('Discrete Random Variables')], [
    'A discrete random variable X has a probability distribution with ΣP(X = x) = 1.',
    'E(X) = Σx P(X = x); Var(X) = E(X²) − [E(X)]².',
    'Binomial B(n, p): fixed n independent trials, two outcomes, constant p. P(X = r) = ⁿCᵣ pʳ(1 − p)ⁿ⁻ʳ; mean np, variance np(1 − p).',
    'Geometric (CIE): trials until first success; P(X = r) = (1 − p)ʳ⁻¹p; mean 1/p.',
    'Cumulative distribution F(x) = P(X ≤ x).',
    'Discrete uniform distribution: all values equally likely.'
  ], [
    ['Conditions for a binomial model?', 'Fixed number of independent trials, two outcomes, constant probability of success.'],
    ['Mean and variance of B(n, p)?', 'Mean np, variance np(1 − p).'],
    ['Formula for Var(X)?', 'E(X²) − [E(X)]²'],
    ['Mean of a geometric distribution?', '1/p']
  ], [
    ['X ~ B(4, 0.5). P(X = 2) =', ['0.25', '0.375', '0.5', '0.0625'], 1, '6 × 0.5⁴.'],
    ['X takes 1, 2, 3 with probabilities 0.2, 0.5, 0.3. E(X) =', ['2', '2.1', '1.9', '2.5'], 1, '0.2 + 1 + 0.9.'],
    ['X ~ B(20, 0.3). Var(X) =', ['6', '4.2', '0.21', '14'], 1, '20 × 0.3 × 0.7.']
  ]);

  N([s1('The Normal Distribution'), es1('The Normal Distribution'), os2('Normal Distribution')], [
    'X ~ N(μ, σ²) is symmetric and bell-shaped about the mean μ.',
    'Standardise with Z = (X − μ)/σ, then use tables or a calculator for Φ(z) = P(Z ≤ z).',
    'About 68% lies within 1σ of the mean, 95% within 2σ, 99.7% within 3σ.',
    'Find unknown μ or σ by using inverse normal values and forming equations.',
    'Normal approximation to B(n, p) when n is large and p is near 0.5: use N(np, np(1 − p)) with a continuity correction.',
    'Continuity correction: P(X ≤ 10) becomes P(Y < 10.5).'
  ], [
    ['How do you standardise X?', 'Z = (X − μ)/σ'],
    ['What fraction lies within 2 standard deviations?', 'About 95%.'],
    ['Continuity correction for P(X ≥ 15)?', 'P(Y > 14.5)'],
    ['When can B(n, p) be approximated by a normal?', 'When n is large and np and n(1 − p) are both greater than 5.']
  ], [
    ['X ~ N(50, 16). P(X < 54) = Φ(?)', ['0.25', '1', '4', '0.5'], 1, 'z = (54 − 50)/4 = 1.'],
    ['P(Z > 1.96) ≈', ['0.025', '0.05', '0.95', '0.475'], 0, 'Two-tailed 5% splits into 2.5% each side.'],
    ['B(100, 0.5) is approximated by', ['N(50, 25)', 'N(50, 50)', 'N(100, 25)', 'N(50, 5)'], 0, 'Mean 50, variance 25.']
  ]);

  N([opsm('Statistical Sampling'), es2('Sampling')], [
    'A population is the whole group; a census surveys all of it; a sample surveys part of it.',
    'Sampling frame: the list of the population members from which a sample is chosen.',
    'Random sampling methods: simple random (lottery or random numbers), systematic (every kth item), stratified (proportional groups).',
    'Non-random: quota sampling (fill quotas, quick but biased) and opportunity sampling (whoever is available).',
    'A statistic is a quantity calculated from a sample only; its sampling distribution shows all values it could take.',
    'Larger random samples give more reliable estimates; bias comes from poor sampling methods.'
  ], [
    ['Advantage of a census?', 'It gives complete, accurate information about the population.'],
    ['What is a sampling frame?', 'A list of all members of the population.'],
    ['Describe stratified sampling.', 'Divide the population into groups and sample from each in proportion to its size.'],
    ['What is a statistic?', 'A value calculated from a sample that involves no unknown parameters.']
  ], [
    ['Choosing every 10th name from a register is', ['simple random', 'systematic', 'quota', 'stratified'], 1, 'Fixed interval.'],
    ['A school of 600 girls and 400 boys; stratified sample of 50 has how many boys?', ['20', '25', '30', '40'], 0, '400/1000 × 50.'],
    ['Which is most likely to be biased?', ['Simple random', 'Stratified', 'Opportunity', 'Systematic from a random start'], 2, 'Only convenient people are chosen.']
  ]);

  N(opsm('Kinematics'), [
    'Displacement, velocity and acceleration are vectors; distance and speed are scalars.',
    'Constant acceleration (suvat): v = u + at; s = ut + ½at²; s = ½(u + v)t; v² = u² + 2as; s = vt − ½at².',
    'Free fall: a = g ≈ 9.8 m/s² downward; take care with sign convention.',
    'Displacement–time graph: gradient is velocity. Velocity–time graph: gradient is acceleration; area is displacement.',
    'Variable acceleration: v = ds/dt, a = dv/dt; s = ∫v dt, v = ∫a dt.'
  ], [
    ['List the five suvat variables.', 'Displacement s, initial velocity u, final velocity v, acceleration a, time t.'],
    ['What does the area under a v–t graph give?', 'Displacement.'],
    ['How do you get acceleration from v(t)?', 'Differentiate: a = dv/dt.'],
    ['Value of g usually used?', '9.8 m/s²']
  ], [
    ['A car accelerates from 10 m/s at 2 m/s² for 5 s. v =', ['12', '15', '20', '25'], 2, 'v = u + at.'],
    ['A stone dropped falls for 2 s. Distance (g = 9.8):', ['9.8 m', '19.6 m', '39.2 m', '4.9 m'], 1, '½ × 9.8 × 4.'],
    ['v = 3t² − 4. Acceleration at t = 2:', ['8', '12', '6', '4'], 1, 'a = 6t.']
  ]);

  N(es1('Mathematical Models'), [
    'A mathematical model simplifies a real situation so it can be analysed.',
    'Modelling cycle: recognise the problem, make assumptions, create the model, use it to predict, compare with reality, refine.',
    'Probability models (e.g. binomial, normal) are used to describe random variation.',
    'Models are useful because they are quick and cheap, but limited by their assumptions.',
    'Refine a model when predictions do not match observed data.'
  ], [
    ['Why use a model?', 'To understand and predict real situations more cheaply and quickly.'],
    ['What is the final step of the modelling cycle?', 'Compare predictions with reality and refine the model.'],
    ['Give a limitation of models.', 'They rely on simplifying assumptions that may not hold.'],
    ['What kind of model describes random variation?', 'A probability (statistical) model.']
  ], [
    ['Which is an assumption in a model of coin tosses?', ['The coin is fair', 'The coin is gold', 'Tosses are dependent', 'There are three outcomes'], 0, 'A simplifying assumption.'],
    ['If observed data disagree with predictions you should', ['ignore the data', 'refine the model', 'stop modelling', 'change the data'], 1, 'Models are improved iteratively.'],
    ['A key benefit of a model is that it', ['is always exact', 'can make predictions', 'has no assumptions', 'needs no data'], 1, 'Models predict outcomes.']
  ]);

  N([es1('Correlation and Regression'), os2('Correlation and Regression')], [
    'Scatter diagrams show the relationship between two variables: positive, negative or no correlation.',
    'Product moment correlation coefficient r ranges from −1 to 1. r = Sxy/√(Sxx Syy).',
    'Sxx = Σx² − (Σx)²/n, Syy = Σy² − (Σy)²/n, Sxy = Σxy − ΣxΣy/n.',
    'Least squares regression line y = a + bx with b = Sxy/Sxx and a = ȳ − bx̄. It passes through (x̄, ȳ).',
    'Use the line to predict y from x within the data range (interpolation); extrapolation is unreliable.',
    'Correlation does not imply causation. Coding does not change r. Hypothesis tests on r check whether correlation is significant.'
  ], [
    ['Formula for the regression gradient b?', 'b = Sxy / Sxx'],
    ['Which point does the regression line always pass through?', '(x̄, ȳ)'],
    ['What does r = −0.95 mean?', 'Strong negative linear correlation.'],
    ['Why is extrapolation unreliable?', 'The relationship may not continue outside the observed range.']
  ], [
    ['Sxy = 30, Sxx = 10. b =', ['0.33', '3', '20', '300'], 1, '30 ÷ 10.'],
    ['x̄ = 4, ȳ = 20, b = 3. a =', ['8', '12', '16', '32'], 0, '20 − 12.'],
    ['Which r value shows the weakest correlation?', ['−0.9', '0.1', '0.7', '−0.5'], 1, 'Closest to 0.']
  ]);

  N([s2('The Poisson Distribution'), es2('The Binomial and Poisson Distributions')], [
    'Poisson Po(λ) models the number of random events in a fixed interval, occurring independently at a constant average rate.',
    'P(X = r) = e^(−λ)λʳ/r!. Mean = variance = λ.',
    'Scale λ to the interval: if 3 per hour, then 6 per 2 hours.',
    'Binomial B(n, p) can be approximated by Po(np) when n is large and p small.',
    'The sum of independent Poisson variables is Poisson: X + Y ~ Po(λ + μ).',
    'Use cumulative tables or a calculator for P(X ≤ r); P(X ≥ r) = 1 − P(X ≤ r − 1).'
  ], [
    ['Conditions for a Poisson model?', 'Events occur singly, independently, at random, at a constant average rate.'],
    ['Mean and variance of Po(λ)?', 'Both equal λ.'],
    ['When is Po(np) a good approximation to B(n, p)?', 'When n is large and p is small (e.g. n > 50, np < 5).'],
    ['P(X ≥ 3) in terms of cumulative probabilities?', '1 − P(X ≤ 2)']
  ], [
    ['X ~ Po(2). P(X = 0) =', ['e^(−2)', '2e^(−2)', '1 − e^(−2)', '0'], 0, 'λ⁰e^(−λ)/0!.'],
    ['Calls arrive at 4 per hour. Mean in 30 minutes:', ['1', '2', '4', '8'], 1, 'Scale to half an hour.'],
    ['B(200, 0.01) is approximated by', ['Po(2)', 'Po(200)', 'N(2, 2)', 'Po(0.01)'], 0, 'λ = np = 2.']
  ]);

  N(s2('Linear Combinations of Random Variables'), [
    'E(aX + b) = aE(X) + b and Var(aX + b) = a²Var(X).',
    'E(X ± Y) = E(X) ± E(Y) for any X and Y.',
    'For independent X and Y: Var(X ± Y) = Var(X) + Var(Y) (always add).',
    'Var(aX + bY) = a²Var(X) + b²Var(Y) for independent variables.',
    'Sum of n independent copies: X₁ + … + Xₙ has variance nVar(X); 2X has variance 4Var(X).',
    'Linear combinations of independent normal variables are normal; of Poisson variables (sums) are Poisson.'
  ], [
    ['Var(3X + 2)?', '9 Var(X)'],
    ['Var(X − Y) for independent X, Y?', 'Var(X) + Var(Y)'],
    ['Difference between Var(2X) and Var(X₁ + X₂)?', 'Var(2X) = 4Var(X); Var(X₁ + X₂) = 2Var(X).'],
    ['Is X + Y normal if X and Y are independent normals?', 'Yes.']
  ], [
    ['Var(X) = 4. Var(5 − 2X) =', ['8', '16', '−8', '21'], 1, '(−2)² × 4.'],
    ['X ~ N(10, 4), Y ~ N(6, 9), independent. X − Y ~', ['N(4, 13)', 'N(4, 5)', 'N(16, 13)', 'N(4, −5)'], 0, 'Means subtract, variances add.'],
    ['E(X) = 3, E(Y) = 5. E(2X + Y) =', ['8', '11', '13', '16'], 1, '6 + 5.']
  ]);

  N([s2('Continuous Random Variables'), os2('Continuous Random Variables'), es2('Continuous Random Variables')], [
    'A probability density function f(x) satisfies f(x) ≥ 0 and ∫f(x) dx = 1 over its range.',
    'P(a < X < b) = ∫ₐᵇ f(x) dx; P(X = a) = 0 for a continuous variable.',
    'E(X) = ∫x f(x) dx; Var(X) = ∫x² f(x) dx − [E(X)]².',
    'Cumulative distribution F(x) = P(X ≤ x) = ∫ f(t) dt from the lower limit to x; f(x) = F′(x).',
    'Median m: F(m) = 0.5. Quartiles and percentiles similarly.',
    'Mode is the value where f(x) is greatest.'
  ], [
    ['Two conditions for a valid pdf?', 'f(x) ≥ 0 and the total area is 1.'],
    ['How do you find the median?', 'Solve F(m) = 0.5 (or ∫ f dx up to m = 0.5).'],
    ['How do you get f(x) from F(x)?', 'Differentiate F(x).'],
    ['P(X = 3) for a continuous variable?', '0']
  ], [
    ['f(x) = kx for 0 ≤ x ≤ 2. k =', ['¼', '½', '1', '2'], 1, '∫₀² kx dx = 2k = 1.'],
    ['With f(x) = ½x on [0, 2], E(X) =', ['1', '4/3', '2', '2/3'], 1, '∫₀² ½x² dx = 4/3.'],
    ['F(x) = x²/4 on [0, 2]. Median =', ['1', '√2', '1.5', '2'], 1, 'm²/4 = ½.']
  ]);

  N(es2('Continuous Distributions'), [
    'Continuous uniform (rectangular) distribution on [a, b]: f(x) = 1/(b − a).',
    'For the uniform distribution E(X) = (a + b)/2 and Var(X) = (b − a)²/12.',
    'Probabilities for a uniform distribution are found from rectangle areas.',
    'The normal distribution is used for many natural measurements.',
    'Normal approximations to binomial (large n, p near 0.5) and Poisson (large λ) need continuity corrections.',
    'For Po(λ) with large λ, use N(λ, λ).'
  ], [
    ['pdf of U[a, b]?', '1/(b − a) for a ≤ x ≤ b'],
    ['Variance of U[a, b]?', '(b − a)²/12'],
    ['Normal approximation to Po(λ)?', 'N(λ, λ) with a continuity correction.'],
    ['Why use a continuity correction?', 'A continuous distribution approximates a discrete one.']
  ], [
    ['X ~ U[2, 8]. E(X) =', ['3', '5', '6', '10'], 1, '(2 + 8)/2.'],
    ['X ~ U[0, 12]. Var(X) =', ['1', '6', '12', '144'], 2, '144/12.'],
    ['X ~ U[0, 10]. P(X > 7) =', ['0.3', '0.7', '0.07', '0.5'], 0, '3/10.']
  ]);

  N([s2('Sampling and Estimation'), os2('Estimation')], [
    'A random sample gives unbiased estimates of population parameters.',
    'Unbiased estimate of the mean: x̄. Unbiased estimate of variance: s² = (Σx² − (Σx)²/n)/(n − 1).',
    'The sample mean X̄ has mean μ and variance σ²/n.',
    'Central Limit Theorem: for large n (about n ≥ 30), X̄ is approximately normal whatever the population distribution.',
    'A confidence interval for μ: x̄ ± z × σ/√n (z = 1.96 for 95%).',
    'For proportions: p̂ ± z √(p̂(1 − p̂)/n). Wider intervals give more confidence.'
  ], [
    ['Unbiased estimator of variance?', 's² = Σ(x − x̄)²/(n − 1)'],
    ['State the Central Limit Theorem.', 'For large n, the sample mean is approximately normally distributed.'],
    ['95% CI for μ?', 'x̄ ± 1.96 σ/√n'],
    ['What happens to the CI width as n increases?', 'It gets narrower.']
  ], [
    ['x̄ = 50, σ = 10, n = 100. 95% CI =', ['(48.04, 51.96)', '(30.4, 69.6)', '(49, 51)', '(40, 60)'], 0, '1.96 × 10/10 = 1.96.'],
    ['Variance of X̄ when σ² = 36, n = 9:', ['4', '6', '36', '324'], 0, '36 ÷ 9.'],
    ['n = 5, Σx = 20, Σx² = 100. s² =', ['4', '5', '20', '16'], 1, '(100 − 80)/4.']
  ]);

  N([s2('Hypothesis Tests'), os2('Hypothesis Testing'), es2('Hypothesis Tests')], [
    'State H₀ (null, the parameter equals a value) and H₁ (alternative: one-tailed < or >, or two-tailed ≠).',
    'Significance level is the probability of rejecting H₀ when it is true (Type I error).',
    'Compute the test statistic or p-value under H₀; compare with the significance level or critical region.',
    'Critical region: values that lead to rejecting H₀. Actual significance level is the exact probability of that region for discrete distributions.',
    'Type II error: failing to reject H₀ when it is false.',
    'Conclude in context, never saying H₀ is proved.'
  ], [
    ['What is a Type I error?', 'Rejecting H₀ when it is actually true.'],
    ['When is a test two-tailed?', 'When H₁ says the parameter has changed, without a direction.'],
    ['What is a critical region?', 'The set of values of the test statistic that lead to rejecting H₀.'],
    ['How should a conclusion be written?', 'In context, stating whether there is sufficient evidence for H₁.']
  ], [
    ['p-value 0.03, 5% level. Decision:', ['Accept H₁ as proven', 'Reject H₀', 'Do not reject H₀', 'Change the level'], 1, '0.03 < 0.05.'],
    ['Testing whether a coin is biased (either way) uses', ['one tail', 'two tails', 'no tails', 'a confidence interval only'], 1, 'Bias could be either way.'],
    ['The probability of a Type I error equals the', ['power', 'significance level', 'p-value always', 'sample size'], 1, 'For continuous tests it is exactly the level.']
  ]);
})(window.StudyApp.notes.N);
