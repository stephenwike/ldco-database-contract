/** The preview must never reach live: only the test cluster's host is allowed on the preview branch. */
import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { assertPreviewDatabase, hostOf } from "./previewDatabase";

const LIVE = "mongodb+srv://user:pass@live.abc12.mongodb.net/?retryWrites=true";
const TEST = "mongodb+srv://user:pass@test.xyz34.mongodb.net/?retryWrites=true";
const TEST_HOST = "test.xyz34.mongodb.net";

describe("assertPreviewDatabase", () => {
  test("production and local development connect anywhere", () => {
    assert.doesNotThrow(() => assertPreviewDatabase(LIVE, { branch: "main", sandboxHost: undefined }));
    assert.doesNotThrow(() => assertPreviewDatabase(LIVE, { branch: undefined, sandboxHost: undefined }));
    assert.doesNotThrow(() => assertPreviewDatabase(LIVE, { branch: "feature/x", sandboxHost: TEST_HOST }));
  });
  test("the preview connects to the test cluster", () => {
    assert.doesNotThrow(() => assertPreviewDatabase(TEST, { branch: "preview", sandboxHost: TEST_HOST }));
    assert.doesNotThrow(() => assertPreviewDatabase(TEST, { branch: "sandbox", sandboxHost: TEST_HOST }));
  });
  test("the preview refuses live", () => {
    assert.throws(() => assertPreviewDatabase(LIVE, { branch: "preview", sandboxHost: TEST_HOST }), /live\.abc12\.mongodb\.net.*Refusing/);
  });
  test("the preview refuses everything until SANDBOX_DB_HOST is set", () => {
    assert.throws(() => assertPreviewDatabase(TEST, { branch: "preview", sandboxHost: undefined }), /SANDBOX_DB_HOST/);
    assert.throws(() => assertPreviewDatabase(undefined, { branch: "preview", sandboxHost: TEST_HOST }), /Refusing/);
  });
  test("a lookalike host isn't the test cluster", () => {
    assert.throws(() => assertPreviewDatabase("mongodb://u:p@test.xyz34.mongodb.net.evil.com/", { branch: "preview", sandboxHost: TEST_HOST }));
  });
});

describe("what the messages show", () => {
  test("a connection string in SANDBOX_DB_HOST is refused without repeating it", () => {
    assert.throws(() => assertPreviewDatabase(TEST, { branch: "preview", sandboxHost: TEST }), (e: Error) => {
      assert.match(e.message, /must be only the test cluster's host/);
      assert.doesNotMatch(e.message, /pass|user|mongodb\+srv/);
      return true;
    });
  });
  test("an unreadable address isn't repeated either", () => {
    assert.throws(() => assertPreviewDatabase("user:secret@@", { branch: "preview", sandboxHost: TEST_HOST }), (e: Error) => {
      assert.doesNotMatch(e.message, /secret/);
      return true;
    });
  });
});

describe("hostOf", () => {
  test("reads the host from SRV and plain connection strings", () => {
    assert.equal(hostOf(LIVE), "live.abc12.mongodb.net");
    assert.equal(hostOf("mongodb://root:rootpass@localhost:27017/?authSource=admin"), "localhost");
    assert.equal(hostOf(undefined), null);
  });
});
