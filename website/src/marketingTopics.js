const root = 'Marketing/';
export const marketingIndex = root + '00.00 - Marketing - Reading Index';

function topic(docId, key, title, labels, inline = false) {
  return {
    docId: root + docId,
    title,
    ...(inline && {inline: true, anchor: 'progress-' + key}),
    criteria: labels.map((label, index) => ({id: `topic:marketing:${key}:${index + 1}`, label})),
  };
}

function subject(number, folder, overview, modules, checkpoint) {
  const index = `${folder}/${number}.00 - Marketing - ${overview}`;
  return {
    title: folder,
    topics: [
      ...modules.flatMap(({lessons, decision: [key, title, ...labels]}) => [
        ...lessons.map(([suffix, name, ...evidence]) =>
          topic(`${folder}/${number}.${suffix} - Marketing - ${name}`, `${number}.${suffix}`, name, evidence)),
        topic(index, key, title, labels, true),
      ]),
      topic(index, 'checkpoint-' + number, 'Project checkpoint', checkpoint, true),
    ],
  };
}

const modules = [
  subject('01', '01 Marketing Foundations', 'Foundations', [
    {lessons: [
      ['01', 'Customer Value', 'I named who pays, who uses the offer and what each person values or gives up.'],
      ['02', 'The Marketing Mix', 'I matched the offer, price, message and place and corrected a promise the dealer could not deliver.'],
    ], decision: ['m01', 'M01 · One believable promise',
      'I asked what delayed the repaint and sketched what the family would get, pay, hear and find.',
      'I located the weakest link and explained what changed when one fact changed.']},
    {lessons: [
      ['03', 'Business and Revenue Models', 'I mapped who pays, who receives the money and where each party incurs a real cost.'],
      ['04', 'Industry and Competitor Analysis', 'I recorded the customer’s actual alternatives, including postponement, and the evidence behind them.'],
      ['05', 'Market Opportunity Diagnosis', 'I compared two market estimates in the same unit and identified the assumption that could reverse my choice.'],
    ], decision: ['m02', 'M02 · Investigate before committing',
      'I compared both research visits at the stated purchase rates and reconciled the separate package ledger.',
      'I checked the market estimates in the same unit and named the first assumption to verify.']},
  ], [
    'I prepared an opportunity brief with one place, period and buyer and compared two situations.',
    'I reconciled household, dealer and maker economics and stated what would change the recommendation.',
  ]),
  subject('02', '02 Marketing Research', 'Marketing Research', [
    {lessons: [
      ['01', 'Research Questions and Methods', 'I wrote the decision, the question that could change it and a way to gather relevant evidence.'],
      ['02', 'Sampling, Bias and Research Ethics', 'I chose who to recruit and what information to collect, with separate choices for research and later contact.'],
    ], decision: ['m03', 'M03 · A store-only sample',
      'I identified whom the store sample misses and chose a research visit and a neutral question.',
      'I stated what the interviews could support and what permission would be needed for later contact.']},
    {lessons: [
      ['03', 'Customer Interviews', 'I wrote a neutral interview guide that asks about a specific recent action.', 'I compared the accounts and separated observed behavior, themes and unresolved explanations.'],
      ['04', 'Surveys and Interpretation', 'I calculated rates from people who answered each question and labeled missing responses and sample limits.'],
    ], decision: ['m04', 'M04 · What the survey supports',
      'I compared the interviews, diary and survey without joining unrelated people or changing the denominator.',
      'I stated one supported conclusion and the extra evidence needed before predicting purchases.']},
  ], [
    'I marked each assumption in the research brief as keep, change or still unknown.',
    'I compared two dated sources and updated only the estimates supported by the evidence.',
  ]),
  subject('03', '03 Customer and Organisational Buying Behaviour', 'Buying Behaviour', [
    {lessons: [
      ['01', 'Consumer Decision Process', 'I mapped one household’s trigger, alternatives and observed actions before its next decision.'],
      ['02', 'Psychological and Social Influences', 'I separated an observed buying action from a plausible motive and proposed a check for the motive.'],
    ], decision: ['m05', 'M05 · What is the household waiting for?',
      'I compared interview, survey and diary evidence without generalizing to the whole city.',
      'I applied the evidence to the new household and named what I would ask before choosing a response.']},
    {lessons: [
      ['03', 'Buying Groups and Roles', 'I mapped the organizational user, approver and payer to the evidence each needs.'],
      ['04', 'Organisational Purchase Process', 'I mapped the next approval and distinguished the first purchase from a reorder after terms change.'],
    ], decision: ['m06', 'M06 · Approve the reorder?',
      'I separated the first-order trial exception from the revised terms and named the roles I can confirm.',
      'I identified the approval and evidence still needed before committing to a reorder.']},
  ], [
    'I drew household and office journeys for the same repaint and labeled tentative roles and barriers.',
    'I connected the supported barriers to feasible responses and named verification for each.',
  ]),
  subject('04', '04 Segmentation, Targeting and Positioning', 'Segmentation and Positioning', [
    {lessons: [
      ['01', 'Market Segmentation', 'I proposed two need-based groups and reported unclassified and declined responses against the original base.'],
      ['02', 'Target Market Selection', 'I compared net contribution and capacity for two groups and preserved the condition that makes the rejected option win.'],
    ], decision: ['m07', 'M07 · Compare target groups',
      'I applied the original grouping rule and compared strategy contribution with the order limit.',
      'I explained which assumption or capacity change could reverse my target choice.']},
    {lessons: [
      ['03', 'Positioning and Differentiation', 'I plotted perceptions for the selected group and separated the nearest alternative from purchase evidence.'],
      ['04', 'Customer Value Proposition', 'I translated the position into one promise with proof and named the sacrifice that still remains.'],
    ], decision: ['m08', 'M08 · Match the promise to the offer',
      'I identified the target, closest alternative, inferred benefit and missing proof.',
      'I narrowed the promise or designed a test that could justify a broader one.']},
  ], [
    'I compared two groups on reachable demand, contribution and ability to serve within the same period.',
    'I recorded the rejected option, a reversal condition and a supported position and promise.',
  ]),
  subject('05', '05 Product and Service Strategy', 'Product and Service Strategy', [
    {lessons: [
      ['01', 'Product and Service Offerings', 'I mapped one service handoff with its owner, recovery action and per-order recovery cost.'],
      ['02', 'Product-Market Fit', 'I specified a comparison, outcome window, minimum result and delivery stop rule for the offer.'],
    ], decision: ['m09', 'M09 · Is the guide ready to scale?',
      'I separated usable delivery, use, quotes and purchases and applied the stated comparison.',
      'I explained whether the evidence supports scale and what result would change that decision.']},
    {lessons: [
      ['03', 'Product Development and Adoption', 'I compared a pilot and rollout with different learning goals, switching costs and capacity.'],
      ['04', 'Product Lifecycle and Portfolio', 'I chose whether to keep, change or retire the offer using contribution, behavior and a review trigger.'],
    ], decision: ['m10', 'M10 · Choose a launch sequence',
      'I compared the launch options under the stated operational and learning constraints.',
      'I defined the milestone and failure condition for the next rollout step.']},
  ], [
    'I mapped the offer, handoffs, service failure and recovery with accountable roles.',
    'I wrote a fit test and rollout choice with a result that permits expansion and a condition that stops it.',
  ]),
  subject('06', '06 Brand Management and Marketing Communications', 'Brand and Communications', [
    {lessons: [
      ['01', 'Brand Identity and Equity', 'I separated the brand’s intended identity, customer recognition, associations and behavior.'],
      ['02', 'Brand Positioning', 'I compared the desired association with a rival using dated evidence and a result that would change the position.'],
    ], decision: ['m11', 'M11 · Position the brand with evidence',
      'I compared the RoomReady guide with the closest alternative and distinguished a feature from demonstrated preference.',
      'I recorded one supportable brand claim and a check that could change it.']},
    {lessons: [
      ['03', 'Messaging and Communication', 'I compared two messages using the same criteria and set a verification owner for each outstanding claim.'],
      ['04', 'Campaign and Media Planning', 'I compared placement costs and reach under one budget, keeping comprehension and purchases separate.'],
    ], decision: ['m12', 'M12 · Plan a campaign that can deliver',
      'I chose a provisional placement plan using reach, overlap, cost and the supported promise.',
      'I stated the stock and participation checks and how to tell comprehension from a purchase effect.']},
  ], [
    'I linked a supported brand position to a message and channel plan.',
    'I named the publishing checks and what measure would justify revising the campaign.',
  ]),
  subject('07', '07 Pricing and Revenue Models', 'Pricing and Revenue Models', [
    {lessons: [
      ['01', 'Cost Competition and Value', 'I identified who pays and retains the price, who funds the discount and which costs vary.'],
      ['02', 'Willingness to Pay and Elasticity', 'I calculated midpoint elasticity, revenue and contribution and separated stated value from observed purchases.'],
    ], decision: ['m13', 'M13 · Price and contribution',
      'I reconciled the change in sales, revenue and contribution after the price moved.',
      'I identified what else might explain the change and set a condition for restoring the old price.']},
    {lessons: [
      ['03', 'Pricing and Packaging', 'I compared unit and bundle contributions using capacity, switching and avoidable costs.'],
      ['04', 'Promotions and Discounts', 'I calculated break-even units for the discount and separated incremental demand from purchases brought forward.'],
    ], decision: ['m14', 'M14 · Compare package and discount terms',
      'I calculated contribution by party under the proposed menu and discount scenarios.',
      'I included route capacity and named the evidence needed to separate new buyers from switching.']},
  ], [
    'I compared price or package options on a consistent unit and stated who funds each benefit.',
    'I calculated break-even within capacity and identified demand evidence that would reverse my choice.',
  ]),
  subject('08', '08 Distribution, Channels and Retail', 'Distribution Channels and Retail', [
    {lessons: [
      ['01', 'Direct and Indirect Channels', 'I drew a direct and partner route with product, money, information and service flows.'],
      ['02', 'Channel Economics', 'I reconciled price, transfers and real variable costs over the same horizon for each route.'],
    ], decision: ['m15', 'M15 · Manage an online return at a dealer',
      'I traced who receives the return, owns the complaint and bears the service cost.',
      'I defended a route after reconciling the economics and service obligation of both parties.']},
    {lessons: [
      ['03', 'Retail and Trade Marketing', 'I reconciled receipts, shopper sales, returns and inventory and explained the incentive’s target.'],
      ['04', 'Partner and Distributor Management', 'I proposed a support change with an accountable owner, shared cost, measured outcome and review date.'],
    ], decision: ['m16', 'M16 · Check what a trade reward changes',
      'I reconciled the receipt incentive with stock and sell-through.',
      'I chose a partner response and named what would show a change in actual customer demand.']},
  ], [
    'I mapped the chosen route, return owner, partner costs and capacity limits.',
    'I reconciled a stock or service result and named a decision to revisit if a partner term changes.',
  ]),
  subject('09', '09 Digital Marketing, Growth and Customer Retention', 'Digital Growth and Retention', [
    {lessons: [
      ['01', 'Digital Channel Selection', 'I chose a channel with a defined action, deduplication rule and usable route for someone who refuses tracking.'],
      ['02', 'Funnel and Conversion Analysis', 'I calculated stage rates from distinct records and kept unmatched or unknown outcomes visible.'],
    ], decision: ['m17', 'M17 · Compare digital acquisition routes',
      'I chose a channel using the current audience, price, response and handoff evidence.',
      'I accounted for overlap, missing outcomes and a service route without personalized tracking.']},
    {lessons: [
      ['03', 'Retention and Loyalty', 'I defined retention and repurchase using eligible customers, distinct counts, time limits and costs.'],
      ['04', 'Growth Experiments', 'I saved the reminder assignment, outcome window, metric, safeguard and spending threshold before scoring results.'],
    ], decision: ['m18', 'M18 · Test retention with a comparison',
      'I calculated the purchase difference using assigned households and compared it with the spending rule.',
      'I kept both intervals and the original counts for M19 and explained why an unclear safeguard can require a hold.']},
  ], [
    'I linked an acquisition route to the funnel and preserved the retention cohort and outcome window.',
    'I set a spending and safeguard rule in advance and recorded what evidence would let the next decision proceed.',
  ]),
  subject('10', '10 Marketing Analytics and Customer Economics', 'Analytics and Customer Economics', [
    {lessons: [
      ['01', 'Metrics and Dashboards', 'I set the cohort, period, owner and action threshold for a metric and recomputed its claim.'],
      ['02', 'Attribution and Incrementality', 'I compared assigned groups and kept last-click credit and delivery separate from incremental outcomes.'],
    ], decision: ['m19', 'M19 · Reconcile the reminder claim',
      'I reconciled the assigned, delivered, credited and purchased counts for the same reminder test.',
      'I applied the cost, outcome and complaint rules and wrote a defensible headline.']},
    {lessons: [
      ['03', 'CAC Lifetime Value and Payback', 'I calculated discounted contribution and payback from the original cohort and subtracted acquisition cost once.'],
      ['04', 'Budgets and Profitability', 'I compared complete budget options and marginal tranches after cost, reach, overlap and capacity.'],
    ], decision: ['m20', 'M20 · Defend the next budget choice',
      'I kept the tested reminder, descriptive cohorts and planning curve separate when comparing investments.',
      'I chose what to fund or hold and stated the evidence threshold for the next tranche.']},
  ], [
    'I separated credited revenue, total sales and comparison-based contribution and calculated discounted cohort value.',
    'I compared whole and staged budgets and recorded the release, hold and reallocation thresholds.',
  ]),
  subject('11', '11 Consumer Marketing - B2C Applications', 'Consumer Marketing', [
    {lessons: [
      ['01', 'Consumer Segmentation', 'I compared two consumer groups and recalculated reach and orders using actual stocking.'],
      ['02', 'Consumer Brand and Pricing', 'I reconciled the offer and price with manufacturer and retailer contribution and support limits.'],
    ], decision: ['m21', 'M21 · Revisit the target after a stocking change',
      'I recalculated reach and purchase expectations with the outlet audit while holding the other claims fixed.',
      'I preserved both full-route and current-route rankings and identified evidence that could restore the alternative.']},
    {lessons: [
      ['03', 'Consumer Distribution', 'I compared direct and partner routes and specified common service levels, returns and ownership.'],
      ['04', 'Consumer Campaigns and Loyalty', 'I separated trial, successful use and later purchase and applied the cohort comparison to a spending choice.'],
    ], decision: ['m22', 'M22 · Choose a consumer route and campaign',
      'I compared capacity and contribution for both parties under the direct, dealer and split offers.',
      'I defended a customer return path and identified what the separate campaign evidence can justify.']},
  ], [
    'I revised the supported consumer target after a reach change and reconciled both parties’ economics.',
    'I recorded the service promise, purchase evidence and the condition that restores the alternative.',
  ]),
  subject('12', '12 Business Marketing - B2B Applications', 'Business Marketing', [
    {lessons: [
      ['01', 'B2B Segmentation and Ideal Customer Profile', 'I compared organization types on fit, readiness, cost to serve and available starting capacity.'],
      ['02', 'Organisational Value Proposition', 'I mapped the buyer, user and procurement or security role to a benefit, objection and proof requirement.'],
    ], decision: ['m23', 'M23 · Choose an account cohort',
      'I compared first-year contribution and unused budget while charging for every contacted firm.',
      'I explained which implementation constraint or missing evidence would change my account choice.']},
    {lessons: [
      ['03', 'B2B Demand Generation', 'I computed distinct-account funnel rates and recorded a handoff with a readiness check.'],
      ['04', 'B2B Partners and Customer Success', 'I calculated workflow completion, renewal and support cost by eligible cohort and named a post-sale owner.'],
    ], decision: ['m24', 'M24 · Judge handoff and onboarding',
      'I kept sales handoff denominators separate from the signed-account intake and computed route outcomes.',
      'I chose what B17 needs next and distinguished descriptive onboarding results from a causal route conclusion.']},
  ], [
    'I wrote the account profile, allocated roles and recorded one accepted and one returned sales handoff.',
    'I specified a post-sale owner, measurable milestone, early warning and evidence needed to validate route differences.',
  ]),
  subject('13', '13 Go-to-Market Strategy and Marketing in the AI Era', 'Go-to-Market and AI', [
    {lessons: [
      ['01', 'AI-Assisted Research and Creative Work', 'I verified a source and calculation, then recorded an accepted correction and a rejected AI suggestion.'],
      ['02', 'Evaluating AI Outputs and Customer Discovery', 'I compared dated answers to one buyer question and set a buyer-level test before reallocating spend.'],
    ], decision: ['m25', 'M25 · Decide what the AI evidence supports',
      'I verified the available source, wrote a narrower claim and identified what still needs buyer evidence.',
      'I kept the two budgets separate and explained what would change my human decision.']},
    {lessons: [
      ['03', 'Market Entry and Go-to-Market', 'I compared entry options with a budget, capacity gates, dated owners and a fallback.'],
      ['04', 'Integrated Marketing Plan', 'I reconciled the target, offer, route and economics and recorded one test with a threshold and an owner.'],
    ], decision: ['m26', 'M26 · Stage the market entry',
      'I compared the options under the original Nadi budget and named the condition for releasing the pilot.',
      'I changed the plan after the dealer availability revision and recorded the stop or reallocation rule.']},
  ], [
    'I assembled the strategy with dated sources, a B2C/B2B comparison and a reconciled budget and test.',
    'I included the independent food-route transfer and scored the plan against the final rubric before revising.',
  ]),
];

const courseChecks = [
  ['01 Marketing Foundations/01.03 - Marketing - Business and Revenue Models', 'check-a', 'Check A · Value capture', 'I showed the money and contributions each party receives before and after the discount.'],
  ['02 Marketing Research/02.04 - Marketing - Surveys and Interpretation', 'check-b', 'Check B · Research pilot', 'I piloted screening and wording, recorded a skipped answer and compared what people said with what they did.'],
  ['05 Product and Service Strategy/05.01 - Marketing - Product and Service Offerings', 'check-c', 'Check C · Service recovery', 'I recalculated cost and staff time when failures doubled and named a recovery owner and confirmation.'],
  ['06 Brand Management and Marketing Communications/06.00 - Marketing - Brand and Communications', 'check-f-claim', 'Check F · Responsible claims', 'I corrected the claim, preserved accessible formats and named the complaint owner.'],
  ['07 Pricing and Revenue Models/07.02 - Marketing - Willingness to Pay and Elasticity', 'check-d', 'Check D · Price research', 'I distinguished a stated ceiling, a priced choice and a paid record before proposing a fixed-offer test.'],
  ['08 Distribution, Channels and Retail/08.02 - Marketing - Channel Economics', 'check-e', 'Check E · Channel receipts', 'I reconciled the spread, rebate, freight, returns and production cost without double counting.'],
  ['09 Digital Marketing, Growth and Customer Retention/09.00 - Marketing - Digital Growth and Retention', 'check-f-access', 'Check F · Service after tracking refusal', 'I preserved the service for people refusing tracking and traced which identifiers stop going to ad profiles.'],
  ['10 Marketing Analytics and Customer Economics/10.04 - Marketing - Budgets and Profitability', 'check-h', 'Check H · Incremental return', 'I calculated break-even for both lift assumptions and identified unresolved reach or delivery evidence.'],
  ['10 Marketing Analytics and Customer Economics/10.00 - Marketing - Analytics and Customer Economics', 'check-g', 'Check G · Discounted cohort value', 'I discounted both cohorts, subtracted acquisition cost once and used the original customer base.'],
  ['13 Go-to-Market Strategy and Marketing in the AI Era/13.04 - Marketing - Integrated Marketing Plan', 'food-route', 'Independent food-route transfer', 'I calculated route contribution before and after the return-cost change and explained which claims still require observed purchases.'],
  ['00.03 - Marketing - Overall Roadmap', 'final-assessment', 'Final strategy assessment',
    'I verified each of the four scoring dimensions meets the minimum after any revisions.',
    'I checked every deliverable, including the independent transfer, AI evidence log and reconciled budget.',
    'I saved the dated decision, launch owner, resource trade-off and next review trigger.'],
];

export const marketingChapters = [...modules, {
  title: 'Independent checks and final assessment',
  topics: courseChecks.map(([docId, key, title, ...labels]) => topic(docId, key, title, labels, true)),
}];
