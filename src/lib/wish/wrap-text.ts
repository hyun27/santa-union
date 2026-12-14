export type MeasureText = (text: string) => number;

/** 한 단어가 한 줄보다 길면 글자 단위로 자른다. */
function splitLongWord(word: string, maxWidth: number, measure: MeasureText) {
  return Array.from(word).reduce<string[]>(
    (pieces, char) => {
      const last = pieces[pieces.length - 1];
      return measure(last + char) <= maxWidth || last === ""
        ? [...pieces.slice(0, -1), last + char]
        : [...pieces, char];
    },
    [""],
  );
}

function wrapParagraph(
  paragraph: string,
  maxWidth: number,
  measure: MeasureText,
): string[] {
  const words = paragraph
    .split(" ")
    .filter((word) => word !== "")
    .flatMap((word) => splitLongWord(word, maxWidth, measure));

  return words.reduce<string[]>(
    (lines, word) => {
      const last = lines[lines.length - 1];
      const joined = last === "" ? word : `${last} ${word}`;
      return measure(joined) <= maxWidth || last === ""
        ? [...lines.slice(0, -1), joined]
        : [...lines, word];
    },
    [""],
  );
}

/**
 * 캔버스에 쓸 글을 maxWidth에 맞춰 줄로 나눈다.
 * 띄어쓰기에서 먼저 끊고(한국어도 단어 중간에서 끊기지 않게), 줄바꿈 문자는 그대로 지킨다.
 */
export function wrapText(
  text: string,
  maxWidth: number,
  measure: MeasureText,
): string[] {
  return text
    .split(/\r?\n/)
    .flatMap((paragraph) => wrapParagraph(paragraph, maxWidth, measure));
}

/** 줄 수가 maxLines를 넘으면 자르고 마지막 줄 끝에 …을 붙인다. */
export function clampLines(lines: string[], maxLines: number): string[] {
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  return [...kept.slice(0, -1), `${kept[kept.length - 1]}…`];
}
