import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { conversationStarter, grammarHelper, systemPrompt } from "./prompts";

const openai = new OpenAI({
  apiKey: process.env.OPEN_ROUTER,
  baseURL: 'https://openrouter.ai/api/v1',
});

// const model = 'openai/gpt-oss-20b:free';
// const model = 'openrouter/owl-alpha';

function isErrorWithMessage(error: unknown): error is { message: string } {
  return (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof (error as { message: unknown }).message === "string"
  );
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid request: messages must be an array" },
        { status: 400 }
      );
    }

    const input = [
      {
        role: "system",
        content: `${conversationStarter}\n${grammarHelper}\n${systemPrompt}`,
      },
      ...messages.map((m: any) => ({
        role: m.role,
        content: m.content,
      })),
    ];
    const response = await openai.chat.completions.create({
      model: 'openrouter/owl-alpha',
      messages: input,
    });
    //
    console.log(response);
    

    // Ответ текстом
    const reply =
      response.choices[0].message ||
      "No response.";

    return NextResponse.json({ reply });
  } catch (error: unknown) {
    console.error("OpenAI API error:", error);
    const errorMessage = isErrorWithMessage(error)
      ? error.message
      : "Internal Server Error";
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

