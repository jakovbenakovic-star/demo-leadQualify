import { z } from "zod";

export const TIERS = ["Hot", "Warm", "Cold"] as const;

export const scoreBreakdownSchema = z.object({
  financialImpact: z.number().min(0).max(30),
  painSeverity: z.number().min(0).max(25),
  buyingAuthorityTimeline: z.number().min(0).max(20),
  solutionReadiness: z.number().min(0).max(15),
  organizationalSignal: z.number().min(0).max(10),
});

export const qualificationSchema = z.object({
  score: z.number().min(0).max(100),
  tier: z.enum(TIERS),
  summary: z.string(),
  reasoning: z.string(),
  estimatedAnnualValue: z.string(),
  painAssessment: z.string(),
  scoreBreakdown: scoreBreakdownSchema,
  strengths: z.array(z.string()),
  concerns: z.array(z.string()),
  nextSteps: z.array(z.string()),
});

export type ScoreBreakdown = z.infer<typeof scoreBreakdownSchema>;
export type QualificationResult = z.infer<typeof qualificationSchema>;
