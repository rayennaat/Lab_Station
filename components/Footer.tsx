import Image from "next/image";
import Link from "next/link";
import type { Language } from "@/lib/i18n";

export default function Footer({ lang }: { lang: Language }) {
  const content =
    lang === "fr"
      ? {
          description:
            "Burgers, tacos et recettes chargees prepares dans un decor de laboratoire industriel. Une experience differente, du premier regard a la derniere bouchee.",
          nav: "Navigation",
          social: "Reseaux sociaux",
          links: {
            menu: "Menu complet",
            story: "Notre concept",
            gallery: "Galerie",
            reservations: "Reservation",
          },
          socials: {
            facebook: "Facebook",
            instagram: "Instagram",
            tiktok: "TikTok",
          },
          city: "Tunis, Tunisie",
          copyright: "Lab Station.",
          home: "Accueil Lab Station",
        }
      : {
          description:
            "Loaded burgers, tacos and heavy formulas served inside an industrial lab-inspired space. A distinct experience from the first look to the last bite.",
          nav: "Navigation",
          social: "Socials",
          links: {
            menu: "Full menu",
            story: "Our story",
            gallery: "Gallery",
            reservations: "Reservations",
          },
          socials: {
            facebook: "Facebook",
            instagram: "Instagram",
            tiktok: "TikTok",
          },
          city: "Tunis, Tunisia",
          copyright: "Lab Station.",
          home: "Lab Station home",
        };

  return (
    <footer className="relative overflow-hidden border-t border-lab-yellow/25 bg-black">
      <div className="h-3 bg-hazard-stripes" />
      <div className="container-lab grid gap-12 py-14 md:grid-cols-[1.2fr_.8fr_.8fr]">
        <div>
          <Link
            href="/"
            aria-label={content.home}
            className="relative block h-[85px] w-[180px] shrink-0 sm:w-[195px]"
          >
            <Image
              src="/images/logo.png"
              alt="The Lab Station"
              fill
              className="object-contain object-left"
              sizes="165px"
            />
          </Link>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/55">
            {content.description}
          </p>
        </div>
        <div>
          <h3 className="display-font text-xl text-lab-yellow">{content.nav}</h3>
          <div className="mt-4 grid gap-3 text-sm text-white/60">
            <Link href="/menu" className="hover:text-lab-yellow">{content.links.menu}</Link>
            <Link href="/story" className="hover:text-lab-yellow">{content.links.story}</Link>
            <Link href="/gallery" className="hover:text-lab-yellow">{content.links.gallery}</Link>
            <Link href="/reservations" className="hover:text-lab-yellow">{content.links.reservations}</Link>
          </div>
        </div>
        <div>
          <h3 className="display-font text-xl text-lab-yellow">{content.social}</h3>
          <div className="mt-4 grid gap-3 text-sm text-white/60">
            <a
              href="https://www.facebook.com/profile.php?id=61566080255076"
              target="_blank"
              rel="noreferrer"
              className="hover:text-lab-yellow"
            >
              {content.socials.facebook}
            </a>
            <a
              href="https://www.instagram.com/lab.station.tn/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-lab-yellow"
            >
              {content.socials.instagram}
            </a>
            <a
              href="https://www.tiktok.com/@lab_station3?lang=en"
              target="_blank"
              rel="noreferrer"
              className="hover:text-lab-yellow"
            >
              {content.socials.tiktok}
            </a>
          </div>
          <p className="mt-5 text-xs uppercase tracking-[0.18em] text-white/30">{content.city}</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs uppercase tracking-[0.18em] text-white/30">
        © {new Date().getFullYear()} {content.copyright}
      </div>
    </footer>
  );
}
