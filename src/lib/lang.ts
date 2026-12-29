export type Lang = "en" | "zh";

/** BCP 47 tag for the `lang` attribute. Browsers pick CJK glyphs from it. */
export function langTag(lang: Lang): string {
  return lang === "zh" ? "zh-Hans" : "en";
}

/** Language of a rendered file: by filename, else by looking at the text. */
export function contentLang(filename: string | undefined, html: string): Lang {
  const name = filename?.toLowerCase();
  if (name === "zh.md") return "zh";
  if (name === "en.md") return "en";
  const text = html.replace(/<[^>]*>/g, "").slice(0, 2000);
  const han = text.match(/[\u4e00-\u9fff]/g)?.length ?? 0;
  return han > text.length * 0.2 ? "zh" : "en";
}

/** `lang` attribute for a title. Chinese ones may be mostly English names. */
export function titleLang(title: string): string {
  return langTag(/\p{Script=Han}/u.test(title) ? "zh" : "en");
}
