import Image from "next/image";
import Reveal from "./Reveal";

export default function PageHero({
  eyebrow,
  title,
  text,
  image,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  compact?: boolean;
}) {
  return (
    <section
      className={`relative overflow-hidden border-b-4 border-lab-yellow bg-lab-ink ${
        compact ? "pb-16 pt-36" : "pb-20 pt-40"
      }`}
    >
      <Image
        src={image}
        alt=""
        fill
        priority
        className="hero-media object-cover opacity-30"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,8,.98),rgba(10,10,8,.78),rgba(10,10,8,.46))]" />
      <div className="absolute inset-0 bg-micro-grid bg-[size:44px_44px] opacity-30" />

      <div className="container-lab relative z-10">
        <Reveal direction="left" distance={36}>
          <p className="text-xs font-black uppercase tracking-[0.25em] text-lab-yellow">
            {eyebrow}
          </p>
          <h1
            className={`display-font mt-5 max-w-5xl leading-[0.85] text-white ${
              compact
                ? "text-6xl sm:text-7xl lg:text-8xl"
                : "text-6xl sm:text-8xl lg:text-9xl"
            }`}
          >
            {title}
          </h1>
        </Reveal>

        <Reveal delay={0.12} direction="left" distance={28}>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/62">
            {text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
