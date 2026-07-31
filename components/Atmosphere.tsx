import Image from "next/image";
import Link from "next/link";
import type { Language } from "@/lib/i18n";
import Reveal from "./Reveal";

const archivePhotos = [
  {
    src: "/images/gallery10.jpg",
    label: "Kitchen Crew",
    code: "LS–P01",
    note: "Service en pleine preparation",
    position:
      "lg:left-[2%] lg:top-[8%] lg:w-[32%] lg:rotate-[-3deg]",
  },
  {
    src: "/images/gallery1.jpeg",
    label: "Lab Subject",
    code: "LS–M02",
    note: "Le personnage de la station",
    position:
      "lg:right-[2%] lg:top-[2%] lg:w-[27%] lg:rotate-[3deg]",
  },
  {
    src: "/images/gallery7.jpeg",
    label: "Full Order",
    code: "LS–D03",
    note: "La formule complete",
    position:
      "lg:left-[7%] lg:bottom-[2%] lg:w-[27%] lg:rotate-[2deg]",
  },
  {
    src: "/images/gallery9.jpg",
    label: "Service Window",
    code: "LS–W04",
    note: "Commande prete a sortir",
    position:
      "lg:right-[4%] lg:bottom-[3%] lg:w-[33%] lg:rotate-[-2deg]",
  },
];

export default function Atmosphere({ lang }: { lang: Language }) {
  const photos =
    lang === "fr"
      ? [
          { ...archivePhotos[0], label: "Equipe en cuisine", note: "Service en pleine preparation" },
          { ...archivePhotos[1], label: "Sujet Lab", note: "Le personnage de la station" },
          { ...archivePhotos[2], label: "Commande complete", note: "La formule complete" },
          { ...archivePhotos[3], label: "Fenetre de service", note: "Commande prete a sortir" },
        ]
      : archivePhotos;
  const content =
    lang === "fr"
      ? {
          report: "Rapport de laboratoire",
          observation: "Rapport d'observation",
          titleA: "TOUT LE",
          titleB: "LIEU FAIT PARTIE",
          titleC: "DE LA FORMULE",
          identity: "Identite visuelle",
          confirmed: "Confirmee",
          hazard: "Niveau de danger",
          maximum: "Maximum",
          photo: "Potentiel photo",
          approved: "APPROUVE",
          cta: "Voir plus de nous",
        }
      : {
          report: "Laboratory report",
          observation: "Observation report",
          titleA: "THE ENTIRE",
          titleB: "PLACE IS PART",
          titleC: "OF THE FORMULA",
          identity: "Visual identity",
          confirmed: "Confirmed",
          hazard: "Hazard level",
          maximum: "Maximum",
          photo: "Photo potential",
          approved: "APPROVED",
          cta: "See More Of Us",
        };
  return (
    <section className="relative overflow-hidden bg-[#090a08] py-24 lg:py-32">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-micro-grid bg-[size:42px_42px] opacity-[0.08]" />

      <div className="pointer-events-none absolute left-[-8rem] top-24 h-72 w-72 rounded-full bg-lab-yellow/10 blur-[130px]" />

      <div className="pointer-events-none absolute bottom-0 right-[-10rem] h-96 w-96 rounded-full bg-lab-yellow/5 blur-[150px]" />

      <div className="absolute left-0 top-0 h-3 w-full bg-hazard-stripes" />

      <div className="container-lab relative z-10">
        {/* Evidence wall */}
        <div className="relative">
          {/* Central desktop document */}
          <Reveal>
            <div className="relative hidden min-h-[820px] lg:block">
              <div className="absolute left-1/2 top-1/2 z-0 w-[38%] -translate-x-1/2 -translate-y-1/2 border border-lab-yellow/35 bg-lab-yellow px-8 py-12 text-lab-ink shadow-[12px_12px_0_#000]">
                <div className="flex items-center justify-between border-b border-black/30 pb-4">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">
                    {content.report}
                  </span>

                  <span className="display-font text-2xl">
                    LS–ARCHIVE
                  </span>
                </div>

                <p className="mt-9 text-xs font-black uppercase tracking-[0.25em] text-black/55">
                  {content.observation}
                </p>

                <h3 className="display-font mt-3 text-6xl leading-[0.85]">
                  {content.titleA}
                  <span className="block">{content.titleB}</span>
                  <span className="block">{content.titleC}</span>
                </h3>

                <div className="mt-10 space-y-4 border-t border-black/30 pt-6 text-xs font-bold uppercase tracking-[0.14em]">
                  <div className="flex justify-between gap-5">
                    <span className="text-black/50">{content.identity}</span>
                    <span>{content.confirmed}</span>
                  </div>

                  <div className="flex justify-between gap-5">
                    <span className="text-black/50">{content.hazard}</span>
                    <span>{content.maximum}</span>
                  </div>

                  <div className="flex justify-between gap-5">
                    <span className="text-black/50">{content.photo}</span>
                    <span>100%</span>
                  </div>
                </div>

                <div className="mt-10 flex items-center justify-between">
                  <div className="h-16 w-16 border-4 border-black p-2">
                    <div className="h-full w-full bg-[repeating-linear-gradient(45deg,#000_0,#000_3px,transparent_3px,transparent_6px)]" />
                  </div>

                  <div className="rotate-[-8deg] border-4 border-black px-5 py-2 display-font text-3xl">
                    {content.approved}
                  </div>
                </div>
              </div>

              {photos.map((photo, index) => (
                <figure
                  key={photo.src}
                  className={`group absolute z-10 border border-white/20 bg-[#11120f] p-3 shadow-[10px_12px_0_rgba(0,0,0,.65)] transition duration-500 hover:z-30 hover:rotate-0 hover:scale-[1.04] ${photo.position}`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-black">
                    <Image
                      src={photo.src}
                      alt={`Lab Station ${photo.label}`}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                      sizes="35vw"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                    <div className="absolute right-3 top-3 border border-lab-yellow/50 bg-black/70 px-3 py-2 text-[9px] font-black uppercase tracking-[0.18em] text-lab-yellow backdrop-blur-sm">
                      {photo.code}
                    </div>

                    <div className="absolute bottom-3 left-3 h-2 w-2 animate-pulse rounded-full bg-lab-yellow" />
                  </div>

                  <figcaption className="flex items-end justify-between gap-4 px-1 pb-1 pt-4">
                    <div>
                      <p className="display-font text-2xl leading-none text-white">
                        {photo.label}
                      </p>

                      <p className="mt-2 text-[9px] uppercase tracking-[0.17em] text-white/35">
                        {photo.note}
                      </p>
                    </div>

                    <span className="text-xl text-lab-yellow">+</span>
                  </figcaption>
                </figure>
              ))}

              {/* Connecting lines */}
              <div className="pointer-events-none absolute left-[31%] top-[27%] h-px w-[18%] rotate-[15deg] bg-lab-yellow/30" />

              <div className="pointer-events-none absolute right-[29%] top-[28%] h-px w-[18%] rotate-[-17deg] bg-lab-yellow/30" />

              <div className="pointer-events-none absolute bottom-[27%] left-[30%] h-px w-[18%] rotate-[-15deg] bg-lab-yellow/30" />

              <div className="pointer-events-none absolute bottom-[27%] right-[29%] h-px w-[18%] rotate-[15deg] bg-lab-yellow/30" />
            </div>
          </Reveal>

          {/* Mobile layout */}
          <div className="grid gap-6 lg:hidden">
            {photos.map((photo, index) => (
              <Reveal key={photo.src} delay={index * 0.07}>
                <figure
                  className={`border border-white/15 bg-[#11120f] p-3 ${
                    index % 2 === 0 ? "rotate-[-1deg]" : "rotate-[1deg]"
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={`Lab Station ${photo.label}`}
                      fill
                      className="object-cover"
                      sizes="100vw"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                    <span className="absolute right-3 top-3 bg-lab-yellow px-3 py-2 text-[9px] font-black tracking-[0.18em] text-black">
                      {photo.code}
                    </span>

                    <div className="absolute bottom-5 left-5">
                      <p className="display-font text-3xl text-white">
                        {photo.label}
                      </p>

                      <p className="mt-2 text-[9px] uppercase tracking-[0.17em] text-white/55">
                        {photo.note}
                      </p>
                    </div>
                  </div>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 flex justify-center">
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center gap-3 border-2 border-lab-yellow bg-lab-yellow px-7 py-4 text-center condensed-font tracking-[0.14em] text-lab-ink shadow-hazard transition hover:-translate-y-1 hover:bg-white"
              >
                {content.cta} <span>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-3 w-full bg-hazard-stripes" />
    </section>
  );
}
