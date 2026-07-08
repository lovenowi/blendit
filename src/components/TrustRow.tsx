/** Rangée de réassurance — sous les CTA d'achat. */
const ITEMS = [
  { ico: "🚚", label: "Expédié 24 h", sub: "ouvrées, partout en France" },
  { ico: "📦", label: "Colis neutre", sub: "discrétion totale" },
  { ico: "🌿", label: "AB Bio 🇫🇷", sub: "analyses fournies" },
  { ico: "🔒", label: "Paiement sécurisé", sub: "CB · Apple Pay" },
];

export function TrustRow({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`grid grid-cols-2 gap-2 rounded-2xl border p-3 sm:grid-cols-4 ${
        dark ? "border-chalk/10 bg-chalk/5" : "border-ink/8 bg-white"
      }`}
    >
      {ITEMS.map((item) => (
        <div key={item.label} className="flex items-center gap-2 px-1 py-1.5">
          <span className="text-base" aria-hidden>
            {item.ico}
          </span>
          <span>
            <span className={`font-display block text-[10px] leading-tight ${dark ? "text-chalk" : "text-ink"}`}>
              {item.label}
            </span>
            <span className={`block text-[9px] ${dark ? "text-chalk/40" : "text-mid"}`}>
              {item.sub}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}
