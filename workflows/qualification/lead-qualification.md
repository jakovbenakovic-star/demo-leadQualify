# Lead Qualification Workflow v2

## Overview

This workflow defines how the AI Lead Qualifier processes and evaluates a sales lead from form submission to final qualification result. V2 focuses on financial impact, pain point quality, and money on the table.

## Input Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| Company Name | text | Yes | Name of the prospect company |
| Industry | select | Yes | Industry vertical (SaaS, Healthcare, Finance, E-commerce, Manufacturing, Education, Other) |
| Company Size | select | Yes | Number of employees (1-10, 11-50, 51-200, 201-1000, 1000+) |
| Budget Range | select | Yes | Estimated budget ($0-5k, $5k-25k, $25k-100k, $100k-500k, $500k+) |
| Timeline | select | Yes | Expected decision timeline (Immediate, 1-3 months, 3-6 months, 6-12 months, 12+ months) |
| Decision Maker Role | text | Yes | Title/role of the person involved (e.g., CTO, VP Engineering, Founder) |
| Pain Points | textarea | Yes | Description of the specific problems the lead is trying to solve and what happens if unsolved |
| Business Impact | textarea | No | What the problem is costing them (e.g., "$50k/month in manual labor", "30% customer churn") |
| Current Solution | textarea | No | What they currently use (if anything) |

## Workflow Steps

### Step 1: Validate Input
- Ensure all required fields are present
- Sanitize text inputs

### Step 2: AI Analysis (Financial-Impact-First)
The trigger.dev task sends the lead data to Claude API with a structured prompt that:
1. Evaluates Financial Impact & Value first (budget + cost of inaction = "money on the table")
2. Assesses Pain Severity with ruthless honesty — vague pain is scored low
3. Evaluates Buying Authority & Timeline as a combined matrix
4. Checks Solution Readiness signals
5. Factors in Organizational Signal as a tiebreaker
6. Applies penalty/bonus rules (no-pain cap, enterprise floor, urgency bonus)
7. Estimates the annual business value at stake
8. Produces a blunt pain assessment
9. Assigns tier: Hot (80-100), Warm (50-79), Cold (0-49)
10. Generates reasoning, strengths, concerns, and next steps

### Step 3: Return Result
The task returns a structured result containing:
- **Score** (0-100)
- **Tier** (Hot / Warm / Cold)
- **Summary** — One-line qualification summary focusing on financial opportunity and primary risk
- **Estimated Annual Value** — The "money on the table" estimate
- **Pain Assessment** — Blunt 1-2 sentence assessment of pain quality
- **Score Breakdown** — Per-dimension scores (Financial Impact, Pain Severity, Authority & Timeline, Solution Readiness, Org Signal)
- **Reasoning** — Detailed breakdown of how each dimension was scored
- **Strengths** — Positive signals identified
- **Concerns** — Risk factors or red flags
- **Next Steps** — Recommended actions for the sales team
