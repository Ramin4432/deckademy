/* O Level / International GCSE Economics, Business Studies and Accounting */
(function (N) {
  const ce = (t) => `cie/o/economics/-/${t}`;
  const oeM = (t) => `oxaqa/o/economics/How Markets Work/${t}`;
  const oeE = (t) => `oxaqa/o/economics/How the Economy Works/${t}`;
  const eeM = (t) => `edexcel/o/economics/Microeconomics and Business Economics/${t}`;
  const eeG = (t) => `edexcel/o/economics/Macroeconomics and the Global Economy/${t}`;
  const cb = (t) => `cie/o/business/-/${t}`;
  const ob = (t) => `oxaqa/o/business/-/${t}`;
  const eb = (t) => `edexcel/o/business/-/${t}`;
  const ca = (t) => `cie/o/accounting/-/${t}`;
  const oa = (t) => `oxaqa/o/accounting/-/${t}`;
  const ea = (t) => `edexcel/o/accounting/-/${t}`;

  /* ---------- Economics ---------- */

  N([ce('The Basic Economic Problem'), oeM('Economic Foundations')], [
    'The basic economic problem: wants are unlimited but resources are scarce, so choices must be made.',
    'Factors of production: land (natural resources, reward rent), labour (wages), capital (man-made goods, interest) and enterprise (profit).',
    'Opportunity cost is the next best alternative given up when a choice is made.',
    'Economic goods are scarce and have an opportunity cost; free goods (air) do not.',
    'A production possibility curve (PPC) shows the maximum combinations of two goods. Points inside show unused resources; moving along it shows opportunity cost; an outward shift shows growth.',
    'The three questions every economy answers: what to produce, how to produce, and for whom.',
    'Economic agents: consumers, producers and the government. Each has its own objectives.'
  ], [
    ['Define opportunity cost.', 'The value of the next best alternative given up when making a choice.'],
    ['Name the four factors of production.', 'Land, labour, capital and enterprise.'],
    ['What does a point inside a PPC show?', 'Resources are unemployed or used inefficiently.'],
    ['What causes the PPC to shift outward?', 'More or better resources, e.g. new technology or a larger, better trained workforce.']
  ], [
    ['Which is the reward for enterprise?', ['Rent', 'Wages', 'Interest', 'Profit'], 3, 'Entrepreneurs take risks and earn profit.'],
    ['A student studies instead of working a shift paying $40. The opportunity cost is', ['$0', 'the study time', 'the $40 in wages', 'tuition fees'], 2, 'The next best alternative given up is the wage.'],
    ['Which is a free good?', ['Bottled water', 'Sea air', 'Petrol', 'Bread'], 1, 'Air has no opportunity cost to use.']
  ]);

  N(oeM('Resource Allocation'), [
    'Resource allocation decides what is made, how and for whom.',
    'Market economy: decisions made by consumers and firms through prices; efficient and offers choice, but can cause inequality and ignore public goods.',
    'Planned (command) economy: the government decides; can reduce inequality but often leads to shortages and less choice.',
    'Mixed economy: private and public sectors both allocate resources; most countries today are mixed.',
    'Specialisation and the division of labour raise productivity but can make work repetitive and make a region depend on one industry.',
    'Money as a medium of exchange avoids the double coincidence of wants needed in barter.'
  ], [
    ['What allocates resources in a market economy?', 'The price mechanism, through supply and demand.'],
    ['Give one advantage and one disadvantage of a planned economy.', 'Fairer distribution; but shortages and little choice.'],
    ['What is the division of labour?', 'Splitting production into separate tasks, each done by different workers.'],
    ['Why is barter inefficient?', 'It needs a double coincidence of wants.']
  ], [
    ['Which economy uses both private firms and state provision?', ['Market', 'Command', 'Mixed', 'Barter'], 2, 'Most real economies are mixed.'],
    ['A disadvantage of specialisation for workers is', ['higher output', 'boredom from repetition', 'lower costs', 'more skills'], 1, 'Repeating one task can be dull.'],
    ['In a market economy, a rise in price of a good signals producers to', ['make less', 'make more', 'close down', 'ask the state'], 1, 'Higher prices make supplying more profitable.']
  ]);

  N([ce('The Allocation of Resources'), oeM('How Prices are Determined'), eeM('The Market System')], [
    'Demand is the quantity consumers are willing and able to buy at each price. The demand curve slopes down.',
    'Shifts in demand come from income, prices of substitutes and complements, tastes, advertising and population.',
    'Supply is the quantity producers are willing and able to sell at each price. It slopes up. Shifts come from costs, technology, taxes, subsidies and weather.',
    'Equilibrium price is where demand equals supply. Excess demand pushes price up; excess supply pushes it down.',
    'Price elasticity of demand (PED) = % change in quantity demanded ÷ % change in price. |PED| > 1 elastic, < 1 inelastic.',
    'If demand is inelastic, raising price increases total revenue; if elastic, cutting price increases revenue.',
    'Price elasticity of supply (PES) = % change in quantity supplied ÷ % change in price; supply is more elastic with spare capacity and stocks.',
    'Market failure (public goods, externalities, merit and demerit goods) means markets may misallocate resources.'
  ], [
    ['What happens to equilibrium price if demand rises?', 'It rises (and quantity rises).'],
    ['Formula for PED?', '% change in quantity demanded ÷ % change in price.'],
    ['Name two causes of a rise in supply.', 'Lower costs of production and better technology (also subsidies).'],
    ['What does inelastic demand mean for a price rise?', 'Quantity falls proportionally less, so total revenue rises.']
  ], [
    ['Price rises 10% and quantity falls 20%. PED is', ['−0.5', '−2', '−10', '−20'], 1, '−20 ÷ 10 = −2 (elastic).'],
    ['A fall in the price of a substitute will', ['increase demand', 'decrease demand', 'increase supply', 'have no effect'], 1, 'Consumers switch to the cheaper substitute.'],
    ['At a price below equilibrium there is', ['excess supply', 'excess demand', 'equilibrium', 'no trade'], 1, 'Quantity demanded is greater than quantity supplied.']
  ]);

  N([ce('Microeconomic Decision Makers'), eeM('Business Economics')], [
    'Banks accept deposits, lend and help with payments. Central banks control the money supply and interest rates.',
    'Households spend, save and borrow. Spending is affected by income, interest rates and confidence.',
    'Wages are set by demand and supply of labour, plus trade unions, minimum wage laws and skills. Trade unions bargain collectively for members.',
    'Firms can be small or large. They grow internally or by mergers (horizontal, vertical, conglomerate).',
    'Costs: fixed costs do not change with output; variable costs do. Total cost = FC + VC. Average cost = TC ÷ output.',
    'Revenue = price × quantity. Profit = total revenue − total cost.',
    'Economies of scale reduce average cost as firms grow (bulk buying, specialist staff); diseconomies raise it (poor communication).',
    'Market structures: perfect competition (many firms, price takers) and monopoly (one dominant firm, barriers to entry).'
  ], [
    ['Give an example of a fixed cost.', 'Rent (also insurance, salaries of permanent staff).'],
    ['What is a horizontal merger?', 'Two firms in the same industry at the same stage of production join.'],
    ['Name two economies of scale.', 'Purchasing (bulk buying) and financial (cheaper borrowing).'],
    ['What is a trade union?', 'An organisation of workers that bargains collectively for better pay and conditions.']
  ], [
    ['FC = $200, VC = $5 per unit, output 100. Average cost =', ['$5', '$7', '$2', '$700'], 1, 'TC = 200 + 500 = 700; 700 ÷ 100 = 7.'],
    ['A car maker buying a tyre company is a', ['horizontal merger', 'vertical merger', 'conglomerate merger', 'demerger'], 1, 'Different stages of the same supply chain.'],
    ['Which is a feature of monopoly?', ['Many sellers', 'Barriers to entry', 'Perfect information', 'Price taking'], 1, 'Barriers protect the monopolist.']
  ]);

  N(oeM('Production, Costs, Revenue and Profit'), [
    'Production turns inputs into outputs. Productivity = output per worker per hour.',
    'Fixed costs stay the same as output changes; variable costs change with output.',
    'Total cost = fixed cost + variable cost. Average cost = total cost ÷ output.',
    'Total revenue = price × quantity sold. Average revenue = total revenue ÷ quantity.',
    'Profit = total revenue − total cost. A loss occurs when costs exceed revenue.',
    'Economies of scale lower average costs as output rises: technical, purchasing, financial and managerial.',
    'Diseconomies of scale raise average costs in very large firms: poor communication, low motivation, coordination problems.'
  ], [
    ['Define productivity.', 'Output per worker per period of time.'],
    ['What is average revenue?', 'Total revenue ÷ quantity sold (equal to price when one price is charged).'],
    ['Give a cause of diseconomies of scale.', 'Communication problems in a large organisation.'],
    ['How is profit calculated?', 'Total revenue − total cost.']
  ], [
    ['Price $8, quantity 50, total cost $300. Profit =', ['$50', '$100', '$400', '$700'], 1, 'TR = 400; 400 − 300 = 100.'],
    ['Which cost is variable?', ['Rent', 'Raw materials', 'Insurance', 'Loan interest'], 1, 'Raw materials rise with output.'],
    ['Bulk buying discounts are an example of', ['technical economies', 'purchasing economies', 'diseconomies', 'external costs'], 1, 'Buying in bulk lowers unit cost.']
  ]);

  N(oeM('Competitive and Concentrated Markets'), [
    'Competitive markets have many firms selling similar products; firms compete on price and quality, which benefits consumers.',
    'Concentrated markets are dominated by a few firms (oligopoly) or one firm (monopoly).',
    'A concentration ratio shows the market share of the largest firms.',
    'Barriers to entry: high start-up costs, patents, brand loyalty, control of supplies.',
    'Monopolies may charge higher prices and offer less choice, but can fund research and gain economies of scale.',
    'Governments regulate monopolies through competition authorities, price caps and blocking mergers.'
  ], [
    ['What is an oligopoly?', 'A market dominated by a few large firms.'],
    ['Give two barriers to entry.', 'High set-up costs and patents (also brand loyalty).'],
    ['Name one benefit of a monopoly.', 'Profits can fund research and development; economies of scale.'],
    ['How can governments control monopoly power?', 'Competition laws, price regulation and stopping mergers.']
  ], [
    ['The top four firms hold 85% of sales. The market is', ['perfectly competitive', 'concentrated', 'monopolistic competition', 'barter'], 1, 'A high concentration ratio.'],
    ['Which benefits consumers most?', ['Monopoly', 'Strong competition', 'High barriers to entry', 'Collusion'], 1, 'Competition lowers prices and raises quality.'],
    ['A patent is an example of', ['a subsidy', 'a barrier to entry', 'an externality', 'a public good'], 1, 'It stops rivals copying.']
  ]);

  N(oeM('Market Failure'), [
    'Market failure happens when free markets misallocate resources and society’s welfare is not maximised.',
    'Negative externalities are costs to third parties (pollution); positive externalities are benefits to third parties (education, vaccinations).',
    'Public goods are non-rival and non-excludable (street lighting); markets under-provide them because of free riders.',
    'Merit goods (healthcare, education) are under-consumed; demerit goods (cigarettes) are over-consumed.',
    'Government responses: taxes, subsidies, regulation, state provision and information campaigns.',
    'Government failure: intervention can make things worse through poor information or unintended effects.'
  ], [
    ['What is a negative externality?', 'A cost imposed on a third party not involved in the transaction.'],
    ['Why are public goods not provided by markets?', 'People can use them without paying (free rider problem), so firms cannot make a profit.'],
    ['Give an example of a merit good.', 'Education or healthcare.'],
    ['How can taxes correct a negative externality?', 'They raise the price, cutting consumption toward the socially best level.']
  ], [
    ['Which is a public good?', ['A sandwich', 'National defence', 'A train ticket', 'A phone'], 1, 'Non-rival and non-excludable.'],
    ['Smoke from a factory harming nearby residents is a', ['positive externality', 'negative externality', 'merit good', 'free good'], 1, 'Cost to third parties.'],
    ['A subsidy is most suited to', ['demerit goods', 'merit goods', 'monopolies', 'imports'], 1, 'It encourages consumption.']
  ]);

  N(oeE('Introduction to the National Economy'), [
    'The circular flow of income: households supply factors to firms and receive income, which they spend on firms’ output.',
    'Injections (investment, government spending, exports) add to the flow; withdrawals (saving, taxes, imports) remove from it.',
    'Gross Domestic Product (GDP) measures the total value of output in a country in a year. Real GDP adjusts for inflation.',
    'Economic growth is an increase in real GDP. GDP per head = GDP ÷ population.',
    'The economic cycle has booms (fast growth, low unemployment) and recessions (falling output for two quarters).',
    'Growth raises living standards and tax revenue but can harm the environment and widen inequality.'
  ], [
    ['Name the three injections into the circular flow.', 'Investment, government spending and exports.'],
    ['What is real GDP?', 'GDP adjusted to remove the effect of inflation.'],
    ['Define a recession.', 'Two consecutive quarters of falling real GDP.'],
    ['Give one cost of economic growth.', 'Pollution or depletion of resources.']
  ], [
    ['Which is a withdrawal from the circular flow?', ['Exports', 'Investment', 'Saving', 'Government spending'], 2, 'Saving takes money out of spending.'],
    ['Nominal GDP rose 6% while prices rose 4%. Real growth is about', ['2%', '4%', '6%', '10%'], 0, '6% − 4% ≈ 2%.'],
    ['GDP per head is used to compare', ['company profits', 'living standards', 'tax rates', 'exchange rates'], 1, 'It shows average output per person.']
  ]);

  N(oeE('Government Objectives'), [
    'Main macroeconomic objectives: economic growth, low unemployment, low and stable inflation, and a satisfactory balance of payments. Also a fair income distribution.',
    'Inflation is a sustained rise in the general price level, measured by the Consumer Price Index (CPI).',
    'Causes: demand-pull (too much spending) and cost-push (rising costs such as wages and oil).',
    'Unemployment types: frictional (between jobs), structural (decline of industries), cyclical (recession), seasonal.',
    'Unemployment wastes resources, lowers tax revenue and raises benefit spending.',
    'Objectives can conflict: faster growth may raise inflation and widen the trade deficit.'
  ], [
    ['Define inflation.', 'A sustained rise in the general level of prices.'],
    ['What is cost-push inflation?', 'Inflation caused by rising costs of production.'],
    ['What is structural unemployment?', 'Unemployment from a long-term decline in an industry.'],
    ['Give one conflict between objectives.', 'Reducing unemployment through more spending may raise inflation.']
  ], [
    ['Workers laid off after coal mines close face', ['frictional unemployment', 'structural unemployment', 'seasonal unemployment', 'voluntary unemployment'], 1, 'The industry has declined permanently.'],
    ['CPI rises from 200 to 210. Inflation is', ['5%', '10%', '2%', '21%'], 0, '10 ÷ 200 = 5%.'],
    ['Which is NOT a usual macro objective?', ['Low inflation', 'Economic growth', 'Higher import prices', 'Low unemployment'], 2, 'Rising import prices is not a goal.']
  ]);

  N([ce('Government and the Macroeconomy'), oeE('How the Government Manages the Economy'), eeG('Government and the Economy')], [
    'Government aims: growth, low unemployment, stable prices, a balance of payments position that can be sustained, and fair income distribution.',
    'Fiscal policy uses government spending and taxation. Expansionary fiscal policy (more spending, lower taxes) boosts demand.',
    'Monetary policy uses interest rates and money supply, usually set by the central bank. Lower interest rates encourage borrowing and spending.',
    'Supply-side policies raise productive capacity: education and training, deregulation, privatisation, incentives to invest.',
    'Direct taxes are on income and profit; indirect taxes are on spending (VAT). Progressive taxes take a higher percentage from higher incomes.',
    'A budget deficit occurs when spending exceeds tax revenue; government borrows to fund it.',
    'Inflation (CPI), unemployment and GDP data show whether policy is working.'
  ], [
    ['What is fiscal policy?', 'Changing government spending and taxation to influence the economy.'],
    ['How do lower interest rates affect spending?', 'Borrowing is cheaper and saving less rewarding, so spending rises.'],
    ['Give an example of a supply-side policy.', 'More spending on education and training.'],
    ['What is a progressive tax?', 'A tax that takes a larger percentage of income as income rises.']
  ], [
    ['Raising interest rates is used to', ['increase inflation', 'reduce inflation', 'raise unemployment deliberately', 'weaken the currency'], 1, 'It reduces spending and demand-pull inflation.'],
    ['VAT is an example of', ['a direct tax', 'an indirect tax', 'a subsidy', 'a tariff'], 1, 'It is charged on spending.'],
    ['Which is a fiscal policy tool?', ['Interest rates', 'Income tax rates', 'Money supply', 'Exchange rates'], 1, 'Taxes are fiscal.']
  ]);

  N(ce('Economic Development'), [
    'Living standards can be measured by real GDP per head and by the Human Development Index (HDI), which combines income, education and life expectancy.',
    'Developed countries tend to have high incomes, more services employment and better healthcare; developing countries often rely more on agriculture.',
    'Poverty: absolute (cannot meet basic needs) and relative (below the average standard of the society).',
    'Causes of poverty: unemployment, low wages, poor education and health, and conflict. Policies include education, minimum wages and benefits.',
    'Population growth depends on birth rate, death rate and net migration. Population structure is shown by population pyramids.',
    'An ageing population increases spending on pensions and healthcare; a young population needs schools and jobs.'
  ], [
    ['What three areas does HDI measure?', 'Income, education and life expectancy.'],
    ['Define absolute poverty.', 'Being unable to afford basic needs such as food, shelter and clean water.'],
    ['Name the three influences on population size.', 'Birth rate, death rate and net migration.'],
    ['Give one problem of an ageing population.', 'Higher pension and healthcare costs paid for by a smaller workforce.']
  ], [
    ['Which measure combines health, education and income?', ['GDP', 'CPI', 'HDI', 'GNI'], 2, 'The Human Development Index.'],
    ['Births 30 per 1000, deaths 10 per 1000. Natural increase is', ['2%', '3%', '4%', '20%'], 0, '20 per 1000 = 2%.'],
    ['A population pyramid with a wide base suggests', ['an ageing population', 'a high birth rate', 'low fertility', 'high emigration of the young'], 1, 'Many children shows high births.']
  ]);

  N([ce('International Trade and Globalisation'), oeE('International Trade and the Global Economy'), eeG('The Global Economy')], [
    'Countries specialise in what they produce most efficiently and trade, raising world output and choice.',
    'Globalisation is the growing integration of economies through trade, investment, technology and migration. Multinational companies (MNCs) operate in many countries.',
    'Free trade benefits: lower prices, more choice, bigger markets. Protectionism (tariffs, quotas, subsidies) protects infant industries and jobs but raises prices and invites retaliation.',
    'Exchange rates are set by supply and demand for currencies. A stronger currency makes exports dearer and imports cheaper.',
    'The current account of the balance of payments records trade in goods and services plus income flows. A deficit means more spent on imports than earned from exports.',
    'Trading blocs (free trade areas, customs unions) remove barriers between members.'
  ], [
    ['What is a tariff?', 'A tax on imported goods.'],
    ['How does a currency appreciation affect exports?', 'Exports become more expensive abroad, so demand for them falls.'],
    ['Give one benefit of MNCs to a host country.', 'Jobs, investment and new technology.'],
    ['What is a quota?', 'A limit on the quantity of a good that can be imported.']
  ], [
    ['A current account deficit means', ['exports exceed imports', 'imports exceed exports', 'a budget surplus', 'zero trade'], 1, 'Spending abroad is greater than earnings.'],
    ['Which is a protectionist measure?', ['Free trade agreement', 'Import quota', 'Removing tariffs', 'Floating exchange rate'], 1, 'Quotas restrict imports.'],
    ['If the taka depreciates, imports into Bangladesh become', ['cheaper', 'more expensive', 'unaffected', 'banned'], 1, 'More taka needed for each unit of foreign currency.']
  ]);

  N(oeE('The Role of Money and Financial Markets'), [
    'Functions of money: medium of exchange, store of value, unit of account and standard of deferred payment.',
    'Characteristics of good money: acceptable, portable, divisible, durable and hard to forge.',
    'Commercial banks take deposits, make loans and offer payment services. The central bank sets interest rates, issues currency and regulates banks.',
    'Interest is the reward for saving and the cost of borrowing.',
    'Financial markets include money markets (short-term lending), capital markets (shares and bonds) and foreign exchange markets.',
    'Higher interest rates encourage saving and discourage borrowing, reducing spending.'
  ], [
    ['List the four functions of money.', 'Medium of exchange, store of value, unit of account, standard of deferred payment.'],
    ['What does a central bank do?', 'Sets interest rates, issues notes and regulates banks.'],
    ['What is traded in capital markets?', 'Long-term finance such as shares and bonds.'],
    ['Why must money be divisible?', 'So that goods of different values can be paid for exactly.']
  ], [
    ['Which function lets you compare prices of different goods?', ['Store of value', 'Unit of account', 'Medium of exchange', 'Deferred payment'], 1, 'Prices are expressed in the same unit.'],
    ['A rise in interest rates usually', ['increases borrowing', 'reduces saving', 'reduces spending', 'raises inflation'], 2, 'Borrowing becomes more costly.'],
    ['Who usually issues banknotes?', ['Commercial banks', 'The central bank', 'Stock exchanges', 'Firms'], 1, 'Central banks issue currency.']
  ]);

  /* ---------- Business Studies ---------- */

  N([cb('Understanding Business Activity'), ob('Business in the Real World'), eb('Business Activity and Influences on Business')], [
    'Businesses combine factors of production to make goods and services that satisfy needs and wants, adding value.',
    'Sectors: primary (extracting raw materials), secondary (manufacturing), tertiary (services). As economies develop, the tertiary sector grows.',
    'Ownership: sole trader, partnership, private limited company (Ltd), public limited company (plc), franchise, joint venture, public sector organisations.',
    'Limited liability means owners can only lose the money they invested; unlimited liability puts personal assets at risk.',
    'Business objectives: survival, profit, growth, market share, social and environmental aims. They change as businesses grow.',
    'Stakeholders (owners, workers, customers, suppliers, community, government) have different, sometimes conflicting, interests.',
    'Size can be measured by employees, revenue, capital employed or market share. Firms grow internally or through mergers and takeovers.',
    'Entrepreneurs take risks and show initiative; a business plan helps them get finance and set direction.'
  ], [
    ['What is added value?', 'The difference between the selling price and the cost of bought-in materials.'],
    ['What is limited liability?', 'Owners are only liable for business debts up to the amount they invested.'],
    ['Give two conflicting stakeholder aims.', 'Owners want higher profit; workers want higher wages.'],
    ['Which sector includes banking and retail?', 'The tertiary sector.']
  ], [
    ['Which business has unlimited liability?', ['Plc', 'Ltd', 'Sole trader', 'Franchise owner company'], 2, 'Sole traders are personally liable.'],
    ['A farm is in the', ['primary sector', 'secondary sector', 'tertiary sector', 'public sector'], 0, 'It extracts natural resources.'],
    ['A key feature of a plc is that', ['shares are sold to the public', 'it has one owner', 'it has unlimited liability', 'it is owned by the government'], 0, 'Shares can be traded on the stock exchange.']
  ]);

  N([cb('People in Business'), ob('Human Resources'), eb('People in Business')], [
    'Motivation theories: Maslow’s hierarchy (physiological to self-actualisation), Herzberg (hygiene factors and motivators), Taylor (money as the main motivator).',
    'Financial rewards: wages, salaries, bonuses, commission, profit sharing. Non-financial: job rotation, job enrichment, teamwork, training, praise.',
    'Organisation charts show hierarchy, chain of command and span of control. Delegation passes authority down.',
    'Leadership styles: autocratic (manager decides), democratic (staff involved), laissez-faire (staff given freedom).',
    'Recruitment: job analysis, job description, person specification, advertising (internal or external), interviews and tests.',
    'Training: induction for new staff, on-the-job and off-the-job. Workforce planning and dismissal versus redundancy.',
    'Communication can be formal or informal, one-way or two-way. Barriers include jargon, poor listening and long chains of command.',
    'Employment law protects workers: minimum wage, health and safety and anti-discrimination rules.'
  ], [
    ['What is the top level of Maslow’s hierarchy?', 'Self-actualisation.'],
    ['What is the difference between dismissal and redundancy?', 'Dismissal is for the worker’s fault; redundancy is when the job is no longer needed.'],
    ['Define span of control.', 'The number of subordinates a manager directly supervises.'],
    ['What does a person specification describe?', 'The qualities, skills and qualifications needed by the ideal candidate.']
  ], [
    ['Herzberg says pay and working conditions are', ['motivators', 'hygiene factors', 'self-actualisation', 'irrelevant'], 1, 'They prevent dissatisfaction but do not motivate.'],
    ['Which leadership style involves staff in decisions?', ['Autocratic', 'Democratic', 'Laissez-faire', 'Paternal'], 1, 'Democratic leaders consult workers.'],
    ['Induction training is for', ['managers only', 'new employees', 'retiring staff', 'customers'], 1, 'It introduces new staff to the business.']
  ]);

  N([cb('Marketing'), ob('Marketing'), eb('Marketing')], [
    'Marketing identifies and satisfies customer needs profitably. Markets can be mass or niche.',
    'Market research: primary (surveys, interviews, observation) and secondary (published data). Sampling methods include random and quota.',
    'Market segmentation divides customers by age, income, gender, location or lifestyle.',
    'The marketing mix (4Ps): product, price, place and promotion.',
    'Product life cycle: development, introduction, growth, maturity, decline. Extension strategies keep sales going.',
    'Pricing methods: cost-plus, competitive, penetration, skimming, promotional and psychological pricing.',
    'Promotion: advertising, sales promotion, sponsorship, social media. Place: channels of distribution such as direct, retailer, wholesaler.',
    'E-commerce and social media allow targeted, low-cost marketing.'
  ], [
    ['Give the 4Ps.', 'Product, price, place, promotion.'],
    ['What is price skimming?', 'Setting a high price at launch, then lowering it over time.'],
    ['Name two extension strategies.', 'New features or packaging, and targeting new markets.'],
    ['What is primary research?', 'Collecting new data first-hand, e.g. surveys and interviews.']
  ], [
    ['A low price to win market share at launch is', ['skimming', 'penetration pricing', 'cost-plus', 'premium'], 1, 'Penetration prices attract customers quickly.'],
    ['Which is secondary research?', ['A street survey', 'Government statistics', 'A focus group', 'Observation'], 1, 'Data already published.'],
    ['Sales peak in which life cycle stage?', ['Introduction', 'Growth', 'Maturity', 'Decline'], 2, 'Sales level off at maturity.']
  ]);

  N([cb('Operations Management'), ob('Business Operations'), eb('Business Operations')], [
    'Production methods: job (one-off), batch (groups of identical items) and flow (continuous mass production).',
    'Productivity = output ÷ input. It rises with training, better technology and motivation.',
    'Lean production cuts waste: just-in-time stock, kaizen (continuous improvement).',
    'Quality control checks products at the end; quality assurance builds quality in at every stage; TQM involves every worker.',
    'Location depends on costs, labour, markets, raw materials, infrastructure and government incentives.',
    'Break-even output = fixed costs ÷ (price − variable cost per unit). The margin of safety is actual output minus break-even output.',
    'Stock control balances holding costs and the risk of running out; buffer stock and reorder levels are shown on stock graphs.',
    'Supply chains link suppliers, producers and customers; choose suppliers on price, quality and reliability.'
  ], [
    ['What is batch production?', 'Making a group of identical products before switching to another group.'],
    ['How is break-even output calculated?', 'Fixed costs ÷ contribution per unit (price − variable cost).'],
    ['What is just-in-time?', 'Stock arrives exactly when needed, reducing storage costs.'],
    ['Quality assurance versus quality control?', 'Assurance prevents faults at each stage; control finds them at the end.']
  ], [
    ['FC $10 000, price $25, VC $15. Break-even output =', ['400', '667', '1000', '2500'], 2, '10 000 ÷ 10 = 1000 units.'],
    ['Which suits a wedding cake?', ['Flow', 'Batch', 'Job', 'Mass'], 2, 'One-off customised product.'],
    ['Kaizen means', ['large one-off changes', 'continuous small improvements', 'stock control', 'outsourcing'], 1, 'Japanese term for continuous improvement.']
  ]);

  N([cb('Financial Information and Decisions'), ob('Finance'), eb('Business Finance')], [
    'Sources of finance: internal (retained profit, sale of assets, owner’s savings) and external (loans, overdrafts, share issues, leasing, trade credit, crowdfunding).',
    'Short-term needs (working capital) suit overdrafts and trade credit; long-term needs suit loans and shares.',
    'Cash flow forecasts show expected inflows and outflows. Net cash flow = inflows − outflows; closing balance = opening balance + net flow.',
    'Cash flow problems can be fixed by delaying payments, chasing debtors, overdrafts or cutting stock.',
    'Income statement: revenue − cost of sales = gross profit; gross profit − expenses = net profit.',
    'Statement of financial position: assets, liabilities and equity. Net assets = total assets − total liabilities.',
    'Ratios: gross margin = GP ÷ revenue × 100; net margin = NP ÷ revenue × 100; current ratio = current assets ÷ current liabilities; acid test excludes inventory.',
    'Profit is not cash: a profitable firm can fail if it runs out of cash.'
  ], [
    ['How is closing cash balance found?', 'Opening balance + net cash flow.'],
    ['Formula for gross profit margin?', 'Gross profit ÷ revenue × 100.'],
    ['Give an internal source of finance.', 'Retained profit.'],
    ['Why can a profitable business fail?', 'It may not have enough cash to pay its debts when they fall due.']
  ], [
    ['Revenue $50 000, cost of sales $30 000. Gross margin =', ['20%', '40%', '60%', '67%'], 1, 'GP 20 000 ÷ 50 000 = 40%.'],
    ['Opening $2000, inflows $5000, outflows $6500. Closing =', ['$500', '$1500', '$3500', '−$500'], 0, '2000 − 1500 = 500.'],
    ['Current assets $8000, current liabilities $4000. Current ratio =', ['0.5', '1', '2', '4'], 2, '8000 ÷ 4000 = 2.']
  ]);

  N([cb('External Influences on Business Activity'), ob('Influences on Business')], [
    'Economic influences: the business cycle, interest rates, inflation, exchange rates and unemployment all affect sales and costs.',
    'Government influences: taxes, subsidies, laws on employment, consumer protection, competition and the environment.',
    'Technology: e-commerce, automation and data change how firms make and sell products; they need investment and training.',
    'Environmental and ethical issues: pollution, sustainability, fair trade. Pressure groups can change business behaviour.',
    'Globalisation brings new markets and competition; MNCs bring jobs and investment but may hurt local firms.',
    'Exchange rates: a stronger home currency makes exports dearer and imported materials cheaper.',
    'Firms respond to change by planning, managing risk and adapting their products and costs.'
  ], [
    ['How do higher interest rates affect businesses?', 'Loans cost more and consumers spend less, especially on credit.'],
    ['What is a pressure group?', 'An organisation that tries to influence businesses or government on an issue.'],
    ['Give one benefit and one cost of a multinational for the host country.', 'Jobs and investment; but profits may leave the country and local firms may close.'],
    ['How does an appreciating currency affect an exporter?', 'Its products become dearer abroad, so sales may fall.']
  ], [
    ['During a recession, demand for luxury goods usually', ['rises', 'falls', 'stays the same', 'doubles'], 1, 'Incomes fall, so luxuries are cut first.'],
    ['Which is an ethical decision?', ['Raising prices', 'Paying suppliers fairly', 'Cutting advertising', 'Expanding abroad'], 1, 'It considers what is morally right.'],
    ['A consumer protection law mainly aims to', ['raise profits', 'protect buyers from unfair practices', 'reduce taxes', 'increase imports'], 1, 'It safeguards customers.']
  ]);

  /* ---------- Accounting ---------- */

  N([ca('The Fundamentals of Accounting'), oa('The Purpose of Accounting'), ea('The Accounting Environment')], [
    'Book-keeping records financial transactions; accounting summarises, analyses and communicates them.',
    'Accounting helps owners measure profit, control the business, plan and make decisions; users include owners, lenders, suppliers, tax authorities and employees.',
    'The accounting equation: Assets = Capital + Liabilities. Every transaction keeps it in balance.',
    'Assets are resources owned (premises, inventory, cash). Liabilities are amounts owed (loans, trade payables). Capital is the owner’s investment.',
    'Profit = income − expenses. Drawings are resources taken by the owner for personal use and reduce capital.',
    'Accounts must be relevant, reliable, comparable and understandable.'
  ], [
    ['State the accounting equation.', 'Assets = Capital + Liabilities.'],
    ['What are drawings?', 'Cash or goods taken from the business by the owner for private use.'],
    ['Name three users of accounting information.', 'Owners, banks (lenders) and tax authorities.'],
    ['Is a bank loan an asset or a liability?', 'A liability.']
  ], [
    ['Assets $50 000, liabilities $12 000. Capital =', ['$12 000', '$38 000', '$50 000', '$62 000'], 1, '50 000 − 12 000.'],
    ['Which is an asset?', ['Trade payables', 'Bank loan', 'Inventory', 'Capital'], 2, 'Inventory is owned by the business.'],
    ['Drawings cause capital to', ['increase', 'decrease', 'stay the same', 'double'], 1, 'The owner takes resources out.']
  ]);

  N([ca('Sources and Recording of Data'), oa('Double Entry Bookkeeping'), ea('Introduction to Bookkeeping')], [
    'Source documents: invoice (credit sale), credit note (return), receipt, cheque counterfoil, bank statement, statement of account.',
    'Books of prime entry: sales journal, purchases journal, returns journals, cash book and general journal.',
    'Double entry: every transaction has a debit and an equal credit. Debit assets and expenses; credit liabilities, capital and income.',
    'The ledger is divided into sales ledger (customers), purchases ledger (suppliers) and general (nominal) ledger.',
    'Balancing accounts: total both sides, insert the balance carried down on the smaller side, then bring it down.',
    'The cash book records cash and bank transactions; the petty cash book uses the imprest system for small payments.',
    'Trade discount is not recorded in the books; cash discount is (discount allowed is an expense, received is income).'
  ], [
    ['Which side records an increase in an asset?', 'Debit.'],
    ['Which document is sent when goods are returned?', 'A credit note.'],
    ['What is the imprest system?', 'Petty cash is topped up to a fixed float at the start of each period.'],
    ['Is trade discount recorded in ledger accounts?', 'No.']
  ], [
    ['Goods bought on credit from Ali: the entry is', ['Dr Ali, Cr Purchases', 'Dr Purchases, Cr Ali', 'Dr Cash, Cr Purchases', 'Dr Purchases, Cr Cash'], 1, 'Purchases (expense) up; Ali (payable) up.'],
    ['Which book of prime entry records credit sales?', ['Purchases journal', 'Sales journal', 'Cash book', 'General journal'], 1, 'The sales journal lists invoices sent.'],
    ['Discount allowed is', ['income', 'an expense', 'an asset', 'a liability'], 1, 'It reduces what customers pay.']
  ]);

  N([ca('Verification of Accounting Records'), oa('Verification of Accounting Records'), ea('Introduction to Control Processes')], [
    'A trial balance lists all ledger balances; total debits should equal total credits.',
    'Errors not revealed by a trial balance: omission, commission, principle, original entry, complete reversal and compensating errors.',
    'Errors that are revealed go into a suspense account until corrected through the journal.',
    'Bank reconciliation explains differences between the cash book and bank statement: unpresented cheques, uncredited deposits, bank charges, direct debits and credit transfers.',
    'Control accounts (sales ledger control, purchases ledger control) check the accuracy of the personal ledgers and help find errors.',
    'Correcting errors may change the reported profit; prepare a statement of corrected profit.'
  ], [
    ['Name three errors a trial balance will not show.', 'Omission, commission and principle (also original entry, reversal, compensating).'],
    ['What is an unpresented cheque?', 'A cheque written and recorded in the cash book but not yet paid by the bank.'],
    ['What is a suspense account used for?', 'Holding a trial balance difference until the errors are found.'],
    ['Why prepare control accounts?', 'To check the accuracy of the sales and purchases ledgers and locate errors.']
  ], [
    ['Recording a sale to J Khan in J Kahn’s account is an error of', ['principle', 'commission', 'omission', 'original entry'], 1, 'Correct type of account, wrong person.'],
    ['Bank charges on the statement but not in the cash book should be', ['credited in the cash book', 'debited in the cash book', 'ignored', 'added to unpresented cheques'], 0, 'They reduce the bank balance.'],
    ['Buying a van recorded in the motor expenses account is an error of', ['commission', 'principle', 'omission', 'reversal'], 1, 'Capital spending recorded as revenue.']
  ]);

  N([ca('Accounting Procedures'), ea('Accounting for End of Period Adjustments')], [
    'Capital expenditure buys or improves non-current assets; revenue expenditure covers running costs.',
    'Depreciation spreads the cost of a non-current asset over its useful life. Straight-line: (cost − residual value) ÷ years. Reducing balance: a fixed % of net book value.',
    'Disposal of assets: compare sale proceeds with net book value to find profit or loss on disposal.',
    'Accrued expenses (owing) are added to the expense and shown as current liabilities; prepaid expenses are deducted and shown as current assets.',
    'Accrued income is a current asset; income received in advance is a current liability.',
    'Irrecoverable (bad) debts are written off as expenses; a provision for doubtful debts reduces trade receivables.',
    'Inventory is valued at the lower of cost and net realisable value.'
  ], [
    ['What is capital expenditure?', 'Spending on buying or improving non-current assets.'],
    ['How is an accrued expense shown?', 'Added to the expense and shown as a current liability.'],
    ['Formula for straight-line depreciation?', '(Cost − residual value) ÷ useful life.'],
    ['How is inventory valued?', 'At the lower of cost and net realisable value.']
  ], [
    ['A machine costs $10 000, residual $2000, life 4 years. Annual straight-line depreciation =', ['$2000', '$2500', '$3000', '$8000'], 0, '(10 000 − 2000) ÷ 4.'],
    ['Rent paid $5000 includes $1000 for next year. The rent expense is', ['$4000', '$5000', '$6000', '$1000'], 0, 'The prepayment is removed.'],
    ['Painting the shop is', ['capital expenditure', 'revenue expenditure', 'drawings', 'a liability'], 1, 'Maintenance is a running cost.']
  ]);

  N([ca('Preparation of Financial Statements'), oa('Financial Statements of Sole Traders'), ea('The Preparation of Financial Statements')], [
    'Income statement: Revenue − Cost of sales = Gross profit. Cost of sales = opening inventory + purchases − closing inventory (plus carriage inwards, less returns).',
    'Gross profit + other income − expenses = Profit for the year.',
    'Statement of financial position: non-current assets, current assets, current liabilities, non-current liabilities, and capital.',
    'Capital section: opening capital + profit − drawings = closing capital.',
    'Working capital = current assets − current liabilities.',
    'Incomplete records: use the accounting equation and control accounts to work out missing figures.',
    'Partnerships use an appropriation account for interest on capital, salaries and profit sharing; clubs use receipts and payments and income and expenditure accounts.'
  ], [
    ['How is cost of sales calculated?', 'Opening inventory + purchases − closing inventory.'],
    ['Where is carriage inwards shown?', 'In cost of sales (added to purchases).'],
    ['What is working capital?', 'Current assets − current liabilities.'],
    ['What is closing capital?', 'Opening capital + profit − drawings.']
  ], [
    ['Opening inventory $3000, purchases $20 000, closing inventory $5000. Cost of sales =', ['$18 000', '$22 000', '$28 000', '$12 000'], 0, '3000 + 20 000 − 5000.'],
    ['Which is a current liability?', ['Bank loan for 5 years', 'Trade payables', 'Premises', 'Capital'], 1, 'Due within a year.'],
    ['Capital $40 000, profit $12 000, drawings $8000. Closing capital =', ['$36 000', '$44 000', '$52 000', '$60 000'], 1, '40 000 + 12 000 − 8000.']
  ]);

  N([ca('Analysis and Interpretation'), oa('Analysis and Evaluation of Financial Information')], [
    'Profitability: gross margin = GP ÷ revenue × 100; profit margin = profit ÷ revenue × 100; ROCE = profit ÷ capital employed × 100.',
    'Liquidity: current ratio = current assets ÷ current liabilities; liquid (acid test) ratio = (current assets − inventory) ÷ current liabilities.',
    'Efficiency: rate of inventory turnover = cost of sales ÷ average inventory; trade receivables turnover = receivables ÷ credit sales × 365 days.',
    'Compare ratios with previous years, other businesses and industry averages.',
    'Limitations: historic data, different accounting policies, inflation and non-financial factors are ignored.',
    'Mark-up = gross profit ÷ cost of sales × 100; margin uses revenue as the base.'
  ], [
    ['Formula for ROCE?', 'Profit ÷ capital employed × 100.'],
    ['Why exclude inventory from the acid test?', 'Inventory may be slow to turn into cash.'],
    ['Difference between mark-up and margin?', 'Mark-up compares gross profit with cost of sales; margin compares it with revenue.'],
    ['Give one limitation of ratio analysis.', 'It uses past data, which may not predict the future.']
  ], [
    ['Cost $80, selling price $100. Mark-up =', ['20%', '25%', '80%', '125%'], 1, '20 ÷ 80 = 25%.'],
    ['Current assets $9000 (inventory $3000), current liabilities $4000. Liquid ratio =', ['1.5', '2.25', '0.75', '3'], 0, '(9000 − 3000) ÷ 4000 = 1.5.'],
    ['A falling inventory turnover suggests inventory is', ['selling faster', 'selling slower', 'more valuable', 'stolen'], 1, 'Fewer turnovers per year.']
  ]);

  N([ca('Accounting Principles and Policies'), oa('Accounting Concepts')], [
    'Business entity: the business is separate from its owner.',
    'Going concern: the business is assumed to continue trading for the foreseeable future.',
    'Accruals (matching): income and expenses are recorded in the period they relate to, not when cash moves.',
    'Prudence: do not overstate profits or assets; record losses when likely.',
    'Consistency: use the same methods each year. Materiality: only significant items need separate treatment.',
    'Historic cost: assets are recorded at their original cost. Money measurement: only items with a money value are recorded.',
    'Duality: every transaction has two aspects (double entry). Realisation: revenue is recognised when goods pass to the customer.'
  ], [
    ['What does the accruals concept require?', 'Income and expenses are matched to the period they relate to.'],
    ['What does the business entity concept mean?', 'The owner and the business are treated as separate.'],
    ['Why does prudence matter?', 'It stops profit and asset values being overstated.'],
    ['Which concept explains why staff morale is not recorded?', 'Money measurement.']
  ], [
    ['Changing depreciation methods every year breaks', ['prudence', 'consistency', 'materiality', 'duality'], 1, 'Methods should be used consistently.'],
    ['Recording a stapler as an expense, not an asset, follows', ['materiality', 'going concern', 'realisation', 'historic cost'], 0, 'Low-value items are not worth capitalising.'],
    ['Valuing inventory at the lower of cost and NRV follows', ['prudence', 'entity', 'duality', 'consistency'], 0, 'Avoids overstating assets.']
  ]);

  N(oa('Limited Company Accounts'), [
    'A limited company is owned by shareholders, has limited liability and is a separate legal entity.',
    'Share capital: ordinary shares (voting, variable dividend) and preference shares (fixed dividend, paid first).',
    'Debentures are long-term loans with fixed interest; they are non-current liabilities.',
    'Reserves: retained earnings (revenue reserve) and capital reserves such as share premium and revaluation reserve.',
    'The income statement shows profit before tax, tax and profit for the year; the statement of changes in equity shows dividends and transfers.',
    'Equity = share capital + reserves.'
  ], [
    ['Difference between ordinary and preference shares?', 'Preference shares get a fixed dividend paid first; ordinary shares vote and get variable dividends.'],
    ['How are debentures shown?', 'As a non-current liability.'],
    ['What is share premium?', 'The amount received above the nominal value of shares issued.'],
    ['What makes up equity?', 'Share capital plus reserves.']
  ], [
    ['10 000 shares of $1 issued at $1.50. Share premium =', ['$5000', '$10 000', '$15 000', '$1500'], 0, '10 000 × $0.50.'],
    ['Retained earnings are a', ['capital reserve', 'revenue reserve', 'liability', 'current asset'], 1, 'Profits kept in the business.'],
    ['Interest on debentures is', ['a dividend', 'an expense', 'drawings', 'a reserve'], 1, 'Charged against profit.']
  ]);
})(window.StudyApp.notes.N);
