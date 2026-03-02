import Link from "next/link";

const capabilities = [
  {
    title: "Choose AI agent",
    description:
      "Start with the right context. Each agent is designed for a specific workflow, so answers and outcomes stay consistent with your processes.",
  },
  {
    title: "Ask anything",
    description:
      "Ask questions about your portfolio data and documentation in plain English and get answers you can trust.",
  },
  {
    title: "From reactive to proactive management",
    description:
      "Our platform uses Machine Learning to spot underperformance issues before they cost you",
  },
  {
    title: "Fix Faults Faster",
    description:
      "Our AI Assistant is always-on and can handle complex, multi-stakeholder scheduling.",
  },
  {
    title: "Never miss a deadline",
    description:
      "Upload 100s of project documents. Volta AI extracts key terms, obligations and deadlines and turns them into structured workflows and tasks.",
  },
  {
    title: "Go from data to Done...",
    description:
      "Automate work without losing control. Move from document to data to done in a single flow.",
  },
];

export function PlatformIntelligence() {
  return (
    <section className="bg-[#1E1B4B]">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            AI-native Operations
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Work with a co-pilot you can trust to analyse your data, identify issues and
            schedule call-outs
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm shadow-black/20 backdrop-blur-sm"
            >
              <h3 className="text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-white/70">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link
            href="https://calendly.com/natashaljones-book/"
            className="inline-flex items-center rounded-lg bg-white px-6 py-3 text-sm font-medium text-neutral-900 shadow-sm transition hover:bg-neutral-100"
          >
            Explore MetrisAI
          </Link>
        </div>
      </div>
    </section>
  );
}

