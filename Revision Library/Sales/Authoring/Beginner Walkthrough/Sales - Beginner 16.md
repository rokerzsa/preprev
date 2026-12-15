# 16 · Sales Analytics and Economics

[[Sales - Beginner Walkthrough|Beginner walkthrough]] · [[16.00 - Sales - Sales Analytics and Economics|Subject overview]] · [[Sales - Engagement 16|Engagement review]]

**Simulated first pass** · The first answers below illustrate possible reasoning. P1 means a likely wrong decision or blocked task. P2 means a likely hesitation. P3 means attention may drift.

## M46 · Analysing Sales Performance and Conversion

[[00.04 - Sales - Syllabus#M46 · Analysing Sales Performance and Conversion|Module task]] · **Putting it together** — The source mix explains the arithmetic. Before writing the manager brief, have me show how two unchanged win rates can generate three fewer wins.

### 16.01 · Funnel performance measures

**P2 · Explanation** · [[16.01 - Sales - Funnel performance measures#Compare the two-source M46 case|Compare the two-source M46 case]]

*First attempt* — “I averaged 20% and 10% to get 15% in both periods.”

**Where I hesitate** — The source breakdown reveals denominators and completed rates together. A plain average feels reasonable until I count people.

**Change to try** — Use ten tokens with eight referral and two outbound in one round, then swap the mix. Rebuild wins using the original counts of 40 and 10.

**Implemented** — Add a ten-token mix rehearsal before the actual two-period source table.

**Recheck** — Check that a mix shift can change the aggregate rate while 20% referral and 10% outbound rates stay constant, and keep sample tokens separate from case counts.

### 16.02 · Explaining performance changes

**P1 · Confusion** · [[16.02 - Sales - Explaining performance changes#Decompose the overall rate|Decompose the overall rate]]

*First attempt* — “I thought three wins had been reversed on the original enquiries.”

**Where I hesitate** — “The same 50 enquiries” suggests tracking one set twice. The periods actually have 50 each and different source counts.

**Change to try** — Say “50 enquiries in each period”. Ask whether the records establish the identity of individual enquiries before interpreting the drop.

**Implemented** — Label P1 and P2 as separate samples and say equal sample sizes do not establish paired people.

**Recheck** — Check that the learner explains the source mix shift while treating within-source rates and unmatched cohorts accurately.

## M47 · Understanding Sales and Customer Economics

[[00.04 - Sales - Syllabus#M47 · Understanding Sales and Customer Economics|Module task]] · **Putting it together** — Averages become a story about one customer very quickly. Ask me to name the assumption that lets a campaign average stand in for this customer’s cost.

### 16.03 · Customer acquisition cost

**P2 · Confusion** · [[16.03 - Sales - Customer acquisition cost#Can two renewals make acquisition cheaper?|Can two renewals make acquisition cheaper?]]

*First attempt* — “I removed renewals and divided by five, even after one acquisition moved periods.”

**Where I hesitate** — New versus existing and inside versus outside the time window are separate filters.

**Change to try** — Give each record two tick boxes. Ask whether the same ₹30,000 still belongs with the four remaining customers before calculating.

**Implemented** — Add independent checkboxes for whether each record is a new acquisition and inside the campaign window.

**Recheck** — Check that existing renewals and out-of-window customers are excluded and the ₹30,000 spend is divided only by the matched four in the sensitivity case.

### 16.04 · Payback and customer contribution

**P2 · Explanation** · [[16.04 - Sales - Payback and customer contribution#Calculate the recovery point|Calculate the recovery point]]

*First attempt* — “By month six we have made ₹6,000 profit.”

**Where I hesitate** — Cumulative contribution reaches the acquisition cost at six months. A positive inflow can look like money already left over.

**Change to try** — Start the running balance at −₹6,000. Mark the balances at months four and six and ask what is still unrecovered if the customer exits.

## M48 · Evaluating Sales Decisions

[[00.04 - Sales - Syllabus#M48 · Evaluating Sales Decisions|Module task]] · **Putting it together** — I can find a number of orders that matches the baseline on paper. Require a second answer for how many can actually be delivered.

**Implemented** — Make the starting CAC balance explicit at −₹6,000 before adding monthly contribution.

**Recheck** — Check that month 4 leaves ₹2,000 unrecovered and month 6 reaches zero, with no surplus at exact payback.

### 16.05 · Contribution and discount effects

**P2 · Explanation** · [[16.05 - Sales - Contribution and discount effects#Find contribution per order|Find contribution per order]]

*First attempt* — “I reduced the ₹3,000 contribution by 10%.”

**Where I hesitate** — The percentage applies to selling price. A fixed rupee cost makes the effect on contribution much larger.

**Change to try** — Draw two price bars with the same ₹7,000 cost portion. Ask what fraction of the original ₹3,000 disappears.

**Implemented** — Retain the fixed ₹7,000 cost comparison at full price and discounted price.

**Recheck** — Check that a 10% price discount reduces contribution from ₹3,000 to ₹2,000 before channel cost, a one-third contribution reduction.

### 16.06 · Volume and capacity sensitivity

**P2 · Confusion** · [[16.06 - Sales - Volume and capacity sensitivity#Put the extra orders into delivery slots|Put the extra orders into delivery slots]]

*First attempt* — “Three orders were enough on the previous page, so I filled all three slots.”

**Where I hesitate** — The extra ₹500 fee changes the earlier break-even count. The physical limit does not change with it.

**Change to try** — Put ₹1,500 on each available slot and compare ₹4,500 with ₹6,000. Ask where a fourth order could go before accepting the discount.

**Implemented** — Retain the three-slot delivery check beside the four-order break-even calculation.

**Recheck** — Check that three discounted orders after channel fee yield ₹4,500, short of the ₹6,000 baseline, while the fourth required order exceeds capacity.

