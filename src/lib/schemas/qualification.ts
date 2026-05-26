import { z } from "zod";

export const TIERS = ["Hot", "Warm", "Cold"] as const;

export const qualificationSchema = z.object({
  score: z.number().min(1).max(100),
  tier: z.enum(TIERS),
  summary: z.string(),
  reasoning: z.string(),
  strengths: z.array(z.string()),
  concerns: z.array(z.string()),
  nextSteps: z.array(z.string()),
});

export type QualificationResult = z.infer<typeof qualificationSchema>;
