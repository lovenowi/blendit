"use client";

export function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="rounded-full bg-lime px-4 py-2 text-xs font-medium text-ink transition-opacity hover:opacity-90 print:hidden"
    >
      Imprimer
    </button>
  );
}
