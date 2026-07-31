import Image from "next/image";
import Link from "next/link";
import type { Language } from "@/lib/i18n";
import Reveal from "./Reveal";

export default function StorySection({ lang }: { lang: Language }) {
  const content =
    lang === "fr"
      ? {
          sticker: "Personnel autorise uniquement",
          eyebrow: "Notre histoire",
          title: "Un fast-food avec sa propre identite.",
          text:
            "Lab Station est ne avec une idee simple : proposer des burgers et des tacos genereux dans un lieu different. Son univers jaune et noir, son decor industriel et ses recettes chargees en ont fait une adresse immediatement reconnaissable.",
          cta: "Lire toute l'histoire",
        }
      : {
          sticker: "Authorized staff only",
          eyebrow: "Our story",
          title: "A fast-food brand with its own identity.",
          text:
            "Lab Station started with a simple idea: serve generous burgers and tacos in a place that feels different. Its yellow-black world, industrial decor and loaded recipes made it instantly recognizable.",
          cta: "Read the full story",
        };
  return (
    <section className="section-pad overflow-hidden bg-lab-yellow text-lab-ink">
      <div className="container-lab grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
        <Reveal>
          <div className="relative">
            <div className="absolute -left-6 -top-6 h-28 w-28 bg-hazard-stripes" />

            <div className="relative overflow-hidden border-4 border-lab-ink bg-lab-ink shadow-hazard">
              <Image
                src="/images/gallery10.jpg"
                alt="L’équipe de Lab Station dans la cuisine"
                width={1200}
                height={1500}
                className="block h-auto w-full"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </div>

            <div className="absolute -bottom-6 right-6 rotate-2 border-2 border-lab-ink bg-lab-orange px-5 py-3 display-font text-xl text-white shadow-hazard sm:text-2xl">
              {content.sticker}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="max-w-xl">
            <p className="text-xs font-black uppercase tracking-[0.2em]">
              {content.eyebrow}
            </p>

            <h2 className="display-font mt-4 text-4xl leading-[0.95] sm:text-5xl lg:text-6xl">
              {content.title}
            </h2>

            <p className="mt-6 text-base leading-8 text-black/70 sm:text-lg">
              {content.text}
            </p>

            <Link
              href="/story"
              className="mt-8 inline-flex items-center gap-3 border-2 border-lab-ink bg-lab-ink px-7 py-4 condensed-font tracking-[0.14em] text-lab-yellow shadow-hazard transition hover:-translate-y-1 hover:bg-white hover:text-lab-ink"
            >
              {content.cta}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
