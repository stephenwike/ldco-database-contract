import { createHash } from "node:crypto";
import { ObjectId, type Db } from "mongodb";
import {
  coreGaps, findOrCreateChoreographer, keyOf, nameKeyOf, nameWordsOf, planCatalogueMerge, RANK_CORE_FACTS, RANK_WEIGHTS, type CatalogueDance,
} from "@/catalogue";
import { LinedanceDancesSchema, LinedanceTrackLinksSchema, LinedanceTracksSchema } from "@/contract/collections";
import { parseLevel } from "@/migrations/files/0021-linedance-missing-ldco-dances";

// Adding a dance to the linedance catalogue, the one every app searches (decisions 28 and 29): the Dances tools' Add
// Dance and Bulk Import. It follows copperknob-alert's addFeedDance, so a dance ends up the same however it gets in:
//   same stepsheet, or same name with a shared choreographer and no different song
//                     the dance is already there: it only has blanks filled and the stepsheet added, and is published
//                     if it was waiting unpublished, keeping its id so users' marks and collections carry over
//   a possible match  (several, a different song, or an unpublished one whose choreographer isn't linked) the dance
//                     is added, and the pair goes to the Catalogue's duplicates page for someone to decide
//   anything else     a new dance
// Every new record is checked against the contract before it's written.

/* eslint-disable @typescript-eslint/no-explicit-any */
type Doc = { _id: string; [field: string]: any };
type Song = { song: string; artist: string };

export interface TrackInput {
  spotifyId?: string;
  name: string;
  artists: string[];
}

export interface NewDance {
  danceName: string;
  choreographers?: string[];
  difficulty?: string;
  stepsheetUrl?: string;
  /** The dance's own song first, then others it's danced to. */
  tracks?: TrackInput[];
}

export interface AddResult {
  /** added: new. published: was waiting unpublished. updated: already there, gained something. exists: nothing new. */
  outcome: "added" | "published" | "updated" | "exists";
  danceId: string;
  danceName: string;
  stepsheetAdded: boolean;
  /** Dances it might be the same as, now on the duplicates page. */
  possibleDuplicates: number;
}

// A credit that names nobody (copperknob-alert's creditNamesNobody, for a whole name)
const NOBODY = /^(?:unknown|anon|anonymous|various|traditional|trad|n a|na|none)$/;

/** The ways the same stepsheet address is written: http or https, with or without www and a last slash. */
export function urlVariants(url: string): string[] {
  const m = /^https?:\/\/(?:www\.)?(.+?)\/*$/i.exec(url.trim());
  if (!m) return [];
  return ["https://www.", "https://", "http://www.", "http://"].flatMap((start) => [start + m[1], `${start}${m[1]}/`]);
}

const titleKey = (s: string) => keyOf(s.replace(/[([][^)\]]*[)\]]/g, " ").replace(/\s(?:feat|ft)\b.*$/i, ""));
const FILLER = new Set(["the", "and", "feat", "ft", "with", "x", "vs"]);
const artistWords = (s: string) => keyOf(s).split(" ").filter((w) => w.length > 1 && !FILLER.has(w));

/** Whether the songs rule out two dances being the same (copperknob-alert's songsConflict): a song or artist missing doesn't. */
export function songsConflict(theirs: Song | undefined, ours: Song[]): boolean {
  const title = titleKey(theirs?.song ?? "");
  if (!title || !ours.length) return false;
  const same = ours.find((s) => titleKey(s.song) === title);
  if (!same) return true;
  const a = artistWords(theirs!.artist), b = artistWords(same.artist);
  return a.length > 0 && b.length > 0 && !a.some((w) => b.includes(w));
}

/** The catalogue's track for a Spotify track picked by hand: the one linked to it, the same song, or a new one. */
async function trackFor(db: Db, t: TrackInput & { spotifyId: string }): Promise<string> {
  const links = db.collection<Doc>("track_links"), tracks = db.collection<Doc>("tracks");
  const current = async (track: Doc | null) => {
    for (let hops = 0; track?.mergedInto && hops < 5; hops++) track = await tracks.findOne({ _id: track.mergedInto });
    return track ? String(track._id) : null;
  };
  const link = await links.findOne({ provider: "spotify", providerId: t.spotifyId });
  const linked = link && (await current(await tracks.findOne({ _id: link.trackId })));
  if (linked) return linked;

  const artist = t.artists.join(", ");
  const key = `${keyOf(t.name)}|${keyOf(artist)}`;
  const now = new Date();
  let trackId = await current(await tracks.findOne({ key }));
  if (!trackId) {
    trackId = new ObjectId().toHexString();
    await tracks.insertOne(LinedanceTracksSchema.parse({
      _id: trackId, title: t.name, artist, key, matchStatus: "unchecked", songMatch: null, recordingId: null, recordingConfidence: "none", versions: [], danceCount: 1, createdAt: now, updatedAt: now,
    }) as Doc);
  }
  const { _id, createdAt, ...fields } = LinedanceTrackLinksSchema.parse({
    _id: `spotify:track:${t.spotifyId}`, provider: "spotify", providerId: t.spotifyId, url: `https://open.spotify.com/track/${t.spotifyId}`, trackId,
    recordingId: null, confidence: "high", matchedBy: "picked by hand", source: "ldco-database", kind: "track", checkedAt: null, createdAt: now, updatedAt: now,
  });
  await links.updateOne({ _id }, { $set: fields, $setOnInsert: { createdAt } }, { upsert: true });
  return trackId;
}

export async function addDance(db: Db, input: NewDance, by: string): Promise<AddResult> {
  const dances = db.collection<Doc>("dances");
  const danceName = input.danceName.replace(/\s+/g, " ").trim();
  const nameKey = nameKeyOf(danceName);
  if (!nameKey) throw new Error("A dance needs a name.");
  const url = input.stepsheetUrl?.trim() ?? "";
  if (url && !/^https?:\/\/\S+$/i.test(url)) throw new Error(`Not a web address: ${url}`);

  const names = [...new Set((input.choreographers ?? []).map((n) => n.replace(/\s+/g, " ").trim()).filter((n) => keyOf(n)))];
  const people = names.filter((n) => !NOBODY.test(keyOf(n)));
  const choreographerIds: string[] = [];
  for (const name of people) {
    const { choreographer } = await findOrCreateChoreographer(db, name, new ObjectId().toHexString());
    if (choreographer && !choreographerIds.includes(choreographer._id)) choreographerIds.push(choreographer._id);
  }

  const picked = (input.tracks ?? []).filter((t) => t?.name?.trim());
  const songArtists = picked.map((t) => ({ song: t.name.trim(), artist: (t.artists ?? []).join(", ") }));
  const trackIds: string[] = [];
  for (const t of picked) if (t.spotifyId) trackIds.push(await trackFor(db, t as TrackInput & { spotifyId: string }));
  // The dance's own song is the one apps show (trackIdOf), so it's marked only when it has a track
  const main = picked[0]?.spotifyId ? trackIds[0] : null;
  const tracks = [...new Set(trackIds)].map((trackId) => (trackId === main ? { trackId, versionNote: "chosen in the apps" } : { trackId }));

  const level = parseLevel(input.difficulty?.trim() || null);
  const now = new Date();
  const record: Doc = {
    _id: new ObjectId().toHexString(),
    danceName,
    nameKey,
    nameWords: nameWordsOf(nameKey),
    count: null,
    wall: null,
    ...level,
    choreographerIds,
    notStated: names.length && !people.length ? ["choreographer"] : [],
    credit: names.join(" & ") || null,
    songArtists,
    musicRaw: songArtists[0] ? [songArtists[0].song, songArtists[0].artist].filter(Boolean).join(" - ") : null,
    bpm: null,
    introCounts: null,
    hasTags: null,
    hasRestarts: null,
    hasBridge: null,
    choreographedIn: null,
    published: null,
    publishedSource: null,
    year: null,
    yearFrom: null,
    dateKey: null,
    stepsheets: url ? [{ url, lang: null }] : [],
    ...(tracks.length ? { tracks } : {}),
    createdAt: now,
    editedAt: now,
    editedBy: by,
  };
  // Its rank until the next rank run: undated and used by nobody yet, so only its core facts count
  const startingRank = (d: Doc) => Math.round(1000 * RANK_WEIGHTS.complete * (1 - coreGaps(d as Partial<CatalogueDance>).length / RANK_CORE_FACTS.length));

  const variants = urlVariants(url);
  let existing = variants.length ? await dances.findOne({ "stepsheets.url": { $in: variants } }) : null;
  let maybe: Doc[] = [];
  let reason = "";
  if (!existing) {
    const shared = choreographerIds.length ? await dances.find({ nameKey, choreographerIds: { $in: choreographerIds } }).limit(10).toArray() : [];
    if (shared.length === 1 && !songsConflict(shared[0].songArtists?.[0], songArtists)) existing = shared[0];
    else if (shared.length) {
      maybe = shared;
      reason = shared.length > 1 ? "same-name-and-choreographer-several" : "same-name-and-choreographer-song-differs";
    } else {
      // Submitted with a credit nobody linked to a person ("Schwartz"): likely the same, but not certain
      maybe = await dances.find({ nameKey, unpublished: true, choreographerIds: { $size: 0 } }).limit(10).toArray();
      reason = "same-name-unpublished";
    }
  }

  if (existing) {
    // A stepsheet it already has under another spelling isn't a second one
    const has = (existing.stepsheets ?? []).some((s: { url: string }) => variants.includes(s.url));
    const { set } = planCatalogueMerge(existing as unknown as CatalogueDance, [{ ...record, stepsheets: has ? [] : record.stepsheets } as unknown as CatalogueDance]);
    const result = { danceId: existing._id, danceName: String(existing.danceName), stepsheetAdded: "stepsheets" in set, possibleDuplicates: 0 };
    if (!Object.keys(set).length) return { outcome: "exists", ...result };
    if (existing.unpublished) set.rank = Math.max(existing.rank ?? 0, startingRank({ ...existing, ...set }));
    LinedanceDancesSchema.pick(Object.fromEntries(Object.keys(set).map((k) => [k, true])) as never).parse(set);
    await dances.updateOne({ _id: existing._id }, { $set: { ...set, editedAt: now, editedBy: by } });
    return { outcome: existing.unpublished ? "published" : "updated", ...result };
  }

  await dances.insertOne(LinedanceDancesSchema.parse({ ...record, rank: startingRank(record) }) as Doc);
  if (maybe.length) {
    const danceIds = [record._id, ...maybe.map((d) => d._id)];
    const _id = createHash("sha1").update([...danceIds].sort().join("|")).digest("hex").slice(0, 24);
    await db.collection<Doc>("merge_candidates").updateOne({ _id }, { $setOnInsert: { danceIds, reason, confidence: null, status: "open" } }, { upsert: true });
  }
  return { outcome: "added", danceId: record._id, danceName, stepsheetAdded: !!url, possibleDuplicates: maybe.length };
}

/** Which of these stepsheet addresses the catalogue already lists. One on an unpublished dance isn't: adding it publishes it. */
export async function listedStepsheets(db: Db, urls: string[]): Promise<string[]> {
  const all = urls.flatMap(urlVariants);
  if (!all.length) return [];
  const found = await db.collection<Doc>("dances").find({ "stepsheets.url": { $in: all }, unpublished: { $ne: true } }, { projection: { "stepsheets.url": 1 } }).toArray();
  const listed = new Set(found.flatMap((d) => (d.stepsheets ?? []).map((s: { url: string }) => s.url)));
  return urls.filter((u) => urlVariants(u).some((v) => listed.has(v)));
}
