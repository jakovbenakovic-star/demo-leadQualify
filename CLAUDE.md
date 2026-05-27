# AI Lead Qualifier

## Project Overview

AI-powered lead qualification app. User fills a form with lead details, clicks "Analyze", a trigger.dev task qualifies the lead via the Claude API, and results are shown in real-time on the frontend.

## WAT Framework

This project is organized using the WAT framework:

- **W (Workflows)** — `/workflows/`: Business logic playbooks, scoring criteria, and qualification rules. Human-readable markdown docs that define HOW leads get qualified. Update these when business rules change — the code follows the workflows.
- **A (Agent)** — Claude Code. Reads the workflows, uses the tools, builds and iterates on the project.
- **T (Tools)** — `/tools/`: Dev scripts and utilities (seed data, test harness, env generators). Run with `npx tsx tools/<script>.ts`.

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4
- **Backend**: trigger.dev v3 (TypeScript tasks)
- **AI**: Anthropic Claude API (`@anthropic-ai/sdk`)
- **Deployment**: Frontend on Vercel (via GitHub), tasks on trigger.dev cloud
- **Package manager**: npm
- **Language**: TypeScript (strict mode throughout)

## Architecture & Data Flow

```
Browser → Server Action → trigger.dev task → Claude API
                                ↓
Browser ← useRealtimeRun ← task completes with result
```

1. User fills lead form in browser
2. Clicks "Analyze"
3. Next.js Server Action receives form data
4. Server Action calls `tasks.trigger("qualify-lead", { payload })` and generates a `publicAccessToken` via `auth.createPublicToken()`
5. Returns `runId` + `publicAccessToken` to client
6. Client subscribes via `useRealtimeRun(runId, { accessToken })` from `@trigger.dev/react-hooks`
7. trigger.dev task runs: calls Claude API with lead data + prompt template
8. Frontend receives completed result and displays qualification (score, tier, reasoning, next steps)

## Folder Structure

```
├── CLAUDE.md
├── trigger.config.ts
├── workflows/                          # W — Business logic playbooks
│   └── qualification/
│       ├── lead-qualification.md       # Workflow steps
│       ├── scoring-criteria.md         # Scoring rubric (1-100)
│       └── qualification-rules.md      # Hot/Warm/Cold rules
├── tools/                              # T — Dev scripts & utilities
├── temp/                               # Empty scratch directory (contents git-ignored)
├── .env                                # Environment variables (git-ignored)
├── .gitignore
├── src/
│   ├── app/                            # Next.js App Router
│   │   ├── page.tsx                    # Home — lead form
│   │   ├── actions/
│   │   │   └── qualify-lead.ts         # Server Action → triggers task
│   │   └── results/[runId]/
│   │       └── page.tsx                # Real-time results page
│   ├── components/
│   │   ├── ui/                         # Generic UI components
│   │   ├── lead-form.tsx               # Lead qualification form
│   │   ├── qualification-result.tsx    # Displays result
│   │   ├── score-gauge.tsx             # Visual score indicator
│   │   └── run-status.tsx              # Real-time task status
│   ├── lib/
│   │   ├── schemas/
│   │   │   ├── lead.ts                 # Zod: lead input shape
│   │   │   └── qualification.ts        # Zod: qualification output shape
│   │   └── utils.ts
│   ├── trigger/                        # trigger.dev tasks
│   │   ├── qualify-lead.ts             # Main qualification task
│   │   ├── prompts/
│   │   │   ├── qualify-lead.ts         # System prompt template
│   │   │   └── scoring.ts             # Scoring prompt template
│   │   └── utils/
│   │       ├── ai-client.ts            # Anthropic SDK client
│   │       └── scoring.ts              # Scoring helpers
│   └── types/
│       ├── lead.ts
│       └── qualification.ts
```

## Lead Form Fields

| Field | Type | Required |
|-------|------|----------|
| Company Name | text | Yes |
| Industry | select | Yes |
| Company Size | select | Yes |
| Budget Range | select | Yes |
| Timeline | select | Yes |
| Decision Maker Role | text | Yes |
| Pain Points | textarea | Yes |
| Business Impact | textarea | No |
| Current Solution | textarea | No |

## Key Conventions

- trigger.dev tasks live in `src/trigger/`, each with a unique string ID matching its filename
- Prompt templates are TypeScript constants in `src/trigger/prompts/` (not markdown — trigger.dev bundles these reliably)
- Shared zod schemas in `src/lib/schemas/` are used by both frontend and backend
- Use Server Actions (not API Route Handlers) for triggering tasks from the frontend
- Real-time results via `useRealtimeRun` from `@trigger.dev/react-hooks`
- Form validation: zod on both client and server side

## Project Folders

- `/temp/` — Empty scratch directory for temporary files (contents git-ignored, not committed)

## Environment Variables

Stored in `.env` at the project root (git-ignored). Copy values from your dashboards:

```bash
# trigger.dev
TRIGGER_SECRET_KEY=tr_dev_xxxxx          # From trigger.dev dashboard

# Anthropic Claude API
ANTHROPIC_API_KEY=sk-ant-xxxxx           # Also set in trigger.dev dashboard for deployed tasks
```

## Commands

```bash
npm run dev                      # Start Next.js dev server
npx trigger.dev@latest dev       # Start trigger.dev dev server (run alongside Next.js)
npm run build                    # Production build
npx trigger.dev@latest deploy    # Deploy tasks to trigger.dev cloud
```

Both dev servers must run simultaneously during local development.
