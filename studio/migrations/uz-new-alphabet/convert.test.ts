import assert from "node:assert/strict";
import test from "node:test";
import { toNewUzbekLatin } from "./convert.ts";

test("converts the four letters and keeps the tutuq belgisi", () => {
  assert.equal(toNewUzbekLatin("O'zbekiston G‘azli SHART MChJ ma'lumot chiqarish"), "Özbekiston Ğazli ŞART MÇJ ma'lumot çiqariş");
});

test("keeps the brand, links, e-mails and foreign names", () => {
  const text = "Yashil Energiya, YASHIL ENERGIYA, info@yashil-energiya.uz, https://a.uz/news/sh-ch, Ali Alshimmarining";
  assert.equal(toNewUzbekLatin(text), text);
  assert.equal(toNewUzbekLatin("Yashil energiya"), "Yaşil energiya");
});

test("a second run changes nothing", () => {
  const once = toNewUzbekLatin("Qo'shma korxona ishtiroki");
  assert.equal(toNewUzbekLatin(once), once);
});
