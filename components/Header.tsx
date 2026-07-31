"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Language } from "@/lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header({ lang }: { lang: Language }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const labels =
    lang === "fr"
      ? {
          links: [
            { href: "/", label: "Accueil" },
            { href: "/menu", label: "Menu" },
            { href: "/story", label: "Le concept" },
            { href: "/gallery", label: "Galerie" },
          ],
          book: "Réserver une table",
          nav: "Navigation principale",
          toggle: "Ouvrir la navigation",
          home: "Accueil Lab Station",
        }
      : {
          links: [
            { href: "/", label: "Home" },
            { href: "/menu", label: "Menu" },
            { href: "/story", label: "Story" },
            { href: "/gallery", label: "Gallery" },
          ],
          book: "Book a table",
          nav: "Primary navigation",
          toggle: "Toggle navigation",
          home: "Lab Station home",
        };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-lab-ink/90 backdrop-blur-md">
      <div className="h-1 bg-hazard-stripes" />

      <div className="container-lab flex h-[76px] items-center justify-between">
        <Link
          href="/"
          aria-label={labels.home}
          className="relative block h-[85px] w-[180px] shrink-0 sm:w-[195px]"
        >
          <Image
            src="/images/logo.png"
            alt="The Lab Station"
            fill
            priority
            className="object-contain object-left"
            sizes="165px"
          />
        </Link>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label={labels.nav}
        >
          {labels.links.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`condensed-font relative text-sm tracking-[0.14em] transition ${
                  active
                    ? "text-lab-yellow"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {link.label}

                {active && (
                  <span className="absolute -bottom-2 left-0 h-0.5 w-full bg-lab-yellow" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher lang={lang} />

          <Link
            href="/reservations"
            className="clip-tag bg-lab-yellow px-6 py-3 condensed-font text-sm tracking-[0.12em] text-lab-ink transition hover:-translate-y-0.5 hover:bg-white"
          >
            {labels.book}
          </Link>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center border border-lab-yellow/50 text-lab-yellow lg:hidden"
          aria-label={labels.toggle}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="text-2xl leading-none">{open ? "×" : "≡"}</span>
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-lab-ink px-4 py-5 lg:hidden">
          <nav
            className="container-lab grid gap-2"
            aria-label={labels.nav}
          >
            <div className="mb-3">
              <LanguageSwitcher lang={lang} />
            </div>

            {labels.links.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`border-b border-white/10 py-3 condensed-font text-lg tracking-[0.12em] ${
                    active ? "text-lab-yellow" : "text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <Link
              href="/reservations"
              onClick={() => setOpen(false)}
              className="mt-3 bg-lab-yellow px-5 py-4 text-center condensed-font tracking-[0.12em] text-lab-ink"
            >
              {labels.book}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}