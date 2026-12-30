// Runs before every build (package.json prebuild). On Vercel, fails the build when a setting this app needs is
// missing or blank, naming which ones (names only, never values). A failed build leaves the last good deployment
// live, instead of shipping one that can't sign anyone in or reach its data (as line-dance-manager-admin's
// scripts/check-settings.mjs does). Local builds and tests (no VERCEL) skip it.
import { pathToFileURL } from "node:url";
import { missingForBuild } from "../src/server/buildSettings";

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.env.VERCEL !== "1") {
    console.log("[check-settings] Not a Vercel build: skipped.");
  } else {
    const missing = missingForBuild(process.env);
    const where = `${process.env.VERCEL_ENV ?? "?"} build of ${process.env.VERCEL_GIT_COMMIT_REF ?? "?"}`;
    if (missing.length) {
      console.error(`[check-settings] ${where}: these settings are missing or blank in Vercel: ${missing.join(", ")}.`);
      console.error("[check-settings] Set them for this environment, then redeploy. The last good deployment stays live.");
      process.exit(1);
    }
    console.log(`[check-settings] ${where}: all required settings are set.`);
  }
}
