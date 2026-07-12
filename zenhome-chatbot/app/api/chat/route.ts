import { convertToModelMessages, generateText, type UIMessage } from "ai";
import { buildSystemPrompt } from "@/lib/system-prompt";
import { resolveClaudeModelId } from "@/lib/resolve-claude-model";

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();
    const modelId = await resolveClaudeModelId();

    const { text } = await generateText({
      model: modelId,
      system: buildSystemPrompt(),
      messages: await convertToModelMessages(messages),
    });

    return Response.json({ text });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json({ error: "Failed to generate response" }, { status: 500 });
  }
}
