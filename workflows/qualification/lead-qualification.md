# Lead Qualification Workflow

## Overview

This workflow defines how the AI Lead Qualifier processes and evaluates a sales lead from form submission to final qualification result.

## Input Fields

The user provides the following information about a lead:

| Field | Type | Description |
|-------|------|-------------|
| Company Name | text | Name of the prospect company |
| Industry | select | Industry vertical (SaaS, Healthcare, Finance, E-commerce, Manufacturing, Education, Other) |
| Company Size | select | Number of employees (1-10, 11-50, 51-200, 201-1000, 1000+) |
| Budget Range | select | Estimated budget ($0-5k, $5k-25k, $25k-100k, $100k-500k, $500k+) |
| Timeline | select | Expected decision timeline (Immediate, 1-3 months, 3-6 months, 6-12 months, 12+ months) |
| Decision Maker Role | text | Title/role of the person involved (e.g., CTO, VP Engineering, Founder) |
| Pain Points | textarea | Description of the problems the lead is trying to solve |
| Current Solution | textarea | What they currently use (if anything) |

## Workflow Steps

### Step 1: Validate Input
- Ensure all required fields are present
- Sanitize text inputs

### Step 2: AI Analysis
The trigger.dev task sends the lead data to Claude API with a structured prompt that:
1. Analyzes each field against the scoring criteria (see `scoring-criteria.md`)
2. Evaluates the lead holistically
3. Produces a qualification score (1-100)
4. Assigns a tier: Hot, Warm, or Cold (see `qualification-rules.md`)
5. Generates reasoning for the score
6. Suggests next steps

### Step 3: Return Result
The task returns a structured result containing:
- **Score** (1-100)
- **Tier** (Hot / Warm / Cold)
- **Summary** — One-line qualification summary
- **Reasoning** — Detailed breakdown of why this score was assigned
- **Strengths** — Positive signals identified
- **Concerns** — Risk factors or red flags
- **Next Steps** — Recommended actions for the sales team
