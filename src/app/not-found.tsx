import { CTA } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[90svh] items-center overflow-hidden bg-ink">
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/10" />
      <div className="relative mx-auto max-w-xl px-5 py-32 text-center">
        <p className="font-display text-[clamp(80px,18vw,180px)] leading-none text-chalk">
          4<span className="text-lime">0</span>4
        </p>
        <h1 className="font-display mt-4 text-2xl text-chalk">Cette page n&apos;existe pas.</h1>
        <p className="mt-3 text-xs leading-relaxed text-chalk/50">
          Ou plus. Ou pas encore. En attendant, la boutique et le composeur
          t&apos;attendent.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <CTA href="/boutique" variant="lime">Voir les fleurs</CTA>
          <CTA href="/" variant="outline-light">Retour à l&apos;accueil</CTA>
        </div>
        <p className="mt-8 text-[11px] text-chalk/30">
          Tu cherchais quelque chose de précis ?{" "}
          <a href="mailto:bonjour@blendit.fr" className="link-underline text-lime/70">Écris-nous</a>.
        </p>
      </div>
    </div>
  );
}
