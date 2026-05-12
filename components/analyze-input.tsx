"use client";

import { useState } from "react";

export default function AnalyzeInput() {
  const [url, setUrl] = useState("");

  const [result, setResult] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    })
      .then((res) => res.text())
      .then((data) => {
        setResult(data);
      })
      .catch((err) => {
        console.error(err);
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
          className="bg-white text-zinc-950 m-3 px-6 py-4 rounded-full text-lg font-extrabold cursor-pointer"
        >
          Analyze Now
        </button>
      </div>

      {result && (
        <div className="mt-4">
          <h3 className="text-lg font-bold">Result</h3>
          <p className="text-sm text-zinc-500">{result}</p>
        </div>
      )}
    </form>
  );
}
