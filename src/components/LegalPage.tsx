import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export function LegalPage({
  eyebrow,
  title,
  accent,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  accent?: number[];
  intro?: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} accent={accent} description={intro} />
      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="space-y-10">
          {sections.map((s, i) => (
            <Reveal key={i} delay={0.03}>
              <section>
                <h2 className="font-display flex items-baseline gap-3 text-lg text-ink sm:text-xl">
                  <span className="text-xs text-mid">{String(i + 1).padStart(2, "0")}</span>
                  {s.heading}
                </h2>
                {s.paragraphs.map((p, j) => (
                  <p key={j} className="mt-3 text-[12.5px] leading-[1.85] text-ink/70">
                    {p}
                  </p>
                ))}
              </section>
            </Reveal>
          ))}
        </div>
        <p className="mt-14 border-t border-ink/8 pt-6 text-[10px] text-mid">
          Dernière mise à jour : 3 juillet 2026 · BLENDIT SAS — France
        </p>
      </div>
    </>
  );
}
