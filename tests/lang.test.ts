import { test } from "node:test";
import assert from "node:assert/strict";
import { detectLang, pick, dirOf, initialLang } from "../src/i18n/lang.ts";

test("Arabic browser language selects Arabic", () => {
  assert.equal(detectLang(["ar-SA"]), "ar");
  assert.equal(detectLang(["AR"]), "ar");
});

test("the first browser language decides", () => {
  assert.equal(detectLang(["tr-TR", "ar"]), "en");
});

test("English is the fallback", () => {
  assert.equal(detectLang([]), "en");
  assert.equal(detectLang(["en-US"]), "en");
});

test("pick returns the text in the requested language", () => {
  assert.equal(pick({ en: "Hi", ar: "مرحبا" }, "ar"), "مرحبا");
  assert.equal(pick({ en: "Hi", ar: "مرحبا" }, "en"), "Hi");
});

test("dirOf maps Arabic to rtl and English to ltr", () => {
  assert.equal(dirOf("ar"), "rtl");
  assert.equal(dirOf("en"), "ltr");
});

test("a saved language choice wins over the browser language", () => {
  assert.equal(initialLang("ar", ["en-US"]), "ar");
  assert.equal(initialLang("en", ["ar-SA"]), "en");
});

test("without a valid saved choice, the browser language decides", () => {
  assert.equal(initialLang(null, ["ar-SA"]), "ar");
  assert.equal(initialLang("fr", ["en-US"]), "en");
});
