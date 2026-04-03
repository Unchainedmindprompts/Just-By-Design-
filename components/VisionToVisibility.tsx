import Image from "next/image";

export default function VisionToVisibility() {
  return (
    <section className="bg-brand-offwhite py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative w-full max-w-lg rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://placehold.co/600x500/2d4e4e/ffffff?text=Vision+Image"
                alt="From Vision to Visibility"
                width={600}
                height={500}
                className="w-full h-auto"
                unoptimized
              />
            </div>
          </div>

          {/* Right: Text */}
          <div>
            <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl">
              From Vision to Visibility
            </h2>
            <p className="font-sans text-gray-600 text-base md:text-lg leading-relaxed mb-8">
              At Just By Design, we don&apos;t just make things look good — we make
              them work hard for your business. Through strategic branding,
              custom websites, and results-driven digital marketing, we help you
              stand out, connect with your audience, and grow with confidence.
            </p>
            <a href="#contact" className="btn-coral">
              Let&apos;s Talk →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
