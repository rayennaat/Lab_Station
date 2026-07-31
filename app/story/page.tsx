import { cookies } from "next/headers";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { getLanguage } from "@/lib/i18n";

export default async function StoryPage() {
  const lang = getLanguage(await cookies());
  const content =
    lang === "fr"
      ? {
          heroEyebrow: "Notre histoire",
          heroTitle: "Un restaurant pense comme un laboratoire",
          heroText:
            "Lab Station transforme le fast-food en une experience a part entiere, ou les recettes, le decor et l'ambiance racontent la meme histoire.",
          imageAlt: "L'univers visuel de Lab Station",
          title: "Une idee simple devenue un veritable univers.",
          paragraphs: [
            "Lab Station est ne avec l'envie de proposer des burgers et des tacos genereux dans un lieu different des restaurants classiques.",
            "L'univers jaune et noir, les rubans de securite, les murs metalliques et les combinaisons sont rapidement devenus une partie essentielle de son identite.",
            "Aujourd'hui, chaque recette est imaginee pour offrir une experience gourmande, visuelle et facile a reconnaitre.",
          ],
          continueTitle: "L'experience continue.",
          continueText:
            "Lab Station continue de developper de nouvelles recettes et de faire evoluer son univers, tout en gardant la meme idee : proposer un fast-food genereux avec une vraie personnalite.",
          atmosphereAlt: "L'ambiance interieure de Lab Station",
        }
      : {
          heroEyebrow: "Our story",
          heroTitle: "A restaurant designed like a laboratory",
          heroText:
            "Lab Station turns fast food into a complete experience, where the recipes, decor and atmosphere all tell the same story.",
          imageAlt: "The visual world of Lab Station",
          title: "A simple idea that became a full universe.",
          paragraphs: [
            "Lab Station was created to serve generous burgers and tacos in a place that feels different from ordinary restaurants.",
            "The yellow-black world, safety tape, metal walls and uniforms quickly became an essential part of its identity.",
            "Today, every recipe is imagined to deliver an experience that is indulgent, visual and easy to recognize.",
          ],
          continueTitle: "The experience keeps evolving.",
          continueText:
            "Lab Station keeps developing new recipes and pushing its universe forward while holding onto the same core idea: generous fast food with a real personality.",
          atmosphereAlt: "The interior atmosphere of Lab Station",
        };

  return (
    <>
      <PageHero
        eyebrow={content.heroEyebrow}
        title={content.heroTitle}
        text={content.heroText}
        image="/images/lab-interior-wide.png"
        compact
      />

      <section className="bg-lab-yellow py-16 text-lab-ink sm:py-20 lg:py-28">
        <div className="container-lab grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden border-4 border-black shadow-hazard">
              <Image
                src="/images/lab-mascot.png"
                alt={content.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
          </Reveal>

          <Reveal>
            <div className="max-w-2xl">
              <h2 className="display-font text-4xl leading-[0.92] sm:text-5xl lg:text-6xl">
                {content.title}
              </h2>

              <div className="mt-7 space-y-5 text-base leading-8 text-black/70 sm:text-lg">
                {content.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad metal-panel">
        <div className="container-lab">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="display-font text-4xl leading-[0.92] text-white sm:text-5xl lg:text-6xl">
                {content.continueTitle}
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
                {content.continueText}
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="relative mx-auto mt-10 min-h-[360px] max-w-5xl overflow-hidden border-2 border-lab-yellow sm:min-h-[460px] lg:mt-14 lg:min-h-[560px]">
              <Image
                src="/images/lab-weekend.png"
                alt={content.atmosphereAlt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 1200px"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
