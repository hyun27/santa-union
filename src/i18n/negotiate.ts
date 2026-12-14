import { DEFAULT_LOCALE, isLocale, type Locale } from "./config";

type WeightedLanguage = { language: string; quality: number };

function parseAcceptLanguage(header: string): WeightedLanguage[] {
  return header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const qParam = params.find((param) => param.trim().startsWith("q="));
      const quality = qParam ? Number(qParam.trim().slice(2)) : 1;
      const language = tag.trim().toLowerCase().split("-")[0];
      return { language, quality: Number.isNaN(quality) ? 0 : quality };
    })
    .filter(({ language, quality }) => language.length > 0 && quality > 0)
    .sort((a, b) => b.quality - a.quality);
}

/** Accept-Language 헤더에서 지원하는 언어 중 가장 선호도가 높은 것을 고른다. */
export function pickLocale(acceptLanguage: string | null | undefined): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;

  const match = parseAcceptLanguage(acceptLanguage).find(({ language }) =>
    isLocale(language),
  );
  return match && isLocale(match.language) ? match.language : DEFAULT_LOCALE;
}
