/** "{name} 님" 같은 문구의 {자리}를 값으로 채운다. 값이 없는 자리는 그대로 둔다. */
export function fillTemplate(
  template: string,
  values: Readonly<Record<string, string>>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    Object.hasOwn(values, key) ? values[key] : match,
  );
}
