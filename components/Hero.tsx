import Image from "next/image";
import Link from "next/link";
import type { Language } from "@/lib/i18n";
import Reveal from "./Reveal";

export default function Hero({ lang }: { lang: Language }) {
  const content =
    lang === "fr"
      ? {
          banner: "ATTENTION · ZONE DE HAUTE SAVEUR · ATTENTION · ZONE DE HAUTE SAVEUR",
          titleTop: "ENTREZ DANS LE",
          titleBottom: "LABORATOIRE DU GOUT",
          text: "Des burgers ultra charges, des tacos signature et une ambiance industrielle jaune-noir qui transforme chaque commande en experience.",
          menu: "Voir les experiences",
          reservations: "Reserver une table",
        }
      : {
          banner: "WARNING · HIGH FLAVOR AREA · WARNING · HIGH FLAVOR AREA",
          titleTop: "ENTER THE",
          titleBottom: "FLAVOR LAB",
          text: "Loaded burgers, signature tacos and a black-yellow industrial atmosphere that turns every order into an experience.",
          menu: "See the experiments",
          reservations: "Book a table",
        };

  return (
    <section className="relative min-h-[760px] overflow-hidden bg-lab-ink pt-20 lg:h-[820px] lg:min-h-0">
      <Image
        src="/images/back2.png"
        alt="Lab Station team member in yellow protective suit presenting a loaded burger"
        fill
        priority
        className="hero-media object-cover object-[60%_center] opacity-75 lg:object-contain lg:object-right"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,8,.98)_0%,rgba(10,10,8,.82)_38%,rgba(10,10,8,.22)_72%,rgba(10,10,8,.42)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(245,233,0,.18),transparent_31%)]" />
      <div className="absolute inset-0 bg-micro-grid bg-[size:48px_48px] opacity-30" />

      <div className="absolute left-[-8rem] top-48 hidden rotate-[-18deg] bg-lab-yellow px-32 py-2 text-lab-ink shadow-2xl lg:block">
        <span className="condensed-font whitespace-nowrap text-sm tracking-[0.18em]">{content.banner}</span>
      </div>

      <div className="container-lab relative z-10 flex min-h-[740px] items-end pb-16 pt-24 lg:min-h-screen lg:items-center lg:pb-20">
        <div className="max-w-3xl">
          <Reveal direction="left" distance={42}>
            <h1 className="display-font text-[clamp(4rem,10vw,9rem)] leading-[0.76] text-white">
              {content.titleTop}
              <span className="mt-3 block -rotate-1 bg-lab-yellow px-3 py-2 text-lab-ink shadow-hazard sm:w-max">
                {content.titleBottom}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.12} direction="left" distance={32}>
            <p className="mt-8 max-w-xl text-base leading-7 text-white/70 sm:text-lg">
              {content.text}
            </p>
          </Reveal>

          <Reveal delay={0.2} direction="left" distance={24}>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/menu"
                className="clip-tag bg-lab-yellow px-8 py-4 text-center condensed-font text-base tracking-[0.12em] text-lab-ink shadow-hazard hover:-translate-y-1 hover:bg-white"
              >
                {content.menu}
              </Link>
              <Link
                href="/reservations"
                className="clip-tag border-2 border-white/50 bg-black/30 px-8 py-4 text-center condensed-font text-base tracking-[0.12em] text-white backdrop-blur-sm hover:border-lab-yellow hover:text-lab-yellow"
              >
                {content.reservations}
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-4 bg-hazard-stripes" />
    </section>
  );
}
