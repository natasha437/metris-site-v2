const comparisons = [
  {
    competitor: "Portals & Excel",
    pain: [
      "Time-consuming calculations",
      "Manual task logging",
      "Version out-of-control",
    ],
    withMetris: "Metris",
    benefits: ["Real-time data", "Automated workflows", "One space for all your team"],
  },
  {
    competitor: "Meteocontrol",
    pain: [
      "Chart overload",
      "Technical but not financial",
      "Manual data transfer to other systems",
    ],
    withMetris: "Metris",
    benefits: [
      "AI-driven insights",
      "Financial operations automated",
      "Connects all your stack",
    ],
  },
];

export function WhySwitch() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Why teams switch to Metris
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Metris replaces multiple duct-taped systems with one integrated platform built
            for modern renewable operators.
          </p>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {comparisons.map((comp) => (
            <div
              key={comp.competitor}
              className="grid gap-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm shadow-black/5 sm:grid-cols-2"
            >
              <div
                className={
                  comp.competitor === "Portals & Excel"
                    ? "rounded-xl bg-[#2108e3] p-5 text-white"
                    : ""
                }
              >
                <h3
                  className={
                    comp.competitor === "Portals & Excel"
                      ? "text-sm font-semibold text-white"
                      : "text-sm font-semibold text-neutral-900"
                  }
                >
                  {comp.competitor}
                </h3>
                <ul
                  className={
                    comp.competitor === "Portals & Excel"
                      ? "mt-4 space-y-2 text-sm text-white/90"
                      : "mt-4 space-y-2 text-sm text-neutral-700"
                  }
                >
                  {comp.pain.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className={
                          comp.competitor === "Portals & Excel"
                            ? "mt-0.5 text-white"
                            : "mt-0.5 text-red-500"
                        }
                      >
                        ×
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-white p-5 shadow-sm shadow-black/5">
                <h3 className="text-sm font-semibold text-neutral-900">
                  {comp.withMetris}
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-neutral-700">
                  {comp.benefits.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-0.5 text-emerald-500">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

