"use client";

import type { QualificationResult } from "@/lib/schemas/qualification";
import { ScoreGauge } from "./score-gauge";

export function QualificationResultView({
  result,
}: {
  result: QualificationResult;
}) {
  return (
    <div className="flex flex-col gap-10 w-full max-w-2xl mx-auto">
      <div className="animate-fade-in-up flex justify-center pt-4">
        <ScoreGauge score={result.score} tier={result.tier} />
      </div>

      <div
        className="animate-fade-in-up text-center px-4"
        style={{ animationDelay: "100ms" }}
      >
        <p className="text-lg font-medium text-text-primary leading-relaxed">
          {result.summary}
        </p>
      </div>

      <div
        className="animate-fade-in-up rounded-xl border border-border bg-surface p-6"
        style={{ animationDelay: "200ms" }}
      >
        <h3 className="text-[10px] font-medium uppercase tracking-[0.15em] text-text-muted font-mono mb-3">
          Reasoning
        </h3>
        <p className="text-sm text-text-secondary leading-relaxed whitespace-pre-line">
          {result.reasoning}
        </p>
      </div>

      <div
        className="animate-fade-in-up grid grid-cols-1 md:grid-cols-2 gap-4"
        style={{ animationDelay: "300ms" }}
      >
        <div className="rounded-xl border border-border bg-surface p-6">
          <h3 className="text-[10px] font-medium uppercase tracking-[0.15em] text-success font-mono mb-4">
            Strengths
          </h3>
          <ul className="space-y-2.5">
            {result.strengths.map((s, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm">
                <span className="mt-0.5 text-success shrink-0 font-mono text-xs">+</span>
                <span className="text-text-secondary">{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-border bg-surface p-6">
          <h3 className="text-[10px] font-medium uppercase tracking-[0.15em] text-tier-warm font-mono mb-4">
            Concerns
          </h3>
          <ul className="space-y-2.5">
            {result.concerns.map((c, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm">
                <span className="mt-0.5 text-tier-warm shrink-0 font-mono text-xs">!</span>
                <span className="text-text-secondary">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className="animate-fade-in-up rounded-xl border border-border bg-surface p-6"
        style={{ animationDelay: "400ms" }}
      >
        <h3 className="text-[10px] font-medium uppercase tracking-[0.15em] text-accent font-mono mb-4">
          Next Steps
        </h3>
        <ol className="space-y-3">
          {result.nextSteps.map((step, i) => (
            <li key={i} className="flex items-start gap-3 text-sm">
              <span className="text-accent font-mono text-xs tabular-nums shrink-0 pt-0.5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-text-secondary">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
