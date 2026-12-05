
type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-14 max-w-3xl">
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-cyan-400">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
        {title}
      </h2>

      <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
        {description}
      </p>
    </div>
  );
}