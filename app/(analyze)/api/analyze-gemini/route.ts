import { google } from "@ai-sdk/google";
import { generateText } from "ai";

export async function POST(request: Request) {
  const body = await request.json();

  const { prompt } = body;

  const { text } = await generateText({
    model: google("gemini-2.5-flash"),
    prompt: prompt,
    tools: {
      google_search: google.tools.googleSearch({}),
    },
  });

  return new Response(text);
}
