import { task, logger } from "@trigger.dev/sdk/v3";
import { leadSchema, type LeadInput } from "@/lib/schemas/lead";
import { qualificationSchema, type QualificationResult } from "@/lib/schemas/qualification";
import { getAIClient } from "./utils/ai-client";
import { SYSTEM_PROMPT, buildUserPrompt } from "./prompts/qualify-lead";

export const qualifyLeadTask = task({
  id: "qualify-lead",
  maxDuration: 60,
  run: async (payload: LeadInput): Promise<QualificationResult> => {
    const lead = leadSchema.parse(payload);
    logger.info("Qualifying lead", { companyName: lead.companyName });

    const client = getAIClient();

    const response = await client.messages.create({
      model: "claude-sonnet-4-6-20250514",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: buildUserPrompt(lead),
        },
      ],
      system: SYSTEM_PROMPT,
    });

    const textBlock = response.content.find((block) => block.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      throw new Error("No text response from AI model");
    }

    let jsonText = textBlock.text.trim();
    const fenceMatch = jsonText.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (fenceMatch) {
      jsonText = fenceMatch[1].trim();
    }

    const parsed = JSON.parse(jsonText);
    const result = qualificationSchema.parse(parsed);

    logger.info("Lead qualified", {
      companyName: lead.companyName,
      score: result.score,
      tier: result.tier,
    });

    return result;
  },
});
