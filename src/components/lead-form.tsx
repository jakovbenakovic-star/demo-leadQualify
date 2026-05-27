"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  qualifyLead,
  type QualifyLeadState,
} from "@/app/actions/qualify-lead";
import {
  INDUSTRIES,
  COMPANY_SIZES,
  BUDGET_RANGES,
  TIMELINES,
} from "@/lib/schemas/lead";

const inputClasses =
  "w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/50 outline-none transition-all focus:border-accent/50 focus:ring-1 focus:ring-accent/20 hover:border-border-hover";

const labelClasses =
  "block text-[10px] font-medium uppercase tracking-[0.15em] text-text-muted font-mono mb-1.5";

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;
  return <p className="mt-1 text-[11px] text-error">{errors[0]}</p>;
}

function SelectField({
  name,
  label,
  options,
  errors,
}: {
  name: string;
  label: string;
  options: readonly string[];
  errors?: string[];
}) {
  return (
    <div>
      <label htmlFor={name} className={labelClasses}>
        {label}
      </label>
      <select id={name} name={name} className={inputClasses} defaultValue="">
        <option value="" disabled>
          Select…
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <FieldError errors={errors} />
    </div>
  );
}

export function LeadForm() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState<
    QualifyLeadState,
    FormData
  >(qualifyLead, null);

  useEffect(() => {
    if (state?.runId && state?.publicAccessToken) {
      sessionStorage.setItem(`token:${state.runId}`, state.publicAccessToken);
      if (state.leadInput) {
        sessionStorage.setItem(
          `lead:${state.runId}`,
          JSON.stringify(state.leadInput)
        );
      }
      router.push(`/results/${state.runId}`);
    }
  }, [state, router]);

  return (
    <form action={formAction} className="flex flex-col gap-8">
      {state?.error && (
        <div className="rounded-lg border border-error/20 bg-error/5 px-4 py-3 text-sm text-error">
          {state.error}
        </div>
      )}

      <section>
        <h2 className="text-[10px] font-medium uppercase tracking-[0.2em] text-text-muted font-mono mb-5">
          Company
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="companyName" className={labelClasses}>
              Name
            </label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              placeholder="Acme Corp"
              className={inputClasses}
            />
            <FieldError errors={state?.fieldErrors?.companyName} />
          </div>
          <SelectField
            name="industry"
            label="Industry"
            options={INDUSTRIES}
            errors={state?.fieldErrors?.industry}
          />
          <SelectField
            name="companySize"
            label="Size"
            options={COMPANY_SIZES}
            errors={state?.fieldErrors?.companySize}
          />
          <SelectField
            name="budgetRange"
            label="Budget"
            options={BUDGET_RANGES}
            errors={state?.fieldErrors?.budgetRange}
          />
        </div>
      </section>

      <div className="h-px bg-border" />

      <section>
        <h2 className="text-[10px] font-medium uppercase tracking-[0.2em] text-text-muted font-mono mb-5">
          Qualification
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectField
            name="timeline"
            label="Timeline"
            options={TIMELINES}
            errors={state?.fieldErrors?.timeline}
          />
          <div>
            <label htmlFor="decisionMakerRole" className={labelClasses}>
              Decision Maker
            </label>
            <input
              type="text"
              id="decisionMakerRole"
              name="decisionMakerRole"
              placeholder="VP of Engineering"
              className={inputClasses}
            />
            <FieldError errors={state?.fieldErrors?.decisionMakerRole} />
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-4">
          <div>
            <label htmlFor="painPoints" className={labelClasses}>
              Pain Points
            </label>
            <textarea
              id="painPoints"
              name="painPoints"
              rows={3}
              placeholder="What specific problem needs solving? What happens if it's not solved?"
              className={`${inputClasses} resize-none`}
            />
            <FieldError errors={state?.fieldErrors?.painPoints} />
          </div>
          <div>
            <label htmlFor="businessImpact" className={labelClasses}>
              Business Impact{" "}
              <span className="normal-case tracking-normal text-text-muted/50">
                — optional
              </span>
            </label>
            <textarea
              id="businessImpact"
              name="businessImpact"
              rows={2}
              placeholder="What is this problem costing you? (e.g., $50k/month in manual labor, 30% customer churn)"
              className={`${inputClasses} resize-none`}
            />
          </div>
          <div>
            <label htmlFor="currentSolution" className={labelClasses}>
              Current Solution{" "}
              <span className="normal-case tracking-normal text-text-muted/50">
                — optional
              </span>
            </label>
            <textarea
              id="currentSolution"
              name="currentSolution"
              rows={2}
              placeholder="What are they using today?"
              className={`${inputClasses} resize-none`}
            />
          </div>
        </div>
      </section>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-text-primary text-background px-6 py-3 text-sm font-semibold tracking-wide transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
      >
        {pending ? (
          <span className="inline-flex items-center justify-center gap-2">
            <span className="h-3.5 w-3.5 rounded-full border-2 border-background/30 border-t-background animate-spin" />
            Analyzing
          </span>
        ) : (
          "Analyze Lead"
        )}
      </button>
    </form>
  );
}
