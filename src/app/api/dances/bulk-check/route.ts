import { NextRequest, NextResponse } from "next/server";
import { readJsonObject } from "@/server/jsonBody";
import { listedStepsheets } from "@/server/catalogue/addDance";
import { getLinedanceDb } from "@/server/write";

export async function POST(req: NextRequest) {
  const body = await readJsonObject(req);
  if (body instanceof NextResponse) return body;
  const { urls } = body;
  if (!Array.isArray(urls)) {
    return NextResponse.json({ error: "urls must be an array" }, { status: 400 });
  }

  const existing = await listedStepsheets(await getLinedanceDb(), urls.filter((u): u is string => typeof u === "string"));
  return NextResponse.json({ existing });
}
