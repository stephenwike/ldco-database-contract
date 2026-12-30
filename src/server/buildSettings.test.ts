import { test } from "node:test";
import assert from "node:assert/strict";
import { REQUIRED, PRODUCTION_REQUIRED, PREVIEW_REQUIRED, missingForBuild } from "./buildSettings";
import { SIGN_IN_SETTINGS } from "./auth";

const all: Record<string, string> = Object.fromEntries(
  [...REQUIRED, ...PRODUCTION_REQUIRED, ...PREVIEW_REQUIRED].map((n) => [n, `value-of-${n}`]),
);
const without = (...names: string[]) => Object.fromEntries(Object.entries(all).filter(([n]) => !names.includes(n)));

test("the build checks every setting sign-in needs", () => {
  for (const name of SIGN_IN_SETTINGS) assert.ok(REQUIRED.includes(name), name);
});

test("production needs the contract API token, but not the test cluster host", () => {
  const env = { ...without("SANDBOX_DB_HOST"), VERCEL_ENV: "production", VERCEL_GIT_COMMIT_REF: "main" };
  assert.deepEqual(missingForBuild(env), []);
  assert.deepEqual(missingForBuild({ ...env, CONTRACT_API_TOKEN: "" }), ["CONTRACT_API_TOKEN"]);
});

test("the preview needs the test cluster host, but not the contract API token", () => {
  const env = { ...without("CONTRACT_API_TOKEN"), VERCEL_ENV: "preview", VERCEL_GIT_COMMIT_REF: "preview" };
  assert.deepEqual(missingForBuild(env), []);
  assert.deepEqual(missingForBuild({ ...env, SANDBOX_DB_HOST: undefined }), ["SANDBOX_DB_HOST"]);
});

test("blank and whitespace-only values count as missing, and only names are reported", () => {
  const missing = missingForBuild({ ...all, VERCEL_ENV: "production", NEXTAUTH_SECRET: "", MONGODB_WRITE_URI: "  " });
  assert.deepEqual(missing, ["NEXTAUTH_SECRET", "MONGODB_WRITE_URI"]);
  for (const value of Object.values(all)) assert.ok(!missing.join(" ").includes(value));
});
