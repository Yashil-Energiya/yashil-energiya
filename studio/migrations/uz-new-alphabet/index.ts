// Rewrites every Uzbek text in the CMS in the new alphabet (see convert.ts):
// all strings under a `uz` key, including image alts and tender titles.
// URLs, references and keys are never touched. Idempotent: a second run finds
// nothing to change.
//
//   npx sanity migration run uz-new-alphabet --project ljlv76fi --dataset production               # dry run
//   npx sanity migration run uz-new-alphabet --project ljlv76fi --dataset production --no-dry-run  # write
import { at, defineMigration, set, type NodePatch, type Path } from "sanity/migrate";
import { toNewUzbekLatin } from "./convert";

const SKIP_KEYS = new Set(["_key", "_type", "_ref", "marks", "listItem", "style", "href", "url", "canonicalUrl"]);

function collect(value: unknown, path: Path, inUz: boolean, patches: NodePatch[]) {
  if (typeof value === "string") {
    const converted = toNewUzbekLatin(value);
    if (inUz && converted !== value) patches.push(at(path, set(converted)));
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      const key = item && typeof item === "object" && "_key" in item ? (item as { _key: string })._key : null;
      collect(item, [...path, key ? { _key: key } : index], inUz, patches);
    });
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      if (!SKIP_KEYS.has(key)) collect(child, [...path, key], inUz || key === "uz", patches);
    }
  }
}

export default defineMigration({
  title: "New Uzbek Latin alphabet in all uz texts",
  documentTypes: ["news", "article", "plant", "vacancy", "manager", "procurement"],
  filter: "defined(uz)",
  migrate: {
    document(doc) {
      const patches: NodePatch[] = [];
      collect(doc, [], false, patches);
      return patches;
    },
  },
});
