import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { MongoClient, type Db } from "mongodb";
import { mergeDanceRecords, resolveDances } from "@/catalogue";
import { mergeRecords } from "./merge";
import { undoChoreographerMerge, undoDanceMerge, undoTrackMerge } from "./undo";

// Merging any two records, then undoing it, on a throwaway database on this computer (never live). Skipped when
// MONGODB_URI isn't local or the local database isn't running.
const uri = process.env.MONGODB_URI ?? "";
const local = /localhost|127\.0\.0\.1/.test(uri);
const NAME = "ldco_database_test_merge";
let client: MongoClient | null = null;
let db: Db;

before(async () => {
  if (!local) return;
  try {
    client = await new MongoClient(uri, { serverSelectionTimeoutMS: 2000 }).connect();
    db = client.db(NAME);
    await db.dropDatabase();
  } catch {
    client = null;
  }
});
after(async () => {
  if (client) {
    await db.dropDatabase();
    await client.close();
  }
});
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const col = (name: string) => db.collection<any>(name);

test("two dances: one kept whole in dance_merges, its id leads to the kept one, and undo puts it back", async (t) => {
  if (!client) return t.skip("needs the local database (MONGODB_URI on localhost, running)");
  await col("dances").insertMany([
    { _id: "k1", danceName: "Boots Off", nameKey: "boots off", levels: ["beginner"], count: 32, wall: 4, choreographerIds: ["c1"], songArtists: [], stepsheets: [{ url: "https://www.copperknob.co.uk/stepsheets/1/a", lang: null }] },
    { _id: "l1", danceName: "Boots Off!", nameKey: "boots off", levels: [], count: null, wall: null, choreographerIds: [], songArtists: [{ song: "Boots", artist: "X" }], stepsheets: [{ url: "https://www.copperknob.co.uk/stepsheets/2/b", lang: null }] },
  ]);
  assert.equal((await mergeRecords(db, "dances", "k1", "l1", "test")).status, 200);
  const kept = await col("dances").findOne({ _id: "k1" });
  assert.equal(await col("dances").countDocuments({ _id: "l1" }), 0);
  assert.ok(kept.ldcoIds.includes("l1"), "the removed dance's id finds the kept one");
  assert.equal(kept.stepsheets.length, 2, "the kept dance gains the other's stepsheet");
  assert.deepEqual(kept.songArtists, [{ song: "Boots", artist: "X" }], "and fills its blank song");
  assert.equal((await col("dance_merges").findOne({ _id: "l1" }))?.into, "k1");

  assert.equal((await undoDanceMerge(db, "l1", "test")).status, 200);
  assert.equal(await col("dances").countDocuments({ _id: "l1" }), 1, "undo brings it back");
  const after = await col("dances").findOne({ _id: "k1" });
  assert.equal(after.stepsheets.length, 1);
  assert.ok(!(after.ldcoIds ?? []).includes("l1"));
});

const sheet = (n: number) => ({ url: `https://www.copperknob.co.uk/stepsheets/${n}/x`, lang: null });
const leadsTo = async (id: string) => (await resolveDances(db as never, [id])).get(id)?._id ?? null;

test("three dances merged at once: undoing one leaves the others merged, and undoing all restores the first", async (t) => {
  if (!client) return t.skip("needs the local database (MONGODB_URI on localhost, running)");
  const blank = { danceName: "Trio", nameKey: "trio", levels: [], count: null, wall: null, choreographerIds: [], songArtists: [] };
  const docs = [
    { ...blank, _id: "t1", stepsheets: [sheet(11)] },
    { ...blank, _id: "t2", count: 32, ldcoIds: ["t2old"], stepsheets: [sheet(12), sheet(14)] },
    { ...blank, _id: "t3", count: 48, wall: 4, stepsheets: [sheet(13), sheet(14)] },
  ];
  for (const order of [["t2", "t3"], ["t3", "t2"]]) {
    await col("dances").deleteMany({ _id: /^t/ });
    await col("dances").insertMany(structuredClone(docs));
    const [a, b, c] = await col("dances").find({ _id: /^t/ }).sort({ _id: 1 }).toArray();
    await mergeDanceRecords(db as never, a, [b, c], "test", "test");
    assert.equal((await col("dances").findOne({ _id: "t1" })).count, 32);

    const [first, second] = order;
    assert.equal((await undoDanceMerge(db, first, "test")).status, 200);
    assert.equal(await leadsTo(first), first);
    assert.equal(await leadsTo(second), "t1", "the one still merged leads to the kept dance");
    assert.equal(await leadsTo("t2old"), first === "t2" ? "t2" : "t1", "and so do its older ids");
    const kept = await col("dances").findOne({ _id: "t1" });
    const still = docs.find((d) => d._id === second)!;
    assert.deepEqual(kept.stepsheets.map((s: { url: string }) => s.url).sort(), [sheet(11), ...still.stepsheets].map((s) => s.url).sort());
    assert.equal(kept.count, still.count, "its blanks are filled from the one still merged");
    assert.equal(kept.wall, still.wall);

    assert.equal((await undoDanceMerge(db, second, "test")).status, 200);
    const alone = await col("dances").findOne({ _id: "t1" });
    assert.deepEqual([alone.stepsheets, alone.count, alone.wall, alone.ldcoIds], [[sheet(11)], null, null, []]);
    assert.equal(await leadsTo(second), second);
  }
});

test("undo hides a submission again and gives it its own credit back", async (t) => {
  if (!client) return t.skip("needs the local database (MONGODB_URI on localhost, running)");
  const base = { danceName: "Homerun", nameKey: "homerun", levels: [], count: null, wall: null, songArtists: [] };
  await col("dances").insertMany([
    { ...base, _id: "s1", unpublished: true, credit: "Schwartz", choreographerIds: [], stepsheets: [] },
    { ...base, _id: "s2", credit: "Ray Swartz", choreographerIds: ["rs"], stepsheets: [sheet(21)] },
  ]);
  await mergeRecords(db, "dances", "s1", "s2", "test");
  const kept = await col("dances").findOne({ _id: "s1" });
  assert.deepEqual([kept.unpublished, kept.credit], [false, "Ray Swartz"]);
  await undoDanceMerge(db, "s2", "test");
  const after = await col("dances").findOne({ _id: "s1" });
  assert.deepEqual([after.unpublished, after.credit, after.choreographerIds], [true, "Schwartz", []]);
});

test("two tracks: the lost one becomes a stub, its dances move, and undo moves them back", async (t) => {
  if (!client) return t.skip("needs the local database (MONGODB_URI on localhost, running)");
  await col("tracks").insertMany([
    { _id: "t1", title: "Boots", artist: "X", key: "boots|x" },
    { _id: "t2", title: "Boots (Radio)", artist: "X", key: "boots radio|x", recordingId: "r1" },
  ]);
  await col("dances").insertOne({ _id: "d1", danceName: "D", nameKey: "d", tracks: [{ trackId: "t2" }] });
  assert.equal((await mergeRecords(db, "tracks", "t1", "t2", "test")).status, 200);
  assert.deepEqual((await col("dances").findOne({ _id: "d1" })).tracks, [{ trackId: "t1" }]);
  assert.equal((await col("tracks").findOne({ _id: "t2" })).mergedInto, "t1");
  assert.equal((await col("tracks").findOne({ _id: "t1" })).recordingId, "r1", "the kept track takes the recording it lacked");
  assert.equal((await col("track_merges").findOne({ _id: "t2" }))?.reason, "picked: same song");

  assert.equal((await undoTrackMerge(db, "t2", "test")).status, 200);
  assert.deepEqual((await col("dances").findOne({ _id: "d1" })).tracks, [{ trackId: "t2" }]);
  assert.equal((await col("tracks").findOne({ _id: "t2" })).mergedInto, undefined);
});

test("two choreographers: the lost one becomes a stub, its dances move, and undo moves them back", async (t) => {
  if (!client) return t.skip("needs the local database (MONGODB_URI on localhost, running)");
  await col("choreographers").insertMany([
    { _id: "p1", name: "Rob Fowler", nameKey: "rob fowler", aliases: [], countries: ["UK"] },
    { _id: "p2", name: "Robert Fowler", nameKey: "robert fowler", aliases: [], countries: [] },
  ]);
  await col("dances").insertOne({ _id: "d2", danceName: "E", nameKey: "e", choreographerIds: ["p2"] });
  assert.equal((await mergeRecords(db, "choreographers", "p1", "p2", "test")).status, 200);
  assert.deepEqual((await col("dances").findOne({ _id: "d2" })).choreographerIds, ["p1"]);
  assert.equal((await col("choreographers").findOne({ _id: "p2" })).mergedInto, "p1");
  assert.ok((await col("choreographers").findOne({ _id: "p1" })).aliases.includes("Robert Fowler"), "the kept person learns the other spelling");

  assert.equal((await undoChoreographerMerge(db, "p2", "test")).status, 200);
  assert.deepEqual((await col("dances").findOne({ _id: "d2" })).choreographerIds, ["p2"]);
});

test("a merge needs two different records that exist", async (t) => {
  if (!client) return t.skip("needs the local database (MONGODB_URI on localhost, running)");
  for (const kind of ["dances", "tracks", "choreographers"] as const) {
    assert.equal((await mergeRecords(db, kind, "x", "x", "test")).status, 400, `${kind}: the same record twice`);
  }
  assert.equal((await mergeRecords(db, "dances", "k1", "nope", "test")).status, 409, "a dance that doesn't exist");
  assert.equal((await mergeRecords(db, "tracks", "t1", "nope", "test")).status, 409, "a track that doesn't exist");
  assert.equal((await mergeRecords(db, "choreographers", "p1", "nope", "test")).status, 409, "a person that doesn't exist");
});
