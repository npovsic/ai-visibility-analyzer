"use client";

import { useState } from "react";
import AnalyzeInput from "./analyze-input";
import Loader from "./loader";
import Results from "./results";

export type GeneratePromptsResponse = {
  brandName: string;
  prompts: string[];
};

export type AnalysisData = {
  model: "gemini" | "openai";
  text: string;
  brands: string[];
  sources: Array<{ id: string; url: string; title: string }>;
};

export default function Analysis() {
  const [promptsData, setPromptsData] =
    useState<GeneratePromptsResponse | null>(null);

  const [analysisData, setAnalysisData] = useState<AnalysisData[] | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  const runAnalysis = async (url: string) => {
    setPromptsData(null);
    setAnalysisData(null);
    setIsLoading(true);

    const promptsResponse = await fetch("/api/generate-prompts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });

    const promptsData = await promptsResponse.json();

    setPromptsData(promptsData);

    const analyzedPrompts = [];

    for (const prompt of promptsData.prompts) {
      const analysisResults = await analyzePrompt(prompt);

      analyzedPrompts.push(...analysisResults);
    }

    console.log({
      analyzedPrompts,
    });

    setAnalysisData(analyzedPrompts);

    setIsLoading(false);
  };

  const analyzePrompt = async (prompt: string) => {
    const result = [];

    const geminiAnalysisResponse = await fetch("/api/analyze-gemini", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const geminiResult =
      (await geminiAnalysisResponse.json()) satisfies AnalysisData;

    geminiResult.model = "gemini";

    if (geminiResult) {
      result.push(geminiResult);
    }

    // const openaiAnalysisResponse = await fetch("/api/analyze-openai", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ prompt }),
    // });

    // const openaiResult = await openaiAnalysisResponse.text();

    // if (openaiResult) {
    //   result.push(openaiResult);
    // }

    setAnalysisData(result);

    return result;
  };

  return (
    <div className="w-full flex flex-col gap-8">
      <AnalyzeInput disabled={isLoading} onSubmit={runAnalysis} />

      <button
        onClick={() =>
          analyzePrompt("Is Samwell.ai better than other AI essay writers?")
        }
      >
        Analyze prompt
      </button>

      {isLoading && (
        <div className="flex justify-center items-center gap-4">
          <Loader size={32} />

          <p className="text-lg text-white text-center animate-pulse">
            {promptsData?.prompts.length
              ? `Analyzing ${promptsData.prompts.length} prompts...`
              : "Analyzing website..."}
          </p>
        </div>
      )}

      {promptsData && (
        <div className="w-full max-w-lg">
          <h3 className="text-lg font-bold mb-4">Prompts</h3>

          <ul>
            {promptsData.prompts.map((prompt: string) => (
              <li key={prompt} className="bg-zinc-900 p-4 rounded-md mb-4">
                <p className="text-sm text-zinc-300">{prompt}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {analysisData && (
        <Results brandName={"Samwell.ai"} analysisData={analysisData} />
      )}
    </div>
  );
}
