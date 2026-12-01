import { Reveal } from "./Motion";

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ink pb-16 pt-36 text-white sm:pb-20 sm:pt-44">
      <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand" />
      <div aria-hidden className="absolute right-[18%] top-28 h-16 w-16 rounded-full bg-sun" />
      <div aria-hidden className="absolute bottom-[-40px] right-[6%] h-28 w-28 rounded-full bg-sky" />
      <div className="grain absolute inset-0 opacity-20 mix-blend-overlay" aria-hidden />
      <div className="container-x relative">
        <Reveal>
          <p className="eyebrow text-sun">{eyebrow}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="display-lg mt-3 max-w-4xl">{title}</h1>
        </Reveal>
        {children && (
          <Reveal delay={0.16}>
            <div className="mt-6 max-w-2xl text-lg text-white/75">{children}</div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
