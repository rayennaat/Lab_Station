import Image from "next/image";
import type { Language } from "@/lib/i18n";
import Reveal from "./Reveal";

function Stars({ rating, lang }: { rating: number; lang: Language }) {
  return (
    <div
      className="flex gap-1 text-sm text-lab-yellow"
      aria-label={lang === "fr" ? `${rating} etoiles sur 5` : `${rating} stars out of 5`}
    >
      {Array.from({ length: rating }).map((_, index) => (
        <span key={index} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  );
}

export default function ReviewsSection({ lang }: { lang: Language }) {
  const content =
    lang === "fr"
      ? {
          eyebrow: "Avis clients",
          title: "Ils ont teste l'experience.",
          imageEyebrow: "Dans la station",
          imageText:
            "Une ambiance industrielle pensee pour prolonger l'experience jusque dans les moindres details.",
          reviews: [
            {
              name: "Mustapha El Mehdi",
              text: "Excellente experience a Lab Station - Ennasr. On a pris le Burger Brisket Lab et le Burger Texas Ribs : tous les deux etaient incroyablement bons. Viande fondante, saveurs genereuses, pain moelleux et sauces delicieuses.",
              rating: 5,
            },
            {
              name: "Oussema Akrouti",
              text: "Le burger 100% Meat est incroyable. La viande est tendre, bien grillee et pleine de gout. Les ingredients sont frais, le pain est moelleux et les sauces sont bien equilibrees.",
              rating: 5,
            },
            {
              name: "Hamzaoui Myriam",
              text: "J'ai goute le burger Classic et il etait a la hauteur de sa reputation. Mes attentes etaient elevees et elles ont ete pleinement satisfaites.",
              rating: 5,
            },
            {
              name: "Upmanyu Bhaumik",
              text: "Tres bonne experience dans l'ensemble. C'etait vraiment delicieux, les portions sont correctes, et c'est une excellente premiere impression.",
              rating: 5,
            },
          ],
        }
      : {
          eyebrow: "Customer reviews",
          title: "They tested the experience.",
          imageEyebrow: "Inside the station",
          imageText:
            "An industrial atmosphere designed to extend the experience down to the smallest details.",
          reviews: [
            {
              name: "Mustapha El Mehdi",
              text: "Excellent experience at Lab Station - Ennasr. We tried the Brisket Lab Burger and the Texas Ribs Burger, and both were outstanding. Tender meat, generous flavor, soft buns and excellent sauces.",
              rating: 5,
            },
            {
              name: "Oussema Akrouti",
              text: "The 100% Meat burger is incredible. The meat is tender, well grilled and full of flavor. The ingredients are fresh, the bun is soft and the sauces are balanced.",
              rating: 5,
            },
            {
              name: "Hamzaoui Myriam",
              text: "I tried the Classic burger and it absolutely lived up to its reputation. My expectations were high and they were fully met.",
              rating: 5,
            },
            {
              name: "Upmanyu Bhaumik",
              text: "Overall a very good experience. It was really delicious, the portion size was solid, and it made a great first impression.",
              rating: 5,
            },
          ],
        };
  const [featuredReview, ...secondaryReviews] = content.reviews;

  return (
    <section className="relative overflow-hidden bg-lab-ink py-20 sm:py-24 lg:py-28">
      <div className="absolute inset-x-0 top-0 h-2 bg-hazard-stripes" />

      <div className="pointer-events-none absolute inset-0 bg-micro-grid bg-[size:48px_48px] opacity-[0.05]" />

      <div className="pointer-events-none absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-lab-yellow/[0.04] blur-[130px]" />

      <div className="container-lab relative z-10">
        <Reveal>
          <div className="flex flex-col gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-lab-yellow">
                {content.eyebrow}
              </p>

              <h2 className="display-font mt-4 max-w-2xl text-4xl leading-[0.92] text-white sm:text-5xl lg:text-6xl">
                {content.title}
              </h2>
            </div>

            
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left column */}
          <div className="grid gap-5">
            <Reveal>
              <article className="relative overflow-hidden border border-white/15 bg-white/[0.035] p-7 shadow-[10px_10px_0_rgba(245,233,0,.07)] sm:p-9">
                <div className="absolute inset-y-0 left-0 w-1.5 bg-lab-yellow" />

                <span className="absolute right-7 top-4 display-font text-7xl leading-none text-lab-yellow/[0.09]">
                  “
                </span>

                <div className="relative pl-3">
                  <Stars rating={featuredReview.rating} lang={lang} />

                  <blockquote className="mt-8 max-w-xl text-xl font-semibold leading-[1.42] text-white sm:text-2xl">
                    “{featuredReview.text}”
                  </blockquote>
                </div>

                <div className="relative mt-9 flex items-end justify-between border-t border-white/10 pt-6 pl-3">
                  <div>
                    <p className="condensed-font text-lg tracking-[0.07em] text-white">
                      {featuredReview.name}
                    </p>
                  </div>

                  <span className="display-font text-4xl text-white/[0.08]">
                    01
                  </span>
                </div>
              </article>
            </Reveal>

            <Reveal>
              <div className="group relative min-h-[330px] overflow-hidden border border-white/15">
                <Image
                  src="/images/lab-weekend.png"
                  alt="Ambiance intérieure de Lab Station"
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-lab-yellow">
                    {content.imageEyebrow}
                  </p>

                  <p className="mt-2 max-w-md text-sm leading-6 text-white/70">
                    {content.imageText}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right column */}
          <div className="grid gap-5">
            {secondaryReviews.map((review, index) => (
              <Reveal key={review.name}>
                <article className="group relative border border-white/10 bg-white/[0.025] p-6 transition duration-300 hover:border-lab-yellow/35 hover:bg-white/[0.045] sm:p-7">
                  <div className="flex items-start justify-between gap-5">
                    <Stars rating={review.rating} lang={lang} />

                    <span className="display-font text-2xl text-white/[0.08]">
                      0{index + 2}
                    </span>
                  </div>

                  <blockquote className="mt-5 max-w-2xl text-base leading-7 text-white/68">
                    “{review.text}”
                  </blockquote>

                  <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/10 pt-5">
                    <div>
                      <p className="condensed-font text-lg tracking-[0.07em] text-white">
                        {review.name}
                      </p>
                    </div>

                    <span className="h-2 w-2 rounded-full bg-lab-yellow opacity-80" />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
