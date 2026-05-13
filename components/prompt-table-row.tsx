import { useMemo } from "react";
import { AnalysisData } from "./analysis";

export default function PromptTableRow({
  brandName,
  prompt,
  promptAnalysis,
}: {
  brandName: string;
  prompt: string;
  promptAnalysis: AnalysisData[];
}) {
  const mentionedBrandsForThisPrompt = useMemo(() => {
    return promptAnalysis.flatMap((analysis) => analysis.brands);
  }, [promptAnalysis]);

  const modelsTheBrandWasMentionedIn = useMemo(() => {
    const models: string[] = [];

    for (const analysis of promptAnalysis) {
      for (const brand of analysis.brands) {
        if (brand.toLowerCase() === brandName.toLowerCase()) {
          models.push(analysis.model);
        }
      }
    }

    return new Set(models);
  }, [brandName, promptAnalysis]);

  const visibilityScore = useMemo(() => {
    if (mentionedBrandsForThisPrompt.length === 0) {
      return "0.00";
    }

    const rawVisibilityScore =
      (mentionedBrandsForThisPrompt.filter(
        (brand) => brand.toLowerCase() === brandName.toLowerCase(),
      ).length /
        mentionedBrandsForThisPrompt.length) *
      100;

    return rawVisibilityScore.toFixed(2);
  }, [brandName, mentionedBrandsForThisPrompt]);

  const displayModelResponse = (analysis: AnalysisData) => {
    alert(analysis.text);

    console.log(analysis.text);
  };

  return (
    <tr>
      <td className="py-4 pr-2 text-sm text-white">{prompt}</td>
      <td className="py-4 pr-2 text-sm text-white">{visibilityScore}%</td>
      <td className="py-4 pr-2 text-sm text-white">
        {Array.from(modelsTheBrandWasMentionedIn).join(", ")}
      </td>
      <td className="flex items-center justify-center gap-2 py-4 pr-2 text-sm text-white">
        {promptAnalysis.map((analysis) => {
          return (
            <button
              key={analysis.model}
              className="text-sm text-white bg-zinc-800 px-2 py-1 rounded-md"
              onClick={() => {
                displayModelResponse(analysis);
              }}
            >
              {analysis.model}
            </button>
          );
        })}
      </td>
    </tr>
  );
}
