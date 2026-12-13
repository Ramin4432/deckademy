/* AS and A Level Economics: CIE 9708, Oxford AQA, Edexcel IAL */
(function (N) {
  const c = (t) => `cie/as/economics/-/${t}`;
  const c2 = (t) => `cie/a2/economics/-/${t}`;
  const o = (t) => `oxaqa/as/economics/-/${t}`;
  const oB = (t) => `oxaqa/a2/economics/Business Behaviour and the Distribution of Income/${t}`;
  const oG = (t) => `oxaqa/a2/economics/Economic Development and the Global Economy/${t}`;
  const e = (t) => `edexcel/as/economics/-/${t}`;
  const e2 = (t) => `edexcel/a2/economics/-/${t}`;

  N(c('Basic Economic Ideas and Resource Allocation'), [
    'Scarcity forces choice; opportunity cost is the next best alternative forgone.',
    'Economics uses positive statements (testable facts) and normative statements (value judgements); ceteris paribus assumptions; short run, long run and very long run.',
    'Factors of production: land, labour, capital and enterprise, with rewards rent, wages, interest and profit.',
    'Resource allocation in market, planned and mixed economies; the role of prices.',
    'Production possibility curves show trade-offs, opportunity cost (often increasing), unemployment and growth.',
    'Money: functions and characteristics. Classification of goods: free, private, public, merit and demerit goods.'
  ], [
    ['Positive versus normative statement?', 'Positive can be tested against evidence; normative contains a value judgement.'],
    ['Why is a PPC usually concave to the origin?', 'Resources are not equally suited to all uses, so opportunity cost rises.'],
    ['What does ceteris paribus mean?', 'All other things being equal.'],
    ['Two features of a public good?', 'Non-rival and non-excludable.']
  ], [
    ['“The minimum wage should be raised” is', ['positive', 'normative', 'a fact', 'a forecast'], 1, '“Should” signals a value judgement.'],
    ['A point outside the PPC is', ['inefficient', 'currently unattainable', 'efficient', 'unemployment'], 1, 'Beyond current capacity.'],
    ['Street lighting is a', ['private good', 'public good', 'demerit good', 'free good'], 1, 'Non-rival and non-excludable.']
  ]);

  N([c('The Price System and the Microeconomy'), o('The Operation of Markets'), e('Markets in Action')], [
    'Demand and supply curves; movements along versus shifts; determinants of each.',
    'Equilibrium and disequilibrium; the price mechanism signals, rations and gives incentives.',
    'Price elasticity of demand (PED), income elasticity (YED: normal versus inferior goods) and cross elasticity (XED: substitutes and complements). Price elasticity of supply (PES).',
    'Total revenue and PED: raise price if demand is inelastic; cut it if elastic.',
    'Consumer surplus (area above price, below demand) and producer surplus (area below price, above supply).',
    'Related markets: joint demand, competitive demand, derived demand and joint supply.',
    'Rational decision making and behavioural economics (Edexcel): bounded rationality, biases, choice architecture and nudges.'
  ], [
    ['YED for an inferior good?', 'Negative.'],
    ['XED for complements?', 'Negative.'],
    ['Define consumer surplus.', 'The difference between what consumers are willing to pay and what they actually pay.'],
    ['What is derived demand?', 'Demand for something because it is needed to produce another good, e.g. labour.']
  ], [
    ['Income rises 10% and demand rises 5%. YED =', ['0.5', '2', '−0.5', '5'], 0, '5 ÷ 10; a normal necessity.'],
    ['A subsidy to producers shifts', ['demand right', 'supply right', 'supply left', 'demand left'], 1, 'Lower costs.'],
    ['Price of coffee rises; demand for tea rises. XED is', ['negative', 'positive', 'zero', 'infinite'], 1, 'Substitutes.']
  ]);

  N([c('Government Microeconomic Intervention'), o('Market Failure and Government Intervention')], [
    'Market failure: public goods, externalities, merit and demerit goods, information gaps, monopoly power and immobility of factors.',
    'Externalities: private plus external costs equal social costs; overproduction where social cost exceeds private cost.',
    'Policies: indirect taxes, subsidies, regulation, maximum and minimum prices, tradable pollution permits, state provision, information provision.',
    'Maximum prices below equilibrium cause shortages; minimum prices above equilibrium cause surpluses.',
    'Incidence of tax falls more on consumers when demand is inelastic.',
    'Government failure: intervention can worsen outcomes through information problems, unintended consequences, administrative costs and political self-interest.'
  ], [
    ['What is a negative externality of consumption?', 'A cost to third parties from consuming a good, e.g. passive smoking.'],
    ['Effect of a maximum price below equilibrium?', 'Excess demand (shortage) and possible black markets.'],
    ['Who bears more of a tax when demand is inelastic?', 'Consumers.'],
    ['Give two causes of government failure.', 'Imperfect information and unintended consequences.']
  ], [
    ['A tax equal to marginal external cost aims to', ['increase output', 'internalise the externality', 'create shortages', 'reduce revenue'], 1, 'Makes polluters pay.'],
    ['A minimum wage above equilibrium can cause', ['excess demand for labour', 'unemployment', 'shortage of workers', 'no effect'], 1, 'Excess supply of labour.'],
    ['Tradable permits work by', ['banning pollution', 'capping total pollution and allowing trade', 'subsidising firms', 'taxing consumers only'], 1, 'Market-based cap.']
  ]);

  N([c('The Macroeconomy'), o('The National Economy in a Global Context'), e('Macroeconomic Performance and Policy')], [
    'Objectives: economic growth, low unemployment, low and stable inflation, balance of payments stability.',
    'Measures: real GDP, CPI inflation, unemployment rate (claimant count, labour force survey), current account.',
    'Aggregate demand AD = C + I + G + (X − M); aggregate supply (short-run and long-run).',
    'Equilibrium national output where AD meets AS; shifts in AD and AS change output and the price level.',
    'Causes of inflation: demand-pull and cost-push; costs include menu costs, shoe leather costs and loss of competitiveness. Deflation risks.',
    'Multiplier: an initial injection causes a larger final increase in income; size depends on withdrawals.',
    'Policies: fiscal, monetary and supply-side; possible conflicts between objectives.'
  ], [
    ['Components of AD?', 'Consumption, investment, government spending and net exports.'],
    ['What causes demand-pull inflation?', 'AD growing faster than the economy’s capacity.'],
    ['What is the multiplier?', 'The ratio of the final change in income to the initial injection.'],
    ['Give a conflict between objectives.', 'Reducing unemployment by boosting AD can raise inflation.']
  ], [
    ['Marginal propensity to withdraw 0.25. Multiplier =', ['0.25', '1.25', '4', '2.5'], 2, '1 ÷ 0.25.'],
    ['A rise in oil prices shifts', ['AD right', 'SRAS left', 'LRAS right', 'AD left only'], 1, 'Higher costs.'],
    ['Which is a supply-side policy?', ['Lower interest rates', 'Training subsidies', 'Higher government spending on benefits', 'Quantitative easing'], 1, 'Raises productivity.']
  ]);

  N(c('Government Macroeconomic Intervention'), [
    'Fiscal policy: government spending and taxation; budget deficit and surplus; automatic stabilisers versus discretionary policy.',
    'Direct and indirect taxes; progressive, proportional and regressive taxes.',
    'Monetary policy: interest rates, money supply, and quantitative easing; transmission to spending and inflation.',
    'Supply-side policies: market-based (deregulation, privatisation, tax cuts) and interventionist (education, infrastructure).',
    'Policies to correct balance of payments problems: expenditure switching and expenditure reducing.',
    'Each policy has time lags, side effects and conflicts.'
  ], [
    ['What is an automatic stabiliser?', 'Spending or taxes that change automatically with the economic cycle, e.g. unemployment benefits.'],
    ['What is quantitative easing?', 'The central bank buys assets to increase the money supply and lower long-term interest rates.'],
    ['Expenditure switching versus reducing?', 'Switching shifts spending from imports to domestic goods; reducing lowers total spending.'],
    ['Example of an interventionist supply-side policy?', 'Government investment in education and training.']
  ], [
    ['A tax taking a higher share of income from the poor is', ['progressive', 'proportional', 'regressive', 'direct'], 2, 'Regressive.'],
    ['Tariffs are an example of', ['expenditure reducing', 'expenditure switching', 'monetary policy', 'QE'], 1, 'Switch to domestic goods.'],
    ['Cutting interest rates aims to', ['reduce AD', 'increase AD', 'cut LRAS', 'raise saving'], 1, 'Cheaper borrowing.']
  ]);

  N(c('International Economic Issues'), [
    'Absolute and comparative advantage: countries gain by specialising in goods with the lowest opportunity cost.',
    'Terms of trade = index of export prices ÷ index of import prices × 100.',
    'Protectionism: tariffs, quotas, subsidies, embargoes; arguments for (infant industries, jobs) and against (inefficiency, retaliation).',
    'Balance of payments: current account (trade in goods and services, primary and secondary income) and financial account.',
    'Exchange rates: floating, fixed and managed; appreciation and depreciation; effects on trade and inflation.',
    'Policies to correct current account deficits.'
  ], [
    ['What is comparative advantage?', 'Producing a good at a lower opportunity cost than another country.'],
    ['Formula for terms of trade?', 'Export price index ÷ import price index × 100.'],
    ['What does the current account include?', 'Trade in goods and services, primary income and secondary income.'],
    ['Effect of a depreciation on exports?', 'They become cheaper abroad, so demand may rise.']
  ], [
    ['Export prices up 10%, import prices up 5% (base 100). Terms of trade ≈', ['95', '100', '104.8', '110'], 2, '110 ÷ 105 × 100.'],
    ['Infant industry argument supports', ['free trade', 'temporary protection', 'currency union', 'quotas forever'], 1, 'Until firms can compete.'],
    ['Remittances from workers abroad appear in', ['financial account', 'secondary income', 'trade in goods', 'capital account'], 1, 'Current transfers.']
  ]);

  N(c2('Utility, Indifference Curves and Budget Lines'), [
    'Total and marginal utility; diminishing marginal utility explains a downward-sloping demand curve.',
    'Equi-marginal principle: consumers maximise utility when MUa/Pa = MUb/Pb.',
    'Indifference curves show combinations giving equal satisfaction; they are convex and do not cross.',
    'Budget lines show affordable combinations; a price change pivots the line; income change shifts it.',
    'Consumer equilibrium is where the budget line is tangent to the highest indifference curve.',
    'Income and substitution effects for normal, inferior and Giffen goods. Limitations: behavioural economics.'
  ], [
    ['State the law of diminishing marginal utility.', 'Each additional unit consumed gives less extra satisfaction.'],
    ['Condition for consumer equilibrium?', 'MU per dollar is equal across goods; budget line tangent to an indifference curve.'],
    ['What is a Giffen good?', 'An inferior good whose income effect outweighs the substitution effect, so demand rises with price.'],
    ['Effect of a rise in income on the budget line?', 'It shifts outward in parallel.']
  ], [
    ['MU of A = 20, price $4; MU of B = 30, price $5. The consumer should buy more', ['A', 'B', 'neither', 'both equally'], 1, '6 per $ for B versus 5 for A.'],
    ['Indifference curves cannot cross because', ['prices differ', 'it would contradict consistent preferences', 'income changes', 'they are straight'], 1, 'Transitivity.'],
    ['A fall in price of X pivots the budget line', ['inward along the X axis', 'outward along the X axis', 'parallel inward', 'not at all'], 1, 'More X affordable.']
  ]);

  N(c2('Efficiency and Market Failure'), [
    'Productive efficiency: producing at the lowest average cost. Allocative efficiency: P = MC, where resources match consumer wants.',
    'Pareto optimality: no one can be made better off without making someone worse off. Dynamic efficiency: improvements over time.',
    'Market failure from externalities: marginal social cost and benefit diagrams; deadweight welfare loss.',
    'Information failure, moral hazard and adverse selection.',
    'Cost–benefit analysis: includes private and external costs and benefits; uses shadow pricing and discounting.',
    'Policies to correct failure and their limitations; government failure.'
  ], [
    ['Condition for allocative efficiency?', 'Price equals marginal cost (MSB = MSC).'],
    ['What is moral hazard?', 'Taking more risk because someone else bears the cost.'],
    ['What is adverse selection?', 'Asymmetric information leads to the wrong people entering a market (e.g. high-risk buyers of insurance).'],
    ['What is shadow pricing?', 'Assigning money values to costs or benefits with no market price.']
  ], [
    ['Deadweight loss from a negative externality occurs because output is', ['too low', 'too high', 'efficient', 'zero'], 1, 'Beyond MSC = MSB.'],
    ['Firms on the lowest point of their AC curve are', ['allocatively efficient', 'productively efficient', 'dynamically efficient', 'X-inefficient'], 1, 'Minimum average cost.'],
    ['Cost–benefit analysis is mainly used for', ['pricing goods', 'appraising public projects', 'setting wages', 'measuring inflation'], 1, 'Social appraisal.']
  ]);

  N([c2('Cost, Revenue and Profit'), e2('Business Behaviour')], [
    'Short-run costs: fixed and variable; average and marginal costs; law of diminishing returns explains rising MC.',
    'Long-run average cost: economies of scale (technical, purchasing, financial, managerial, risk-bearing) and diseconomies; minimum efficient scale.',
    'Revenue: total, average and marginal; for a price taker AR = MR = P.',
    'Profit maximisation where MC = MR; normal profit (TR = TC including opportunity cost) and supernormal profit.',
    'Shutdown point: in the short run produce if price ≥ AVC; long run requires price ≥ ATC.',
    'Business objectives: profit maximisation, revenue maximisation (MR = 0), sales maximisation (AC = AR), satisficing; divorce of ownership and control (principal–agent problem).',
    'Growth by organic means or integration (horizontal, vertical, conglomerate).'
  ], [
    ['Profit-maximising rule?', 'Produce where MC = MR.'],
    ['When does a firm shut down in the short run?', 'When price falls below average variable cost.'],
    ['Where is revenue maximised?', 'Where MR = 0.'],
    ['What is the principal–agent problem?', 'Managers (agents) may pursue their own goals instead of the owners’ (principals’).']
  ], [
    ['Normal profit is when', ['TR > TC', 'TR = TC including opportunity cost', 'MR = 0', 'AR < AC'], 1, 'Just enough to stay in the industry.'],
    ['Diminishing returns apply in the', ['short run', 'long run only', 'very long run', 'never'], 0, 'At least one factor fixed.'],
    ['Sales maximisation occurs where', ['MC = MR', 'MR = 0', 'AC = AR', 'P = MC'], 2, 'Maximum output without a loss.']
  ]);

  N(oB('Firm Objectives'), [
    'Profit maximisation (MC = MR) is the traditional assumption, but firms may have other objectives.',
    'Revenue maximisation (MR = 0) and sales volume maximisation (AR = AC) can suit managers.',
    'Satisficing: achieving acceptable profit while meeting several stakeholder goals.',
    'Divorce of ownership and control creates the principal–agent problem; solutions include share options and performance pay.',
    'Not-for-profit organisations and social enterprises have other aims.',
    'Survival is the key short-term objective for new firms.'
  ], [
    ['Why might managers prefer revenue maximisation?', 'Their pay and status may depend on size and sales.'],
    ['What is satisficing?', 'Aiming for a satisfactory level of profit rather than the maximum.'],
    ['How can owners align managers’ interests?', 'Use share options or profit-related pay.'],
    ['Profit-maximising condition?', 'MC = MR']
  ], [
    ['At revenue maximisation, MR equals', ['MC', '0', 'AR', 'AC'], 1, 'Extra sales add no revenue.'],
    ['Divorce of ownership and control is common in', ['sole traders', 'public limited companies', 'partnerships only', 'cooperatives only'], 1, 'Shareholders and managers differ.'],
    ['Satisficing usually means profit is', ['maximised', 'below maximum but acceptable', 'zero', 'negative'], 1, 'Balancing goals.']
  ]);

  N([c2('Market Structures'), oB('Market Structures')], [
    'Perfect competition: many firms, homogeneous products, perfect information, no barriers; supernormal profit only in the short run; allocatively and productively efficient in the long run.',
    'Monopoly: single dominant firm, high barriers; sets price where MC = MR; supernormal profit can persist; possible inefficiency but scope for economies of scale and R&D.',
    'Monopolistic competition: many firms, differentiated products, low barriers; normal profit in the long run.',
    'Oligopoly: few interdependent firms; game theory (prisoner’s dilemma), collusion (cartels), price rigidity (kinked demand curve), non-price competition.',
    'Contestable markets: low sunk costs mean the threat of entry disciplines incumbents.',
    'Price discrimination: charging different prices to different groups for the same product; needs market power, separable markets and different PEDs.'
  ], [
    ['Why is perfect competition allocatively efficient in the long run?', 'Firms produce where P = MC.'],
    ['What does the kinked demand curve explain?', 'Price rigidity in oligopoly.'],
    ['Three conditions for price discrimination?', 'Market power, separable markets, different price elasticities.'],
    ['What makes a market contestable?', 'Low entry and exit barriers, especially low sunk costs.']
  ], [
    ['A cartel is an example of', ['competition', 'collusion', 'contestability', 'perfect information'], 1, 'Firms agree on prices or output.'],
    ['In the long run under monopolistic competition firms earn', ['supernormal profit', 'normal profit', 'losses', 'monopoly rent'], 1, 'Entry erodes profit.'],
    ['Student discounts on cinema tickets are', ['predatory pricing', 'price discrimination', 'limit pricing', 'collusion'], 1, 'Different prices for different groups.']
  ]);

  N([c2('Labour Market Forces'), oB('Labour Markets')], [
    'Demand for labour is derived demand; marginal revenue product (MRP) theory: firms hire until MRP = wage.',
    'Supply of labour depends on wage, non-monetary benefits, skills, demographics and migration; individual supply can bend backwards.',
    'Wage differentials arise from differences in skills, productivity, trade union power and discrimination.',
    'Elasticity of labour demand and supply; transfer earnings and economic rent.',
    'Monopsony employers pay below competitive wages; a minimum wage can raise both pay and employment under monopsony.',
    'Trade unions bargain collectively; government intervention through minimum wages and anti-discrimination laws.'
  ], [
    ['Why is demand for labour derived demand?', 'Labour is wanted for the goods and services it helps produce.'],
    ['What is economic rent?', 'Earnings above transfer earnings (the minimum needed to keep a worker in the job).'],
    ['What is a monopsony?', 'A single dominant buyer, e.g. one major employer in an area.'],
    ['Hiring rule in MRP theory?', 'Employ workers until MRP equals the wage.']
  ], [
    ['A worker earns $50 000 and would stay for $30 000. Economic rent:', ['$0', '$20 000', '$30 000', '$80 000'], 1, 'Above transfer earnings.'],
    ['A union raising wages above equilibrium in a competitive market may', ['increase employment', 'reduce employment', 'have no effect', 'reduce wages'], 1, 'Excess supply of labour.'],
    ['Highly specialised skills make labour supply', ['elastic', 'inelastic', 'infinite', 'zero'], 1, 'Few can enter quickly.']
  ]);

  N(oB('Poverty and Inequality'), [
    'Distribution of income (flows) and wealth (stocks); wealth is usually more unequal.',
    'Absolute poverty: insufficient income for basic needs. Relative poverty: income below a proportion of the median.',
    'Measuring inequality: Lorenz curve and Gini coefficient (0 = perfect equality, 1 = complete inequality).',
    'Causes of inequality: differences in skills and education, inheritance, discrimination, unemployment, tax and benefit systems.',
    'Policies: progressive taxation, transfer payments, minimum wages, education, wealth taxes.',
    'Equity versus efficiency trade-off: redistribution can reduce incentives.'
  ], [
    ['What does a Gini coefficient of 0 mean?', 'Perfect equality.'],
    ['Income versus wealth?', 'Income is a flow over time; wealth is a stock of assets.'],
    ['Define relative poverty.', 'Income below a set proportion (often 60%) of median income.'],
    ['How does a Lorenz curve show inequality?', 'The further it is from the line of equality, the greater the inequality.']
  ], [
    ['A Gini coefficient rising from 0.30 to 0.40 shows', ['less inequality', 'more inequality', 'no change', 'more poverty only'], 1, 'Closer to 1.'],
    ['Which policy redistributes income?', ['Regressive tax', 'Progressive income tax', 'Tariffs', 'Interest rate rise'], 1, 'Higher earners pay more.'],
    ['A disadvantage of high marginal tax rates:', ['reduced work incentives', 'more equality', 'higher revenue always', 'lower poverty'], 0, 'Efficiency trade-off.']
  ]);

  N([c2('Economic Growth and Sustainability'), oG('Development Economics')], [
    'Actual growth uses spare capacity; potential growth shifts LRAS outward.',
    'Causes of growth: investment, technology, education, labour force and productivity.',
    'Costs and benefits of growth; sustainable growth meets present needs without compromising future generations.',
    'Development is broader than growth: Human Development Index (HDI), Multidimensional Poverty Index and other indicators.',
    'Barriers to development: poor infrastructure, corruption, debt, primary product dependency, capital flight.',
    'Strategies: aid, trade liberalisation, foreign direct investment, microfinance, fair trade, debt relief, industrialisation.'
  ], [
    ['Actual versus potential growth?', 'Actual is a rise in real GDP; potential is a rise in productive capacity.'],
    ['What makes growth sustainable?', 'It does not deplete resources or harm future generations’ ability to meet their needs.'],
    ['What is primary product dependency?', 'Reliance on exports of raw materials, exposing a country to price swings.'],
    ['How does microfinance help development?', 'Small loans let poor entrepreneurs start businesses.']
  ], [
    ['Which is a measure of development, not just growth?', ['GDP', 'HDI', 'CPI', 'GNI only'], 1, 'Includes health and education.'],
    ['Investment in training mainly increases', ['actual growth only', 'potential growth', 'inflation', 'imports'], 1, 'Raises capacity.'],
    ['Capital flight means', ['investment flowing in', 'money moving out of a country', 'tourism', 'remittances'], 1, 'Wealth leaves.']
  ]);

  N(c2('National Income Statistics'), [
    'GDP measured by output, income and expenditure methods; they should give the same total.',
    'GNI = GDP + net income from abroad; net national income deducts depreciation.',
    'Nominal versus real values; GDP deflator; per capita figures.',
    'Comparing living standards: limitations of GDP (informal economy, inequality, quality of life, environment).',
    'Alternative measures: HDI, Measure of Economic Welfare, happiness indices.',
    'Circular flow of income with injections and withdrawals; equilibrium when they are equal.'
  ], [
    ['Difference between GDP and GNI?', 'GNI adds net income earned abroad by residents.'],
    ['Why use per capita GDP?', 'It adjusts for population size.'],
    ['Give two limitations of GDP as a welfare measure.', 'Ignores informal economy and inequality.'],
    ['What is the GDP deflator?', 'A price index used to convert nominal GDP to real GDP.']
  ], [
    ['Nominal GDP $1100 bn, deflator 110. Real GDP =', ['$1000 bn', '$1100 bn', '$1210 bn', '$990 bn'], 0, '1100 ÷ 1.1.'],
    ['Depreciation is subtracted to get', ['GNI', 'NNI', 'GDP', 'GDP per capita'], 1, 'Net national income.'],
    ['Subsistence farming is often missing from GDP because', ['it is illegal', 'it is not traded in markets', 'it is too large', 'it is exported'], 1, 'Informal production.']
  ]);

  N(c2('Money and Banking'), [
    'Functions and characteristics of money; money supply measures (narrow and broad).',
    'Commercial banks create credit: deposits multiply through lending; credit multiplier = 1/reserve ratio.',
    'Central bank roles: issuing currency, banker to the government and banks, lender of last resort, setting interest rates, regulation.',
    'Quantity theory of money: MV = PT; monetarist view that money supply growth causes inflation.',
    'Keynesian liquidity preference: demand for money for transactions, precautionary and speculative motives.',
    'Interest rates are determined by the demand for and supply of money.'
  ], [
    ['Formula for the credit multiplier?', '1 ÷ reserve ratio'],
    ['State the quantity theory of money.', 'MV = PT'],
    ['Three motives for holding money?', 'Transactions, precautionary and speculative.'],
    ['What is a lender of last resort?', 'The central bank lending to banks in a crisis.']
  ], [
    ['Reserve ratio 10%. Maximum credit multiplier:', ['1', '5', '10', '100'], 2, '1 ÷ 0.1.'],
    ['If V and T are constant, doubling M', ['halves P', 'doubles P', 'has no effect', 'doubles T'], 1, 'Monetarist conclusion.'],
    ['Holding money in case of emergencies is the', ['transactions motive', 'precautionary motive', 'speculative motive', 'investment motive'], 1, 'Precaution.']
  ]);

  N([c2('Globalisation and Exchange Rates'), oG('Exchange Rates')], [
    'Exchange rate systems: floating (market forces), fixed (pegged), managed floats.',
    'Floating rates are determined by demand for and supply of currency: trade flows, interest rates, speculation and investment.',
    'Appreciation makes exports dearer and imports cheaper; depreciation the opposite, with effects on inflation, growth and the current account.',
    'Marshall–Lerner condition: depreciation improves the current account if PEDx + PEDm > 1; the J-curve effect shows it may worsen first.',
    'Advantages of fixed rates: certainty and discipline; disadvantages: loss of monetary policy independence and need for reserves.',
    'Single currencies (e.g. the euro): lower transaction costs but one interest rate for different economies.'
  ], [
    ['State the Marshall–Lerner condition.', 'A depreciation improves the current account if the sum of export and import PEDs exceeds 1.'],
    ['What is the J-curve?', 'After a depreciation, the current account worsens before it improves.'],
    ['How do higher interest rates affect the exchange rate?', 'Attract hot money, raising demand for the currency, so it appreciates.'],
    ['One disadvantage of a fixed exchange rate?', 'Interest rates cannot be used freely for domestic goals.']
  ], [
    ['A depreciation of the currency tends to', ['raise import prices', 'cut export sales', 'reduce inflation', 'raise the value of debt in local currency only'], 0, 'Imports cost more.'],
    ['Under a fixed rate, if the currency falls below the peg, the central bank', ['sells its currency', 'buys its currency using reserves', 'cuts interest rates', 'prints money'], 1, 'Supports the price.'],
    ['Sum of PEDs 0.6. A depreciation will', ['improve the current account', 'worsen the current account', 'have no effect', 'end trade'], 1, 'Marshall–Lerner not met.']
  ]);

  N([oG('Globalisation'), e2('Developments in the Global Economy')], [
    'Globalisation: greater integration through trade, capital flows, technology, transport and migration; role of multinational corporations.',
    'Costs and benefits for developed and developing economies: growth and lower prices versus inequality, job losses and environmental damage.',
    'Trade patterns: specialisation, comparative advantage, emerging economies and trading blocs (free trade areas, customs unions, monetary unions).',
    'The World Trade Organization promotes free trade; protectionism has resurfaced in trade disputes.',
    'Factors affecting international competitiveness: unit labour costs, exchange rates, productivity, regulation.',
    'Poverty, inequality and development strategies; role of the IMF, World Bank, aid and NGOs (Edexcel).'
  ], [
    ['What is a customs union?', 'A free trade area with a common external tariff.'],
    ['Role of the WTO?', 'Setting trade rules, resolving disputes and promoting trade liberalisation.'],
    ['Give one cost of globalisation for developed countries.', 'Loss of manufacturing jobs to lower-cost countries.'],
    ['What are unit labour costs?', 'Labour cost per unit of output.']
  ], [
    ['Which bloc has a common external tariff?', ['Free trade area', 'Customs union', 'Bilateral deal', 'None'], 1, 'Members share one tariff on outsiders.'],
    ['Rising productivity with constant wages makes competitiveness', ['worse', 'better', 'unchanged', 'zero'], 1, 'Lower unit labour cost.'],
    ['The IMF mainly provides', ['development loans for infrastructure', 'short-term help for balance of payments crises', 'trade rules', 'aid to NGOs'], 1, 'Stabilisation finance.']
  ]);

  N(oG('Trade'), [
    'Absolute and comparative advantage; gains from specialisation and trade.',
    'Terms of trade and their effect on living standards.',
    'Patterns of trade are changing with emerging economies and global supply chains.',
    'Protectionism: tariffs, quotas, export subsidies, non-tariff barriers; welfare effects of a tariff (deadweight loss).',
    'Trading blocs and the WTO; trade creation and trade diversion.',
    'Arguments for and against free trade.'
  ], [
    ['Trade creation versus trade diversion?', 'Creation shifts to cheaper members; diversion shifts from cheaper non-members to dearer members.'],
    ['Effect of a tariff on domestic producers?', 'They gain a higher price and sell more.'],
    ['What is a non-tariff barrier?', 'A restriction other than tax, e.g. strict product standards or quotas.'],
    ['Basis of comparative advantage?', 'Differences in opportunity cost.']
  ], [
    ['Country A: 1 car = 10 tonnes of rice; Country B: 1 car = 5 tonnes. Comparative advantage in cars:', ['A', 'B', 'both', 'neither'], 1, 'B gives up less rice per car.'],
    ['A tariff typically reduces', ['domestic prices', 'imports', 'government revenue', 'domestic production'], 1, 'Imports cost more.'],
    ['Buying from a dearer bloc member instead of a cheaper outsider is', ['trade creation', 'trade diversion', 'dumping', 'comparative advantage'], 1, 'Diversion.']
  ]);

  N(oG('Balance of Payments'), [
    'The balance of payments records all transactions with the rest of the world: current, capital and financial accounts.',
    'Current account: trade in goods, trade in services, primary income (investment income, compensation) and secondary income (transfers).',
    'Overall the accounts balance; a current account deficit is financed by a financial account surplus.',
    'Causes of deficits: low competitiveness, strong currency, high domestic demand.',
    'Policies: expenditure switching (devaluation, protection) and expenditure reducing (deflationary policy); supply-side policies for long-term competitiveness.',
    'Persistent deficits may be a problem if financed by short-term flows or rising debt.'
  ], [
    ['Four parts of the current account?', 'Goods, services, primary income and secondary income.'],
    ['How is a current account deficit financed?', 'By a surplus on the financial account (borrowing or selling assets).'],
    ['Example of an expenditure-reducing policy?', 'Raising income tax or interest rates.'],
    ['Why might a deficit not matter?', 'If it reflects imports of capital goods that raise future output.']
  ], [
    ['Dividends paid to foreign shareholders appear in', ['secondary income', 'primary income', 'trade in services', 'financial account'], 1, 'Investment income.'],
    ['A country with strong domestic demand often has', ['a current account surplus', 'a current account deficit', 'no imports', 'deflation'], 1, 'High imports.'],
    ['Devaluation is', ['expenditure reducing', 'expenditure switching', 'fiscal tightening', 'quantitative easing'], 1, 'Changes relative prices.']
  ]);
})(window.StudyApp.notes.N);
