import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const SYSTEM_PROMPT = `You are an expert literary consultant specializing in book query letters and synopses. Generate a compelling query letter (250-300 words) and a one-page synopsis following industry-standard structure used by literary agents and publishers. Format your response with clear headers: "## QUERY LETTER" and "## ONE-PAGE SYNOPSIS".`;

export async function POST(req: NextRequest) {
  try {
    const { genre, wordCount, premise, prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const openai = new OpenAI({
      apiKey,
      baseURL: "https://api.deepseek.com/v1",
    });

    const userMessage = prompt;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userMessage },
      ],
      max_tokens: 1500,
      temperature: 0.8,
    });

    const output =
      completion.choices[0]?.message?.content || "No output generated.";

    return NextResponse.json({ output });
  } catch (error: unknown) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}
