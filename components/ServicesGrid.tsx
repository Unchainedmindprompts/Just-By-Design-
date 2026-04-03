const services = [
  {
    icon: "🏗️",
    title: "Brand Voice Architecture",
    description:
      "Clarity before content. We define how your brand sounds, speaks, and shows up — so every message feels consistent and intentional.",
  },
  {
    icon: "🎨",
    title: "Branding & Visual Identity",
    description:
      "Build a brand people recognize and remember. We define your visual identity and brand voice to create a cohesive presence.",
  },
  {
    icon: "💻",
    title: "Website Design and Digital Experience",
    description:
      "Your website is your authority hub. We design sites that communicate clearly, load fast, and earn trust from the first visit.",
  },
  {
    icon: "📈",
    title: "Content, SEO, and Optimization",
    description:
      "Visibility that lasts longer than trends. We create structured, authoritative content that ranks and resonates.",
  },
  {
    icon: "🤖",
    title: "AI Visibility and LLM Discovery",
    description:
      "Positioning your business to be understood, cited, and recommended by AI-driven search tools and large language models.",
  },
  {
    icon: "📧",
    title: "Email Marketing and Automation",
    description:
      "Stay relevant without being noisy. We help you communicate thoughtfully with clients and prospects at the right moment.",
  },
  {
    icon: "📱",
    title: "Social Media Strategy and Management",
    description:
      "Consistency across every touchpoint. We align messaging and visuals across platforms to build recognition and trust.",
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="bg-brand-offwhite py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="section-eyebrow">Strategic Services</p>
          <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl">
            How We Help You Grow
          </h2>
          <p className="font-sans text-gray-600 text-base md:text-lg leading-relaxed">
            We partner with businesses at every stage — from building strong
            foundations to scaling visibility and authority.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service) => (
            <div
              key={service.title}
              className="card-shadow p-6 flex flex-col gap-3 group"
            >
              <div className="text-3xl">{service.icon}</div>
              <h3 className="font-display font-semibold text-lg text-brand-dark leading-snug">
                {service.title}
              </h3>
              <p className="font-sans text-gray-600 text-sm leading-relaxed flex-1">
                {service.description}
              </p>
              <a
                href="#contact"
                className="text-brand-coral font-sans font-semibold text-sm hover:text-brand-coral-dark transition-colors duration-200 mt-1"
              >
                Learn More →
              </a>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a href="#contact" className="btn-coral px-10 py-4">
            View All Solutions
          </a>
        </div>
      </div>
    </section>
  );
}
