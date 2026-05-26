"use server";

import { tasks } from "@trigger.dev/sdk/v3";
import { leadSchema, type LeadInput } from "@/lib/schemas/lead";
import { createClient } from "@/lib/supabase/server";
import type { qualifyLeadTask } from "@/trigger/qualify-lead";

export type QualifyLeadState = {
  runId?: string;
  publicAccessToken?: string;
  leadInput?: LeadInput;
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
} | null;

export async function qualifyLead(
  _prevState: QualifyLeadState,
  formData: FormData
): Promise<QualifyLeadState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be logged in to qualify leads." };
  }

  const raw = Object.fromEntries(formData);

  const result = leadSchema.safeParse(raw);

  if (!result.success) {
    const flat = result.error.flatten();
    return {
      error: "Please fix the highlighted fields before submitting.",
      fieldErrors: flat.fieldErrors,
    };
  }

  try {
    const handle = await tasks.trigger<typeof qualifyLeadTask>(
      "qualify-lead",
      result.data
    );

    if (!handle.publicAccessToken) {
      return { error: "Failed to start qualification. Please try again." };
    }

    return {
      runId: handle.id,
      publicAccessToken: handle.publicAccessToken,
      leadInput: result.data,
    };
  } catch {
    return { error: "Failed to start qualification. Please try again." };
  }
}
