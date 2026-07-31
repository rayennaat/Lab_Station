export default function SectionHeading({
  eyebrow,
  title,
  text,
  invert = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  invert?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <div className={`mb-4 inline-flex items-center gap-3 text-xs font-black uppercase tracking-[0.24em] ${invert ? "text-lab-ink/65" : "text-lab-yellow"}`}>
        <span className={`h-px w-10 ${invert ? "bg-lab-ink/40" : "bg-lab-yellow"}`} />
        {eyebrow}
      </div>
      <h2 className={`display-font text-5xl leading-[0.92] sm:text-6xl lg:text-7xl ${invert ? "text-lab-ink" : "text-white"}`}>
        {title}
      </h2>
      {text && <p className={`mt-6 max-w-2xl leading-7 ${invert ? "text-lab-ink/65" : "text-white/58"}`}>{text}</p>}
    </div>
  );
}
