import { google, GoogleLanguageModelOptions } from "@ai-sdk/google";
import { generateText, Output } from "ai";
import { z } from "zod/v4";

export async function POST(request: Request) {
  const body = await request.json();

  const { prompt } = body;

  // 1. step is to get the actual response for the original prompt.
  const { text: rawTextResponse, sources } = await generateText({
    // Gemini 2 actually allows the Google Search tool, so we can use it.
    model: google("gemini-2.5-flash-lite"),
    prompt: prompt,
    tools: {
      google_search: google.tools.googleSearch({}),
    },
  });

  // 2. step is to wait for 5 seconds, so we don't get rate limited.
  await new Promise((resolve) => setTimeout(resolve, 5000));

  // 3. step is to analyze the response for the prompt.
  const { text: analyzedTextResponse } = await generateText({
    model: google("gemini-2.5-flash-lite"),
    prompt: `
      Analyze the following text: ${rawTextResponse}
      
      Return all the brand names mentioned in the text.
      
      Save the response in a JSON array, only the JSON array, no other text. Only
      include the brand name without the URL.
      
      Do not include markdown formatting, just return the raw JSON array.
      
      So the response should be like this:
      [
        "Brand Name 1",
        "Brand Name 2",
        "Brand Name 3"
      ]
    `,
    providerOptions: {
      google: {
        structuredOutputs: false,
      } satisfies GoogleLanguageModelOptions,
    },
    output: Output.object({
      schema: z.array(z.string()),
    }),
  });

  // The actual source is stored in the redirect location of
  // the url that google grounding served back.
  const actualSources = [];

  for (const source of sources) {
    try {
      // A bit weird, but the url is not found in the type
      // even though I see it when I inspect the type.
      const url = (source as any).url;

      const response = await fetch(url);

      const actualUrl = response.headers.get("Location");

      if (actualUrl) {
        actualSources.push({
          ...source,
          url: actualUrl,
        });
      } else {
        actualSources.push(source);
      }
    } catch (error) {
      console.error(error);

      actualSources.push(source);
    }
  }

  return Response.json({
    text: rawTextResponse,
    brands: JSON.parse(analyzedTextResponse),
    sources,
  });
}
