# Scoring Criteria v2

## Score Range: 0-100

The AI evaluates each dimension below using range-based scoring. Each dimension has explicit criteria for where within the range to score. Sub-scores must sum to the total score (before penalty/bonus adjustments).

## Dimensions

### Financial Impact & Value (Weight: 30%)
Evaluates BOTH stated budget AND implied cost of inaction — the "money on the table."

| Scenario | Points |
|----------|--------|
| Budget $500k+ with quantified financial pain | 28-30 |
| Budget $100k-500k, OR $25k-100k with strong evidence of high impact | 22-27 |
| Budget $25k-100k with moderate impact, OR $100k+ but vague on why | 15-21 |
| Budget $5k-25k, OR higher budget with no articulated impact | 8-14 |
| Budget $0-5k, "no budget yet", or zero evidence of financial consequences | 0-7 |

**Calibration:** Score at the top of a range when the lead describes quantifiable business impact (revenue loss, cost savings, headcount waste, compliance risk). Score at the bottom when the budget exists but the problem sounds like a nice-to-have.

### Pain Severity & Urgency (Weight: 25%)
The sharpest differentiator. Evaluate pain quality ruthlessly.

| Pain Level | Points |
|-----------|--------|
| Burning platform — specific, quantifiable pain with consequences of inaction | 22-25 |
| Acute pain — specific problem, business impact mentioned but not quantified | 15-21 |
| Recognized problem — generic description ("need to improve efficiency") | 7-14 |
| Exploring/curious — no clear pain, "just researching", feature shopping | 0-6 |

**Calibration:** "We want to be more efficient" and "looking to modernize" are NOT clear pain points — they score 7-14 at most. Only award 15+ for SPECIFIC problems with SPECIFIC consequences.

### Buying Authority & Timeline (Weight: 20%)
Combined matrix — decision-maker power multiplied by timeline urgency.

| Combination | Points |
|------------|--------|
| C-level/Founder + Immediate | 18-20 |
| C-level/Founder + 1-3 months, OR VP/Director + Immediate | 14-17 |
| VP/Director + 1-3 months, OR Manager + Immediate | 9-13 |
| Manager + 3-6 months, any role + 6-12 months | 4-8 |
| IC, unknown role, 12+ months, or Manager + 6+ months | 0-3 |

### Solution Readiness (Weight: 15%)

| Status | Points |
|--------|--------|
| Actively replacing — evaluated alternatives, has shortlist | 13-15 |
| Using competitor, frustrated, open to switching | 9-12 |
| Manual workarounds causing visible pain | 6-8 |
| No current solution, exploring market | 3-5 |
| Satisfied with current, "just browsing" | 0-2 |

### Organizational Signal (Weight: 10%)

| Profile | Points |
|---------|--------|
| Enterprise (1000+) in high-spend industry (Finance, Healthcare, SaaS) | 9-10 |
| Enterprise any industry, OR mid-market (201-1000) in high-spend industry | 6-8 |
| Mid-market or growth-stage (51-200) | 3-5 |
| Small team (11-50) | 1-2 |
| Micro (1-10) | 0 |

## Penalty & Bonus Rules

Applied after summing dimension scores:

- **No-Pain Cap:** Pain Severity 0-6 → cap total at 45 (Cold). No exceptions.
- **Enterprise Floor:** Company 1000+ AND budget $100k+ AND Pain Severity 7+ → minimum 55.
- **Urgency Bonus:** Immediate timeline AND budget > $25k → +5 bonus (capped at 100).
- **Research Flag:** "just researching", "academic", "exploring with no timeline" → cap at 40.
