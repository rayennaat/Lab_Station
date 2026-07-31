"use client";

import { FormEvent, useState } from "react";
import type { Language } from "@/lib/i18n";

const fieldClass =
  "h-12 w-full border border-lab-yellow/25 bg-black/25 px-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-lab-yellow focus:bg-black/40";

const labelClass =
  "grid gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-white/50";

export default function ReservationForm({ lang }: { lang: Language }) {
  const [submitted, setSubmitted] = useState(false);
  const content =
    lang === "fr"
      ? {
          saved: "Demande enregistree",
          reserved: "Station reservee.",
          success:
            "Votre demande a bien ete enregistree. Un membre de l'equipe vous contactera pour confirmer le creneau.",
          reset: "Nouvelle demande",
          name: "Nom complet",
          namePlaceholder: "Votre nom",
          phone: "Telephone",
          phonePlaceholder: "+216 ...",
          date: "Date",
          time: "Heure",
          choose: "Choisir",
          guests: "Personnes",
          message: "Message optionnel",
          messagePlaceholder: "Anniversaire, allergie, preference...",
          submit: "Envoyer la demande",
          phoneReservation: "Reservation par telephone",
          phoneText: "Vous pouvez egalement nous appeler directement.",
          findUs: "Nous trouver",
          findText: "Localisez facilement Lab Station avant votre visite.",
          maps: "Ouvrir dans Google Maps",
        }
      : {
          saved: "Request saved",
          reserved: "Station reserved.",
          success:
            "Your request has been recorded. A member of the team will contact you to confirm the time slot.",
          reset: "New request",
          name: "Full name",
          namePlaceholder: "Your name",
          phone: "Phone",
          phonePlaceholder: "+216 ...",
          date: "Date",
          time: "Time",
          choose: "Choose",
          guests: "Guests",
          message: "Optional note",
          messagePlaceholder: "Birthday, allergy, seating preference...",
          submit: "Send request",
          phoneReservation: "Phone reservation",
          phoneText: "You can also call us directly.",
          findUs: "Find us",
          findText: "Locate Lab Station easily before your visit.",
          maps: "Open in Google Maps",
        };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-lab-yellow bg-lab-yellow p-7 text-lab-ink shadow-hazard sm:p-8">
        <p className="text-[10px] font-black uppercase tracking-[0.22em]">
          {content.saved}
        </p>

        <h2 className="display-font mt-3 text-4xl sm:text-5xl">
          {content.reserved}
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-7 text-black/65">
          {content.success}
        </p>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 border-2 border-lab-ink bg-lab-ink px-5 py-3 condensed-font text-sm tracking-[0.12em] text-lab-yellow transition hover:bg-transparent hover:text-lab-ink"
        >
          {content.reset}
        </button>
      </div>
    );
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="border border-white/15 bg-white/[0.035] p-5 shadow-hazard-yellow sm:p-7"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            {content.name}
            <input
              className={fieldClass}
              type="text"
              name="name"
              placeholder={content.namePlaceholder}
              autoComplete="name"
              required
            />
          </label>

          <label className={labelClass}>
            {content.phone}
            <input
              className={fieldClass}
              type="tel"
              name="phone"
              placeholder={content.phonePlaceholder}
              autoComplete="tel"
              required
            />
          </label>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <label className={labelClass}>
            {content.date}
            <input
              className={`${fieldClass} [color-scheme:dark]`}
              type="date"
              name="date"
              required
            />
          </label>

          <label className={labelClass}>
            {content.time}
            <select
              className={fieldClass}
              name="time"
              required
              defaultValue=""
            >
              <option value="" disabled>
                {content.choose}
              </option>
              {[
                "12:00",
                "13:00",
                "14:00",
                "19:00",
                "20:00",
                "21:00",
                "22:00",
              ].map((time) => (
                <option key={time} value={time} className="bg-lab-ink">
                  {time}
                </option>
              ))}
            </select>
          </label>

          <label className={labelClass}>
            {content.guests}
            <select
              className={fieldClass}
              name="guests"
              defaultValue="2"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                <option
                  key={count}
                  value={count}
                  className="bg-lab-ink"
                >
                  {count}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className={`${labelClass} mt-4`}>
          {content.message}
          <textarea
            className="min-h-[100px] w-full resize-y border border-lab-yellow/25 bg-black/25 px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-white/30 focus:border-lab-yellow focus:bg-black/40"
            name="message"
            placeholder={content.messagePlaceholder}
          />
        </label>

        <button
          type="submit"
          className="mt-5 w-full bg-lab-yellow px-6 py-3.5 condensed-font text-sm tracking-[0.14em] text-lab-ink transition hover:bg-white"
        >
          {content.submit}
        </button>
      </form>

      {/* Phone reservation */}
      <div className="mt-5 border border-white/10 bg-white/[0.025] p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-lab-yellow">
              {content.phoneReservation}
            </p>

            <p className="mt-2 text-sm leading-6 text-white/55">
              {content.phoneText}
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:items-end">
            <a
              href="tel:+21650708979"
              className="condensed-font text-xl tracking-[0.08em] text-white transition hover:text-lab-yellow"
            >
              50 708 979
            </a>

            <a
              href="tel:+21650708879"
              className="condensed-font text-xl tracking-[0.08em] text-white transition hover:text-lab-yellow"
            >
              50 708 879
            </a>
          </div>
        </div>
      </div>

      <div className="mt-5 border border-white/10 bg-white/[0.025] p-5">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-lab-yellow">
          {content.findUs}
        </p>

        <p className="mt-2 text-sm leading-6 text-white/55">
          {content.findText}
        </p>

        <div className="mt-4 overflow-hidden border border-white/10">
          <iframe
            title="Carte de Lab Station"
            src="https://www.google.com/maps?q=36.855767,10.1584831&z=17&output=embed"
            className="h-[280px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <a
          href="https://www.google.com/maps/place/Lab+station/@36.8557713,10.1559082,17z/data=!3m1!4b1!4m6!3m5!1s0x12fd330019afe73b:0x6fec04fbef200d62!8m2!3d36.855767!4d10.1584831!16s%2Fg%2F11x6s89057?entry=ttu&g_ep=EgoyMDI2MDcyNi4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex text-xs font-black uppercase tracking-[0.16em] text-lab-yellow transition hover:text-white"
        >
          {content.maps}
        </a>
      </div>
    </div>
  );
}
