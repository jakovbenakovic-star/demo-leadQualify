# W — Workflows & Instructions

This folder contains the business logic playbooks for the AI Lead Qualifier. These are human-readable markdown documents that define **how** leads get qualified — not executable code.

## Structure

- `qualification/lead-qualification.md` — Step-by-step qualification workflow
- `qualification/scoring-criteria.md` — Scoring rubric (1-100 scale, tier definitions)
- `qualification/qualification-rules.md` — Business rules for Hot/Warm/Cold classification

## Purpose

The Agent (Claude Code) reads these documents to understand the qualification logic when building and iterating on the trigger.dev tasks and prompt templates. Update these files when business rules change — the code should follow the workflows, not the other way around.
