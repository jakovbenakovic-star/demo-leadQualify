"use server";

import { createClient } from "@/lib/supabase/server";
import type { LeadInput } from "@/lib/schemas/lead";
import type { QualificationResult } from "@/lib/schemas/qualification";

export async function saveQualification(
  leadInput: LeadInput,
  result: QualificationResult,
  runId: string
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  const { data: existing } = await supabase
    .from("qualifications")
    .select("id")
    .eq("run_id", runId)
    .single();

  if (existing) {
    return { success: true };
  }

  const { error } = await supabase.from("qualifications").insert({
    user_id: user.id,
    company_name: leadInput.companyName,
    industry: leadInput.industry,
    company_size: leadInput.companySize,
    budget_range: leadInput.budgetRange,
    timeline: leadInput.timeline,
    decision_maker_role: leadInput.decisionMakerRole,
    pain_points: leadInput.painPoints,
    current_solution: leadInput.currentSolution ?? "",
    business_impact: leadInput.businessImpact ?? "",
    score: result.score,
    tier: result.tier,
    summary: result.summary,
    reasoning: result.reasoning,
    strengths: result.strengths,
    concerns: result.concerns,
    next_steps: result.nextSteps,
    estimated_annual_value: result.estimatedAnnualValue,
    pain_assessment: result.painAssessment,
    score_breakdown: result.scoreBreakdown,
    run_id: runId,
  });

  if (error) {
    console.error("Failed to save qualification:", error);
    return { error: "Failed to save qualification" };
  }

  return { success: true };
}
