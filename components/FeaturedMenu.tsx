import Image from "next/image";
import Link from "next/link";
import type { Language } from "@/lib/i18n";
import Reveal from "./Reveal";

const experiments = [
  {
    number: "01",
    title: "Loaded Burger",
    category: "Burger signature",
    text: "Brioche brillante, viande généreuse, fromage coulant et sauce maison.",
    image: "/images/burger-menu.jpg",
    level: "Critical",
    code: "LB-01",
  },
  {
    number: "02",
    title: "Signature Tacos",
    category: "Formule Lab",
    text: "Format L ou 2XL, rempli de frites, protéines et sauce fromagère.",
    image: "/images/FULL CHEESE.png",
    level: "Intense",
    code: "TC-02",
  },
  {
    number: "03",
    title: "Smoked Series",
    category: "Viandes fumées",
    text: "Brisket, ribs et recettes fumées pour les doses les plus lourdes.",
    image: "/images/new-nashvile-hot-chicken.png",
    level: "Extreme",
    code: "SM-03",
  },
];

export default function FeaturedMenu({ lang }: { lang: Language }) {
  const content =
    lang === "fr"
      ? {
          eyebrow: "Lab Station / Formules",
          titleA: "CHOISIS",
          titleB: "TA",
          titleC: "FORMULE",
          text: "Chaque recette est developpee comme une experience : une base, une proteine, une dose de fromage et une sauce signature.",
          cta: "Explorer le menu complet",
          noticeTitle: "Notice de securite",
          noticeText: "Les experiences peuvent provoquer une forte dependance au fromage fondu.",
          categories: {
            "Burger signature": "Burger signature",
            "Formule Lab": "Formule Lab",
            "Viandes fumées": "Viandes fumees",
          },
          levels: {
            Critical: "Critique",
            Intense: "Intense",
            Extreme: "Extreme",
          },
          level: "Niveau",
        }
      : {
          eyebrow: "Lab Station / Formulas",
          titleA: "SELECT",
          titleB: "YOUR",
          titleC: "FORMULA",
          text: "Each recipe is built like an experiment: a base, a protein, a cheese load and a signature sauce.",
          cta: "Explore the full menu",
          noticeTitle: "Safety notice",
          noticeText: "These experiments may cause a lasting addiction to melted cheese.",
          categories: {
            "Burger signature": "Signature burger",
            "Formule Lab": "Lab formula",
            "Viandes fumées": "Smoked meats",
          },
          levels: {
            Critical: "Critical",
            Intense: "Intense",
            Extreme: "Extreme",
          },
          level: "Level",
        };

  return (
    <section className="relative overflow-hidden bg-lab-ink py-24 lg:py-32">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 bg-micro-grid bg-[size:48px_48px] opacity-[0.08]" />

      <div className="absolute left-0 top-0 h-3 w-full bg-hazard-stripes" />

      <div className="container-lab relative z-10">
        <div className="grid gap-14 lg:grid-cols-[0.72fr_1.35fr] lg:gap-20">
          {/* Left side */}
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <p className="text-xs font-black uppercase tracking-[0.28em] text-white/35">
                {content.eyebrow}
              </p>

              <h2 className="display-font mt-4 max-w-[11ch] text-5xl leading-[0.88] text-white sm:text-6xl lg:text-[5.4rem] xl:text-[6rem]">
                {content.titleA}
                <span className="block text-lab-yellow">{content.titleB}</span>
                {content.titleC}
              </h2>

              <p className="mt-8 max-w-md text-base leading-7 text-white/55">
                {content.text}
              </p>

              <Link
                href="/menu"
                className="group mt-10 inline-flex items-center gap-6 border-b-2 border-lab-yellow pb-3 condensed-font text-sm tracking-[0.18em] text-white transition hover:text-lab-yellow"
              >
                {content.cta}
                <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </Link>

              <div className="mt-16 hidden border-l border-white/15 pl-5 lg:block">
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
                  {content.noticeTitle}
                </p>
                <p className="mt-2 max-w-xs text-xs leading-5 text-white/40">
                  {content.noticeText}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Menu experiment rows */}
          <div className="border-t border-white/15">
            {experiments.map((item, index) => (
              <Reveal key={item.title} >
                <Link
                  href="/menu"
                  className="group relative block overflow-hidden border-b border-white/15 transition-colors duration-500 hover:bg-lab-yellow"
                >
                  <article className="relative grid min-h-[250px] items-stretch sm:grid-cols-[180px_1fr] xl:grid-cols-[210px_1fr_130px]">
                    {/* Huge background number */}
                    <span className="pointer-events-none absolute -bottom-8 right-3 display-font text-[9rem] leading-none text-white/[0.025] transition duration-500 group-hover:text-black/[0.07] sm:text-[12rem]">
                      {item.number}
                    </span>

                    {/* Image */}
                    <div className="relative min-h-[220px] overflow-hidden sm:min-h-full">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, 210px"
                      />

                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/35 transition duration-500 group-hover:opacity-0" />

                      <div className="absolute left-4 top-4 bg-lab-yellow px-3 py-2 display-font text-xl text-black transition group-hover:bg-black group-hover:text-lab-yellow">
                        {item.number}
                      </div>
                    </div>

                    {/* Information */}
                    <div className="relative flex flex-col justify-center px-6 py-9 sm:px-8 lg:px-10">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-lab-yellow transition group-hover:text-black/60">
                          {content.categories[item.category as keyof typeof content.categories] ?? item.category}
                        </span>

                        <span className="h-px w-8 bg-white/20 transition group-hover:bg-black/25" />

                        <span className="text-[10px] uppercase tracking-[0.18em] text-white/30 transition group-hover:text-black/50">
                          {item.code}
                        </span>
                      </div>

                      <h3 className="display-font mt-5 text-4xl leading-none text-white transition group-hover:text-black sm:text-5xl xl:text-6xl">
                        {item.title}
                      </h3>

                      <p className="mt-5 max-w-xl text-sm leading-6 text-white/50 transition group-hover:text-black/65">
                        {item.text}
                      </p>

                      <div className="mt-7 flex items-center gap-4 xl:hidden">
                        <span className="border border-lab-yellow/40 px-3 py-2 text-[9px] font-black uppercase tracking-[0.2em] text-lab-yellow transition group-hover:border-black/30 group-hover:text-black">
                          {content.level}: {content.levels[item.level as keyof typeof content.levels] ?? item.level}
                        </span>

                        <span className="text-xl text-white transition-transform duration-300 group-hover:translate-x-2 group-hover:text-black">
                          →
                        </span>
                      </div>
                    </div>

                    {/* Desktop status */}
                    <div className="relative hidden border-l border-white/10 xl:flex xl:flex-col xl:items-center xl:justify-between xl:py-8">
                      <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/30 transition group-hover:text-black/50">
                        {content.level}
                      </span>

                      <span className="rotate-90 whitespace-nowrap text-[10px] font-black uppercase tracking-[0.22em] text-lab-yellow transition group-hover:text-black">
                        {content.levels[item.level as keyof typeof content.levels] ?? item.level}
                      </span>

                      <span className="text-2xl text-white transition duration-300 group-hover:translate-x-1 group-hover:text-black">
                        →
                      </span>
                    </div>
                  </article>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-3 w-full bg-hazard-stripes" />
    </section>
  );
}
