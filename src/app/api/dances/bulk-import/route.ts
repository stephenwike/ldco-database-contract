import { NextRequest, NextResponse } from "next/server";
import { readJsonObject } from "@/server/jsonBody";
import { addDance, listedStepsheets } from "@/server/catalogue/addDance";
import { editor, getLinedanceDb, getReviewDb } from "@/server/write";
import { JSDOM } from "jsdom";

// ── Scrape a single CopperKnob stepsheet page ─────────────────────────────────

async function scrapeStepsheet(url: string) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; AdminImporter/1.0)",
      Accept: "text/html,application/xhtml+xml",
      "Accept-Language": "en-US,en;q=0.9",
    },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const doc = new JSDOM(await res.text()).window.document;

  const difficultyChildren = doc.querySelector(".sheetinfolevel")?.children;
  const difficulty = difficultyChildren
    ? (Array.from(difficultyChildren).map((x) => x.textContent ?? "")[1] ?? "")
    : "";

  const songLinkEl = Array.from(doc.querySelectorAll(".sheetinfomusic a"))
    .find((el) => !el.querySelector("img") && (el.textContent?.trim() ?? "").length > 0);
  let songTitle = songLinkEl?.textContent?.trim() ?? "";

  const artistChildren = doc.querySelector(".sheetinfomusic")?.children;
  let artist = artistChildren
    ? Array.from(artistChildren)
              .map((x) => {
                  if (x.firstChild) x.removeChild(x.firstChild);
                  return x.textContent?.trim().replace(/^-\s*/, "").split(":")[0]?.trim() ?? "";
              })
              .filter(Boolean)[0] ?? ""
    : "";

  if (!songTitle || !artist) {
    for (const span of Array.from(doc.querySelectorAll(".sheetinfomusic span"))) {
      const text = (span.textContent ?? "").trim().replace(/\s+/g, " ");
      const match = text.match(/^(.+?)\s+by\s+(.+)$/i);
      if (match) {
        if (!songTitle) songTitle = match[1].trim();
        if (!artist) artist = match[2].trim();
        break;
      }
    }
  }

  const danceName = doc.querySelector(".box h2")?.textContent?.trim() ?? "";

  const linkedChoreographers = Array.from(
    doc.querySelectorAll(".sheetinfochoregrapher span a")
  ).map((el) => el.textContent?.trim() ?? "").filter(Boolean);

  const choreographers = linkedChoreographers.length > 0
    ? linkedChoreographers
    : Array.from(doc.querySelectorAll(".sheetinfochoregrapher span"))
              .map((el) => el.textContent?.trim() ?? "")
              .filter(Boolean);

  return { danceName, choreographers, difficulty, songTitle, artist };
}

// ── POST /api/admin/dances/bulk-import ────────────────────────────────────────
// Adds one stepsheet's dance to the catalogue (linedance), or fills in the one that's already there.
// Process one dance at a time. Rate limiting is handled client-side.

export async function POST(req: NextRequest) {
  const body = await readJsonObject(req);
  if (body instanceof NextResponse) return body;
  const { stepsheetUrl, choreographerOverride } = body;
  if (!stepsheetUrl || typeof stepsheetUrl !== "string") {
    return NextResponse.json({ error: "stepsheetUrl is required" }, { status: 400 });
  }

  const db = await getLinedanceDb();

  // ── 1. Nothing to fetch when the catalogue already lists this stepsheet ────
  if ((await listedStepsheets(db, [stepsheetUrl])).length) {
    return NextResponse.json({ status: "exists", danceName: null });
  }

  // ── 2. Scrape the stepsheet page ───────────────────────────────────────────
  let scraped: Awaited<ReturnType<typeof scrapeStepsheet>>;
  try {
    scraped = await scrapeStepsheet(stepsheetUrl);
  } catch (e) {
    return NextResponse.json({
      status: "error",
      danceName: null,
      message: e instanceof Error ? e.message : "Scrape failed",
    });
  }

  const { danceName, choreographers: scrapedChoreos, difficulty, songTitle, artist } = scraped;
  if (!danceName) {
    return NextResponse.json({ status: "error", danceName: null, message: "Could not parse dance name" });
  }

  // ── 3. Add it ──────────────────────────────────────────────────────────────
  // Prefer scraped names (captures all collaborators); fall back to override if scrape found nothing
  const names = scrapedChoreos.filter(Boolean);
  try {
    const result = await addDance(db, {
      danceName,
      choreographers: names.length ? names : typeof choreographerOverride === "string" ? [choreographerOverride] : [],
      difficulty,
      stepsheetUrl,
      tracks: songTitle ? [{ name: songTitle, artists: artist ? [artist] : [] }] : [],
    }, await editor());

    if (result.outcome === "published") {
      // Published in the catalogue first, then taken off the review list, so it's never in neither
      await (await getReviewDb()).collection("dances").deleteOne({ _id: result.danceId, reviewKind: "unpublished" } as never);
      return NextResponse.json({ status: "created", danceName: result.danceName, message: "Published an unpublished dance, keeping its id" });
    }
    if (result.outcome === "added") {
      return NextResponse.json({ status: "created", danceName: result.danceName, ...(result.possibleDuplicates ? { message: "Might be a duplicate: see Catalogue, Duplicates" } : {}) });
    }
    return NextResponse.json({ status: result.stepsheetAdded ? "url_added" : "exists", danceName: result.danceName });
  } catch (e) {
    return NextResponse.json({ status: "error", danceName, message: e instanceof Error ? e.message : "Couldn't add it" });
  }
}
