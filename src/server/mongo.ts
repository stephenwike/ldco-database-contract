import { MongoClient, type Db } from "mongodb";
import { assertPreviewDatabase } from "./previewDatabase";

declare global {
  var _ldcoMongoClient: Promise<MongoClient> | undefined;
}

// Read-only by convention: expose only a Db handle and never write through it in this module's callers yet.
export async function getDb(name: string): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set.");
  assertPreviewDatabase(uri); // on the preview, only the test cluster
  // A failed connect is forgotten, so the next request tries again; kept, it would fail every request on this
  // server until Vercel replaced it (the admin went down that way on 2026-12-29). write.ts does the same.
  globalThis._ldcoMongoClient ??= new MongoClient(uri, { readPreference: "secondaryPreferred" }).connect().catch((e) => {
    globalThis._ldcoMongoClient = undefined;
    throw e;
  });
  return (await globalThis._ldcoMongoClient).db(name);
}
