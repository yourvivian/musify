import { NextResponse } from "next/server";
import { getMusicModel, type GeminiCreativeResponse } from "@/lib/gemini";

export type GeneratePayload = {
  coreIdea: string;
  mood: string;
  energy: number;
  instrumentation: string;
  narrative: string;
  audience: string;
};

const sanitize = (value?: string) => value?.trim() ?? "";

const extractJson = (raw: string) => {
  const trimmed = raw.trim();

  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced?.[1]) {
    return fenced[1].trim();
  }

  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");

  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }

  return trimmed;
};

const buildPrompt = (payload: GeneratePayload) => {
  const clampedEnergy = Math.min(100, Math.max(0, Math.round(payload.energy)));
  const energyScale = `${clampedEnergy} / 100`;
  return `You are Musecaster, an avant-garde creative director helping indie musicians fuse music and technology.

Craft a vivid concept using the inputs below. Blend music theory, storytelling, and experiential design.
Return imaginative, specific, but feasible ideas.

User Inputs:
- Core Idea: ${sanitize(payload.coreIdea)}
- Mood / Atmosphere: ${sanitize(payload.mood)}
- Energy Level (0-100): ${energyScale}
- Sonic Ingredients & Instrumentation: ${sanitize(payload.instrumentation)}
- Narrative or Visual Prompt: ${sanitize(payload.narrative)}
- Intended Audience or Venue: ${sanitize(payload.audience)}

Keep language energetic, modern, and evocative. Use present tense where possible.

Respond with a single JSON object that matches this schema exactly:
{
  "title": string,
  "logline": string,
  "vibeTags": string[>=4],
  "playlist": Array<{ "track": string, "artist": string, "why": string }>[>=4],
  "lyricSketch": string,
  "sonicBlueprint": string,
  "stageVisuals": string[>=3],
  "nextIdeas": string[>=3]
}

Do not include prose outside of the JSON.
`;
};

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Partial<GeneratePayload>;

    if (!payload?.coreIdea) {
      return NextResponse.json(
        { error: "Describe your music idea to get a creative blueprint." },
        { status: 400 },
      );
    }

    const model = getMusicModel();
    const prompt = buildPrompt({
      coreIdea: sanitize(payload.coreIdea),
      mood: sanitize(payload.mood),
      energy: typeof payload.energy === "number" ? payload.energy : 60,
      instrumentation: sanitize(payload.instrumentation),
      narrative: sanitize(payload.narrative),
      audience: sanitize(payload.audience),
    });

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    if (!text) {
      throw new Error("Gemini returned an empty response");
    }

    let creative: GeminiCreativeResponse;

    try {
      const jsonPayload = extractJson(text);
      creative = JSON.parse(jsonPayload) as GeminiCreativeResponse;
    } catch (jsonError) {
      console.error("Failed to parse Gemini response", jsonError, text);
      return NextResponse.json(
        {
          error:
            "I composed something wildly creative but couldn't format it yet. Please try again.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ creative });
  } catch (error) {
    console.error("Gemini generation failed", error);
    const message =
      error instanceof Error ? error.message : "Unable to compose a response right now.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
