import { test } from "node:test";
import assert from "node:assert/strict";
import { missingSignInSettings } from "./auth";

const all = { LDCO_AUTH_URL: "https://auth.example", LDCO_OAUTH_CLIENT_ID: "id", LDCO_OAUTH_CLIENT_SECRET: "s3cret-value", NEXTAUTH_SECRET: "n3xt-value" };

test("nothing is missing when all four sign-in settings are set", () => {
  assert.deepEqual(missingSignInSettings(all), []);
});

test("names each missing or empty setting", () => {
  assert.deepEqual(missingSignInSettings({ ...all, LDCO_OAUTH_CLIENT_ID: undefined, NEXTAUTH_SECRET: "" }), ["LDCO_OAUTH_CLIENT_ID", "NEXTAUTH_SECRET"]);
  assert.deepEqual(missingSignInSettings({}), ["LDCO_AUTH_URL", "LDCO_OAUTH_CLIENT_ID", "LDCO_OAUTH_CLIENT_SECRET", "NEXTAUTH_SECRET"]);
});

test("never includes a value, only names", () => {
  const shown = missingSignInSettings({ ...all, LDCO_AUTH_URL: "" }).join(" ");
  for (const value of Object.values(all)) assert.ok(!shown.includes(value));
});
