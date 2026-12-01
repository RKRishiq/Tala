/**
 * One-time generator: writes questions.js with original VITREE-style MCQs.
 * Run: node build-questions.js
 */
const fs = require("fs");
const path = require("path");

function q(id, section, unit, stem, options, correct, reason) {
  return { id, section, unit, stem, options, correct, reason };
}

const bank = [];

// ========== ECONOMICS (16) ==========
const economics = [
  ["eco-01", "If the price of a normal good rises and income is unchanged, the substitution effect usually causes quantity demanded to:", ["Rise", "Fall", "Remain unchanged", "Become infinite"], 1, "A higher relative price makes consumers switch away from the good, so the substitution effect reduces quantity demanded."],
  ["eco-02", "Under perfect competition in the long run, firms typically earn:", ["Supernormal profit", "Normal profit only", "Only losses", "Monopoly rent"], 1, "Free entry drives economic profit to zero, leaving normal (zero economic) profit."],
  ["eco-03", "Which measure of national income includes depreciation?", ["NNP at factor cost", "GDP at market prices", "NNP at market prices", "Personal disposable income"], 1, "GDP is a gross measure and includes depreciation (capital consumption)."],
  ["eco-04", "An open-market purchase of government securities by the RBI is a tool of:", ["Fiscal policy", "Monetary policy", "Trade policy", "Industrial policy"], 1, "Open-market operations inject liquidity and are a classic monetary-policy instrument of the central bank."],
  ["eco-05", "The 1991 economic reforms in India are most closely associated with:", ["License Raj expansion", "Liberalisation, privatisation and globalisation", "Import substitution only", "Nationalisation of banks in 1969"], 1, "LPG reforms reduced controls, opened trade/FDI and began disinvestment."],
  ["eco-06", "Demand-pull inflation is primarily caused by:", ["Excess aggregate demand relative to supply", "Sudden rise in input costs only", "Fall in money supply", "Increase in unemployment"], 0, "Too much spending chasing limited output pushes the general price level up."],
  ["eco-07", "SEBI primarily regulates:", ["Banking liquidity ratios", "Securities markets in India", "Foreign exchange reserves", "Direct tax collection"], 1, "The Securities and Exchange Board of India oversees capital-market intermediaries and listed securities."],
  ["eco-08", "FDI differs from FPI mainly because FDI typically involves:", ["Short-term portfolio flips only", "Lasting interest and control in an enterprise", "Only government-to-government loans", "Purchase of treasury bills only"], 1, "FDI implies lasting interest/control; FPI is more liquid portfolio investment."],
  ["eco-09", "In the contraction phase of a business cycle, which is most likely?", ["Rising employment and output", "Falling output and rising unemployment", "Only rising inflation with full employment", "Zero interest rates by definition"], 1, "Contraction means declining activity, lower output and higher unemployment."],
  ["eco-10", "Price discrimination is most feasible when a firm has:", ["Perfect competition and identical customers", "Some market power and separable markets", "No control over price", "Only government-fixed prices"], 1, "The firm must influence price and prevent resale across segments."],
  ["eco-11", "A leftward shift of the supply curve, demand unchanged, tends to:", ["Lower equilibrium price and raise quantity", "Raise equilibrium price and lower quantity", "Leave price unchanged", "Raise both price and quantity always"], 1, "Less supply at each price raises the clearing price and reduces quantity traded."],
  ["eco-12", "Which cost continues even if output is zero in the short run?", ["Variable cost", "Marginal cost", "Fixed cost", "Average variable cost only"], 2, "Fixed costs do not vary with output in the short run and are incurred even at zero output."],
  ["eco-13", "CRR and SLR are instruments mainly used by:", ["SEBI", "RBI", "IRDAI", "NITI Aayog"], 1, "Cash Reserve Ratio and Statutory Liquidity Ratio are RBI monetary/banking regulation tools."],
  ["eco-14", "Deflation means a sustained:", ["Rise in general price level", "Fall in general price level", "Rise only in asset prices", "Fall in unemployment only"], 1, "Deflation is a continuing decline in the general price level."],
  ["eco-15", "In oligopoly, mutual interdependence means firms:", ["Ignore rivals completely", "Consider rivals’ likely reactions when setting price/output", "Always collude legally", "Face infinitely elastic demand"], 1, "Few sellers watch each other’s strategies, so decisions are interdependent."],
  ["eco-16", "GDP at market prices minus net indirect taxes gives approximately:", ["GDP at factor cost", "NNP at market prices", "Personal income", "Disposable income"], 0, "Removing net indirect taxes converts market-price GDP toward factor-cost GDP."],
];
economics.forEach((r) => bank.push(q(r[0], "management", "economics", r[1], r[2], r[3], r[4])));

// ========== OB & HR (16) ==========
const obhr = [
  ["ohr-01", "According to Maslow, which need typically appears after physiological and safety needs are reasonably met?", ["Self-actualisation first", "Belongingness / social needs", "Only esteem needs", "Hygiene factors"], 1, "Maslow’s hierarchy places love/belonging after physiological and safety needs."],
  ["ohr-02", "Herzberg’s two-factor theory treats salary mainly as a:", ["Motivator that always raises satisfaction", "Hygiene factor that prevents dissatisfaction", "Self-actualisation driver", "Equity ratio"], 1, "Pay is typically a hygiene factor; its absence causes dissatisfaction but extra pay may not strongly motivate."],
  ["ohr-03", "Groupthink is most likely when a cohesive team:", ["Welcomes dissent and devil’s advocacy", "Suppresses critical evaluation to preserve harmony", "Uses nominal group technique always", "Has no leader"], 1, "Groupthink is premature consensus that shuts down critical challenge."],
  ["ohr-04", "Transformational leadership emphasises:", ["Only contingent rewards", "Inspiring followers toward higher goals and change", "Laissez-faire absence of guidance", "Punishment as the sole tool"], 1, "Transformational leaders inspire, intellectually stimulate and individually consider followers."],
  ["ohr-05", "Job enrichment primarily increases:", ["Horizontal task variety only", "Vertical depth of responsibility and autonomy", "Number of supervisors", "Piece-rate intensity only"], 1, "Enrichment adds planning/control responsibility, not just more similar tasks (enlargement)."],
  ["ohr-06", "In HR planning, a skills inventory mainly helps to:", ["Forecast product demand", "Identify internal talent available for future roles", "Set advertising budgets", "Design plant layout"], 1, "Skills inventories map current employee capabilities for staffing and succession."],
  ["ohr-07", "Which selection tool best assesses actual job performance samples?", ["Graphology alone", "Work-sample / performance test", "Only unstructured chat", "Astrology"], 1, "Work samples directly observe behaviour relevant to the job."],
  ["ohr-08", "360-degree appraisal typically gathers feedback from:", ["Only the immediate boss", "Multiple sources such as peers, subordinates and customers", "Only self-rating", "Only written exams"], 1, "Multi-rater feedback widens perspective beyond a single supervisor."],
  ["ohr-09", "Organisational culture is best described as:", ["Only the legal structure of the firm", "Shared values, beliefs and norms that guide behaviour", "The organisation chart alone", "Short-term sales targets"], 1, "Culture is the shared meaning system that shapes how people act."],
  ["ohr-10", "Kurt Lewin’s change model sequence is:", ["Refreeze–Change–Unfreeze", "Unfreeze–Change–Refreeze", "Plan–Do–Check only", "Forming–Storming only"], 1, "Lewin: unfreeze the status quo, move to the new state, then refreeze."],
  ["ohr-11", "Emotional labour at work refers to:", ["Physical lifting only", "Managing displayed emotions as part of the job role", "Only cognitive aptitude tests", "Union bargaining"], 1, "Service roles often require displaying prescribed emotions (emotional labour)."],
  ["ohr-12", "Succession planning focuses on:", ["Only campus hiring", "Identifying and developing future leaders for key positions", "Daily attendance", "Vendor selection"], 1, "Succession planning prepares internal candidates for critical roles."],
  ["ohr-13", "Equity theory suggests employees compare:", ["Their outcomes/inputs ratio with that of a referent other", "Only absolute pay levels ignoring effort", "Only market share", "Customer NPS alone"], 0, "Perceived fairness of outcome-to-input ratios versus referents drives motivation."],
  ["ohr-14", "A matrix structure commonly creates dual reporting to:", ["Only one functional boss", "A functional manager and a project/product manager", "Shareholders only", "Auditors only"], 1, "Matrix designs combine functional and project authority lines."],
  ["ohr-15", "On-the-job training that pairs a novice with an experienced worker is:", ["Sensitivity training", "Coaching / mentoring or apprenticeship style learning", "Case method only", "Vestibule training exclusively"], 1, "Learning beside an experienced performer is classic OJT coaching/apprenticeship."],
  ["ohr-16", "Conflict that improves decision quality through debate of ideas is called:", ["Dysfunctional personal conflict only", "Functional / constructive conflict", "Avoidance always", "Groupthink"], 1, "Task-focused constructive conflict can raise decision quality."],
];
obhr.forEach((r) => bank.push(q(r[0], "management", "obhr", r[1], r[2], r[3], r[4])));

// ========== INFORMATION TECHNOLOGY (16) ==========
const it = [
  ["it-01", "ERP systems primarily aim to:", ["Replace all human managers", "Integrate core business processes on a shared database", "Only host company blogs", "Print invoices offline only"], 1, "ERP integrates finance, ops, HR etc. around one enterprise data model."],
  ["it-02", "CRM software is mainly used to manage:", ["Factory machine maintenance only", "Customer interactions, sales pipelines and service history", "Only payroll", "Warehouse robots exclusively"], 1, "CRM focuses on acquiring, serving and retaining customers."],
  ["it-03", "SCM systems emphasise coordination of:", ["Only internal emails", "Flows of goods, information and funds across the supply chain", "Board meeting minutes", "Trademark filing"], 1, "Supply chain management spans suppliers to customers for material and info flows."],
  ["it-04", "In e-commerce, B2B typically means transactions between:", ["Consumer and consumer", "Business and business", "Government and tourist", "Student and university only"], 1, "B2B is firm-to-firm commerce."],
  ["it-05", "A Decision Support System (DSS) is designed to:", ["Replace transaction processing completely", "Help managers analyse semi-structured problems", "Only store payroll history", "Encrypt hard disks exclusively"], 1, "DSS supports analytical, often semi-structured managerial decisions."],
  ["it-06", "TPS (Transaction Processing Systems) mainly handle:", ["Strategic scenario planning", "Routine day-to-day operational transactions", "Only board-level OKRs", "R&D patent search"], 1, "TPS record high-volume routine operations such as orders and payments."],
  ["it-07", "Cloud computing’s SaaS model typically delivers:", ["Only raw virtual machines", "Applications over the internet on subscription", "Desktop hardware leasing only", "On-premise exclusive servers"], 1, "Software as a Service provides ready applications via the net."],
  ["it-08", "Data mining is best described as:", ["Physical excavation of cables", "Discovering patterns and insights from large datasets", "Deleting backups", "Manual filing only"], 1, "Data mining extracts useful patterns from large data stores."],
  ["it-09", "An Executive Information System (EIS) mainly serves:", ["Shop-floor operators only", "Senior managers with summarised, drill-down information", "Only customers", "External auditors exclusively"], 1, "EIS presents high-level KPIs with drill-down for executives."],
  ["it-10", "In IS security, confidentiality means:", ["Data is always available 24×7", "Information is disclosed only to authorised parties", "Data never changes", "Backups are unnecessary"], 1, "Confidentiality restricts access to authorised users."],
  ["it-11", "EDI primarily enables:", ["Handwritten letters between firms", "Structured electronic exchange of business documents between organisations", "Only social media ads", "Voice calls"], 1, "Electronic Data Interchange automates structured B2B document exchange."],
  ["it-12", "A data warehouse is typically:", ["Optimised for day-to-day OLTP inserts only", "Subject-oriented historical data for analysis (OLAP)", "A temporary browser cache", "An email inbox"], 1, "Warehouses store integrated historical data for decision analysis."],
  ["it-13", "Phishing attacks mainly try to:", ["Improve SEO ranking", "Trick users into revealing credentials or sensitive data", "Speed up servers", "Compress images"], 1, "Phishing uses deceptive messages to steal information."],
  ["it-14", "MIS differs from TPS mainly because MIS focuses more on:", ["Capturing every raw swipe", "Summarised information for managerial control and planning", "Only hardware repair", "Cable laying"], 1, "MIS converts transaction data into managerial reports."],
  ["it-15", "In e-commerce, a digital signature primarily helps to ensure:", ["Faster page load only", "Authenticity and integrity of electronic messages", "Lower electricity bills", "Larger screen size"], 1, "Digital signatures support non-repudiation, authenticity and integrity."],
  ["it-16", "Business Process Reengineering (BPR) typically involves:", ["Minor cosmetic UI tweaks only", "Fundamental redesign of processes for dramatic improvement", "Hiring more clerks for the same process", "Ignoring IT entirely"], 1, "BPR rethinks processes radically, often enabled by IT."],
];
it.forEach((r) => bank.push(q(r[0], "management", "it", r[1], r[2], r[3], r[4])));

// ========== ACCOUNTING & FINANCE (16) ==========
const fin = [
  ["fin-01", "The accounting equation is:", ["Assets = Liabilities − Equity", "Assets = Liabilities + Equity", "Assets + Liabilities = Equity", "Revenue = Assets + Liabilities"], 1, "Resources equal claims of creditors and owners."],
  ["fin-02", "Current ratio is:", ["Current assets ÷ Current liabilities", "Current liabilities ÷ Current assets", "Total assets ÷ Total debt", "Quick assets ÷ Total assets"], 0, "Current ratio measures short-term liquidity: CA/CL."],
  ["fin-03", "A funds-flow statement traditionally analyses changes in:", ["Only cash in hand", "Working capital (or long-term funds, depending on approach taught)", "Only share price", "Only depreciation method"], 1, "Classical funds flow tracks sources/uses affecting working capital/long-term funds."],
  ["fin-04", "Contribution equals:", ["Sales − Variable costs", "Sales − Fixed costs", "Profit + Tax", "Assets − Liabilities"], 0, "Contribution is sales minus variable costs and covers fixed costs/profit."],
  ["fin-05", "NPV accepts a project when:", ["NPV is negative", "NPV is greater than or equal to zero (at the required rate)", "Payback is maximised only", "IRR is undefined"], 1, "Positive (or zero) NPV at the hurdle rate adds (or preserves) value."],
  ["fin-06", "Operating leverage rises when a firm has:", ["Higher proportion of fixed operating costs", "Only variable costs", "No debt", "Zero sales"], 0, "High fixed operating costs amplify EBIT sensitivity to sales (DOL)."],
  ["fin-07", "WACC is best described as:", ["Only the bank overdraft rate", "Weighted average cost of all long-term capital sources", "Dividend yield alone", "Inventory carrying cost"], 1, "WACC blends costs of debt, equity (and preference) by capital structure weights."],
  ["fin-08", "Working capital policy concerns mainly:", ["Long-term project IRR only", "Investment in current assets and their financing", "Only brand valuation", "Patent life"], 1, "Working capital = management of CA/CL levels and financing mix."],
  ["fin-09", "Depreciation is:", ["A cash expense paid to vendors monthly", "Allocation of a fixed asset’s cost over its useful life", "Always equal to market value decline", "Added to cash flow without adjustment"], 1, "Depreciation allocates historical cost; it is non-cash but tax-relevant."],
  ["fin-10", "A cash budget primarily helps management to:", ["Value goodwill", "Plan short-term cash receipts and payments", "Set product colour", "Hire auditors only"], 1, "Cash budgets forecast liquidity timing."],
  ["fin-11", "Quick (acid-test) ratio excludes from current assets mainly:", ["Cash", "Inventory (and often prepaid expenses)", "Marketable securities", "Receivables"], 1, "Quick assets omit less liquid inventory (and typically prepaids)."],
  ["fin-12", "Financial leverage relates to the use of:", ["Only equity", "Fixed-charge financing (debt/preference) to magnify EPS", "Only inventory", "Advertising"], 1, "Debt introduces fixed interest that magnifies EPS volatility (DFL).],"],
  ["fin-13", "Payback period method ignores:", ["Initial investment", "Cash flows after recovery of investment (and usually time value)", "Project life completely always", "All cash inflows"], 1, "Simple payback ignores post-payback flows and typically TVM."],
  ["fin-14", "In marginal costing, closing stock is valued at:", ["Total absorption cost including fixed overhead", "Variable production cost", "Selling price", "Opportunity cost only"], 1, "Under marginal costing, inventory carries variable cost only."],
  ["fin-15", "Goal of financial management is often stated as:", ["Maximising sales only", "Maximising shareholder wealth / firm value", "Maximising inventory", "Minimising customers"], 1, "Value/wealth maximisation guides modern FM decisions."],
  ["fin-16", "A high debt-equity ratio indicates:", ["Lower financial risk always", "Greater reliance on borrowed funds relative to owners’ funds", "Zero interest cost", "Only cash-rich position"], 1, "Higher D/E means more leverage and typically higher financial risk."],
];
// Fix typo in fin-12 reason
fin[11][4] = "Debt introduces fixed interest that magnifies EPS volatility (DFL).";
fin.forEach((r) => bank.push(q(r[0], "management", "finance", r[1], r[2], r[3], r[4])));

// ========== OPERATIONS (16) ==========
const ops = [
  ["ops-01", "In linear programming, the feasible region is:", ["Any point outside constraints", "The set of points satisfying all constraints", "Only the origin", "Unbounded always"], 1, "Feasible region = all solutions that meet the constraints."],
  ["ops-02", "In a balanced transportation problem, total supply equals:", ["Zero", "Total demand", "Number of routes", "Dummy cost"], 1, "Balance means aggregate supply equals aggregate demand."],
  ["ops-03", "In PERT/CPM, activities on the critical path have:", ["Maximum total float", "Zero total float (typically)", "Negative duration always", "No predecessors ever"], 1, "Critical activities have no slack; delay extends project duration."],
  ["ops-04", "EOQ model primarily balances:", ["Ordering cost and holding cost", "Advertising and branding", "Debt and equity", "Tax and dividend"], 0, "Classic EOQ minimises sum of order and carrying costs."],
  ["ops-05", "MRP stands for:", ["Marketing Resource Pricing", "Material Requirements Planning", "Monthly Revenue Plan", "Machine Replacement Policy"], 1, "MRP plans dependent demand for components from the master schedule."],
  ["ops-06", "JIT inventory philosophy emphasises:", ["Large safety stocks always", "Producing/receiving items just when needed, minimising waste", "Maximum WIP buffers", "Ignoring quality"], 1, "Just-in-Time cuts inventory waste and exposes problems."],
  ["ops-07", "Lean management focuses heavily on:", ["Increasing muda (waste)", "Eliminating waste and improving flow", "Maximising batch sizes only", "Ignoring customer value"], 1, "Lean removes non-value-adding waste while improving flow."],
  ["ops-08", "In assignment problems, each resource is typically assigned to:", ["Many jobs freely", "Exactly one job (in the classic form)", "Zero jobs always", "Random jobs without cost"], 1, "Classic assignment is one-to-one at minimum cost/time."],
  ["ops-09", "Quality control charts are used mainly to:", ["Hire staff", "Monitor process stability and detect unusual variation", "Set share prices", "Write memos"], 1, "Control charts separate common from special-cause variation."],
  ["ops-10", "Production planning typically answers:", ["Only brand colour", "What, how much and when to produce", "Only tax rate", "Only loan tenure"], 1, "PPC decides product mix, quantities and timing."],
  ["ops-11", "ABC inventory analysis classifies items mainly by:", ["Colour of packaging", "Value/importance contribution (often annual usage value)", "Supplier country only", "Alphabet of SKU randomly"], 1, "A-items are high-value; C-items low-value high-count."],
  ["ops-12", "TQM emphasises:", ["Inspection by customers only after sale", "Organisation-wide continuous improvement and customer focus", "Ignoring process variation", "One-time quality drive"], 1, "Total Quality Management is firm-wide, continuous, customer-centred."],
  ["ops-13", "Slack (float) in network analysis is:", ["Always negative", "Time an activity can be delayed without delaying the project (for total float)", "Project crash cost", "Inventory days"], 1, "Total float is delay allowance without affecting project completion."],
  ["ops-14", "In LP, the objective function is usually to:", ["Ignore constraints", "Maximise or minimise a linear criterion", "Count employees only", "Draw organisation charts"], 1, "LP optimises a linear objective subject to linear constraints."],
  ["ops-15", "Safety stock is held mainly to:", ["Increase ordering cost intentionally", "Buffer against demand/lead-time uncertainty", "Reduce quality", "Avoid all suppliers"], 1, "Safety stock protects service levels under uncertainty."],
  ["ops-16", "Kaizen refers to:", ["Sudden one-time breakthrough only", "Continuous incremental improvement", "Only outsourcing", "Dividend policy"], 1, "Kaizen is ongoing small-step improvement involving people."],
];
ops.forEach((r) => bank.push(q(r[0], "management", "operations", r[1], r[2], r[3], r[4])));

// ========== RESEARCH METHODS (16) ==========
const research = [
  ["res-01", "Exploratory research is most suitable when:", ["Hypotheses are already firmly tested", "The problem is unclear and insights are needed", "Only census data must be repeated", "Causal proof is already established"], 1, "Exploration clarifies problems and generates ideas/hypotheses."],
  ["res-02", "A cross-sectional design collects data:", ["From the same sample repeatedly over years", "At one point in time from a sample", "Only via experiments", "Only from archives forever"], 1, "Cross-sectional = snapshot at a single time."],
  ["res-03", "Probability sampling means every unit has:", ["Zero chance of selection", "A known, non-zero chance of selection", "Selection only by convenience", "Selection by snowball only"], 1, "Probability samples have known selection probabilities."],
  ["res-04", "Likert scales are commonly used to measure:", ["Height in centimetres only", "Attitudes via agree–disagree statements", "Only binary yes/no without intensity", "Temperature"], 1, "Likert items capture intensity of agreement with statements."],
  ["res-05", "Primary data are:", ["Collected afresh for the current study", "Always published in census books", "Never survey-based", "Only social media likes"], 0, "Primary data are gathered first-hand for the research purpose."],
  ["res-06", "Secondary data are:", ["Always more accurate than primary", "Already collected for some other purpose and reused", "Collected only by observation today", "Impossible to find online"], 1, "Secondary data exist from prior collection (reports, databases)."],
  ["res-07", "Reliability of a scale refers to:", ["Whether it measures the intended construct", "Consistency of measurement", "Sample size only", "Interview length"], 1, "Reliability = consistency; validity = measuring the right construct."],
  ["res-08", "Validity of a measure means:", ["It gives the same score every time regardless of concept", "It accurately measures the construct it claims to measure", "It is always free", "It has many items only"], 1, "Validity is about correctness of inference from the measure."],
  ["res-09", "Multivariate analysis involves:", ["Only one variable’s mean", "Simultaneous analysis of multiple variables", "Only pie charts", "Ignoring relationships"], 1, "Multivariate methods analyse several variables together."],
  ["res-10", "A research hypothesis is:", ["A proven law", "A testable tentative statement about relationships", "A company vision slogan", "An unstructured diary"], 1, "Hypotheses are testable propositions guiding analysis."],
  ["res-11", "Stratified sampling is useful when the population is:", ["Completely homogeneous always", "Heterogeneous and can be divided into meaningful strata", "Of size one", "Unknown and unreachable"], 1, "Strata improve representativeness for heterogeneous populations."],
  ["res-12", "Nominal scale examples include:", ["Temperature in Celsius", "Gender categories or brand names without order", "Rank order of preference", "Income in rupees"], 1, "Nominal scales label categories without inherent order."],
  ["res-13", "Ordinal scales allow:", ["Only category labels with no order", "Ranking / ordered categories without equal intervals assumed", "True ratio with absolute zero always", "Only continuous ratios"], 1, "Ordinal data have order but unequal interval meaning."],
  ["res-14", "Causal research designs aim mainly to:", ["Describe demographics only", "Establish cause-and-effect relationships", "Explore unknown words", "Store secondary PDFs"], 1, "Causal designs test whether X produces change in Y."],
  ["res-15", "Non-response bias arises when:", ["Everyone responds identically", "Those who do not respond differ systematically from respondents", "Sample size is infinite", "Only open questions are used"], 1, "Systematic differences between respondents and non-respondents bias results."],
  ["res-16", "A good research report should include:", ["Only raw data dumps without structure", "Clear problem, method, findings, limitations and conclusions", "Unverifiable rumours only", "No references ever"], 1, "Transparent structure and limitations make findings usable."],
];
research.forEach((r) => bank.push(q(r[0], "management", "research", r[1], r[2], r[3], r[4])));

// ========== MARKETING (16) ==========
const mkt = [
  ["mkt-01", "STP in marketing stands for:", ["Sales, Tax, Profit", "Segmentation, Targeting, Positioning", "Stock, Transport, Price", "Service, Time, Place"], 1, "STP is the core strategic marketing sequence."],
  ["mkt-02", "The classic marketing mix 4Ps are:", ["Plan, People, Process, Performance", "Product, Price, Place, Promotion", "Profit, Patent, Pack, Push", "Policy, Politics, Power, Press"], 1, "McCarthy’s 4Ps: product, price, place, promotion."],
  ["mkt-03", "In the product life cycle, maturity typically shows:", ["Rapid sales growth with few competitors", "Sales peaking and intense competition", "Zero awareness", "Only R&D with no sales"], 1, "Maturity: high sales, many rivals, pressure on margins."],
  ["mkt-04", "Services marketing adds to the 4Ps typically:", ["Only Packaging", "People, Process and Physical evidence (among extended Ps)", "Patents only", "Payroll only"], 1, "Extended services mix commonly includes people, process, physical evidence."],
  ["mkt-05", "Positioning is about:", ["Factory location only", "Creating a distinct place in the customer’s mind versus competitors", "Only shelf height", "Warehouse GPS"], 1, "Positioning shapes relative brand meaning in the mind."],
  ["mkt-06", "Business markets (B2B) usually have:", ["More buyers each buying tiny amounts only", "Fewer buyers, larger orders, and more rational buying centres", "No derived demand", "Impulse buying only"], 1, "B2B features concentrated demand and organisational buying."],
  ["mkt-07", "Brand equity refers to:", ["Only legal trademark fees", "The added value a brand name gives a product", "Factory book value only", "Debt of the firm"], 1, "Brand equity is the differential effect of brand knowledge on response."],
  ["mkt-08", "Skimming price strategy starts with:", ["Very low introductory price", "A high initial price then possible reductions", "Zero price forever", "Cost-plus only after maturity"], 1, "Skimming captures surplus from less price-sensitive early buyers."],
  ["mkt-09", "Penetration pricing aims mainly to:", ["Maximise unit margin from day one only", "Gain market share quickly with a low entry price", "Signal luxury exclusively", "Avoid all distributors"], 1, "Low entry price builds volume and share fast."],
  ["mkt-10", "CRM in marketing emphasises:", ["One-time transactions only", "Building long-term profitable customer relationships", "Ignoring complaints", "Maximising churn"], 1, "CRM focuses on lifetime value and retention."],
  ["mkt-11", "Digital marketing metrics such as CTR measure:", ["Only warehouse fill rate", "Click-through rate on ads/links", "Employee absenteeism", "Debt ratio"], 1, "CTR = clicks divided by impressions."],
  ["mkt-12", "Selective distribution means:", ["Selling through every possible outlet", "Using a limited number of intermediaries in a territory", "Direct export only", "No retailers"], 1, "Selective distribution restricts outlets for better control/image."],
  ["mkt-13", "AIDA model of communication stands for:", ["Attention, Interest, Desire, Action", "Audit, Inventory, Debt, Assets", "Advertise, Import, Distribute, Account", "Ask, Inform, Delay, Avoid"], 0, "AIDA: Attention → Interest → Desire → Action."],
  ["mkt-14", "Derived demand in B2B means demand for industrial goods depends on:", ["Weather only", "Demand for related consumer/end products", "CEO hobbies only", "Random walks"], 1, "Industrial demand is derived from downstream/final demand."],
  ["mkt-15", "Retailing on the net (e-tailing) mainly reduces the importance of:", ["Payment gateways", "Physical store location for reach, while raising logistics importance", "Product descriptions", "Customer service"], 1, "Online reach is less location-bound; fulfilment becomes critical."],
  ["mkt-16", "Market segmentation should create segments that are:", ["Identical to each other", "Measurable, accessible, substantial and actionable", "Impossible to reach", "One person each always"], 1, "Useful segments meet MASA-type criteria."],
];
mkt.forEach((r) => bank.push(q(r[0], "management", "marketing", r[1], r[2], r[3], r[4])));

// ========== STRATEGY (16) ==========
const strategy = [
  ["str-01", "A vision statement typically describes:", ["Next week’s shift roster", "A desired long-term future state of the organisation", "Only current inventory", "Daily to-do lists"], 1, "Vision articulates aspirational long-run direction."],
  ["str-02", "Mission mainly answers:", ["What is our share price today?", "What is our purpose and who do we serve?", "Who is on leave?", "What is EOQ?"], 1, "Mission states purpose, business and stakeholders served."],
  ["str-03", "SWOT analysis examines:", ["Only share prices", "Internal strengths/weaknesses and external opportunities/threats", "Only tax slabs", "Only patents filed"], 1, "SWOT pairs internal and external strategic factors."],
  ["str-04", "Porter’s generic strategies include:", ["Only diversification", "Cost leadership, differentiation and focus", "Only harvesting", "Only liquidation"], 1, "Porter: cost leadership, differentiation, focus (cost/diff)."],
  ["str-05", "Corporate-level strategy mainly decides:", ["Shop-floor machine speed only", "Which businesses to be in and how to allocate resources across them", "Only font on ads", "Only one product’s colour"], 1, "Corporate strategy sets portfolio scope and resource allocation."],
  ["str-06", "SBU-level strategy focuses on:", ["Nation’s fiscal deficit", "Competing in a particular industry/market segment", "Only HR forms", "Central bank CRR"], 1, "Business/SBU strategy addresses how to compete in a market."],
  ["str-07", "Functional strategies are formulated for areas such as:", ["Entire conglomerate portfolio first", "Marketing, finance, operations, HR etc.", "Only WTO rounds", "Only FDI caps"], 1, "Functional strategies support business strategy in each department."],
  ["str-08", "Corporate governance primarily concerns:", ["Only product packaging", "Systems by which companies are directed and controlled, protecting stakeholders", "Canteen menus", "Shift timings only"], 1, "Governance aligns management with shareholder/stakeholder interests."],
  ["str-09", "CSR refers to:", ["Customer Service Robot", "Corporate Social Responsibility", "Cost Saving Ratio", "Cash Sales Return"], 1, "CSR is business accountability toward society and environment beyond profit alone."],
  ["str-10", "An ethical dilemma at work often involves:", ["Clear right vs wrong with no conflict", "Conflict between competing moral principles or interests", "Only hardware failure", "Weather forecasting"], 1, "Dilemmas pit values/duties against each other."],
  ["str-11", "BCG matrix classifies businesses by:", ["Employee age and tenure", "Market growth and relative market share", "Only patent count", "Office rent"], 1, "BCG axes: growth rate and relative share (stars, cash cows, etc.)."],
  ["str-12", "Strategy implementation mainly requires:", ["Only writing the vision poster", "Aligning structure, systems, people and culture with chosen strategy", "Ignoring budgets", "Avoiding communication"], 1, "Execution translates strategy into organisational action."],
  ["str-13", "PESTLE analysis scans:", ["Only internal capabilities", "Political, Economic, Social, Technological, Legal, Environmental factors", "Only competitor prices", "Only EOQ"], 1, "PESTLE is a macro-environment scan."],
  ["str-14", "Related diversification means entering businesses that:", ["Have no link to existing capabilities", "Share meaningful links with current products/markets/capabilities", "Are illegal", "Are always overseas"], 1, "Related diversification exploits synergy with the core."],
  ["str-15", "Whistle-blowing in ethics typically means:", ["Cheering at office parties", "Reporting organisational wrongdoing through proper channels", "Brand jingles", "Inventory counting"], 1, "Whistle-blowers disclose illegal/unethical practices."],
  ["str-16", "Ecological consciousness in strategy encourages firms to:", ["Ignore environmental impact", "Integrate environmental responsibility into decisions", "Maximise pollution", "Avoid all regulation talk"], 1, "Eco-conscious strategy embeds sustainability in choices."],
];
strategy.forEach((r) => bank.push(q(r[0], "management", "strategy", r[1], r[2], r[3], r[4])));

// ========== INTERNATIONAL BUSINESS (16) ==========
const ib = [
  ["ib-01", "A joint venture as an entry mode typically involves:", ["100% owned greenfield only", "Shared ownership with a local/partner firm", "Only exporting via agents", "No equity at all"], 1, "JVs create a jointly owned entity with shared control/risk."],
  ["ib-02", "Globalisation mainly refers to:", ["Closing all borders", "Increasing integration of economies, markets and cultures across borders", "Only local kirana stores", "Autarky"], 1, "Globalisation deepens cross-border economic and social linkages."],
  ["ib-03", "Privatisation means:", ["Expanding public sector monopolies", "Transfer of ownership/control from public to private sector", "Only printing more currency", "Raising CRR"], 1, "Privatisation shifts enterprises toward private ownership/management."],
  ["ib-04", "Licensing as an entry mode allows a foreign firm to:", ["Own all local assets always", "Use intellectual property for a fee without heavy equity investment", "Print local currency", "Set host-country tax law"], 1, "Licensing grants IP rights for royalties with limited capital commitment."],
  ["ib-05", "Franchising is especially common in:", ["Heavy steel plants only", "Service and retail formats with standardised operating systems", "Central banking", "Space agencies"], 1, "Franchise packages brand + operating know-how for outlets."],
  ["ib-06", "WTO’s main role is to:", ["Issue tourist visas", "Provide a framework for multilateral trade rules and dispute settlement", "Set Indian income tax", "Manage city traffic"], 1, "WTO oversees global trade rules and disputes among members."],
  ["ib-07", "EXIM policy of India primarily deals with:", ["Only domestic GST rates", "Export and import regulations and promotion measures", "Local property tax", "School admissions"], 1, "EXIM policy governs merchandise/services trade rules and incentives."],
  ["ib-08", "Hofstede’s cultural dimensions help managers understand:", ["Machine RPM", "National cultural differences affecting organisational behaviour", "Only accounting standards", "EOQ formula"], 1, "Hofstede maps cultural values such as power distance, individualism, etc."],
  ["ib-09", "Greenfield investment means:", ["Buying an existing local firm only", "Building new operations from scratch in the host country", "Only portfolio equity flips", "Exporting finished goods"], 1, "Greenfield FDI creates new facilities rather than acquiring existing ones."],
  ["ib-10", "A wholly owned subsidiary gives the MNE:", ["No control", "Full ownership and high control with higher resource commitment", "Only licensing fees", "Zero risk always"], 1, "WOS maximises control but needs more capital and bears more risk."],
  ["ib-11", "The Uppsala model of internationalisation emphasises:", ["Instant global launch always", "Gradual expansion with increasing market knowledge and commitment", "Avoiding all foreign markets", "Only hostile takeovers"], 1, "Firms often internationalise stepwise as experiential knowledge grows."],
  ["ib-12", "Tariffs are:", ["Taxes on imports (or exports)", "Free trade subsidies only", "Internal HR policies", "Brand logos"], 0, "Tariffs are border taxes that raise import prices."],
  ["ib-13", "Turnkey projects in IB typically involve:", ["Selling a ready-to-operate facility to a client", "Only social media ads", "Micro-lending", "Classroom teaching only"], 0, "Contractor builds and hands over an operational plant."],
  ["ib-14", "Currency risk in international business arises from:", ["Stable fixed prices forever", "Fluctuations in exchange rates affecting cash flows", "Only domestic inflation ignoring FX", "Warehouse pests"], 1, "FX volatility changes local-currency value of foreign cash flows."],
  ["ib-15", "Liberalisation in the Indian context after 1991 reduced:", ["All competition", "Many industrial licensing and trade barriers", "Private enterprise", "Foreign reserves intentionally to zero"], 1, "Reforms dismantled much of the License Raj and opened trade/FDI."],
  ["ib-16", "Comparative advantage suggests countries should specialise in goods where they have:", ["Absolute disadvantage in all goods", "Lower opportunity cost relative to others", "No labour", "Infinite tariffs"], 1, "Ricardo: specialise where opportunity cost is relatively lower."],
];
ib.forEach((r) => bank.push(q(r[0], "management", "international", r[1], r[2], r[3], r[4])));

// ========== ENTREPRENEURSHIP (16) ==========
const entre = [
  ["ent-01", "Entrepreneurial mindset emphasises:", ["Avoiding all uncertainty", "Opportunity recognition, initiative and calculated risk-taking", "Only following orders", "Zero creativity"], 1, "Entrepreneurs spot and act on opportunities under uncertainty."],
  ["ent-02", "Corporate entrepreneurship (intrapreneurship) means:", ["Leaving the company always", "Entrepreneurial behaviour inside an existing organisation", "Only external startups", "Government monopoly"], 1, "Intrapreneurs innovate within corporate boundaries."],
  ["ent-03", "A business plan typically includes:", ["Only a logo sketch", "Marketing, operations, organisation and financial plans among key parts", "Only a slogan", "A single invoice"], 1, "Plans integrate market, org and financial blueprints for the venture."],
  ["ent-04", "Bootstrapping refers to:", ["Buying a large firm with debt only", "Starting with minimal external capital using internal/creative resources", "Always raising Series C first", "Ignoring cash"], 1, "Bootstrapping stretches scarce own resources before heavy funding."],
  ["ent-05", "Angel investors typically provide:", ["Only free advice with no capital", "Early-stage capital, often with mentoring", "Only sovereign loans", "Trade credit from suppliers exclusively"], 1, "Angels fund and mentor early ventures personally."],
  ["ent-06", "Venture capital usually targets:", ["Risk-free government bonds only", "High-growth potential startups in exchange for equity", "Salary advances to clerks", "Municipal taxes"], 1, "VCs take equity in scalable, high-risk/high-return ventures."],
  ["ent-07", "A patent protects:", ["Brand names only", "Novel inventions for a limited period", "Trade secrets forever automatically without filing", "Domain names only"], 1, "Patents grant time-limited exclusive rights to inventions."],
  ["ent-08", "A trademark primarily protects:", ["Industrial processes only", "Brand identifiers such as names/logos that distinguish goods/services", "Scientific theories", "Employee contracts"], 1, "Trademarks safeguard distinctive brand signs."],
  ["ent-09", "Feasibility analysis before launch mainly checks:", ["Only office paint colour", "Market, technical, financial and organisational viability", "Competitor lunch menus", "Holiday calendars only"], 1, "Feasibility tests whether the idea can work commercially."],
  ["ent-10", "Crowd funding raises money typically from:", ["A single bank only", "Many individuals via online platforms", "Only the central bank", "One angel silently always"], 1, "Crowdfunding aggregates many small contributions online."],
  ["ent-11", "A sole proprietorship’s profits are taxed generally as:", ["Separate corporate tax only always", "Part of the owner’s personal income (in typical regimes)", "Zero forever", "Only GST"], 1, "Proprietorship income usually flows to the owner’s personal tax."],
  ["ent-12", "Pivot in startups means:", ["Shutting forever", "Changing strategy/product direction based on learning while retaining vision elements", "Ignoring customers", "Only raising rent"], 1, "Pivots adjust the model when evidence demands change."],
  ["ent-13", "Scalability of a venture refers to:", ["Inability to grow", "Ability to grow revenue faster than costs with systems that extend", "Only local kirana limits", "Fixed one-customer model"], 1, "Scalable models expand without proportional cost explosion."],
  ["ent-14", "Break-even analysis helps entrepreneurs find:", ["Brand colour", "Sales level where total revenue equals total cost", "Only EOQ", "Board size"], 1, "Break-even is the no-profit no-loss activity level."],
  ["ent-15", "Social entrepreneurship primarily seeks:", ["Only maximum short-term profit", "Social/environmental impact alongside a sustainable model", "Tax evasion", "Zero beneficiaries"], 1, "Social ventures prioritise mission impact with viable economics."],
  ["ent-16", "An MVP (Minimum Viable Product) is used to:", ["Launch a perfect full product first", "Test core value with minimal features and learn from users", "Avoid all customers", "Maximise features before feedback"], 1, "MVP validates learning with the smallest useful product."],
];
entre.forEach((r) => bank.push(q(r[0], "management", "entrepreneurship", r[1], r[2], r[3], r[4])));

// ========== ENGLISH (32) ==========
const eng = [
  ["eng-01", "Choose the correct sentence:", ["The data is ready for analysis.", "The datas is ready for analysis.", "The data are ready for analysis.", "The data be ready for analysis."], 2, "In formal academic English, ‘data’ is often treated as plural: data are."],
  ["eng-02", "Subject–verb agreement: “Neither of the proposals ___ acceptable.”", ["are", "is", "were", "have"], 1, "‘Neither’ takes a singular verb: is."],
  ["eng-03", "Correct tense: “By next March, she ___ her thesis.”", ["will complete", "will have completed", "completed", "is completing"], 1, "Future perfect marks completion before a future time."],
  ["eng-04", "Passive voice of “The committee approved the proposal” is:", ["The proposal was approved by the committee.", "The proposal approved the committee.", "The committee was approved the proposal.", "The proposal is approve by the committee."], 0, "Object becomes subject; past participle with was/were."],
  ["eng-05", "Article: “He is ___ honest officer.”", ["a", "an", "the", "no article"], 1, "‘Honest’ begins with a vowel sound, so ‘an’."],
  ["eng-06", "Preposition: “She is good ___ quantitative methods.”", ["in", "at", "on", "for"], 1, "‘Good at’ is the standard collocation for skills."],
  ["eng-07", "Conjunction: “He studied hard ___ he could clear VITREE.”", ["so that", "although", "unless", "despite"], 0, "‘So that’ expresses purpose."],
  ["eng-08", "A memo is primarily used for:", ["Informal external advertising", "Internal written communication within an organisation", "Only court affidavits", "Poetry contests"], 1, "Memos are concise internal notes."],
  ["eng-09", "Minutes of a meeting should mainly record:", ["Personal opinions of the typist only", "Decisions, action points and key discussion outcomes", "Only attendance jokes", "Unrelated emails"], 1, "Minutes capture official outcomes and responsibilities."],
  ["eng-10", "Transcoding in communication skills often means:", ["Deleting files", "Converting information from one form/format to another (e.g., graph to text)", "Speaking louder", "Ignoring charts"], 1, "Transcoding changes representation while preserving meaning."],
  ["eng-11", "A good questionnaire item should be:", ["Double-barrelled and leading", "Clear, single-focused and unbiased", "Ambiguous on purpose", "Only open with ten ideas at once"], 1, "Clarity and neutrality improve data quality."],
  ["eng-12", "Proofreading mainly checks:", ["Strategic vision", "Errors in spelling, grammar, punctuation and consistency before finalising text", "Market share", "Inventory"], 1, "Proofreading is the final language/format check."],
  ["eng-13", "Choose the correctly punctuated sentence:", ["However the results were mixed.", "However, the results were mixed.", "However the results, were mixed.", "However; the results were mixed."], 1, "Conjunctive adverb ‘However’ is usually followed by a comma."],
  ["eng-14", "Correct verb: “Each of the managers ___ submitted a report.”", ["have", "has", "are", "were"], 1, "‘Each’ is singular → has."],
  ["eng-15", "Technical instructions should preferably be:", ["Vague and ornamental", "Clear, sequenced and actionable", "Written only in metaphors", "Without numbering ever"], 1, "Instructions need clarity and steps users can follow."],
  ["eng-16", "Identify the error focus: “He did not wrote the email.”", ["Subject", "Verb form after ‘did’", "Article", "Preposition"], 1, "After ‘did’, use base form: write, not wrote."],
  ["eng-17", "Choose the best formal alternative to “ASAP” in a memo:", ["As soon as possible", "Quick quick", "Whenever", "Ignore this"], 0, "Spell out or use precise deadlines in formal writing."],
  ["eng-18", "Voice: “Mistakes were made” is:", ["Active voice", "Passive voice", "Imperative only", "Interrogative"], 1, "‘Were made’ is passive construction."],
  ["eng-19", "Article usage: “___ Ganga is a sacred river.”", ["A", "An", "The", "No article"], 2, "Rivers usually take the definite article ‘the’."],
  ["eng-20", "Preposition: “Results depend ___ accurate measurement.”", ["of", "on", "at", "with"], 1, "‘Depend on’ is the fixed phrase."],
  ["eng-21", "Conjunction: “___ it rained, the interview continued.”", ["Although", "Because of", "Despite of", "Unless"], 0, "‘Although’ introduces a contrast clause."],
  ["eng-22", "Which is a closed (structured) questionnaire item?", ["Describe your career goals in detail.", "Rate satisfaction from 1 to 5.", "Narrate your life story.", "Explain freely any thoughts."], 1, "Scaled/fixed-response items are structured/closed."],
  ["eng-23", "Subject–verb: “The news ___ encouraging.”", ["are", "is", "were", "have"], 1, "‘News’ is singular in agreement: is."],
  ["eng-24", "Tense: “While she ___ the report, the power failed.”", ["writes", "was writing", "will write", "had write"], 1, "Past continuous for ongoing action interrupted by another past event."],
  ["eng-25", "Choose correct parallel structure:", ["He likes reading, to swim, and jogged.", "He likes reading, swimming, and jogging.", "He likes read, swimming, and to jog.", "He likes to reading, swim, and jogging."], 1, "Parallel gerunds keep structure consistent."],
  ["eng-26", "A subject line in a memo should be:", ["Missing always", "Specific and informative", "A joke only", "Blank for mystery"], 1, "Clear subject lines aid filing and attention."],
  ["eng-27", "“Who’s” means:", ["Possessive of who", "Who is / who has", "Whose exclusively", "Whomever"], 1, "Who’s = contraction of who is/has; whose is possessive."],
  ["eng-28", "Choose the sentence without a dangling modifier:", ["Walking to college, the rain started.", "Walking to college, Ravi got wet when it rained.", "Walking to college, the umbrella was forgotten.", "Walking to college, thunder was heard."], 1, "The subject doing the walking must follow the modifier."],
  ["eng-29", "In proofreading, consistency checks include:", ["Only font colour preferences of rivals", "Spelling of names, tense, numbering and formatting patterns", "Ignoring captions", "Random capitalisation as style"], 1, "Consistency across the document is a proofreading goal."],
  ["eng-30", "Reported speech: He said, “I am ready.” →", ["He said that he is ready yesterday.", "He said that he was ready.", "He said that I am ready.", "He said that he will ready."], 1, "Present becomes past in typical backshift: was."],
  ["eng-31", "Choose the correct prepositional phrase:", ["interested on research", "interested in research", "interested at research", "interested by research only always"], 1, "‘Interested in’ is correct."],
  ["eng-32", "Which sentence is most appropriate for technical instructions?", ["Kinda press the button somehow.", "Press the red button once and wait for the green light.", "Buttons are nice.", "One must perhaps consider pressing."], 1, "Precise imperative steps suit technical instructions."],
];
eng.forEach((r) => bank.push(q(r[0], "english", "english", r[1], r[2], r[3], r[4])));

// ========== STATISTICS CONCEPT (28) ==========
const stats = [
  ["sta-01", "A parameter describes a characteristic of a:", ["Sample only", "Population", "Questionnaire", "Pie chart title"], 1, "Parameters belong to populations; statistics to samples."],
  ["sta-02", "Simple random sampling gives each sample of size n:", ["Unequal chance", "Equal chance of selection", "Zero chance", "Only convenience chance"], 1, "SRS: every sample of size n equally likely."],
  ["sta-03", "The median is preferred over the mean when data are:", ["Symmetric with no outliers", "Highly skewed or contain extreme outliers", "All identical", "Only qualitative names"], 1, "Median is robust to extreme values."],
  ["sta-04", "Variance measures:", ["Central location only", "Dispersion around the mean", "Correlation sign only", "Sample size"], 1, "Variance is average squared deviation from the mean."],
  ["sta-05", "Coefficient of variation is useful to compare:", ["Means of identical units only", "Relative variability across series with different units/means", "Only modes", "Only ranks"], 1, "CV = (SD/mean)×100 enables relative comparison."],
  ["sta-06", "A positively skewed distribution typically has:", ["Mean < median < mode", "Mean > median > mode (often)", "All equal always", "No mean"], 1, "Right skew pulls the mean toward the long tail."],
  ["sta-07", "Pearson’s correlation coefficient r lies between:", ["0 and 1 only", "−1 and +1", "−∞ and +∞", "Only 0"], 1, "r ∈ [−1, 1]."],
  ["sta-08", "Spearman’s rank correlation is appropriate when:", ["Only exact interval data with normality always", "Data are ordinal or we use ranks", "Variables are unrelated by design", "n = 1"], 1, "Spearman uses ranks; suits ordinal/monotonic association."],
  ["sta-09", "In simple linear regression, the slope shows:", ["Correlation sign only without magnitude meaning", "Change in Y for a one-unit change in X", "Always the intercept", "Sample size"], 1, "Slope is ΔY per unit ΔX."],
  ["sta-10", "Two mutually exclusive events cannot:", ["Have probabilities", "Occur together in the same trial", "Be independent ever in theory discussion", "Be listed"], 1, "Mutually exclusive ⇒ intersection probability 0."],
  ["sta-11", "P(A∪B) for any events A,B is:", ["P(A)+P(B) always", "P(A)+P(B)−P(A∩B)", "P(A)×P(B)", "1 − P(A)"], 1, "Addition law subtracts the intersection once double-counted."],
  ["sta-12", "Independent events satisfy:", ["P(A∩B)=0 always", "P(A∩B)=P(A)P(B)", "P(A|B)=1", "P(A)=P(B)"], 1, "Independence ⇔ joint probability is the product."],
  ["sta-13", "Bayes’ theorem updates:", ["Prior probabilities using likelihood of evidence to get posteriors", "Only sample means", "Only charts", "Degrees of freedom"], 0, "Bayes revises priors after observing data."],
  ["sta-14", "A discrete random variable has:", ["Uncountable outcomes on an interval only", "Countable possible values", "No probability mass", "Only densities"], 1, "Discrete RVs take countable values with PMFs."],
  ["sta-15", "Binomial distribution assumes:", ["Trials are dependent with changing p", "Fixed n independent Bernoulli trials with constant p", "Infinite outcomes continuous only", "Only Poisson rare events without n"], 1, "Binomial: n i.i.d. Bernoulli trials."],
  ["sta-16", "Poisson distribution often models:", ["Continuous heights", "Count of rare events in a fixed interval", "Only ranks", "Deterministic constants"], 1, "Poisson suits rare-event counts."],
  ["sta-17", "Type I error is:", ["Accepting H0 when false", "Rejecting H0 when it is true", "Always sampling error of mean", "Measurement bias only"], 1, "Type I = false positive rejection of true H0."],
  ["sta-18", "Type II error is:", ["Rejecting true H0", "Failing to reject false H0", "Always α", "Always 1−α"], 1, "Type II = false negative (β)."],
  ["sta-19", "Chi-square test of independence is used for:", ["Means of two normals only", "Association between categorical variables in contingency tables", "Only regression slopes", "Only time series"], 1, "χ² independence tests categorical association."],
  ["sta-20", "ANOVA compares:", ["Variances of one item only", "Means of three or more groups (typically)", "Only two proportions always", "Medians exclusively"], 1, "One-way ANOVA tests equality of several means."],
  ["sta-21", "The interquartile range (IQR) equals:", ["Q3 − Q1", "Q1 − Q3", "Max − Min always", "Mean − Mode"], 0, "IQR = upper quartile minus lower quartile."],
  ["sta-22", "A histogram is appropriate for:", ["Categorical nominal labels only", "Distribution of continuous/grouped numerical data", "Only network diagrams", "Organisation charts"], 1, "Histograms display frequency distribution of numeric data."],
  ["sta-23", "Kurtosis refers to:", ["Skew direction only", "Peakedness / tail heaviness of a distribution", "Sample size", "Only correlation"], 1, "Kurtosis describes tail/peak shape relative to normal."],
  ["sta-24", "The mode is:", ["Always unique", "The most frequently occurring value", "Always equal to mean", "Midpoint of range only"], 1, "Mode = highest frequency value (may be multi-modal)."],
  ["sta-25", "Standard error of the mean decreases when:", ["Sample size decreases", "Sample size increases (other things equal)", "Population SD rises and n fixed implies smaller SE always false", "Bias rises"], 1, "SE = σ/√n falls as n grows."],
  ["sta-26", "Null hypothesis in classical testing is:", ["Usually the statement of no effect/difference to be tested", "Always the researcher’s dream claim", "Never tested", "Always alternative"], 0, "H0 is the baseline ‘no effect’ claim under test."],
  ["sta-27", "p-value is:", ["Probability that H0 is true absolutely", "Probability, under H0, of data as extreme as observed (or more)", "Always equal to α", "Sample mean"], 1, "p-value measures extremity of evidence against H0 assuming H0."],
  ["sta-28", "In a frequency distribution, class interval width is:", ["Upper limit − lower limit of a class (as defined)", "Always 1", "Number of classes only", "Mean of data"], 0, "Width is the size of each class."],
];
stats.forEach((r) => bank.push(q(r[0], "statistics", "statistics", r[1], r[2], r[3], r[4])));

// Validate counts
const byUnit = {};
for (const item of bank) {
  const key = item.section + ":" + item.unit;
  byUnit[key] = (byUnit[key] || 0) + 1;
}
console.log("Counts:", byUnit);
console.log("Total static:", bank.length);

const out = `/* VITREE MGT practice bank — original items aligned to published syllabus. Not official VIT papers. */
window.VITREE_BANK = ${JSON.stringify(bank, null, 2)};

window.VITREE_TEMPLATES = [
  {
    id: "tpl-mean",
    section: "statistics",
    unit: "statistics",
    generate: function (rng) {
      var n = 5;
      var vals = [];
      for (var i = 0; i < n; i++) vals.push(rng.int(2, 20));
      var sum = vals.reduce(function (a, b) { return a + b; }, 0);
      var mean = sum / n;
      var correct = Math.round(mean * 100) / 100;
      var opts = uniqueNearby(correct, rng, 4);
      return makeTpl("tpl-mean-" + vals.join(""), "statistics", "statistics",
        "The arithmetic mean of " + vals.join(", ") + " is:",
        opts.map(String), opts.indexOf(correct),
        "Mean = sum/n = " + sum + "/" + n + " = " + correct + ".");
    }
  },
  {
    id: "tpl-median",
    section: "statistics",
    unit: "statistics",
    generate: function (rng) {
      var vals = [];
      for (var i = 0; i < 5; i++) vals.push(rng.int(10, 90));
      var sorted = vals.slice().sort(function (a, b) { return a - b; });
      var med = sorted[2];
      var opts = uniqueNearby(med, rng, 4, 1);
      return makeTpl("tpl-median-" + vals.join(""), "statistics", "statistics",
        "The median of " + vals.join(", ") + " is:",
        opts.map(String), opts.indexOf(med),
        "Ordered data: " + sorted.join(", ") + "; middle value = " + med + ".");
    }
  },
  {
    id: "tpl-cv",
    section: "statistics",
    unit: "statistics",
    generate: function (rng) {
      var mean = rng.int(20, 50);
      var sd = rng.int(2, 10);
      var cv = Math.round((sd / mean) * 10000) / 100;
      var opts = uniqueNearby(cv, rng, 4, 0.5);
      return makeTpl("tpl-cv-" + mean + "-" + sd, "statistics", "statistics",
        "If mean = " + mean + " and SD = " + sd + ", the coefficient of variation (%) is:",
        opts.map(String), opts.indexOf(cv),
        "CV = (SD/mean)×100 = (" + sd + "/" + mean + ")×100 = " + cv + "%.");
    }
  },
  {
    id: "tpl-bayes",
    section: "statistics",
    unit: "statistics",
    generate: function (rng) {
      var pD = [0.01, 0.02, 0.05][rng.int(0, 2)];
      var sens = [0.9, 0.95, 0.99][rng.int(0, 2)];
      var fpr = [0.05, 0.1, 0.08][rng.int(0, 2)];
      var pPos = sens * pD + fpr * (1 - pD);
      var post = Math.round((sens * pD / pPos) * 1000) / 1000;
      var wrong = uniqueNearby(post, rng, 4, 0.05);
      return makeTpl("tpl-bayes-" + pD + "-" + sens, "statistics", "statistics",
        "Disease prevalence P(D)=" + pD + ". Test sensitivity P(+|D)=" + sens + " and false positive rate P(+|no D)=" + fpr + ". Approximate P(D|+)?",
        wrong.map(String), wrong.indexOf(post),
        "Bayes: P(D|+) = [P(+|D)P(D)] / P(+) = (" + sens + "×" + pD + ") / " + (Math.round(pPos * 1000) / 1000) + " ≈ " + post + ".");
    }
  },
  {
    id: "tpl-binomial",
    section: "statistics",
    unit: "statistics",
    generate: function (rng) {
      var n = 5;
      var p = 0.5;
      var k = rng.int(0, 5);
      var pk = binomialProb(n, k, p);
      var rounded = Math.round(pk * 1000) / 1000;
      var opts = uniqueNearby(rounded, rng, 4, 0.05);
      return makeTpl("tpl-bin-" + k, "statistics", "statistics",
        "For X ~ Binomial(n=" + n + ", p=" + p + "), P(X=" + k + ") is approximately:",
        opts.map(String), opts.indexOf(rounded),
        "P(X=k)= C(n,k) p^k (1-p)^{n-k} = " + rounded + ".");
    }
  },
  {
    id: "tpl-current-ratio",
    section: "management",
    unit: "finance",
    generate: function (rng) {
      var cl = rng.int(20, 80) * 1000;
      var ratio = [1.2, 1.5, 1.8, 2.0, 2.5][rng.int(0, 4)];
      var ca = Math.round(cl * ratio);
      var opts = uniqueNearby(ratio, rng, 4, 0.3);
      return makeTpl("tpl-cr-" + ca + "-" + cl, "management", "finance",
        "If current assets = ₹" + ca.toLocaleString("en-IN") + " and current liabilities = ₹" + cl.toLocaleString("en-IN") + ", the current ratio is:",
        opts.map(String), opts.indexOf(ratio),
        "Current ratio = CA/CL = " + ca + "/" + cl + " = " + ratio + ".");
    }
  },
  {
    id: "tpl-breakeven",
    section: "management",
    unit: "finance",
    generate: function (rng) {
      var fc = rng.int(5, 20) * 10000;
      var sp = rng.int(40, 80);
      var vc = rng.int(10, 30);
      while (vc >= sp) vc = rng.int(10, 30);
      var be = Math.round(fc / (sp - vc));
      var opts = uniqueNearby(be, rng, 4, Math.max(50, Math.round(be * 0.1)));
      return makeTpl("tpl-be-" + fc + "-" + sp, "management", "finance",
        "Fixed cost = ₹" + fc.toLocaleString("en-IN") + ", selling price/unit = ₹" + sp + ", variable cost/unit = ₹" + vc + ". Break-even units ≈",
        opts.map(String), opts.indexOf(be),
        "BE = FC/(SP−VC) = " + fc + "/(" + sp + "−" + vc + ") = " + be + " units.");
    }
  },
  {
    id: "tpl-eoq",
    section: "management",
    unit: "operations",
    generate: function (rng) {
      var D = [1000, 1600, 2500, 3600][rng.int(0, 3)];
      var S = [20, 25, 40, 50][rng.int(0, 3)];
      var H = [2, 4, 5, 8][rng.int(0, 3)];
      var eoq = Math.round(Math.sqrt((2 * D * S) / H));
      var opts = uniqueNearby(eoq, rng, 4, Math.max(10, Math.round(eoq * 0.15)));
      return makeTpl("tpl-eoq-" + D + "-" + S + "-" + H, "management", "operations",
        "Annual demand D=" + D + ", order cost S=₹" + S + ", holding cost H=₹" + H + "/unit/year. EOQ ≈",
        opts.map(String), opts.indexOf(eoq),
        "EOQ = √(2DS/H) = √(2×" + D + "×" + S + "/" + H + ") ≈ " + eoq + ".");
    }
  },
  {
    id: "tpl-npv",
    section: "management",
    unit: "finance",
    generate: function (rng) {
      var inv = rng.int(8, 15) * 10000;
      var cf = rng.int(4, 8) * 10000;
      var r = 0.1;
      var npv = Math.round(cf / (1 + r) + cf / Math.pow(1 + r, 2) - inv);
      var opts = uniqueNearby(npv, rng, 4, Math.max(1000, Math.round(Math.abs(npv) * 0.2)));
      return makeTpl("tpl-npv-" + inv + "-" + cf, "management", "finance",
        "Project costs ₹" + inv.toLocaleString("en-IN") + " now and returns ₹" + cf.toLocaleString("en-IN") + " at end of year 1 and year 2. At 10% discount rate, NPV ≈",
        opts.map(String), opts.indexOf(npv),
        "NPV = " + cf + "/1.1 + " + cf + "/1.21 − " + inv + " ≈ " + npv + ".");
    }
  },
  {
    id: "tpl-rankcorr",
    section: "statistics",
    unit: "statistics",
    generate: function (rng) {
      // Fixed small example with computed Spearman for n=4 perfect/near patterns
      var patterns = [
        { d2: 0, rho: 1, desc: "ranks identical" },
        { d2: 2, rho: 0.8, desc: "Σd²=2" },
        { d2: 6, rho: 0.4, desc: "Σd²=6" },
        { d2: 10, rho: 0, desc: "Σd²=10" }
      ];
      var pick = patterns[rng.int(0, patterns.length - 1)];
      var n = 4;
      var rho = pick.rho;
      var opts = uniqueNearby(rho, rng, 4, 0.2);
      return makeTpl("tpl-rho-" + pick.d2, "statistics", "statistics",
        "For n=4 paired ranks with Σd² = " + pick.d2 + ", Spearman’s rank correlation ρ is:",
        opts.map(String), opts.indexOf(rho),
        "ρ = 1 − (6Σd²)/(n(n²−1)) = 1 − (6×" + pick.d2 + ")/(4×15) = " + rho + ".");
    }
  }
];

function makeTpl(id, section, unit, stem, options, correct, reason) {
  return { id: id, section: section, unit: unit, stem: stem, options: options, correct: correct, reason: reason };
}

function factorial(n) {
  var r = 1;
  for (var i = 2; i <= n; i++) r *= i;
  return r;
}
function binomialProb(n, k, p) {
  var c = factorial(n) / (factorial(k) * factorial(n - k));
  return c * Math.pow(p, k) * Math.pow(1 - p, n - k);
}
function uniqueNearby(correct, rng, count, step) {
  step = step || Math.max(0.5, Math.abs(correct) * 0.1) || 1;
  var set = [correct];
  var guard = 0;
  while (set.length < count && guard < 80) {
    guard++;
    var delta = (rng.int(1, 6)) * step * (rng.int(0, 1) ? 1 : -1);
    var v = Math.round((correct + delta) * 1000) / 1000;
    if (set.indexOf(v) === -1) set.push(v);
  }
  while (set.length < count) set.push(Math.round((correct + set.length * step) * 1000) / 1000);
  // shuffle
  for (var i = set.length - 1; i > 0; i--) {
    var j = rng.int(0, i);
    var t = set[i]; set[i] = set[j]; set[j] = t;
  }
  return set;
}
`;

fs.writeFileSync(path.join(__dirname, "questions.js"), out, "utf8");
console.log("Wrote questions.js");
