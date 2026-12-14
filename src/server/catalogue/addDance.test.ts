import assert from "node:assert/strict";
import { after, before, beforeEach, test } from "node:test";
import { MongoClient, type Db } from "mongodb";
import { searchDances, LISTED_DANCES, trackIdOf } from "@/catalogue";
import { LinedanceDancesSchema } from "@/contract/collections";
import { addDance, listedStepsheets, songsConflict, urlVariants } from "./addDance";

// Adding dances to the catalogue, on a throwaway database on this computer (never live). Those tests are skipped when
// MONGODB_URI isn't local or the local database isn't running.
const uri = process.env.MONGODB_URI ?? "";
const local = /localhost|127\.0\.0\.1/.test(uri);
const NAME = "ldco_database_test_add";
let client: MongoClient | null = null;
let db: Db;

before(async () => {
  if (!local) return;
  try {
    client = await new MongoClient(uri, { serverSelectionTimeoutMS: 2000 }).connect();
    db = client.db(NAME);
  } catch {
    client = null;
  }
});
beforeEach(async () => {
  if (!client) return;
  await db.dropDatabase();
  await db.collection("dances").createIndex({ nameKey: 1 });
});
after(async () => {
  if (client) {
    await db.dropDatabase();
    await client.close();
  }
});
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const col = (name: string) => db.collection<any>(name);
const SKIP = "needs the local database (MONGODB_URI on localhost, running)";
const URL1 = "https://www.copperknob.co.uk/stepsheets/MYYNH79/homerun";
const homerun = { danceName: "Homerun", choreographers: ["Ray Swartz"], difficulty: "Beginner", stepsheetUrl: URL1, tracks: [{ spotifyId: "sp1", name: "Home Run", artists: ["Matt Wills", "Ellie Hider"] }] };
const found = async (q: string) => (await searchDances(db as never, { q, filter: LISTED_DANCES })).dances.map((d) => d._id);

test("one stepsheet address, however it's written", () => {
  assert.ok(urlVariants("http://copperknob.co.uk/stepsheets/1/a/").includes("https://www.copperknob.co.uk/stepsheets/1/a"));
  assert.deepEqual(urlVariants("not a url"), []);
});

test("a different song means a different dance; a missing one doesn't", () => {
  const ours = [{ song: "Cheater Cheater", artist: "Joey + Rory" }];
  assert.equal(songsConflict({ song: "Cheater, Cheater (Radio Edit)", artist: "Joey & Rory" }, ours), false);
  assert.equal(songsConflict({ song: "Cheater Cheater", artist: "Bomshel" }, ours), true);
  assert.equal(songsConflict({ song: "Other", artist: "Joey" }, ours), true);
  assert.equal(songsConflict(undefined, ours), false);
});

test("a new dance is found by the search apps use, with its song and people", async (t) => {
  if (!client) return t.skip(SKIP);
  const r = await addDance(db, homerun, "test");
  assert.equal(r.outcome, "added");
  for (const q of ["homerun", "ray swartz", "home run"]) assert.deepEqual(await found(q), [r.danceId], q);
  const d = LinedanceDancesSchema.parse(await col("dances").findOne({ _id: r.danceId }));
  assert.deepEqual([d.levels, d.credit, d.editedBy], [["beginner"], "Ray Swartz", "test"]);
  const link = await col("track_links").findOne({ providerId: "sp1" });
  assert.equal(trackIdOf(d), link.trackId);
  assert.equal((await col("tracks").findOne({ _id: link.trackId })).key, "home run|matt wills ellie hider");
});

test("adding it again changes nothing", async (t) => {
  if (!client) return t.skip(SKIP);
  const first = await addDance(db, homerun, "test");
  const again = await addDance(db, { ...homerun, stepsheetUrl: "http://copperknob.co.uk/stepsheets/MYYNH79/homerun/" }, "test");
  assert.deepEqual([again.outcome, again.danceId, again.stepsheetAdded], ["exists", first.danceId, false]);
  for (const c of ["dances", "choreographers", "tracks", "track_links"]) assert.equal(await col(c).countDocuments(), 1, c);
});

test("the same name and choreographer gains the stepsheet, and what it has isn't overwritten", async (t) => {
  if (!client) return t.skip(SKIP);
  const first = await addDance(db, { danceName: "Homerun", choreographers: ["Ray Swartz"], difficulty: "Improver" }, "test");
  const r = await addDance(db, homerun, "test");
  assert.deepEqual([r.outcome, r.danceId, r.stepsheetAdded], ["updated", first.danceId, true]);
  const d = await col("dances").findOne({ _id: first.danceId });
  assert.deepEqual([d.levels, d.stepsheets[0].url], [["improver"], URL1]);
});

test("a dance waiting unpublished is published in place, keeping its id", async (t) => {
  if (!client) return t.skip(SKIP);
  const first = await addDance(db, homerun, "test");
  await col("dances").updateOne({ _id: first.danceId }, { $set: { unpublished: true } });
  assert.deepEqual(await listedStepsheets(db, [URL1]), [], "so bulk import doesn't skip it");
  const r = await addDance(db, homerun, "test");
  assert.deepEqual([r.outcome, r.danceId], ["published", first.danceId]);
  assert.deepEqual(await found("homerun"), [first.danceId]);
  assert.deepEqual(await listedStepsheets(db, [URL1, "https://x.test/other"]), [URL1]);
});

test("possible matches are added and sent to the duplicates page, not merged", async (t) => {
  if (!client) return t.skip(SKIP);
  await col("dances").insertOne({ _id: "sub", danceName: "Homerun", nameKey: "homerun", unpublished: true, credit: "Schwartz", choreographerIds: [], songArtists: [], stepsheets: [], levels: [] });
  const r = await addDance(db, homerun, "test");
  assert.deepEqual([r.outcome, r.possibleDuplicates], ["added", 1]);
  const other = await addDance(db, { ...homerun, stepsheetUrl: "https://x.test/2", tracks: [{ name: "Another Song", artists: ["Someone"] }] }, "test");
  assert.deepEqual([other.outcome, other.possibleDuplicates], ["added", 1]);
  const open = await col("merge_candidates").find({ status: "open" }).sort({ reason: 1 }).toArray();
  assert.deepEqual(open.map((c) => [c.reason, c.danceIds]), [
    ["same-name-and-choreographer-song-differs", [other.danceId, r.danceId]],
    ["same-name-unpublished", [r.danceId, "sub"]],
  ]);
});

test("a credit naming nobody adds no one", async (t) => {
  if (!client) return t.skip(SKIP);
  const r = await addDance(db, { danceName: "Old One", choreographers: ["Unknown"] }, "test");
  assert.deepEqual((await col("dances").findOne({ _id: r.danceId })).notStated, ["choreographer"]);
  assert.equal(await col("choreographers").countDocuments(), 0);
});
