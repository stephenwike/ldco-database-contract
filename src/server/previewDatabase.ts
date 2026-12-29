// The preview runs on test data, like every repo's (README of each app: one shared `preview` branch). On Vercel, a
// deployment built from the `preview` (or `sandbox`) branch refuses to connect to any database host but
// SANDBOX_DB_HOST, the test cluster's host, so a preview given live's MONGODB_URI or MONGODB_WRITE_URI can't read or
// edit live data. Same rule as line-dance-manager-admin's lib/previewDatabase.ts and the DJ Feed's lib/sandbox.js.
//
//   SANDBOX_DB_HOST   the test cluster's host (the part after @ in its connection string)
//
// Production and local development aren't on those branches, so nothing changes there. The check runs when a
// connection is made (mongo.ts, write.ts), not at build, so a misconfigured preview still builds and then refuses.

export const PREVIEW_BRANCHES = ["preview", "sandbox"];

export function hostOf(uri: string | undefined): string | null {
  if (!uri) return null;
  try {
    return new URL(uri.replace(/^mongodb(\+srv)?:\/\//, "http://")).hostname || null;
  } catch {
    return null;
  }
}

/**
 * Throws unless it's safe to connect to `uri` from the branch this deployment was built from. The messages name hosts
 * only, never a configured value as given: API routes pass errors on to the browser, and a connection string pasted
 * into the wrong variable carries its password.
 */
export function assertPreviewDatabase(
  uri: string | undefined,
  { branch = process.env.VERCEL_GIT_COMMIT_REF, sandboxHost = process.env.SANDBOX_DB_HOST } = {},
): void {
  if (!branch || !PREVIEW_BRANCHES.includes(branch)) return;
  if (!sandboxHost) throw new Error("Preview deployment: set SANDBOX_DB_HOST to the test cluster's host. Refusing to connect.");
  if (/[@/:]/.test(sandboxHost)) {
    throw new Error("Preview deployment: SANDBOX_DB_HOST must be only the test cluster's host (like cluster.abc12.mongodb.net), not a connection string. Refusing to connect.");
  }
  const host = hostOf(uri);
  if (!host || host !== sandboxHost) {
    throw new Error(`Preview deployment: the database address points at ${host ? `"${host}"` : "no readable host"}, not the test cluster "${sandboxHost}". Refusing to connect.`);
  }
}
