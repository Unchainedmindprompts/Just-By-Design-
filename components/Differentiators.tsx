const pillars = [
  {
    number: "01",
    title: "Strategy Before Execution",
    description:
      "We don't start with tactics or tools. We start by clarifying your message, positioning, and goals — so everything we build has a purpose.",
  },
  {
    number: "02",
    title: "Human-First, AI-Aware",
    description:
      "We design for people first, while structuring content in ways modern search engines and AI tools can understand and recommend.",
  },
  {
    number: "03",
    title: "Authority Over Volume",
    description:
      "More content isn't better content. We focus on clarity, credibility, and depth — building your reputation one strong piece at a time.",
  },
  {
    number: "04",
    title: "Structure That Scales",
    description:
      "We build systems, not one-off deliverables. The work holds up and adapts as platforms, algorithms, and your business evolve.",
  },
  {
    number: "05",
    title: "Long-Term Visibility",
    description:
      "We prioritize sustainable growth over short-term spikes. The goal is to be consistently chosen — not just briefly found.",
  },
];

export default function Differentiators() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl">
            What Sets Our Work Apart
          </h2>
          <p className="font-sans text-gray-600 text-base md:text-lg leading-relaxed">
            These systems are built into every website, strategy, and piece of
            content we deliver.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
          {pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="flex flex-col items-center text-center lg:items-start lg:text-left p-6 rounded-xl border border-gray-100 hover:border-brand-coral/30 hover:shadow-md transition-all duration-200"
            >
              <span className="font-display font-black text-4xl text-brand-coral/30 mb-3 leading-none">
                {pillar.number}
              </span>
              <h3 className="font-display font-semibold text-base text-brand-dark mb-3 leading-snug">
                {pillar.title}
              </h3>
              <p className="font-sans text-gray-600 text-sm leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
