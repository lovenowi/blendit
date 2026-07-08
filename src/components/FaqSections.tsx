"use client";

import { faqItems } from "@/lib/content";
import { Accordion } from "@/components/ui";
import { Reveal } from "@/components/motion";

const GROUPS: { id: string; label: string }[] = [
  { id: "produits", label: "Les produits" },
  { id: "commande", label: "La commande" },
  { id: "livraison", label: "La livraison" },
  { id: "legal", label: "Le légal" },
];

export function FaqSections() {
  return (
    <div className="space-y-14">
      {GROUPS.map((group, gi) => {
        const items = faqItems
          .filter((f) => f.category === group.id)
          .map((f) => ({ title: f.question, content: f.answer }));
        return (
          <Reveal key={group.id} delay={gi * 0.05}>
            <section aria-labelledby={`faq-${group.id}`}>
              <h2 id={`faq-${group.id}`} className="font-display mb-5 text-xl text-ink sm:text-2xl">
                <span className="mr-3 text-mid">0{gi + 1}</span>
                {group.label}
              </h2>
              <Accordion items={items} />
            </section>
          </Reveal>
        );
      })}
    </div>
  );
}
