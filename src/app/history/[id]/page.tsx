import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { QualificationResultView } from "@/components/qualification-result";
import type { QualificationResult } from "@/lib/schemas/qualification";

export default async function HistoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data } = await supabase
    .from("qualifications")
    .select("*")
    .eq("id", id)
    .single();

  if (!data) notFound();

  const result: QualificationResult = {
    score: data.score,
    tier: data.tier as "Hot" | "Warm" | "Cold",
    summary: data.summary,
    reasoning: data.reasoning,
    estimatedAnnualValue: data.estimated_annual_value ?? "",
    painAssessment: data.pain_assessment ?? "",
    scoreBreakdown: data.score_breakdown ?? {
      financialImpact: 0,
      painSeverity: 0,
      buyingAuthorityTimeline: 0,
      solutionReadiness: 0,
      organizationalSignal: 0,
    },
    strengths: data.strengths as string[],
    concerns: data.concerns as string[],
    nextSteps: data.next_steps as string[],
  };

  return (
    <main className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[700px] h-[700px] rounded-full bg-accent/[0.03] blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-2xl px-6 pt-12 pb-16">
        <div className="flex items-center gap-4 mb-10">
          <Link
            href="/history"
            className="inline-flex items-center gap-1 text-xs text-text-muted hover:text-text-secondary transition-colors font-mono tracking-wide uppercase"
          >
            &larr; History
          </Link>
          <span className="text-xs text-text-muted">&middot;</span>
          <span className="text-xs text-text-muted font-mono">
            {data.company_name}
          </span>
        </div>

        <QualificationResultView result={result} />
      </div>
    </main>
  );
}
