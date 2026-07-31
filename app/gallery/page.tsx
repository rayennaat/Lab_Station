import { cookies } from "next/headers";
import Image, { type StaticImageData } from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import gallery1 from "@/public/images/gallery1.jpeg";
import gallery2 from "@/public/images/gallery2.jpeg";
import gallery3 from "@/public/images/gallery3.jpeg";
import gallery4 from "@/public/images/gallery4.jpeg";
import gallery5 from "@/public/images/gallery5.jpeg";
import gallery6 from "@/public/images/gallery6.jpeg";
import gallery7 from "@/public/images/gallery7.jpeg";
import gallery8 from "@/public/images/gallery8.jpg";
import gallery9 from "@/public/images/gallery9.jpg";
import gallery10 from "@/public/images/gallery10.jpg";
import gallery11 from "@/public/images/gallery11.jpg";
import gallery12 from "@/public/images/gallery12.jpg";
import gallery13 from "@/public/images/gallery13.jpg";
import gallery14 from "@/public/images/gallery14.jpg";
import about1 from "@/public/images/about1.jpeg";
import about2 from "@/public/images/about2.jpg";
import about3 from "@/public/images/about3.jpg";
import labPackaging from "@/public/images/lab-packaging.png";
import labWeekend from "@/public/images/lab-weekend.png";
import labWindow from "@/public/images/lab-window.png";
import { getLanguage } from "@/lib/i18n";

const gallery: Array<{ src: StaticImageData; alt: string }> = [
  { src: gallery10, alt: "Lab Station kitchen team during service" },
  { src: about1, alt: "Lab Station interior seating area" },
  { src: gallery2, alt: "Chicken parmesan burger" },
  { src: gallery1, alt: "Lab Station mascot holding fries" },
  { src: gallery7, alt: "A full Lab Station order on the counter" },
  { src: about2, alt: "Lab Station dining space detail" },
  { src: gallery11, alt: "Lab Station mascot presenting a meal" },
  { src: gallery6, alt: "Cheese pull from a Lab Station burger" },
  { src: gallery5, alt: "Lab Station branded packaging" },
  { src: gallery9, alt: "Loaded burger served from the station" },
  { src: gallery12, alt: "Lab Station meal presentation" },
  { src: about3, alt: "Lab Station wall and table atmosphere" },
  { src: gallery4, alt: "Sauce preparation inside Lab Station" },
  { src: gallery14, alt: "Chicken parmesan tacos" },
  { src: gallery13, alt: "Mr Bacon burger close-up" },
  { src: gallery3, alt: "Loaded Lab Station burger" },
  { src: labPackaging, alt: "Lab Station packaging display" },
  { src: gallery8, alt: "Lab Station table experience" },
  { src: labWindow, alt: "Lab Station warning-tape service window" },
  { src: labWeekend, alt: "Lab Station weekend display" },
];

export default async function GalleryPage() {
  const lang = getLanguage(await cookies());
  const content =
    lang === "fr"
      ? {
          heroEyebrow: "Archives visuelles",
          heroTitle: "A l'interieur de Lab Station",
          heroText:
            "Cuisine, recettes, equipe et details industriels : les vraies images de la station.",
          eyebrow: "Galerie",
          title: "La station en images.",
          text:
            "Une selection de moments reels, de recettes et de details du restaurant, sans grille rigide ni recadrages inutiles.",
        }
      : {
          heroEyebrow: "Visual archive",
          heroTitle: "Inside Lab Station",
          heroText:
            "Kitchen, food, team and industrial details: real images from inside the station.",
          eyebrow: "Gallery",
          title: "The station in pictures.",
          text:
            "A selection of real moments, dishes and restaurant details, without rigid boxes or unnecessary crops.",
        };

  return (
    <>
      <PageHero
        eyebrow={content.heroEyebrow}
        title={content.heroTitle}
        text={content.heroText}
        image="/images/gallery10.jpg"
      />

      <section className="relative overflow-hidden bg-black py-20 sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-micro-grid bg-[size:48px_48px] opacity-[0.04]" />
        <div className="container-lab relative z-10">
          <Reveal direction="left">
            <div className="mb-12 flex flex-col gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.24em] text-lab-yellow">
                  {content.eyebrow}
                </p>
                <h2 className="display-font mt-4 text-5xl leading-[0.9] text-white sm:text-6xl">
                  {content.title}
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-white/55 sm:text-base">
                {content.text}
              </p>
            </div>
          </Reveal>

          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {gallery.map((image, index) => (
              <Reveal
                key={`${image.alt}-${index}`}
                delay={(index % 3) * 0.06}
                className="mb-4 break-inside-avoid"
              >
                <figure className="group relative overflow-hidden border border-white/10 bg-lab-smoke">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    className="block h-auto w-full transition duration-700 group-hover:scale-[1.025]"
                    placeholder="blur"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                  <span className="absolute bottom-3 right-3 text-[10px] font-black tracking-[0.18em] text-white/0 transition duration-300 group-hover:text-lab-yellow/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
