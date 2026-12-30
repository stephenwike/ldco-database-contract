import { SIGN_IN_SETTINGS } from "./auth";
import { PREVIEW_BRANCHES } from "./previewDatabase";

// What a Vercel build of this app must have (scripts/check-settings.ts). Names only: the check never reads out a value.

/** Every deployment: sign-in through ldco-auth, this app's address, and the read and edit database connections. */
export const REQUIRED = [...SIGN_IN_SETTINGS, "NEXTAUTH_URL", "MONGODB_URI", "MONGODB_WRITE_URI"];
/** Production also keeps the full listing at /api/contract closed: without the token it is open to anyone. */
export const PRODUCTION_REQUIRED = ["CONTRACT_API_TOKEN"];
/** The preview (and sandbox) also needs the test cluster's host (previewDatabase.ts). */
export const PREVIEW_REQUIRED = ["SANDBOX_DB_HOST"];

/** The names missing or blank in env for this build. */
export function missingForBuild(env: Record<string, string | undefined>): string[] {
  const names = [...REQUIRED];
  if (env.VERCEL_ENV === "production") names.push(...PRODUCTION_REQUIRED);
  if (PREVIEW_BRANCHES.includes(env.VERCEL_GIT_COMMIT_REF ?? "")) names.push(...PREVIEW_REQUIRED);
  return names.filter((name) => !(env[name] ?? "").trim());
}
