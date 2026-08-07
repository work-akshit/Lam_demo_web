import Image from "next/image";

export default function NightCare() {
  return (
    <section className="relative overflow-hidden bg-brand-gray">
      <div className="absolute inset-0 hidden sm:block">
        <Image
          src="/images/hero-sleep.jpg"
          alt="A father smiling at his phone while his son sleeps beside him"
          fill
          sizes="100vw"
          className="object-cover object-[80%_center] lg:object-right"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-10 lg:py-28">
        <div className="max-w-md">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-slate">
            Always-On Reassurance
          </span>
          <h2 className="font-heading mt-4 text-3xl font-bold leading-tight text-brand-dark sm:text-4xl">
            Because worry doesn&apos;t wait for office hours.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-brand-slate">
            From a late-night fever to a rash that won&apos;t explain itself,
            Little Angel is ready the moment you are — no waiting room, no
            guesswork.
          </p>
        </div>

        <div className="relative mt-8 aspect-[3/2] w-full overflow-hidden rounded-3xl sm:hidden">
          <Image
            src="/images/hero-sleep.jpg"
            alt="A father smiling at his phone while his son sleeps beside him"
            fill
            sizes="100vw"
            className="object-cover object-[65%_center]"
          />
        </div>
      </div>
    </section>
  );
}
