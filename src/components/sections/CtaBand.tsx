export default function CtaBand() {
  return (
    <section id="contact" className="scroll-mt-24 bg-brand-dark">
      <div className="mx-auto max-w-7xl px-6 py-20 text-center lg:px-10">
        <h2 className="font-heading text-3xl font-bold text-brand-white sm:text-4xl">
          Give your family peace of mind.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-brand-white/70">
          Be first to know when Little Angel launches new scans and features
          for your child&apos;s health.
        </p>
        <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            placeholder="you@example.com"
            className="w-full rounded-full border border-brand-white/20 bg-brand-white/5 px-5 py-3 text-sm text-brand-white placeholder:text-brand-white/40 focus:border-brand-sky focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-brand-sky px-7 py-3 text-sm font-semibold text-brand-dark transition-transform hover:-translate-y-0.5"
          >
            Notify Me
          </button>
        </form>
      </div>
    </section>
  );
}
