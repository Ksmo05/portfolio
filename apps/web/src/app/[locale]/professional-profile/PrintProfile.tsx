"use client";

export default function PrintProfile({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="button-secondary rounded-full px-5 py-3 text-sm font-semibold print:hidden"
      onClick={() => window.print()}
    >
      {label}
    </button>
  );
}
