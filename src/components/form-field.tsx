/** 라벨·도움말·오류 문구가 붙은 입력칸. 오류가 있으면 aria-describedby에 오류 문구도 넣는다. */
export function FormField({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: (describedBy: string) => React.ReactNode;
}) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint && hintId, error && errorId]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="mt-8">
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
      </label>
      <div className="mt-2">{children(describedBy)}</div>
      {hint && (
        <p id={hintId} className="mt-2 text-xs text-ink/50 tabular-nums">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1 text-sm text-santa-red">
          {error}
        </p>
      )}
    </div>
  );
}
