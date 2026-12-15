"use client";

export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="border border-ink/20 px-4 py-1.5 text-sm text-ink/70 hover:border-pine hover:text-pine"
    >
      {label}
    </button>
  );
}
