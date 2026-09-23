import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "project-aotearoa",
    timestamp: new Date().toISOString(),
  });
}
