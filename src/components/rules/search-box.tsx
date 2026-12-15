import Form from "next/form";

/** 규정 검색창. 제출하면 /rules/search?q=… 로 이동한다. */
export function SearchBox({
  locale,
  id,
  label,
  placeholder,
  submit,
  defaultValue,
  children,
}: {
  locale: string;
  id: string;
  label: string;
  placeholder: string;
  submit: string;
  defaultValue?: string;
  /** 검색 범위 선택 등 추가 입력 */
  children?: React.ReactNode;
}) {
  return (
    <Form
      action={`/${locale}/rules/search/`}
      role="search"
      className="flex flex-wrap gap-2"
    >
      {children}
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder={placeholder}
        autoComplete="off"
        className="min-w-0 flex-1 border border-ink/25 bg-white px-4 py-3 outline-none focus:border-pine"
      />
      <button
        type="submit"
        className="shrink-0 bg-pine px-6 py-3 text-sm font-semibold text-ivory hover:bg-ink"
      >
        {submit}
      </button>
    </Form>
  );
}
