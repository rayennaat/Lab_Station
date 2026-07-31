import { cookies } from "next/headers";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import ReservationForm from "@/components/ReservationForm";
import { getLanguage } from "@/lib/i18n";

export default async function ReservationsPage() {
  const lang = getLanguage(await cookies());
  const content =
    lang === "fr"
      ? {
          heroEyebrow: "Gardez votre station",
          heroTitle: "Reserver le labo",
          heroText: "Choisissez votre creneau et preparez-vous a entrer dans la zone de haute intensite.",
          protocol: "Protocole de reservation",
          title: "Choisissez une date. Venez avec de l'appetit.",
          text:
            "Les demandes sont confirmees apres verification du creneau. Pour les groupes importants ou les demandes speciales, ajoutez un message dans le formulaire.",
          hours: "Horaires d'ouverture",
          days: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"],
          counterAlt: "Comptoir de service Lab Station",
        }
      : {
          heroEyebrow: "Secure your station",
          heroTitle: "Book the lab",
          heroText: "Choose your slot and get ready to enter the high-intensity zone.",
          protocol: "Reservation protocol",
          title: "Choose a date. Bring an appetite.",
          text:
            "Requests are confirmed after the time slot is reviewed. For larger groups or special requests, add a note in the form.",
          hours: "Opening hours",
          days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          counterAlt: "Lab Station service counter",
        };

  return (
    <>
      <PageHero
        eyebrow={content.heroEyebrow}
        title={content.heroTitle}
        text={content.heroText}
        image="/images/lab-window.png"
      />

      <section className="bg-lab-ink py-16 sm:py-20 lg:py-24">
        <div className="container-lab grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          {/* Information */}
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-lab-yellow">
              {content.protocol}
            </p>

            <h2 className="display-font mt-4 max-w-xl text-4xl leading-[0.92] text-white sm:text-5xl lg:text-6xl">
              {content.title}
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
              {content.text}
            </p>

            <div className="mt-7 border-l-4 border-lab-yellow bg-white/[0.04] p-5">
              <h3 className="display-font text-2xl text-lab-yellow">
                {content.hours}
              </h3>

              <div className="mt-4 space-y-3 text-sm text-white/65">
                <div className="flex justify-between gap-5">
                  <span>{content.days[0]}</span>
                  <span className="text-white">12:00 — 01:00</span>
                </div>

                <div className="flex justify-between gap-5">
                  <span>{content.days[1]}</span>
                  <span className="text-white">12:00 — 01:00</span>
                </div>

                <div className="flex justify-between gap-5">
                  <span>{content.days[2]}</span>
                  <span className="text-white">12:00 — 01:00</span>
                </div>

                <div className="flex justify-between gap-5">
                  <span>{content.days[3]}</span>
                  <span className="text-white">12:00 — 01:00</span>
                </div>

                <div className="flex justify-between gap-5">
                  <span>{content.days[4]}</span>
                  <span className="text-white">14:00 — 01:00</span>
                </div>

                <div className="flex justify-between gap-5">
                  <span>{content.days[5]}</span>
                  <span className="text-white">12:00 — 01:00</span>
                </div>

                <div className="flex justify-between gap-5">
                  <span>{content.days[6]}</span>
                  <span className="text-white">12:00 — 01:00</span>
                </div>
              </div>
            </div>

            <div className="relative mt-7 aspect-[4/3] overflow-hidden border border-white/15">
              <Image
                src="/images/lab-counter.png"
                alt={content.counterAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            </div>
          </div>

          {/* Form */}
          <ReservationForm lang={lang} />
        </div>
      </section>
    </>
  );
}
