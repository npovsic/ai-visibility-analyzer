import { useMemo } from "react";
import { AnalysisData } from "./analysis";
import ResultChart from "./result-chart";

export default function Results({
  brandName,
  analysisData,
}: {
  brandName: string;
  analysisData: AnalysisData[];
}) {
  const mentionedBrands = useMemo(() => {
    const allBrands = analysisData.flatMap((analysis) => analysis.brands);

    return allBrands;
  }, [analysisData]);

  const visibilityScore = useMemo(() => {
    const rawVisibilityScore =
      (mentionedBrands.filter(
        (brand) => brand.toLowerCase() === brandName.toLowerCase(),
      ).length /
        mentionedBrands.length) *
      100;

    return rawVisibilityScore.toFixed(2);
  }, [brandName, mentionedBrands]);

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
        Search & Analysis Results for {brandName}
      </h2>

      <p>See how {brandName}&apos;s website is doing in the eyes of AI.</p>

      <div className="bg-zinc-900 p-4 rounded-md flex flex-col gap-8 mt-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-white uppercase font-bold">
            Visibility score
          </p>

          <p className="text-2xl font-bold text-white">{visibilityScore}%</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-8">
        <div className="bg-zinc-900 p-4 rounded-md flex flex-col gap-8">
          <p className="text-sm text-white uppercase font-bold">
            Mentioned brands
          </p>

          <div className="flex gap-8">
            <ResultChart />

            <ul>
              {mentionedBrands.map((brand) => (
                <li key={brand} className="text-sm text-white">
                  {brand}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-zinc-900 p-4 rounded-md flex flex-col gap-8">
          <p className="text-sm text-white uppercase font-bold">
            Top 10 sources
          </p>

          <ul>
            {top10Sources.map(([title, urls]) => (
              <li key={title}>
                <p className="text-sm font-bold text-white">
                  {title}

                  <span className="ms-4 text-sm text-zinc-400">
                    {urls.length} mentions
                  </span>
                </p>

                <ul className="hidden">
                  {urls.map((url, index) => (
                    <li key={index}>
                      <a href={url} target="_blank" rel="noopener noreferrer">
                        {url}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
