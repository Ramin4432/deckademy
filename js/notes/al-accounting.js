/* AS and A Level Accounting: CIE 9706, Oxford AQA, Edexcel IAL */
(function (N) {
  const cF = (t) => `cie/as/accounting/Financial Accounting/${t}`;
  const cC = (t) => `cie/as/accounting/Cost and Management Accounting/${t}`;
  const c2F = (t) => `cie/a2/accounting/Financial Accounting/${t}`;
  const c2C = (t) => `cie/a2/accounting/Cost and Management Accounting/${t}`;
  const o = (t) => `oxaqa/as/accounting/-/${t}`;
  const o2 = (t) => `oxaqa/a2/accounting/-/${t}`;
  const e = (t) => `edexcel/as/accounting/-/${t}`;
  const e2 = (t) => `edexcel/a2/accounting/-/${t}`;

  N([cF('Types of Business Entity'), o('Types of Business Organisation')], [
    'Sole traders: one owner, unlimited liability, simple to set up, all profit kept.',
    'Partnerships: two or more owners, governed by a partnership agreement (or default rules if none), usually unlimited liability.',
    'Limited companies: separate legal entity, limited liability, owned by shareholders; private (Ltd) and public (plc).',
    'Not-for-profit organisations (clubs, charities) aim to provide services rather than profit; they report surpluses and deficits.',
    'Each form has different sources of finance, reporting requirements and tax treatment.',
    'Stakeholders use the financial statements of each entity for decisions.'
  ], [
    ['What is unlimited liability?', 'The owner is personally responsible for all business debts.'],
    ['What does a partnership agreement typically cover?', 'Capital contributions, profit sharing, salaries, interest on capital and drawings.'],
    ['Why is a company a separate legal entity?', 'It can own assets, sue and be sued in its own name.'],
    ['Term for a club’s excess of income over expenditure?', 'Surplus.']
  ], [
    ['Which has limited liability?', ['Sole trader', 'Ordinary partnership', 'Private limited company', 'Club member personally'], 2, 'Shareholders risk only their investment.'],
    ['Shares of a plc can be', ['sold to the public', 'sold only to family', 'never traded', 'only held by directors'], 0, 'Public limited company.'],
    ['Partnerships usually have', ['one owner', 'two or more owners', 'shareholders', 'no agreement ever'], 1, 'Two or more partners.']
  ]);

  N([cF('The Accounting System'), o('Double Entry'), e('Principles of Accounting')], [
    'Double entry: every transaction affects at least two accounts with equal debits and credits; the accounting equation Assets = Capital + Liabilities stays balanced.',
    'Debit increases assets, expenses and drawings; credit increases liabilities, capital and income.',
    'Books of prime entry: sales and purchases journals, returns journals, cash book (with discount columns), petty cash book, general journal.',
    'Ledgers: sales ledger, purchases ledger and general (nominal) ledger. Balancing off accounts.',
    'The trial balance checks arithmetical accuracy but not all errors.',
    'Users of accounting information and the purpose of financial and management accounting.'
  ], [
    ['Which side increases an expense?', 'Debit.'],
    ['Purpose of a general journal?', 'Recording unusual transactions such as corrections, opening entries and non-current asset purchases on credit.'],
    ['Financial versus management accounting?', 'Financial reports past results to external users; management accounting supports internal planning and decisions.'],
    ['What does a trial balance prove?', 'That total debits equal total credits.']
  ], [
    ['Owner pays $5000 cash into the business:', ['Dr Capital, Cr Cash', 'Dr Cash, Cr Capital', 'Dr Cash, Cr Drawings', 'Dr Drawings, Cr Cash'], 1, 'Asset up, capital up.'],
    ['Credit purchase of goods from Lee:', ['Dr Purchases, Cr Lee', 'Dr Lee, Cr Purchases', 'Dr Cash, Cr Lee', 'Dr Purchases, Cr Cash'], 0, 'Expense up, liability up.'],
    ['Interest received is', ['debited', 'credited', 'not recorded', 'a liability'], 1, 'Income account is credited.']
  ]);

  N(cF('Accounting for Non-Current Assets'), [
    'Capital expenditure creates non-current assets; revenue expenditure is a running cost charged to the income statement.',
    'Cost includes purchase price plus costs to bring the asset into use (delivery, installation, legal fees).',
    'Depreciation methods: straight line, reducing balance and revaluation; choice reflects the pattern of use.',
    'Accounting for depreciation: Dr depreciation expense, Cr provision for depreciation.',
    'Disposal account: transfer cost and accumulated depreciation, record proceeds; balance is profit or loss on disposal.',
    'Non-current asset register; revaluation of land and buildings creates a revaluation reserve.'
  ], [
    ['Which costs are included in an asset’s cost?', 'Purchase price plus delivery, installation and legal costs.'],
    ['How is depreciation recorded?', 'Debit depreciation expense, credit provision for depreciation.'],
    ['What goes on the credit side of a disposal account?', 'Accumulated depreciation and sale proceeds.'],
    ['Why use reducing balance?', 'It charges more depreciation in early years when assets lose value fastest.']
  ], [
    ['Machine $20 000 at 25% reducing balance. Year 2 depreciation:', ['$5000', '$3750', '$2500', '$4000'], 1, 'NBV 15 000 × 25%.'],
    ['Cost $10 000, accumulated depreciation $6000, sold for $3000. Result:', ['Profit $1000', 'Loss $1000', 'Loss $3000', 'Profit $3000'], 1, 'NBV 4000 − 3000.'],
    ['Installation of new machinery is', ['revenue expenditure', 'capital expenditure', 'drawings', 'a liability'], 1, 'Part of asset cost.']
  ]);

  N([cF('Reconciliation and Verification'), e('Control Procedures')], [
    'Bank reconciliation: update the cash book (bank charges, direct debits, credit transfers, dishonoured cheques), then reconcile with the bank statement (unpresented cheques, outstanding lodgements).',
    'Control accounts: sales ledger control and purchases ledger control summarise personal accounts; contras, discounts and irrecoverable debts are included.',
    'Errors not shown by the trial balance: omission, commission, principle, original entry, complete reversal, compensating.',
    'Suspense accounts hold trial balance differences until errors are corrected through the journal.',
    'Correcting errors can change profit: prepare a statement of corrected profit.',
    'Internal controls: segregation of duties, authorisation, physical security, regular reconciliations.'
  ], [
    ['What is an outstanding lodgement?', 'A deposit recorded in the cash book but not yet on the bank statement.'],
    ['What is a contra entry in control accounts?', 'Setting off amounts owed by and to the same person.'],
    ['Which errors go to suspense?', 'Those that cause the trial balance not to agree.'],
    ['What is segregation of duties?', 'Different people handle recording, custody and authorisation to reduce fraud.']
  ], [
    ['A dishonoured cheque from a customer is', ['debited in the cash book', 'credited in the cash book', 'ignored', 'an unpresented cheque'], 1, 'Reduces the bank balance.'],
    ['Sales returns appear in the sales ledger control account on the', ['debit side', 'credit side', 'both sides', 'neither'], 1, 'Reduce receivables.'],
    ['Purchases undercast by $100 causes', ['no TB error', 'a suspense entry', 'profit to fall', 'assets to rise'], 1, 'One side is understated.']
  ]);

  N([cF('Preparation of Financial Statements'), o('Financial Statements of Sole Traders'), e('Financial Statements of Organisations')], [
    'Income statement: revenue less cost of sales gives gross profit; add other income and deduct expenses for profit for the year.',
    'Cost of sales = opening inventory + purchases + carriage inwards − purchase returns − closing inventory.',
    'Adjustments: accruals and prepayments, depreciation, irrecoverable debts and provision for doubtful debts, inventory at lower of cost and net realisable value.',
    'Statement of financial position: non-current assets at net book value, current assets, current liabilities, non-current liabilities, capital (opening + profit − drawings).',
    'Partnerships: appropriation account (interest on capital and drawings, salaries, profit shares) and current accounts.',
    'Clubs: receipts and payments account, income and expenditure account, accumulated fund, subscriptions accounts.'
  ], [
    ['Where is carriage outwards shown?', 'As an expense in the income statement.'],
    ['What is the accumulated fund?', 'The capital of a club or society.'],
    ['How does an increase in the provision for doubtful debts affect profit?', 'It reduces profit.'],
    ['Purpose of a partnership appropriation account?', 'To share profit between partners after interest and salaries.']
  ], [
    ['Revenue $80k, cost of sales $50k, expenses $18k. Profit for the year:', ['$12k', '$30k', '$48k', '$62k'], 0, '80 − 50 − 18.'],
    ['Rent paid $11k, $1k owing at year end. Rent expense:', ['$10k', '$11k', '$12k', '$1k'], 2, 'Add the accrual.'],
    ['Subscriptions received in advance are a', ['current asset', 'current liability', 'income', 'non-current asset'], 1, 'Owed to members.']
  ]);

  N(cF('Analysis and Communication of Accounting Information'), [
    'Profitability ratios: gross margin, profit margin, return on capital employed (ROCE).',
    'Liquidity ratios: current ratio and liquid (acid test) ratio.',
    'Efficiency ratios: rate of inventory turnover, trade receivables turnover (days), trade payables turnover (days).',
    'Interpret ratios by comparing with previous years, competitors and industry averages, and explaining causes.',
    'Stakeholders (owners, lenders, suppliers, employees) focus on different ratios.',
    'Limitations: historic cost, different policies, window dressing and non-financial factors.'
  ], [
    ['Formula for trade receivables days?', 'Trade receivables ÷ credit sales × 365.'],
    ['Which ratio interests a supplier most?', 'Liquidity ratios and payables days.'],
    ['What is window dressing?', 'Making accounts look better at the year end, e.g. delaying payments.'],
    ['Formula for ROCE?', 'Profit from operations ÷ capital employed × 100.']
  ], [
    ['Receivables $15k, credit sales $182.5k. Receivable days:', ['15', '30', '60', '12'], 1, '15 ÷ 182.5 × 365.'],
    ['Cost of sales $120k, average inventory $20k. Inventory turnover:', ['3 times', '6 times', '12 times', '24 times'], 1, '120 ÷ 20.'],
    ['A current ratio of 0.8 suggests', ['strong liquidity', 'possible difficulty paying short-term debts', 'high profit', 'no inventory'], 1, 'Current liabilities exceed current assets.']
  ]);

  N([cC('Costs and Cost Behaviour'), e('Introduction to Costing')], [
    'Cost classification: direct (materials, labour, expenses traceable to a product) and indirect (overheads).',
    'Behaviour: fixed, variable, semi-variable and stepped fixed costs.',
    'Prime cost = direct materials + direct labour + direct expenses.',
    'Inventory valuation: FIFO and AVCO; effect on profit when prices change.',
    'Labour remuneration: time rate, piece rate, bonus schemes.',
    'Management accounting uses cost information for planning, control and decision making.'
  ], [
    ['Define prime cost.', 'Total of direct materials, direct labour and direct expenses.'],
    ['Give an example of a semi-variable cost.', 'Telephone bill with a fixed rental and call charges.'],
    ['How does FIFO value closing inventory when prices are rising?', 'At the latest (higher) prices, giving higher profit.'],
    ['What is a stepped fixed cost?', 'A cost fixed over a range of output that jumps at certain levels.']
  ], [
    ['Factory rent is', ['direct and variable', 'indirect and fixed', 'direct and fixed', 'indirect and variable'], 1, 'Overhead, constant.'],
    ['Direct materials $8, direct labour $5, direct expenses $2. Prime cost:', ['$13', '$15', '$10', '$7'], 1, 'Sum of direct costs.'],
    ['Piece rate pays workers per', ['hour', 'unit produced', 'month', 'year'], 1, 'Output-based pay.']
  ]);

  N([cC('Traditional Costing Methods'), o('Marginal Costing')], [
    'Absorption costing: all production costs, including fixed overheads, are charged to products using overhead absorption rates.',
    'Overhead allocation, apportionment (on fair bases such as floor area) and reapportionment of service department costs.',
    'Overhead absorption rate = budgeted overheads ÷ budgeted activity (labour or machine hours); under- or over-absorption at the year end.',
    'Marginal costing: only variable costs are charged to products; fixed costs are period costs. Contribution = sales − variable costs.',
    'Profit differs between methods when inventory levels change, because fixed overheads in inventory are deferred under absorption costing.',
    'Marginal costing decisions: break-even, special orders, make or buy, limiting factors (rank by contribution per scarce unit).'
  ], [
    ['What is over-absorption?', 'More overhead absorbed than was actually incurred.'],
    ['Why do absorption and marginal profits differ?', 'Absorption carries some fixed overhead in inventory into the next period.'],
    ['How do you rank products with a limiting factor?', 'By contribution per unit of the scarce resource.'],
    ['When should a special order be accepted?', 'If it gives positive contribution and spare capacity exists, considering other factors.']
  ], [
    ['Budgeted overheads $60 000, budgeted machine hours 12 000. OAR:', ['$5 per hour', '$2 per hour', '$0.20 per hour', '$720 per hour'], 0, '60 000 ÷ 12 000.'],
    ['Price $50, variable cost $30. Contribution per unit:', ['$80', '$20', '$30', '$50'], 1, 'Price − variable cost.'],
    ['If inventory rises, absorption profit compared with marginal profit is', ['lower', 'higher', 'equal', 'zero'], 1, 'Fixed costs carried forward.']
  ]);

  N(c2F('Financial Statements for Partnerships, Clubs, Manufacturing and Limited Companies'), [
    'Manufacturing accounts: prime cost plus factory overheads, adjusted for work in progress, gives production cost; transfer at cost or with a factory profit.',
    'Partnership changes: admission or retirement of a partner, goodwill, revaluation account, dissolution and realisation accounts.',
    'Clubs: income and expenditure accounts, subscriptions, bar trading accounts, life memberships.',
    'Limited company statements: income statement with tax, statement of changes in equity, statement of financial position, share issues and dividends.',
    'Statement of cash flows: operating, investing and financing activities (indirect method).',
    'Apply relevant IAS rules such as IAS 1, 2, 7, 16 and 37.'
  ], [
    ['What is a realisation account?', 'An account used on dissolution to record the sale of assets and settlement of liabilities.'],
    ['How is goodwill treated when a partner joins?', 'Created by crediting old partners in their old ratio and often written off in the new ratio.'],
    ['Three sections of a statement of cash flows?', 'Operating, investing and financing activities.'],
    ['What is factory profit?', 'A mark-up added to production cost when goods are transferred to the trading account.']
  ], [
    ['Prime cost $80k, factory overheads $40k, opening WIP $5k, closing WIP $9k. Production cost:', ['$116k', '$124k', '$120k', '$134k'], 0, '120 + 5 − 9.'],
    ['Dividends paid appear in the cash flow under', ['operating', 'investing', 'financing', 'none'], 2, 'Paid to providers of finance.'],
    ['On revaluation, an increase in asset value is credited to', ['partners in profit-sharing ratio', 'the bank', 'suspense', 'drawings'], 0, 'Gain shared in old ratio.']
  ]);

  N(o2('Partnership Accounts'), [
    'Partnership agreements cover capital, profit sharing, interest on capital, interest on drawings and partners’ salaries. Without one, default rules apply (often equal shares, no interest or salaries).',
    'Appropriation account distributes profit: add interest on drawings, deduct salaries and interest on capital, share the residual.',
    'Capital accounts (fixed) and current accounts (for appropriations and drawings).',
    'Changes in partnership: goodwill, revaluation of assets, admission and retirement of partners.',
    'Dissolution: realisation account, settlement of partners’ balances.',
    'Partners’ loans earn interest charged as an expense, not an appropriation.'
  ], [
    ['Fixed capital versus current accounts?', 'Capital accounts hold long-term investment; current accounts record shares of profit, salaries and drawings.'],
    ['Is interest on a partner’s loan an appropriation?', 'No, it is an expense in the income statement.'],
    ['What is interest on drawings?', 'A charge to partners for drawings, added back in the appropriation account.'],
    ['When is goodwill adjusted?', 'When the partnership changes, e.g. admission or retirement.']
  ], [
    ['Profit $60k, salary to A $10k, interest on capital $5k total, shared equally between A and B. B’s share of residual:', ['$22.5k', '$25k', '$30k', '$45k'], 0, '(60 − 10 − 5) ÷ 2.'],
    ['Partner salaries are', ['expenses', 'appropriations of profit', 'liabilities', 'drawings'], 1, 'Shared out of profit.'],
    ['Interest on drawings is', ['added in the appropriation account', 'deducted', 'ignored', 'an expense'], 0, 'Increases profit to share.']
  ]);

  N([o2('Limited Company Accounts'), e2('Limited Companies')], [
    'Share capital: ordinary shares (voting, variable dividends) and preference shares (fixed dividends, priority).',
    'Issues of shares at a premium create share premium; bonus issues capitalise reserves; rights issues offer existing shareholders new shares at a discount.',
    'Reserves: revenue (retained earnings) and capital (share premium, revaluation reserve).',
    'Debentures and loans are non-current liabilities with interest as an expense.',
    'Published statements: income statement, statement of changes in equity, statement of financial position, notes; IAS requirements.',
    'Dividends paid are shown in the statement of changes in equity; proposed dividends are disclosed as a note.'
  ], [
    ['Bonus issue versus rights issue?', 'A bonus issue gives free shares from reserves; a rights issue sells new shares to existing holders.'],
    ['Where is share premium shown?', 'As a capital reserve in equity.'],
    ['Why are proposed dividends not a liability at the year end?', 'They are not an obligation until approved by shareholders.'],
    ['Are debenture interest payments dividends?', 'No, they are finance costs (expenses).']
  ], [
    ['100 000 $1 shares issued at $1.40. Share premium:', ['$40 000', '$140 000', '$100 000', '$14 000'], 0, '100 000 × $0.40.'],
    ['A bonus issue changes total equity by', ['increasing it', 'decreasing it', 'nothing', 'the cash raised'], 2, 'Reserves become share capital.'],
    ['Retained earnings are a', ['capital reserve', 'revenue reserve', 'liability', 'current asset'], 1, 'Available for dividends.']
  ]);

  N(c2F('Regulatory and Ethical Considerations'), [
    'International Accounting Standards (IAS and IFRS) improve comparability and reliability.',
    'Key standards: IAS 1 (presentation), IAS 2 (inventories), IAS 7 (cash flows), IAS 10 (events after the reporting period), IAS 16 (property, plant and equipment), IAS 36 (impairment), IAS 37 (provisions), IAS 38 (intangibles).',
    'Auditors give an independent opinion on whether accounts show a true and fair view.',
    'Directors are responsible for preparing accounts; stewardship.',
    'Ethical principles for accountants: integrity, objectivity, professional competence, confidentiality and professional behaviour.',
    'Qualitative characteristics: relevance and faithful representation, enhanced by comparability, verifiability, timeliness and understandability.'
  ], [
    ['What is an auditor’s role?', 'To give an independent opinion on whether the financial statements show a true and fair view.'],
    ['Name three ethical principles.', 'Integrity, objectivity and confidentiality.'],
    ['What does IAS 2 cover?', 'Inventories: valued at lower of cost and net realisable value.'],
    ['What is an adjusting event after the reporting period?', 'An event that gives evidence of conditions at the reporting date, e.g. a customer’s insolvency.']
  ], [
    ['Who prepares a company’s financial statements?', ['auditors', 'directors', 'shareholders', 'tax authority'], 1, 'Directors are responsible.'],
    ['IAS 16 deals with', ['inventories', 'property, plant and equipment', 'cash flows', 'provisions'], 1, 'Non-current tangible assets.'],
    ['Not sharing client information without permission reflects', ['objectivity', 'confidentiality', 'competence', 'integrity'], 1, 'Confidentiality.']
  ]);

  N(c2F('Business Acquisition and Merger'), [
    'A business can be acquired for cash, shares or debentures; the purchase consideration is compared with the fair value of net assets.',
    'Goodwill = purchase consideration − fair value of net assets acquired; negative goodwill (bargain purchase) is a gain.',
    'Record the acquisition by bringing in assets and liabilities at fair value and recognising goodwill.',
    'Mergers of sole traders or partnerships into a company involve realisation of the old business.',
    'Assess whether the acquisition improves profitability and cash flow for the purchaser.',
    'Impairment reviews ensure goodwill is not overstated.'
  ], [
    ['How is goodwill calculated on acquisition?', 'Purchase consideration minus the fair value of identifiable net assets.'],
    ['What is negative goodwill?', 'Paying less than the fair value of net assets, a bargain purchase gain.'],
    ['At what value are acquired assets recorded?', 'Fair value.'],
    ['Why test goodwill for impairment?', 'To ensure it is not carried above its recoverable amount.']
  ], [
    ['Consideration $500k, fair value of net assets $420k. Goodwill:', ['$80k', '$420k', '$920k', '$500k'], 0, '500 − 420.'],
    ['Payment by issuing shares increases the purchaser’s', ['cash', 'share capital and possibly share premium', 'liabilities', 'drawings'], 1, 'Equity issued.'],
    ['Goodwill is a', ['current asset', 'non-current intangible asset', 'liability', 'reserve'], 1, 'Intangible.']
  ]);

  N(c2F('Computerised Accounting Systems'), [
    'Computerised systems automate double entry, produce reports quickly and reduce arithmetical errors.',
    'Benefits: speed, accuracy, real-time information, integration with inventory and payroll.',
    'Drawbacks: cost, training, system failure, data security risks, errors in input still flow through.',
    'Controls: passwords and access levels, backups, audit trails, validation checks.',
    'Introducing a new system: parallel running, direct changeover, phased or pilot implementation.',
    'Data protection responsibilities when storing customer and employee information.'
  ], [
    ['What is an audit trail?', 'A record of who entered or changed each transaction and when.'],
    ['Advantage of parallel running?', 'The old system is available as a backup while the new one is checked.'],
    ['Give two risks of computerised accounting.', 'System failure and cyber security breaches.'],
    ['Does computerisation remove all errors?', 'No, input errors (garbage in, garbage out) still occur.']
  ], [
    ['Switching from old to new system overnight is', ['parallel running', 'direct changeover', 'phased', 'pilot'], 1, 'Immediate switch.'],
    ['Which control limits who can view payroll?', ['Backups', 'Access levels', 'Audit trail', 'Parallel running'], 1, 'Restricts permissions.'],
    ['A key benefit of computerised systems is', ['no training needed', 'faster report production', 'no data entry', 'no cost'], 1, 'Instant reports.']
  ]);

  N([c2F('Analysis and Communication'), o2('Analysis and Evaluation of Financial Statements'), e2('Investment Ratios')], [
    'Ratio groups: profitability, liquidity, efficiency, gearing and investment.',
    'Investment ratios: earnings per share (EPS) = profit after tax and preference dividends ÷ number of ordinary shares; price/earnings (P/E) = market price ÷ EPS.',
    'Dividend per share, dividend yield = dividend per share ÷ market price × 100, dividend cover = profit available ÷ dividends.',
    'Gearing = non-current liabilities (and preference shares) ÷ capital employed × 100; interest cover = profit from operations ÷ interest.',
    'Interpretation: compare over time and with competitors; consider stakeholder viewpoints.',
    'Limitations: historic data, accounting policies, inflation, and qualitative factors.'
  ], [
    ['Formula for P/E ratio?', 'Market price per share ÷ earnings per share.'],
    ['What does high gearing mean for shareholders?', 'Higher risk; profits are more sensitive to interest costs.'],
    ['Formula for interest cover?', 'Profit from operations ÷ interest payable.'],
    ['What does dividend cover show?', 'How many times profits could pay the dividend.']
  ], [
    ['Profit for ordinary shareholders $200k, 1 m shares. EPS:', ['$0.02', '$0.20', '$2', '$5'], 1, '200 000 ÷ 1 000 000.'],
    ['Price $4, EPS $0.20. P/E ratio:', ['0.8', '5', '20', '80'], 2, '4 ÷ 0.2.'],
    ['Dividend $0.10, price $2.50. Dividend yield:', ['2.5%', '4%', '25%', '40%'], 1, '0.10 ÷ 2.50.']
  ]);

  N(o('Role of the Accountant'), [
    'Financial accountants record transactions and prepare statements for external users; management accountants provide information for planning, control and decisions.',
    'Users of accounts: owners, managers, lenders, suppliers, employees, customers, government and tax authorities.',
    'Qualities of useful information: relevance, reliability (faithful representation), comparability, understandability and timeliness.',
    'Professional ethics: integrity, objectivity, competence, confidentiality and professional behaviour.',
    'Accountants support stewardship and help prevent fraud through internal controls.',
    'Technology is changing the role: automation of bookkeeping and more focus on analysis and advice.'
  ], [
    ['Financial versus management accounting?', 'Financial reports historic results externally; management accounting gives forward-looking information internally.'],
    ['Why do lenders use accounts?', 'To judge whether the business can repay loans and interest.'],
    ['What is objectivity?', 'Not letting bias or conflicts of interest affect professional judgement.'],
    ['Name two qualities of useful information.', 'Relevance and comparability.']
  ], [
    ['Budgets for next year are prepared mainly by', ['financial accountants', 'management accountants', 'auditors', 'tax authorities'], 1, 'Internal planning.'],
    ['Which user is most interested in liquidity?', ['A supplier giving credit', 'A historian', 'A competitor’s customer', 'None'], 0, 'Wants to be paid.'],
    ['Telling a friend about a client’s finances breaches', ['competence', 'confidentiality', 'objectivity', 'consistency'], 1, 'Confidentiality.']
  ]);

  N(o('Accounting Concepts'), [
    'Going concern: the business is expected to continue in the foreseeable future, so assets are valued at cost less depreciation rather than break-up values.',
    'Accruals (matching): record income and expenses in the period they relate to.',
    'Prudence: avoid overstating assets and income or understating liabilities and expenses.',
    'Consistency: apply the same methods from year to year so results are comparable.',
    'Business entity, money measurement, historic cost, duality, realisation and materiality.',
    'Concepts guide treatment of items such as inventory valuation, depreciation and provisions.'
  ], [
    ['Which concept explains why inventory is valued at the lower of cost and NRV?', 'Prudence.'],
    ['What is materiality?', 'Only items significant enough to affect decisions need separate or precise treatment.'],
    ['When is revenue realised?', 'When goods or services are transferred to the customer.'],
    ['What does going concern allow?', 'Assets to be valued at cost less depreciation rather than forced sale value.']
  ], [
    ['Recording electricity used in March but billed in April as a March expense follows', ['prudence', 'accruals', 'entity', 'money measurement'], 1, 'Matching to the period.'],
    ['Changing inventory methods every year breaks', ['consistency', 'duality', 'realisation', 'going concern'], 0, 'Comparability is lost.'],
    ['The owner’s private car is not shown in business accounts because of', ['business entity', 'prudence', 'materiality', 'accruals'], 0, 'Separate entity.']
  ]);

  N(o2('Incomplete Records'), [
    'Many small businesses do not keep full double-entry records.',
    'Statement of affairs: capital = assets − liabilities at a date; profit = closing capital − opening capital + drawings − capital introduced.',
    'Use control accounts to find credit sales and purchases from cash received and paid.',
    'Mark-up and margin help find missing figures: margin = gross profit ÷ revenue; mark-up = gross profit ÷ cost of sales.',
    'Reconstruct the cash book to find missing items such as drawings or stolen cash.',
    'Prepare full financial statements once missing figures are found.'
  ], [
    ['Profit from statements of affairs?', 'Closing capital − opening capital + drawings − capital introduced.'],
    ['How do you find credit sales?', 'Reconstruct the sales ledger control account (receipts + closing receivables − opening receivables, plus adjustments).'],
    ['Convert a 25% mark-up to margin.', '20%'],
    ['What can a reconstructed cash book reveal?', 'Missing drawings or cash losses.']
  ], [
    ['Opening capital $40k, closing $52k, drawings $8k, no new capital. Profit:', ['$4k', '$12k', '$20k', '$60k'], 2, '52 − 40 + 8.'],
    ['Cost of sales $60k with 50% mark-up. Revenue:', ['$30k', '$90k', '$120k', '$110k'], 1, '60 × 1.5.'],
    ['Cash from customers $70k, opening receivables $8k, closing $10k. Credit sales:', ['$68k', '$72k', '$78k', '$88k'], 1, '70 + 10 − 8.']
  ]);

  N([c2C('Activity Based Costing'), o2('Absorption and Activity Based Costing')], [
    'Absorption costing charges overheads using a single basis such as labour or machine hours; this can distort costs when products use resources differently.',
    'Activity based costing (ABC) groups overheads into cost pools by activity (setups, inspections, orders).',
    'Each pool has a cost driver; cost driver rate = pool cost ÷ total driver volume.',
    'Products absorb overheads according to their use of each driver.',
    'ABC gives more accurate product costs, aiding pricing and product mix decisions, but is costly and complex to run.',
    'Compare absorption and ABC costs to see which products are under- or over-costed.'
  ], [
    ['What is a cost driver?', 'The factor that causes the cost of an activity, e.g. number of setups.'],
    ['Formula for a cost driver rate?', 'Cost pool ÷ total quantity of the cost driver.'],
    ['Main benefit of ABC?', 'More accurate allocation of overheads to products.'],
    ['Main drawback of ABC?', 'Costly and time-consuming to set up and maintain.']
  ], [
    ['Setup cost pool $40 000, 200 setups. Rate per setup:', ['$200', '$20', '$2000', '$400'], 0, '40 000 ÷ 200.'],
    ['Product X needs 30 setups at $200 each. Setup overhead:', ['$600', '$6000', '$3000', '$200'], 1, '30 × 200.'],
    ['ABC is most useful when products', ['use overheads in very different ways', 'are identical', 'have no overheads', 'are made in one batch'], 0, 'Single bases distort costs.']
  ]);

  N([c2C('Standard Costing'), o2('Standard Costing and Variance Analysis'), e2('Standard Costing')], [
    'Standard costs are planned costs per unit for materials, labour and overheads, set as ideal, attainable or basic standards.',
    'Materials price variance = (standard price − actual price) × actual quantity; materials usage variance = (standard quantity for actual output − actual quantity) × standard price.',
    'Labour rate variance = (standard rate − actual rate) × actual hours; labour efficiency variance = (standard hours for actual output − actual hours) × standard rate.',
    'Sales price and sales volume variances; overhead expenditure and volume variances.',
    'Favourable variances increase profit; adverse ones reduce it. Reconcile budgeted and actual profit using variances.',
    'Investigate causes: a favourable price variance (cheaper materials) may cause an adverse usage variance (more waste).'
  ], [
    ['What is an attainable standard?', 'A demanding but achievable standard allowing for normal losses.'],
    ['Formula for labour efficiency variance?', '(Standard hours for actual output − actual hours) × standard rate.'],
    ['Why can variances be interrelated?', 'Cheaper materials may lead to more waste and slower work.'],
    ['What does an adverse variance mean?', 'Actual results are worse than standard, reducing profit.']
  ], [
    ['Standard price $5/kg, actual $5.50/kg for 1000 kg. Price variance:', ['$500 favourable', '$500 adverse', '$5500 adverse', '$50 adverse'], 1, '(5 − 5.5) × 1000.'],
    ['Standard hours 400, actual 380, rate $10. Efficiency variance:', ['$200 favourable', '$200 adverse', '$3800 favourable', '$20 adverse'], 0, '20 hours saved × $10.'],
    ['An ideal standard', ['allows for normal losses', 'assumes perfect conditions', 'is the same as actual', 'is never set'], 1, 'Rarely achieved.']
  ]);

  N([c2C('Budgeting and Budgetary Control'), o('Budgeting'), e2('Budgeting')], [
    'Budgets are financial plans for a future period used for planning, coordination, control and motivation.',
    'Functional budgets: sales, production, materials purchases, labour, cash; then master budget (budgeted income statement and statement of financial position).',
    'Production budget = sales + closing inventory − opening inventory.',
    'Cash budget records timing of receipts and payments, including credit periods; identifies shortfalls.',
    'Flexible budgets adjust for actual activity levels for fairer comparison; variance analysis compares budget with actual.',
    'Behavioural aspects: participation, motivation, budget slack; limitations of budgets; zero-based and incremental budgeting.'
  ], [
    ['Formula for the production budget?', 'Budgeted sales + closing inventory − opening inventory.'],
    ['Why use a flexible budget?', 'It compares actual costs with what should have been spent at the actual activity level.'],
    ['What is budget slack?', 'Deliberately overestimating costs or underestimating revenue to make targets easier.'],
    ['Zero-based versus incremental budgeting?', 'Zero-based starts from nothing and justifies all spending; incremental adjusts last year’s budget.']
  ], [
    ['Sales 5000 units, opening inventory 800, closing 1000. Production:', ['4800', '5200', '5800', '6000'], 1, '5000 + 1000 − 800.'],
    ['Credit sales of $20k in March with one month credit are received in', ['February', 'March', 'April', 'May'], 2, 'One month later.'],
    ['Involving managers in setting budgets mainly improves', ['motivation', 'slack', 'cash', 'depreciation'], 0, 'Participation increases commitment.']
  ]);

  N([c2C('Investment Appraisal'), o2('Capital Investment Appraisal'), e2('Project Appraisal')], [
    'Capital investment decisions involve large sums and long-term effects; use relevant cash flows (future, incremental, cash).',
    'Payback period: time to recover the initial outlay. Simple but ignores later cash flows and time value.',
    'Accounting rate of return (ARR) = average annual profit ÷ initial (or average) investment × 100.',
    'Net present value (NPV): discount future cash flows using the cost of capital; accept if NPV > 0.',
    'Internal rate of return (IRR): the discount rate giving NPV = 0; found by interpolation.',
    'Non-financial factors: strategy, risk, environmental and ethical impact, effects on staff and reputation; sensitivity analysis tests assumptions.'
  ], [
    ['Why discount future cash flows?', 'Money received later is worth less than money now (time value of money).'],
    ['Accept or reject a project with negative NPV?', 'Reject on financial grounds.'],
    ['What is IRR?', 'The discount rate at which NPV equals zero.'],
    ['Weakness of ARR?', 'Uses profit rather than cash and ignores timing.']
  ], [
    ['Outlay $100k, cash inflows $30k a year. Payback:', ['3 years', '3.33 years', '4 years', '2.5 years'], 1, '100 ÷ 30.'],
    ['Inflow $110k in one year at 10% cost of capital has present value', ['$99k', '$100k', '$110k', '$121k'], 1, '110 ÷ 1.1.'],
    ['NPV at 8% is +$5k and at 12% is −$5k. IRR is about', ['8%', '10%', '12%', '14%'], 1, 'Midway by interpolation.']
  ]);

  N(e2('Statement of Cash Flows'), [
    'IAS 7 statement of cash flows explains the change in cash and cash equivalents.',
    'Operating activities (indirect method): profit from operations + depreciation ± loss/profit on disposal ± changes in inventory, receivables and payables, less interest and tax paid.',
    'Investing activities: purchase and sale of non-current assets, interest and dividends received.',
    'Financing activities: share issues, loans raised or repaid, dividends paid.',
    'An increase in inventory or receivables reduces cash; an increase in payables increases cash.',
    'Cash flow statements show liquidity and help users judge the quality of profits.'
  ], [
    ['Why add back depreciation?', 'It is a non-cash expense.'],
    ['Effect on cash of an increase in receivables?', 'Reduces cash from operations.'],
    ['Where is the purchase of machinery shown?', 'Investing activities.'],
    ['Where are loan repayments shown?', 'Financing activities.']
  ], [
    ['Profit from operations $50k, depreciation $10k, inventory up $5k. Operating cash (before interest and tax):', ['$45k', '$55k', '$65k', '$35k'], 1, '50 + 10 − 5.'],
    ['Proceeds from a share issue appear in', ['operating', 'investing', 'financing', 'none'], 2, 'New finance.'],
    ['A profit on disposal of assets is', ['added back', 'deducted in operating activities', 'ignored', 'shown in financing'], 1, 'Proceeds appear under investing.']
  ]);

  N(e2('Break-Even Analysis'), [
    'Break-even point (units) = fixed costs ÷ contribution per unit; in revenue = fixed costs ÷ contribution to sales ratio.',
    'Margin of safety = actual or budgeted output − break-even output.',
    'Target profit output = (fixed costs + target profit) ÷ contribution per unit.',
    'Break-even charts show total revenue, total cost and fixed cost lines; profit–volume charts show profit at each output.',
    'Assumptions: constant selling price and variable cost per unit, fixed costs constant, all output sold.',
    'Useful for planning and what-if analysis, but limited by its assumptions.'
  ], [
    ['Formula for target profit output?', '(Fixed costs + target profit) ÷ contribution per unit.'],
    ['What is the C/S ratio?', 'Contribution ÷ sales.'],
    ['Give one limitation of break-even analysis.', 'Assumes selling price and variable cost per unit stay constant.'],
    ['What does a profit–volume chart show?', 'Profit or loss at each level of output.']
  ], [
    ['FC $30k, contribution $6 per unit. Break-even:', ['3000', '5000', '6000', '180 000'], 1, '30 000 ÷ 6.'],
    ['Same data, target profit $12k. Output needed:', ['5000', '6000', '7000', '8000'], 2, '42 000 ÷ 6.'],
    ['C/S ratio 0.4, FC $20k. Break-even revenue:', ['$8k', '$20k', '$50k', '$80k'], 2, '20 000 ÷ 0.4.']
  ]);
})(window.StudyApp.notes.N);
