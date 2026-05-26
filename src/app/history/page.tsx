import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

const TIER_COLORS: Record<string, { text: string; bg: string; border: string }> = {
  Hot: { text: "#EF4444", bg: "rgba(239, 68, 68, 0.25)", border: "#EF444422" },
  Warm: { text: "#F59E0B", bg: "rgba(245, 158, 11, 0.25)", border: "#F59E0B22" },
  Cold: { text: "#3B82F6", bg: "rgba(59, 130, 246, 0.25)", border: "#3B82F622" },
};

export default async function HistoryPage() {
  const supabase = await createClient();

  const { data: qualifications } = await supabase
    .from("qualifications")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[700px] h-[700px] rounded-full bg-accent/[0.03] blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-2xl px-6 pt-12 pb-16">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-xs text-text-muted hover:text-text-secondary transition-colors font-mono tracking-wide uppercase mb-10"
        >
          &larr; New analysis
        </Link>

        <div className="mb-8">
          <div className="inline-block w-8 h-0.5 bg-accent mb-4" />
          <h1 className="text-xl font-semibold tracking-tight text-text-primary">
            Qualification History
          </h1>
        </div>

        {!qualifications?.length ? (
          <p className="text-sm text-text-muted">
            No qualifications yet. Go{" "}
            <Link href="/" className="text-text-secondary hover:text-text-primary transition-colors">
              analyze a lead
            </Link>{" "}
            to get started.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {qualifications.map((q) => {
              const colors = TIER_COLORS[q.tier] ?? TIER_COLORS.Cold;
              return (
                <Link
                  key={q.id}
                  href={`/history/${q.id}`}
                  className="group rounded-lg border border-border hover:border-border-hover bg-background px-5 py-4 transition-all flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate group-hover:text-text-primary/90">
                      {q.company_name}
                    </p>
                    <p className="text-[11px] text-text-muted font-mono mt-0.5">
                      {q.industry} &middot;{" "}
                      {new Date(q.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className="text-lg font-bold tabular-nums"
                      style={{ color: colors.text }}
                    >
                      {q.score}
                    </span>
                    <span
                      className="inline-flex items-center rounded-full px-2.5 py-1 text-[9px] font-semibold tracking-[0.15em] uppercase font-mono"
                      style={{
                        color: colors.text,
                        backgroundColor: colors.bg,
                        border: `1px solid ${colors.border}`,
                      }}
                    >
                      {q.tier}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
