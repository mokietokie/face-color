import { NextResponse } from "next/server";
import { z } from "zod";

const RenderPortraitRequestSchema = z.object({
  image: z.string().min(1),
  typeId: z.string(),
  title: z.string(),
  backgroundColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/).default("#D9B5C7")
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = RenderPortraitRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Never regenerate or retouch the user's face here. Earlier image-edit attempts
  // could change identity, which is unacceptable for this product. Until we add a
  // pixel-preserving segmentation pipeline, return the original capture exactly.
  return NextResponse.json({
    portraitUrl: parsed.data.image,
    fallback: true,
    message: "Original image preserved without AI image editing."
  });
}
