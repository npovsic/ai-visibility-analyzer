import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";

export async function POST(request: Request) {
  const body = await request.json();

  const { prompt } = body;

  const { text } = await generateText({
    model: openai("gpt-5"),
    prompt: prompt,
  });

  return new Response(text);
}
