import { NextResponse } from "next/server";
import { readJsonObject } from "@/server/jsonBody";
import type { Db } from "mongodb";
import { addDance } from "@/server/catalogue/addDance";
import { editor, getLinedanceDb, getMainDb, getReviewDb } from "@/server/write";

// ── Shared helpers ───────────────────────────────────────────────────────────

type TrackDoc = { _id: string } & Record<string, unknown>;

interface TrackInput {
  spotifyId?: string;
  spotifyUri?: string;
  name: string;
  artists: string[];
  isrc?: string;
  duration_ms?: number;
  explicit?: boolean;
  preview_url?: string | null;
}

// Spotify's own facts about a picked track (its length and ISRC), which apps still read from ldco.tracks
async function upsertTrack(db: Db, t: TrackInput): Promise<string> {
  if (!t.spotifyId) throw new Error("upsertTrack requires a Spotify track");
  const trackId = t.spotifyId;
  const tracks = db.collection<TrackDoc>("tracks");
  const existing = await tracks.findOne({ _id: trackId });
  if (!existing) {
    await tracks.insertOne({
      _id: trackId,
      name: t.name,
      artists: t.artists,
      isrc: t.isrc ?? "",
      uri: t.spotifyUri ?? "",
      ...(t.duration_ms != null && { duration_ms: t.duration_ms }),
      ...(t.explicit != null && { explicit: t.explicit }),
      ...(t.preview_url !== undefined && { preview_url: t.preview_url }),
    });
  }
  return trackId;
}

// ── GET /api/admin/dances ─────────────────────────────────────────────────────

export async function GET() {
  const db = await getMainDb();
  const dances = await db.collection("pending_dances")
    .find({})
    .sort({ submittedAt: 1 })
    .toArray();

  return NextResponse.json(dances.map((d) => ({
    id: d._id.toString(),
    danceName: d.danceName,
    songTitle: d.songTitle,
    artist: d.artist,
    choreographer: d.choreographer,
    count: d.count,
    wall: d.wall,
    difficulty: d.difficulty,
    stepsheetUrl: d.stepsheetUrl ?? d.stepsheet ?? null,
    submittedByUserId: d.submittedByUserId ?? null,
    submittedAt: d.submittedAt,
  })));
}

// ── POST /api/dances — add a dance to the catalogue (linedance), or fill in the one that's already there ──────────

export async function POST(req: Request) {
  try {
    const body = await readJsonObject(req);
    if (body instanceof NextResponse) return body;
    const { track, overrides, additionalTracks } = body;

    if (typeof overrides?.danceName !== "string" || !overrides.danceName.trim()) {
      return NextResponse.json({ error: "danceName is required" }, { status: 400 });
    }
    const stepsheetUrl = String(overrides.stepsheetUrl ?? "").trim();
    if (stepsheetUrl && !/^https?:\/\/\S+$/i.test(stepsheetUrl)) {
      return NextResponse.json({ error: "The stepsheet must be a web address (https://…)." }, { status: 400 });
    }

    const tracks = [track, ...(Array.isArray(additionalTracks) ? additionalTracks : [])].filter((t): t is TrackInput => !!t?.name);
    const ldco = await getMainDb();
    for (const t of tracks) if (t.spotifyId) await upsertTrack(ldco, t);

    const result = await addDance(await getLinedanceDb(), {
      danceName: overrides.danceName,
      choreographers: Array.isArray(overrides.choreographers) ? overrides.choreographers.filter((n: unknown) => typeof n === "string") : [],
      difficulty: String(overrides.difficulty ?? ""),
      stepsheetUrl,
      tracks,
    }, await editor());
    // Published now, so it's off the review list
    if (result.outcome === "published") await (await getReviewDb()).collection("dances").deleteOne({ _id: result.danceId, reviewKind: "unpublished" } as never);

    return NextResponse.json({ ok: true, ...result });
  } catch (e: unknown) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 });
  }
}
