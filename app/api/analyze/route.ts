import { NextResponse } from "next/server";
import OpenAI from "openai";
import { z } from "zod";
import { createMockResult } from "@/lib/color-types";

const AnalyzeRequestSchema = z.object({
  image: z.string().optional(),
  clientHints: z.record(z.unknown()).optional()
});

const AiPaletteTokenSchema = z.object({
  name: z.string(),
  koreanName: z.string(),
  hex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  role: z.enum(["BEST FACE", "TOP", "POINT", "BASE", "DARK"]),
  description: z.string(),
  commerceTags: z.array(z.string())
});

const AiAnalysisSchema = z.object({
  typeId: z.enum(["spring-glow", "summer-mist", "autumn-muse", "winter-icon"]),
  confidence: z.number().min(0).max(1),
  title: z.string(),
  subtitle: z.string(),
  summary: z.string(),
  palette: z.array(AiPaletteTokenSchema).length(5),
  scores: z.object({
    cool: z.number().min(0).max(100),
    warm: z.number().min(0).max(100),
    bright: z.number().min(0).max(100),
    muted: z.number().min(0).max(100),
    contrast: z.number().min(0).max(100)
  }),
  observations: z.array(z.string()).min(3).max(5),
  recommendations: z.object({
    lips: z.array(z.string()).min(3).max(5),
    outfits: z.array(z.string()).min(3).max(5),
    avoid: z.array(z.string()).min(3).max(5)
  }),
  qualityWarnings: z.array(z.string())
});

const responseFormat = {
  type: "json_schema" as const,
  name: "moodtone_analysis",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    required: ["typeId", "confidence", "title", "subtitle", "summary", "palette", "scores", "observations", "recommendations", "qualityWarnings"],
    properties: {
      typeId: { type: "string", enum: ["spring-glow", "summer-mist", "autumn-muse", "winter-icon"] },
      confidence: { type: "number", minimum: 0, maximum: 1 },
      title: { type: "string" },
      subtitle: { type: "string" },
      summary: { type: "string" },
      palette: {
        type: "array",
        minItems: 5,
        maxItems: 5,
        items: {
          type: "object",
          additionalProperties: false,
          required: ["name", "koreanName", "hex", "role", "description", "commerceTags"],
          properties: {
            name: { type: "string" },
            koreanName: { type: "string" },
            hex: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" },
            role: { type: "string", enum: ["BEST FACE", "TOP", "POINT", "BASE", "DARK"] },
            description: { type: "string" },
            commerceTags: { type: "array", items: { type: "string" } }
          }
        }
      },
      scores: {
        type: "object",
        additionalProperties: false,
        required: ["cool", "warm", "bright", "muted", "contrast"],
        properties: {
          cool: { type: "number", minimum: 0, maximum: 100 },
          warm: { type: "number", minimum: 0, maximum: 100 },
          bright: { type: "number", minimum: 0, maximum: 100 },
          muted: { type: "number", minimum: 0, maximum: 100 },
          contrast: { type: "number", minimum: 0, maximum: 100 }
        }
      },
      observations: { type: "array", minItems: 3, maxItems: 5, items: { type: "string" } },
      recommendations: {
        type: "object",
        additionalProperties: false,
        required: ["lips", "outfits", "avoid"],
        properties: {
          lips: { type: "array", minItems: 3, maxItems: 5, items: { type: "string" } },
          outfits: { type: "array", minItems: 3, maxItems: 5, items: { type: "string" } },
          avoid: { type: "array", minItems: 3, maxItems: 5, items: { type: "string" } }
        }
      },
      qualityWarnings: { type: "array", items: { type: "string" } }
    }
  }
};

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = AnalyzeRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (!process.env.OPENAI_API_KEY || !parsed.data.image) {
    return NextResponse.json(createMockResult(parsed.data.image));
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const model = process.env.OPENAI_VISION_MODEL || "gpt-5.4-mini";

    const response = await client.responses.create({
      model,
      instructions:
        "You are a Korean personal color consultant for a consumer web app. Analyze the provided webcam photo only for color styling guidance. Do not infer race, health, age, identity, attractiveness, or medical traits. Return practical, friendly Korean copy and structured color tokens. Mention uncertainty through qualityWarnings when lighting or makeup may affect the result.",
      input: [
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text:
                "사진을 보고 퍼스널 무드 컬러를 spring-glow, summer-mist, autumn-muse, winter-icon 중 하나로 분류해 주세요. 결과 페이지에 바로 사용할 JSON만 반환하세요. 팔레트는 색상명, 한국어명, HEX, 활용 role, 커머스 태그를 포함해야 합니다."
            },
            {
              type: "input_image",
              image_url: parsed.data.image,
              detail: "low"
            }
          ]
        }
      ],
      text: {
        format: responseFormat
      }
    });

    const aiResult = AiAnalysisSchema.parse(JSON.parse(response.output_text));

    return NextResponse.json({
      ...aiResult,
      analysisId: `analysis-${Date.now()}`,
      capturedImage: parsed.data.image
    });
  } catch (error) {
    console.error("MoodTone analysis fallback:", error);
    return NextResponse.json(createMockResult(parsed.data.image));
  }
}
