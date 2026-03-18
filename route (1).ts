import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "FreeTools Hub API" });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    return NextResponse.json({ success: true, data: body });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
