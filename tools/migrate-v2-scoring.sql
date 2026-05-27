-- Scoring System v2: Add new columns to qualifications table
-- Run this in the Supabase SQL Editor before using the updated app

ALTER TABLE qualifications
  ADD COLUMN IF NOT EXISTS business_impact text DEFAULT '',
  ADD COLUMN IF NOT EXISTS estimated_annual_value text DEFAULT '',
  ADD COLUMN IF NOT EXISTS pain_assessment text DEFAULT '',
  ADD COLUMN IF NOT EXISTS score_breakdown jsonb;
