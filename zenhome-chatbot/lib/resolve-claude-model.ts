import { gateway } from "@ai-sdk/gateway";

const CLAUDE_SONNET_FALLBACK = "anthropic/claude-sonnet-5";

let cachedModelId: string | null = null;

export async function resolveClaudeModelId(): Promise<string> {
  if (cachedModelId) return cachedModelId;

  try {
    const { models } = await gateway.getAvailableModels();
    const exact = models.find((model) => model.id === CLAUDE_SONNET_FALLBACK);
    if (exact) {
      cachedModelId = exact.id;
      return exact.id;
    }

    const sonnetModels = models
      .filter(
        (model) =>
          model.id.startsWith("anthropic/claude-sonnet-") ||
          (model.id.includes("claude") && model.id.includes("sonnet"))
      )
      .sort((a, b) => b.id.localeCompare(a.id));

    if (sonnetModels[0]) {
      cachedModelId = sonnetModels[0].id;
      return sonnetModels[0].id;
    }
  } catch (error) {
    console.error("Failed to fetch available models from AI Gateway:", error);
  }

  cachedModelId = CLAUDE_SONNET_FALLBACK;
  return CLAUDE_SONNET_FALLBACK;
}
