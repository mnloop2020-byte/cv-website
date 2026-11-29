import { test } from "node:test";
import assert from "node:assert/strict";
import { parseHash, projectHref } from "../src/router/route.ts";

test("empty and root hashes are the home page", () => {
  for (const h of ["", "#", "#/"]) assert.deepEqual(parseHash(h), { name: "home", section: null });
});

test("a plain anchor is a home section", () => {
  assert.deepEqual(parseHash("#skills"), { name: "home", section: "skills" });
});

test("a project hash is a project route", () => {
  assert.deepEqual(parseHash("#/projects/ai-cfo-system"), { name: "project", slug: "ai-cfo-system" });
});

test("a project route without a slug is the home page", () => {
  assert.deepEqual(parseHash("#/projects/"), { name: "home", section: null });
});

test("unknown slugs still parse; the page decides they do not exist", () => {
  assert.deepEqual(parseHash("#/projects/does-not-exist"), { name: "project", slug: "does-not-exist" });
});

test("projectHref builds the project hash", () => {
  assert.equal(projectHref("borrowbox"), "#/projects/borrowbox");
});
