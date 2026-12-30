// Makes the old and new Uzbek spelling equal for search: "o'zbekiston",
// "ozbekiston" and "özbekiston" all match. Other languages are only lowercased.
export function foldForSearch(text: string): string {
  return text
    .toLowerCase()
    .replace(/ş/g, "sh")
    .replace(/ç/g, "ch")
    .replace(/ö/g, "o")
    .replace(/ğ/g, "g")
    .replace(/['’‘ʻʼ`]/g, "");
}
