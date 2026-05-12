"use client";

import { useState } from "react";

export default function AnalyzeInput() {
  const [url, setUrl] = useState("");

  const [result, setResult] = useState<string[] | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setResult(null);
    setIsLoading(true);

    fetch("/api/generate-prompts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    })
      .then((res) => res.json())
      .then((data) => {
        setResult(data);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <form className="w-full max-w-lg" onSubmit={handleSubmit}>
      <div className="input-container flex gap-2 w-full  transition-all duration-200 shadow-sm shadow-blue-950 focus-within:ring-3 focus-within:ring-blue-950 bg-zinc-900 rounded-full">
        <input
          type="text"
          className="outline-none flex-1 min-w-0 text-lg text-white ps-8 py-6"
          placeholder="Enter your website's URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <button
          type="submit"
          disabled={isLoading}
          className="bg-white text-zinc-950 m-3 px-6 py-4 rounded-full text-lg font-extrabold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Analyze Now
        </button>
      </div>

      {isLoading && (
        <div className="mt-8">
          <p className="text-lg text-zinc-400 text-center animate-pulse">
            Analyzing website...
          </p>
        </div>
      )}

      {result && (
        <div className="mt-8">
          <h3 className="text-lg font-bold mb-4">Prompts</h3>

          <ul>
            {result.map((prompt: string) => (
              <li key={prompt} className="bg-zinc-900 p-4 rounded-md mb-4">
                <p className="text-sm text-zinc-300">{prompt}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </form>
  );
}
