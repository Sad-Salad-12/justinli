import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";

const source = await readFile(new URL("../public/language.js", import.meta.url), "utf8");

function visit({ search = "", saved, languages = ["en-US"], zone, blocked = false } = {}) {
  const storage = new Map([["justinli.language", saved]]);
  const context = {
    URLSearchParams,
    window: {},
    location: { search },
    document: { documentElement: {} },
    navigator: { languages },
    Intl: { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone: zone }) }) },
    get localStorage() {
      if (blocked) throw new Error("Storage disabled");
      return { getItem: (key) => storage.get(key), setItem: (key, value) => storage.set(key, value) };
    },
  };
  runInNewContext(source, context);
  const { initial, remember } = context.window.portfolioLanguage;
  assert.equal(context.document.documentElement.lang, initial);
  return { initial, remember, storage };
}

test("a shared link overrides a saved language without replacing it", () => {
  const page = visit({ search: "?lang=EN", saved: "zh", zone: "Asia/Shanghai" });
  assert.equal(page.initial, "en");
  assert.equal(page.storage.get("justinli.language"), "zh");
  page.remember("en");
  assert.equal(page.storage.get("justinli.language"), "en");
  assert.equal(visit({ saved: "en", zone: "Asia/Shanghai" }).initial, "en");
  assert.equal(visit({ search: "?lang=zh", saved: "en" }).initial, "zh");
});

test("a Chinese browser preference works overseas and a timezone is not a UTC offset", () => {
  const page = visit({ languages: ["fr", "zh-Hant", "en"], zone: "America/New_York" });
  assert.equal(page.initial, "zh");
  assert.equal(page.storage.get("justinli.language"), undefined);
  assert.equal(visit({ zone: "Asia/Shanghai" }).initial, "zh");
  assert.equal(visit({ zone: "Asia/Singapore" }).initial, "en");
  assert.equal(visit({ zone: "America/New_York", languages: ["en", "zh"] }).initial, "en");
});

test("missing signals and disabled storage do not block language switching", () => {
  assert.equal(visit({ saved: "bad", search: "?lang=other", languages: [] }).initial, "en");
  const page = visit({ blocked: true, languages: ["zh-CN"] });
  assert.equal(page.initial, "zh");
  assert.doesNotThrow(() => page.remember("en"));
});
