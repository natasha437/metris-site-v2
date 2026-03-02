import Link from "next/link";

export function Hero() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24 lg:py-28">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl lg:text-[3.25rem]">
            The Future of Renewables is Here
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-600">
            Metris is the AI-native operating system for renewable owners and operators.
            Integrate your energy data, design powerful workflows and deploy AI.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="https://calendly.com/natashaljones-book/"
              className="inline-flex items-center rounded-lg bg-brand-primary px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-600"
            >
              Book A Call
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

