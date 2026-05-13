import { openai } from "@ai-sdk/openai";
import { generateText, Output } from "ai";
import z from "zod/v4";

export async function POST(request: Request) {
  const body = await request.json();

  const { prompt } = body;

  // 1. step is to get the actual response for the original prompt.
  const { text: rawTextResponse, sources } = await generateText({
    model: openai("gpt-5"),
    prompt: prompt,
    tools: {
      web_search: openai.tools.webSearch({
        externalWebAccess: false,
        searchContextSize: "medium",
      }),
    },
    toolChoice: { type: "tool", toolName: "web_search" },
  });

  // 2. step is to wait for 5 seconds, so we don't get rate limited.
  await new Promise((resolve) => setTimeout(resolve, 5000));

  // 3. step is to analyze the response for the prompt.
  const { text: analyzedTextResponse } = await generateText({
    model: openai("gpt-5"),
    prompt: `
      Analyze the following text: ${rawTextResponse}
      
      Return all the brand names mentioned in the text.
      
      Save the response in a JSON array, only the JSON array, no other text. Only
      include the brand name without the URL.
      
      Do not include markdown formatting, just return the raw JSON array.
      
      So the response should be like this:
      {
        "brands": [
          "Brand Name 1",
          "Brand Name 2",
          "Brand Name 3"
        ],
      }
    `,
    output: Output.object({
      schema: z.object({
        brands: z.array(z.string()),
      }),
    }),
  });

  return Response.json({
    text: rawTextResponse,
    brands: JSON.parse(analyzedTextResponse).brands,
    sources,
  });
}
