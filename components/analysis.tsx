"use client";

import { useState } from "react";
import AnalyzeInput from "./analyze-input";
import Loader from "./loader";
import Results from "./results";

export default function Analysis() {
  const [prompts, setPrompts] = useState<string[] | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  const runAnalysis = async (url: string) => {
    setPrompts(null);
    setIsLoading(true);

    const promptsResponse = await fetch("/api/generate-prompts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });

    const prompts = await promptsResponse.json();

    setPrompts(prompts);

    const analyzedPrompts = [];

    for (const prompt of prompts) {
      const analyzedPrompt = await analyzePrompt(prompt);

      analyzedPrompts.push(analyzedPrompt);
    }

    console.log({
      analyzedPrompts,
    });

    setIsLoading(false);
  };

  const analyzePrompt = async (prompt: string) => {
    const geminiAnalysisResponse = await fetch("/api/analyze-gemini", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const geminiResult = await geminiAnalysisResponse.text();

    const openaiAnalysisResponse = await fetch("/api/analyze-openai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const openaiResult = await openaiAnalysisResponse.text();

    return { geminiResult, openaiResult };
  };

  return (
    <div className="w-full flex flex-col gap-8">
      <AnalyzeInput disabled={isLoading} onSubmit={runAnalysis} />

      {isLoading && (
        <div className="flex justify-center items-center gap-4">
          <Loader size={32} />

          <p className="text-lg text-white text-center animate-pulse">
            {prompts?.length
              ? `Analyzing ${prompts.length} prompts...`
              : "Analyzing website..."}
          </p>
        </div>
      )}

      {prompts && (
        <div className="w-full max-w-lg">
          <h3 className="text-lg font-bold mb-4">Prompts</h3>

          <ul>
            {prompts.map((prompt: string) => (
              <li key={prompt} className="bg-zinc-900 p-4 rounded-md mb-4">
                <p className="text-sm text-zinc-300">{prompt}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Results />
    </div>
  );
}
