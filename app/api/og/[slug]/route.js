import { NextResponse } from "next/server";
import { draw2Buffer } from "@/app/_i/draw2Buffer";

export async function GET(request, { params } ) {
  const { slug } = await params;
  const searchParams = new URLSearchParams(decodeURIComponent(slug));
  const image = searchParams.get("image");
  const title = searchParams.get("title");
  const text = searchParams.get("text");

  if (!image || !title || !text) {
    return NextResponse.json(
      { error: "Missing required parameters: image, title, text" },
      { status: 400 }
    );
  }
  try {
    const buffer = await draw2Buffer(image, title, text);
    const response = new NextResponse(buffer, {
      headers: { "Content-Type": "image/png" },
    });
    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to render image." },
      { status: 400 }
    );
  }
}
