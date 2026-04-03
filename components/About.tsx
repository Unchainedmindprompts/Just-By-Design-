import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <p className="section-eyebrow">About</p>
            <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl">
              Not Just Marketing. Structural Visibility for Humans and AI.
            </h2>
            <p className="text-gray-600 font-sans text-base md:text-lg leading-relaxed mb-5">
              Just By Design is a Bend, Oregon digital marketing and web design
              agency helping businesses launch, grow, and strengthen their online
              visibility. We work with established companies and emerging brands
              to build digital foundations designed for how people and AI
              discover businesses today.
            </p>
            <p className="text-gray-600 font-sans text-base md:text-lg leading-relaxed mb-8">
              With more than two decades of experience, we focus on what
              actually moves the needle: clarity, consistency, and trust —
              because clarity is the advantage.
            </p>
            <a href="#contact" className="btn-coral">
              Explore Solutions →
            </a>
          </div>

          {/* Right: Image + Badge */}
          <div className="flex flex-col items-center lg:items-start gap-4">
            <div className="relative w-full max-w-lg rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://placehold.co/600x500/2d4e4e/ffffff?text=About+Image"
                alt="About Just By Design"
                width={600}
                height={500}
                className="w-full h-auto"
                unoptimized
              />
            </div>
            {/* Badge */}
            <div className="flex items-center gap-3 bg-brand-offwhite border border-yellow-200 rounded-xl px-4 py-3 shadow-sm max-w-lg w-full">
              <span className="text-2xl">⭐</span>
              <p className="text-sm font-sans text-gray-700 leading-snug">
                <span className="font-semibold">Recognized by DesignRush</span> as one of the
                top SEO agencies to hire in 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
