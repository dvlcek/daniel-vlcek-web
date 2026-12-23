import assert from "node:assert/strict";
import { test } from "node:test";
import pg from "pg";
import { buildPoolConfig } from "../src/lib/db-config";

// What node-postgres would put in the startup packet. No connection is opened.
function startupParameters(url: string): Record<string, string> {
  const client = new pg.Client(buildPoolConfig(url)) as pg.Client & { getStartupConf(): Record<string, string> };
  return client.getStartupConf();
}

test("a pooled Neon host receives no startup parameter that PgBouncer rejects", () => {
  const sent = startupParameters("postgresql://fixture:fixture@ep-fixture-pooler.example.test/app");
  assert.equal(sent.statement_timeout, undefined);
  assert.equal(sent.options, undefined);
});

test("a direct host keeps the statement timeout and a UTC session", () => {
  const sent = startupParameters("postgresql://fixture:fixture@ep-fixture.example.test/app");
  assert.equal(sent.statement_timeout, "10000");
  assert.equal(sent.options, "-c TimeZone=UTC");
});
