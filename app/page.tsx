"use client";

import { useState } from "react";

const SYSTEM_PROMPT = `You are an expert literary consultant specializing in book query letters and synopses. Generate a compelling query letter (250-300 words) and a one-page synopsis following industry-standard structure used by literary agents and publishers. Format your response with clear headers: "## QUERY LETTER" and "## ONE-PAGE SYNOPSIS".`;

export default function QueryLetterPage() {
  const [genre, setGenre] = useState("");
  const [wordCount, setWordCount] = useState("");
  const [premise, setPremise] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!genre || !wordCount || !premise) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          genre,
          wordCount,
          premise,
          prompt: `Write a professional book query letter and a one-page synopsis.\n\nGenre: ${genre}\nWord Count: ${wordCount}\nBook Premise: ${premise}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">
        <div className="mb-8">
          <h1
            className="text-4xl font-bold mb-2"
            style={{ color: "hsl(0, 70%, 55%)" }}
          >
            Book Query Letter Generator
          </h1>
          <p className="text-gray-400">
            Generate a compelling query letter and industry-standard synopsis
            for literary agents and publishers.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Genre
            </label>
            <input
              type="text"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              placeholder="e.g., Literary Fiction, Fantasy, Thriller, Romance"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Word Count
            </label>
            <input
              type="text"
              value={wordCount}
              onChange={(e) => setWordCount(e.target.value)}
              placeholder="e.g., 85,000"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Book Premise
            </label>
            <textarea
              value={premise}
              onChange={(e) => setPremise(e.target.value)}
              placeholder="Describe your book's central conflict, main character, and what makes it compelling..."
              rows={5}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors resize-none"
            />
          </div>
          {error && (
            <p className="text-red-400 text-sm" style={{ color: "hsl(0, 70%, 55%)" }}>
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: "hsl(0, 70%, 55%)" }}
          >
            {loading ? "Generating..." : "Generate Query Letter & Synopsis"}
          </button>
        </form>

        {output && (
          <div className="mt-8">
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">
                {output}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
