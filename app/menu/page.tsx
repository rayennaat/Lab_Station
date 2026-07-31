import { cookies } from "next/headers";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import MenuExplorer from "@/components/MenuExplorer";
import { addOns } from "@/data/menu";
import { getLanguage } from "@/lib/i18n";

export default async function MenuPage() {
  const lang = getLanguage(await cookies());
  const content =
    lang === "fr"
      ? {
          heroEyebrow: "Catalogue d'experiences",
          heroTitle: "Le menu complet",
          heroText:
            "Burgers, tacos, formules fumees et nouvelles experiences. Filtrez le catalogue, comparez les doses et composez votre combinaison.",
          buildEyebrow: "Composez votre formule",
          buildTitle: "Ajouter un supplement",
          buildText:
            "Personnalisez votre commande avec une dose supplementaire de viande, fromage, oeuf ou accompagnement.",
          boardsEyebrow: "Planches originales",
          boardsTitle: "References visuelles du menu",
          boardAlt: "Panneau de menu Lab Station",
        }
      : {
          heroEyebrow: "Experiment catalogue",
          heroTitle: "The full menu",
          heroText:
            "Burgers, tacos, smoked formulas and new experiments. Filter the catalogue, compare the doses and build your own combination.",
          buildEyebrow: "Build your formula",
          buildTitle: "Add a supplement",
          buildText:
            "Customize your order with an extra dose of meat, cheese, egg or side items.",
          boardsEyebrow: "Original boards",
          boardsTitle: "Visual menu references",
          boardAlt: "Original Lab Station menu board",
        };

  return (
    <>
      <PageHero
        eyebrow={content.heroEyebrow}
        title={content.heroTitle}
        text={content.heroText}
        image="/images/menu-signature-burger.png"
      />

      <section className="section-pad bg-lab-ink">
        <div className="container-lab">
          <MenuExplorer lang={lang} />
        </div>
      </section>

      <section className="section-pad bg-lab-yellow text-lab-ink">
        <div className="container-lab grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em]">{content.buildEyebrow}</p>
            <h2 className="display-font mt-4 text-6xl leading-[.9] sm:text-7xl">{content.buildTitle}</h2>
            <p className="mt-6 max-w-md leading-7 text-black/65">{content.buildText}</p>
          </div>
          <div className="grid gap-x-8 sm:grid-cols-2">
            {addOns.map(([name, price]) => (
              <div key={name} className="flex items-end gap-3 border-b border-black/25 py-4">
                <span className="condensed-font text-lg tracking-[0.05em]">{name}</span>
                <span className="mb-1 h-px flex-1 border-b border-dotted border-black/45" />
                <span className="display-font text-xl">{price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-black">
        <div className="container-lab">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-lab-yellow">{content.boardsEyebrow}</p>
            <h2 className="display-font mt-4 text-5xl text-white sm:text-6xl">{content.boardsTitle}</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {["/images/menu-signature-tacos.png", "/images/menu-new.png", "/images/menu-supplements.png", "/images/menu-signature-burger.png"].map((src) => (
              <div key={src} className="relative aspect-[16/9] overflow-hidden border border-white/15 bg-lab-smoke">
                <Image src={src} alt={content.boardAlt} fill className="object-contain" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
