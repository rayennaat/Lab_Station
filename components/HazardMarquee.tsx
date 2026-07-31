import type { Language } from "@/lib/i18n";

export default function HazardMarquee({ lang }: { lang: Language }) {
  const text =
    lang === "fr"
      ? "BURGERS SOUS HAUTE TENSION · TACOS EXPERIMENTAUX · SAUCES MAISON · "
      : "HIGH-VOLTAGE BURGERS · EXPERIMENTAL TACOS · HOUSE SAUCES · ";
  return (
    <div className="overflow-hidden border-y-4 border-lab-ink bg-lab-yellow py-4 text-lab-ink">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((group) => (
          <div key={group} className="display-font whitespace-nowrap text-2xl tracking-[0.05em] sm:text-3xl">
            {text.repeat(3)}
          </div>
        ))}
      </div>
    </div>
  );
}
