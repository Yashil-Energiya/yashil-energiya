// Uzbek Latin alphabet of the law OʻRQ-1184 (21.10.2026): Oʻ→Ö, Gʻ→Ğ, Sh→Ş, Ch→Ç.
// The tutuq belgisi (maʼlumot) stays an apostrophe.

// Kept as is: the brand, foreign names and English terms, links, e-mails, file names.
const KEEP = new RegExp(
  [
    String.raw`https?:\/\/\S+`,
    String.raw`[\w.+-]+@[\w.-]+`,
    String.raw`[\w-]+(?:\.[\w-]+)*\.(?:uz|com|org|net|io|webp|png|jpg|svg|pdf)\b\S*`,
    "GSU-Yashil",
    String.raw`Yashil[ \u00a0]?Energiya`,
    String.raw`YASHIL[ \u00a0]?ENERGIYA`,
    String.raw`\b(?:Alshimmari|ALSHIMMARI|Shaban|Shunli|ITOCHU|Deutsche|Akaysha|Choctaw|Chasys|SharePoint|Chambers|Charging|Charge|Change|China|Research|Technology|Technovation|TECHNOVATION|Technical|Tech|Purchase|Tashkent|wheeling|obschestvo)`,
  ].join("|"),
  "g",
);

const APOSTROPHE = "['’‘ʻʼ`]";

function convertPart(text: string): string {
  return text
    .replace(new RegExp(`O${APOSTROPHE}`, "g"), "Ö")
    .replace(new RegExp(`o${APOSTROPHE}`, "g"), "ö")
    .replace(new RegExp(`G${APOSTROPHE}`, "g"), "Ğ")
    .replace(new RegExp(`g${APOSTROPHE}`, "g"), "ğ")
    .replace(/S[Hh]/g, "Ş")
    .replace(/sh/g, "ş")
    .replace(/C[Hh]/g, "Ç")
    .replace(/ch/g, "ç")
    // Turkish letters typed by mistake; Uzbek has only the dotted i / dotless I
    .replace(/ı/g, "i")
    .replace(/İ/g, "I");
}

export function toNewUzbekLatin(text: string): string {
  let result = "";
  let last = 0;
  for (const match of text.matchAll(KEEP)) {
    result += convertPart(text.slice(last, match.index)) + match[0];
    last = match.index + match[0].length;
  }
  return result + convertPart(text.slice(last));
}
