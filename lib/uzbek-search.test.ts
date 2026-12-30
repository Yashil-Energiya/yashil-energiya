import assert from "node:assert/strict";
import test from "node:test";
import { foldForSearch } from "./uzbek-search.ts";

test("old and new Uzbek spelling fold to the same text", () => {
  assert.equal(foldForSearch("Özbekiston quyoş, Ğazli, çiqariş"), foldForSearch("O'zbekiston quyosh, G‘azli, chiqarish"));
  assert.ok(foldForSearch("Toşkent").includes(foldForSearch("tos")));
  assert.equal(foldForSearch("Йўл Tashkent"), "йўл tashkent");
});
