import Link from "next/link";

export function CtaBanner() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:py-28">
        <div className="rounded-3xl bg-[#1E1B4B] px-8 py-14 text-center text-white sm:px-12 lg:px-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            See a live product demo of Metris
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
            See why fast-growing IPPs and O&Ms are switching to Metris, the AI-native
            Operating System.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="https://calendly.com/natashaljones-book/"
              className="inline-flex items-center rounded-lg bg-white px-6 py-3 text-sm font-medium text-neutral-900 shadow-sm transition hover:bg-neutral-100"
            >
              Book A Call
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

