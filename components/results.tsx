import { useMemo } from "react";
import { AnalysisData, GeneratePromptsResponse } from "./analysis";
import ResultChart from "./result-chart";
import Card from "./card";
import PromptTableRow from "./prompt-table-row";
import SourceRow from "./source-row";

export default function Results({
  promptsData,
  analysisData,
}: {
  promptsData: GeneratePromptsResponse;
  analysisData: AnalysisData[];
}) {
  // All the brands mentioned in the analysis of all prompts. Can be duplicates.
  const allBrands = useMemo(() => {
    return analysisData.flatMap((analysis) => analysis.brands);
  }, [analysisData]);

  // The brands mentioned in the analysis of all prompts, grouped by brand name.
  // The value is the number of times the brand was mentioned.
  const groupedBrands = useMemo(() => {
    const groupedBrands: Record<string, number> = {};

    for (const brand of allBrands) {
      if (!groupedBrands[brand]) {
        groupedBrands[brand] = 1;
      } else {
        groupedBrands[brand]++;
      }
    }

    return Object.entries(groupedBrands)
      .sort((a, b) => b[1] - a[1])
      .map(([brandName, count]) => ({
        brandName,
        count,
      }));
  }, [allBrands]);

  // The visibility score is the percentage of the brands
  // mentioned in the analysis of all prompts that are the same as
  // the brand name.
  const visibilityScore = useMemo(() => {
    const rawVisibilityScore =
      (allBrands.filter(
        (brand) => brand.toLowerCase() === promptsData.brandName.toLowerCase(),
      ).length /
        allBrands.length) *
      100;

    return rawVisibilityScore.toFixed(2);
  }, [promptsData, allBrands]);

  // The top 10 sources are the sources that are mentioned
  // the most in the analysis of all prompts, grouped by the brand name.
  const top10Sources = useMemo(() => {
    const groupedSources: Record<string, string[]> = {};

    for (const source of analysisData.flatMap((analysis) => analysis.sources)) {
      if (!groupedSources[source.title]) {
        groupedSources[source.title] = [source.url];
      }

      groupedSources[source.title].push(source.url);
    }

    return Object.entries(groupedSources)
      .sort((a, b) => b[1].length - a[1].length)
      .slice(0, 10);
  }, [analysisData]);

  return (
    <div className="w-full max-w-6xl mx-auto mt-8">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Search & Analysis Results for {promptsData.brandName}
      </h2>

      <p className="mb-8">
        See how {promptsData.brandName}&apos;s website is doing in the eyes of
        AI.
      </p>

      <Card className="mb-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-white uppercase font-bold">
            Visibility score
          </p>

          <p className="text-2xl font-bold text-white">{visibilityScore}%</p>
        </div>
      </Card>

      <Card className="mb-8">
        <table className="table-auto w-full">
          <thead className="border-b border-zinc-800">
            <tr>
              <th className="text-start text-sm text-white uppercase font-bold py-4 pr-2">
                Prompt
              </th>
              <th className="text-start text-sm text-white uppercase font-bold py-4 pr-2">
                Visibility score
              </th>
              <th className="text-start text-sm text-white uppercase font-bold py-4 pr-2">
                Mentioned in
              </th>
              <th className="text-center text-sm text-white uppercase font-bold py-4 pr-2">
                Actual responses
              </th>
            </tr>
          </thead>

          <tbody>
            {promptsData.prompts.map((prompt: string) => (
              <PromptTableRow
                brandName={promptsData.brandName}
                key={prompt}
                prompt={prompt}
                promptAnalysis={analysisData.filter(
                  (analysis) => analysis.prompt === prompt,
                )}
              />
            ))}
          </tbody>
        </table>
      </Card>

      <div className="grid grid-cols-2 gap-8">
        <Card>
          <p className="text-sm text-white uppercase font-bold">
            Mentioned brands
          </p>

          <div className="flex gap-8">
            <ResultChart data={groupedBrands} />
          </div>
        </Card>

        <Card>
          <p className="text-sm text-white uppercase font-bold">
            Top 10 sources
          </p>

          <ul>
            {top10Sources.map(([title, urls]) => (
              <SourceRow key={title} title={title} urls={urls} />
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
