import Image from "next/image";

const SCANS = [
  {
    name: "Head",
    status: "Available now",
    description:
      "Track head growth over time with a guided AI scan, right from your phone camera.",
    available: true,
  },
  {
    name: "Ears",
    status: "Coming soon",
    description: "AI-assisted ear checks to help spot infection early.",
    available: false,
  },
  {
    name: "Eye",
    status: "Coming soon",
    description: "Screen for common vision concerns in seconds.",
    available: false,
  },
  {
    name: "Skin",
    status: "Coming soon",
    description: "Scan rashes and skin changes for at-a-glance guidance.",
    available: false,
  },
];

export default function AppShowcase() {
  return (
    <section id="app" className="relative scroll-mt-24 overflow-hidden bg-brand-white py-24 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/2 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full bg-brand-sky/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <div className="order-2 lg:order-1">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-slate">
            One App, Four Scans
          </span>
          <h2 className="font-heading mt-4 text-3xl font-bold leading-tight text-brand-dark sm:text-4xl">
            Point, scan, understand.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-brand-slate">
            The LAM Child Health App turns your phone into a first line of
            insight — starting with head growth tracking, with ears, eyes,
            and skin scans on the way.
          </p>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {SCANS.map((scan) => (
              <li
                key={scan.name}
                className={`rounded-2xl border p-5 transition-colors ${
                  scan.available
                    ? "border-brand-sky/40 bg-brand-sky/5"
                    : "border-brand-dark/10 bg-brand-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-lg font-semibold text-brand-dark">
                    {scan.name}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                      scan.available
                        ? "bg-brand-sky/25 text-brand-dark"
                        : "bg-brand-gray text-brand-slate"
                    }`}
                  >
                    {scan.status}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-brand-slate">
                  {scan.description}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="order-1 flex justify-center lg:order-2">
          <div className="relative w-full max-w-[340px]">
            <div
              aria-hidden
              className="absolute inset-x-8 top-10 -z-10 h-[85%] rounded-[3rem] bg-brand-sky/10 blur-2xl"
            />
            <Image
              src="/images/app-select-test.png"
              alt="LAM app showing the Select a test screen with Head, Ears, Eye, and Skin options"
              width={594}
              height={911}
              className="h-auto w-full drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
