import Image from "next/image";

const features = [
  {
    title: "Metris AI",
    text: "your team’s superpower",
  },
  {
    title: "Energy Resource Management",
    text: "the system of record for all asset data",
  },
  {
    title: "Get Paid Faster",
    text: "Best-in-class FiT, PAP and CfD billing",
  },
  {
    title: "Workflow Builder",
    text: "Build the perfect automation for every task",
  },
  {
    title: "Smart Documents",
    text: "Turn paperwork into actionable data with AI",
  },
  {
    title: "BESS ready",
    text: "integrate BESS into one smart system",
  },
  {
    title: "Multi-entity & global ready",
    text: "Bring every project into one place",
  },
  {
    title: "O&M Hub",
    text: "Alarms, tickets and automation working together",
  },
];

export function Features() {
  return (
    <section className="bg-neutral-50">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Work smarter, not harder with Metris
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Everything you need to run your renewable portfolio at scale
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm shadow-black/5 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <h3 className="text-base font-semibold text-neutral-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-600">{feature.text}</p>
              </div>
              <div className="mt-4 flex flex-1 items-end">
                <div className="relative h-20 w-full overflow-hidden rounded-xl border border-neutral-100 bg-neutral-50">
                  <Image
                    src={`/features/${feature.title}.png`}
                    alt={feature.title}
                    fill
                    className="object-contain p-3"
                    sizes="(min-width: 1024px) 200px, 33vw"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

