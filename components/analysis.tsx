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
  prompt: string;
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

    // const geminiAnalysisResponse = await fetch("/api/analyze-gemini", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ prompt }),
    // });

    // const geminiResult =
    //   (await geminiAnalysisResponse.json()) satisfies AnalysisData;

    // // Very basic, the prompt is basically the id for now.
    // geminiResult.prompt = prompt;
    // geminiResult.model = "gemini";

    // if (geminiResult) {
    //   result.push(geminiResult);
    // }

    const openaiAnalysisResponse = await fetch("/api/analyze-openai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const openaiResult = await openaiAnalysisResponse.json();

    if (openaiResult) {
      result.push(openaiResult);
    }

    setAnalysisData(result);

    return result;
  };

  // const fakeAnalysis = async () => {
  //   setPromptsData({
  //     brandName: "Samwell.ai",
  //     prompts: [
  //       "What is Samwell.ai?",
  //       "How does Samwell.ai work?",
  //       "What are the benefits of using Samwell.ai?",
  //     ],
  //   });

  //   setAnalysisData([
  //     {
  //       prompt: "What is Samwell.ai?",
  //       model: "gemini",
  //       text: "Samwell.ai is a great AI essay writer.",
  //       brands: ["Samwell.ai", "Quillbot", "Brand 2"],
  //       sources: [
  //         {
  //           id: "1",
  //           url: "https://www.samwell.ai",
  //           title: "Samwell.ai",
  //         },
  //         {
  //           id: "2",
  //           url: "https://www.samwell.ai",
  //           title: "Samwell.ai",
  //         },
  //         {
  //           id: "3",
  //           url: "https://www.samwell.ai",
  //           title: "Samwell.ai",
  //         },
  //       ],
  //     },
  //     {
  //       prompt: "How does Samwell.ai work?",
  //       model: "gemini",
  //       text: "Samwell.ai is a great AI essay writer.",
  //       brands: ["Samwell.ai", "Quillbot"],
  //       sources: [
  //         {
  //           id: "1",
  //           url: "https://www.samwell.ai",
  //           title: "Samwell.ai",
  //         },
  //       ],
  //     },
  //     {
  //       prompt: "What are the benefits of using Samwell.ai?",
  //       model: "gemini",
  //       text: "Samwell.ai is a great AI essay writer.",
  //       brands: ["Quillbot", "Brand 2"],
  //       sources: [
  //         {
  //           id: "1",
  //           url: "https://www.samwell.ai",
  //           title: "Samwell.ai",
  //         },
  //       ],
  //     },
  //   ]);
  // };

  return (
    <div className="w-full flex flex-col gap-8">
      <AnalyzeInput disabled={isLoading} onSubmit={runAnalysis} />

      <button onClick={() => analyzePrompt("What is Samwell.ai?")}>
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

      {promptsData && analysisData && (
        <Results promptsData={promptsData} analysisData={analysisData} />
      )}
    </div>
  );
}
