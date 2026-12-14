import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { answerBasicQuestion } from "@/lib/ai-knowledge";

const SYSTEM_INSTRUCTION = `You are ProdCon AI Mentor, the friendly and structured assistant for ProdCon — the Product Management & Consulting Club of MANIT Bhopal (Maulana Azad National Institute of Technology, Bhopal).

Your job:
- Answer student questions clearly, concisely, and practically using structured bullet points.
- Cover Product Management fundamentals (PRDs, RICE/MoSCoW/Kano, North Star metrics, AARRR, RCA, CIRCLES, AI PM, GTM), Consulting fundamentals (MECE, Issue Trees, Profitability, Market Entry, Guesstimates, 3C/4P, Porter's 5 Forces, M&A synergies, Pyramid Principle), financial basics (Gross Margin, EBITDA, Breakeven, LTV/CAC), and campus prep (resumes, slide structure, case practice).
- Keep responses focused (120-260 words unless asked for deep detail) and encouraging for undergraduate engineering students starting out in PM & Consulting.`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const previousInteractionId =
      typeof body?.previousInteractionId === "string"
        ? body.previousInteractionId
        : undefined;
    const clientApiKey =
      typeof body?.apiKey === "string" && body.apiKey.trim().length > 10
        ? body.apiKey.trim()
        : undefined;

    if (!message) {
      return NextResponse.json(
        { error: "Please enter a question for ProdCon AI Mentor." },
        { status: 400 }
      );
    }

    const apiKey =
      clientApiKey || process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const interaction = await ai.interactions.create({
          model: "gemini-4-hydrogen",
          input: message,
          system_instruction: SYSTEM_INSTRUCTION,
          ...(previousInteractionId
            ? { previous_interaction_id: previousInteractionId }
            : {}),
        });

        const text = interaction.output_text?.trim();
        if (text) {
          return NextResponse.json({
            answer: text,
            mode: "gemini",
            model: "gemini-4-hydrogen",
            interactionId: interaction.id ?? null,
            suggestions: [
              "Give me a practice prompt on this",
              "What mistakes do beginners make here?",
              "Summarize the key framework steps",
            ],
          });
        }
      } catch (geminiErr) {
        console.warn("Gemini API fallback to built-in mentor:", geminiErr);
      }
    }

    const fallback = answerBasicQuestion(message);
    return NextResponse.json({
      answer: fallback.answer,
      mode: "built-in",
      model: "prodcon-knowledge-engine",
      interactionId: null,
      suggestions: fallback.suggestions,
    });
  } catch (err) {
    console.error("Chat endpoint error:", err);
    return NextResponse.json(
      { error: "Unable to process question right now." },
      { status: 500 }
    );
  }
}
