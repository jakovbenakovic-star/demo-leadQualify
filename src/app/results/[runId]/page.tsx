"use client";

import { useEffect, useState, useRef, use } from "react";
import { useRealtimeRun } from "@trigger.dev/react-hooks";
import Link from "next/link";
import { RunStatus } from "@/components/run-status";
import { QualificationResultView } from "@/components/qualification-result";
import { saveQualification } from "@/app/actions/save-qualification";
import type { QualificationResult } from "@/lib/schemas/qualification";
import type { LeadInput } from "@/lib/schemas/lead";
import type { qualifyLeadTask } from "@/trigger/qualify-lead";

const backLinkClasses =
  "inline-flex items-center gap-1 text-xs text-text-muted hover:text-text-secondary transition-colors font-mono tracking-wide uppercase";

function PageShell({
  children,
  centered = false,
}: {
  children: React.ReactNode;
  centered?: boolean;
}) {
  return (
    <main className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[700px] h-[700px] rounded-full bg-accent/[0.03] blur-[120px]" />
      </div>
      <div
        className={`relative z-10 ${centered ? "flex min-h-screen flex-col items-center justify-center px-6" : "mx-auto max-w-2xl px-6 pt-12 pb-16"}`}
      >
        {children}
      </div>
    </main>
  );
}

export default function ResultsPage({
  params,
}: {
  params: Promise<{ runId: string }>;
}) {
  const { runId } = use(params);
  const [token, setToken] = useState<string | null>(null);
  const [tokenLoaded, setTokenLoaded] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem(`token:${runId}`);
    setToken(stored);
    setTokenLoaded(true);
  }, [runId]);

  if (!tokenLoaded) {
    return (
      <PageShell centered>
        <RunStatus status="QUEUED" />
      </PageShell>
    );
  }

  if (!token) {
    return (
      <PageShell centered>
        <p className="text-text-secondary text-sm mb-4">
          Session expired or invalid link.
        </p>
        <Link href="/" className={backLinkClasses}>
          &larr; Back
        </Link>
      </PageShell>
    );
  }

  return <ResultsContent runId={runId} token={token} />;
}

function ResultsContent({ runId, token }: { runId: string; token: string }) {
  const { run, error } = useRealtimeRun<typeof qualifyLeadTask>(runId, {
    accessToken: token,
  });
  const savedRef = useRef(false);

  useEffect(() => {
    if (run?.isCompleted && run.output && !savedRef.current) {
      savedRef.current = true;
      const leadJson = sessionStorage.getItem(`lead:${runId}`);
      if (leadJson) {
        const leadInput: LeadInput = JSON.parse(leadJson);
        const result = run.output as QualificationResult;
        saveQualification(leadInput, result, runId)
          .then(() => {
            sessionStorage.removeItem(`lead:${runId}`);
            sessionStorage.removeItem(`token:${runId}`);
          })
          .catch(console.error);
      }
    }
  }, [run, runId]);

  if (error) {
    return (
      <PageShell centered>
        <p className="text-error text-sm mb-4">
          Something went wrong loading results.
        </p>
        <Link href="/" className={backLinkClasses}>
          &larr; Try again
        </Link>
      </PageShell>
    );
  }

  if (!run) {
    return (
      <PageShell centered>
        <RunStatus status="QUEUED" />
      </PageShell>
    );
  }

  if (run.isFailed || run.isCancelled) {
    const errorMessage =
      run.isFailed && "error" in run && run.error
        ? String(
            typeof run.error === "object" && "message" in run.error
              ? run.error.message
              : run.error
          )
        : null;

    return (
      <PageShell centered>
        <RunStatus status={run.isFailed ? "FAILED" : "CANCELED"} />
        {errorMessage && (
          <p className="mt-4 max-w-md text-center text-xs text-text-muted font-mono break-words">
            {errorMessage}
          </p>
        )}
        <Link href="/" className={`${backLinkClasses} mt-6`}>
          &larr; Try again
        </Link>
      </PageShell>
    );
  }

  if (run.isCompleted && run.output) {
    const result = run.output as QualificationResult;
    return (
      <PageShell>
        <Link href="/" className={`${backLinkClasses} mb-10`}>
          &larr; New analysis
        </Link>
        <QualificationResultView result={result} />
      </PageShell>
    );
  }

  return (
    <PageShell centered>
      <RunStatus status={run.status} />
    </PageShell>
  );
}
