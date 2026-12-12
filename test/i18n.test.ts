// Select Background in the interface's language (Safelight 3.2.11, #326). It
// shows no text of its own: the component kind's label (which Masking lists)
// and the manifest's name are registered in English and translated by
// Safelight under the same keys, from this extension's locale files. Every
// locale file translates exactly those keys.

import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import type { ModelMaskKind } from "../src/safelight";
import { activate, deactivate } from "../src/index";
import manifest from "../safelight.json";

const LOCALES = join(dirname(fileURLToPath(import.meta.url)), "..", "locales");
const locale = (code: string): Record<string, string> =>
  JSON.parse(readFileSync(join(LOCALES, `${code}.json`), "utf8"));
const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

/** Every key Select Background shows: its name and the kind it registers. */
function shownKeys(): string[] {
  const kinds: ModelMaskKind[] = [];
  const unused = () => Promise.reject(new Error("not used by this extension"));
  activate({
    imageModels: {
      registerMaskKind: (kind) => {
        kinds.push(kind);
        return () => {};
      },
      photoMask: unused,
      shapeMask: unused,
    },
  });
  deactivate();
  return [...new Set([manifest.name, ...kinds.map((k) => k.label)])].sort();
}

describe("Select Background in other languages", () => {
  it("declares the languages it ships, and needs the Safelight that reads them", () => {
    const files = readdirSync(LOCALES).map((f) => f.replace(/\.json$/, "")).sort();
    expect([...manifest.languages.available].sort()).toEqual(files);
    expect(manifest.minAppVersion).toBe("3.2.11");
  });

  it("translates every key it shows, in every language, with the same placeholders", () => {
    const keys = shownKeys();
    expect(keys).toEqual(["Select Background"]);
    for (const code of manifest.languages.available) {
      const table = locale(code);
      expect(Object.keys(table).sort(), code).toEqual(keys);
      for (const k of keys) {
        expect(placeholders(table[k]), `${code} ${k}`).toEqual(placeholders(k));
        expect(table[k], `${code} ${k}`).not.toBe(k);
      }
    }
  });
});
