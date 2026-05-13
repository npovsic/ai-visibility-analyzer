import { google, GoogleLanguageModelOptions } from "@ai-sdk/google";
import { openai } from "@ai-sdk/openai";
import { generateText, Output } from "ai";
import z from "zod/v3";

export async function POST(request: Request) {
  const body = await request.json();

  const { url } = body;

  const prompt = `
    Generate 5 AI prompts representing different buying journey stages that 
    potential customers might ask when looking for solutions this website provides.
    Imagine you are a customer looking for solutions this website provides. You
    do not know this website, you have never heard of it before. You also do not know
    any of the products or services this website provides or any of the people working there. 
    You are creating prompts that might be asked by a customer looking 
    for solutions this website provides.
    
    Example for a CRM tool website:
    Awareness: "What tools help manage customer relationships?"
    Consideration: "Best CRM software for small businesses"
    Decision: "Salesforce vs HubSpot comparison"
    Problem-focused: "How to track customer communications effectively"
    Solution-focused: "CRM with email integration recommendations"

    Requirements:
    - Analyze the website content to understand the business domain
    - Create diverse prompts across different intent stages
    
    Fetch the brand name and store it in the response.
    
    Save the prompts in a JSON array, only the JSON array, no other text. Only
    include the prompt without the intent stages.
    
    Don't include json markdown formatting, just return the raw JSON object.
    
    So the response should be like this:
    {
      "brandName": "CRM software",
      "prompts": [
        "What tools help manage customer relationships?",
        "Best CRM software for small businesses",
        "Salesforce vs HubSpot comparison",
        "How to track customer communications effectively",
        "CRM with email integration recommendations"
      ]
    }

    Website URL: ${url}
  `;

  const { text } = await generateText({
    model: google("gemini-3.1-flash-lite"),
    prompt: prompt,
    providerOptions: {
      google: {
        structuredOutputs: false,
      } satisfies GoogleLanguageModelOptions,
    },
    output: Output.object({
      schema: z.object({
        brandName: z.string(),
        prompts: z.array(z.string()),
      }),
    }),
    tools: {
      url_context: google.tools.urlContext({}),
    },
  });

  // const { text } = await generateText({
  //   model: openai("gpt-4o-mini"),
  //   prompt: prompt,
  // });

  // The text should already be in JSON format.
  return Response.json(JSON.parse(text));
}
