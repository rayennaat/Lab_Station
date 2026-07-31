import Image from "next/image";
import Link from "next/link";
import type { Language } from "@/lib/i18n";
import Reveal from "./Reveal";

export default function ReservationCTA({ lang }: { lang: Language }) {
  const content =
    lang === "fr"
      ? {
          tape: "RÉSERVATION RECOMMANDÉE · RÉSERVATION RECOMMANDÉE",
          eyebrow: "Réservez votre station",
          title: "Prêt pour la prochaine expérience ?",
          text: "Choisissez votre date, votre heure et le nombre de personnes. Envoyez votre demande et notre équipe vous contactera pour confirmer votre réservation.",
          cta: "Réserver maintenant",
        }
      : {
          tape: "RESERVATION REQUIRED · RESERVATION REQUIRED",
          eyebrow: "Secure your station",
          title: "Ready for the next experiment?",
          text: "Choose your date, time and party size. Send your request and our team will contact you to confirm your reservation.",
          cta: "Book now",
        };

  return (
    <section className="relative overflow-hidden border-y-4 border-lab-yellow bg-lab-ink py-16 sm:py-20 lg:py-24">
      <Image
        src="/images/lab-window.png"
        alt="Lab Station service window with warning tape"
        fill
        className="object-cover opacity-30"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,8,.98)_0%,rgba(10,10,8,.9)_48%,rgba(10,10,8,.7)_100%)]" />

      {/* Decorative tape — desktop only */}
      <div className="pointer-events-none absolute -right-[20rem] top-[42%] hidden w-[72rem] rotate-[-6deg] border-y-[3px] border-black bg-lab-yellow px-12 py-3 text-black 2xl:block">
        <span className="display-font block whitespace-nowrap text-center text-2xl tracking-[0.04em]">
          {content.tape}
        </span>
      </div>

      <div className="container-lab relative z-10">
        <Reveal>
          <div className="max-w-[720px]">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-lab-yellow">
              {content.eyebrow}
            </p>

            <h2
              className={`display-font mt-4 max-w-[680px] text-white ${
                lang === "fr"
                  ? "text-[clamp(3rem,6vw,5.7rem)] leading-[0.9]"
                  : "text-[clamp(3.4rem,6.5vw,6.5rem)] leading-[0.88]"
              }`}
            >
              {content.title}
            </h2>

            <p className="mt-6 max-w-[580px] text-base leading-7 text-white/60 sm:text-lg">
              {content.text}
            </p>

            <Link
              href="/reservations"
              className="mt-8 inline-flex items-center gap-3 bg-lab-yellow px-7 py-4 condensed-font text-sm tracking-[0.14em] text-lab-ink shadow-hazard transition hover:-translate-y-1 hover:bg-white sm:px-8"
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