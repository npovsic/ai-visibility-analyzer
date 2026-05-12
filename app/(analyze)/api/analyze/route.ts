import { google } from "@ai-sdk/google";
import { generateText } from "ai";

export async function POST(request: Request) {
  const body = await request.json();
  console.log(body);

  const { text } = await generateText({
    model: google("gemini-2.5-flash"),
    prompt: "Analyze the following website: " + body.url,
  });

  return new Response(text);
}
