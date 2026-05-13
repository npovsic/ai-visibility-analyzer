"use client";

import { useState } from "react";

export default function AnalyzeInput({
  disabled,
  onSubmit,
}: {
  disabled: boolean;
  onSubmit: (url: string) => void;
}) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      if (!url.trim()) {
        throw new Error("URL is required");
      }

      let normalizedUrl = url;

      if (!url.startsWith("http")) {
        normalizedUrl = `https://${url}`;
      }

      const urlObject = new URL(normalizedUrl);

      if (!urlObject.hostname) {
        throw new Error("Invalid URL");
      }

      onSubmit(normalizedUrl);
    } catch (error) {
      console.error(error);

      alert("Invalid URL");
    }
  };

  return (
    <form className="w-full max-w-lg mx-auto" onSubmit={handleSubmit}>
      <div className="input-container flex gap-2 w-full  transition-all duration-200 shadow-sm shadow-blue-950 focus-within:ring-3 focus-within:ring-blue-950 bg-slate-950 rounded-full">
        <input
          type="text"
          className="outline-none flex-1 min-w-0 text-lg text-white ps-8 py-6"
          placeholder="Enter your website's URL"
          value={url}
          disabled={disabled}
          onChange={(e) => setUrl(e.target.value)}
        />

        <button
          type="submit"
          disabled={disabled}
          className="bg-white text-zinc-950 m-3 px-6 py-4 rounded-full text-lg font-extrabold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {!disabled ? <p>Analyze Now</p> : <p>Analyzing...</p>}
        </button>
      </div>
    </form>
  );
}
