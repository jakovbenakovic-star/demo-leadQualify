import { z } from "zod";

export const INDUSTRIES = [
  "SaaS",
  "Healthcare",
  "Finance",
  "E-commerce",
  "Manufacturing",
  "Education",
  "Other",
] as const;

export const COMPANY_SIZES = [
  "1-10",
  "11-50",
  "51-200",
  "201-1000",
  "1000+",
] as const;

export const BUDGET_RANGES = [
  "$0-5k",
  "$5k-25k",
  "$25k-100k",
  "$100k-500k",
  "$500k+",
] as const;

export const TIMELINES = [
  "Immediate",
  "1-3 months",
  "3-6 months",
  "6-12 months",
  "12+ months",
] as const;

export const leadSchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  industry: z.enum(INDUSTRIES),
  companySize: z.enum(COMPANY_SIZES),
  budgetRange: z.enum(BUDGET_RANGES),
  timeline: z.enum(TIMELINES),
  decisionMakerRole: z.string().min(1, "Decision maker role is required"),
  painPoints: z.string().min(1, "Pain points are required"),
  businessImpact: z.string().optional().default(""),
  currentSolution: z.string().optional().default(""),
});

export type LeadInput = z.infer<typeof leadSchema>;
