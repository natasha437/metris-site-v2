export function Integrations() {
  return (
    <section className="bg-neutral-50">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Real-time data that stays in sync
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Connect your devices and systems to Metris to eliminate manual data entry and
            spreadsheets
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 12 }).map((_, index) => (
            <div
              key={index}
              className="flex h-24 items-center justify-center rounded-xl border border-neutral-200 bg-white text-xs font-medium text-neutral-500"
            >
              Integration
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

