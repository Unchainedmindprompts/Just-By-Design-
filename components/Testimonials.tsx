"use client";

import { useRef } from "react";

const testimonials = [
  {
    quote:
      "Working with Justine was a pleasure from start to finish. She transformed my website into a modern, polished, and professional space that truly reflects my brand.",
    name: "Tammy A.",
  },
  {
    quote:
      "Our website revamp turned out SO GOOD!! I could not be happier with our experience, from start to finish. Highly recommend Just By Design!",
    name: "Alison G.",
  },
  {
    quote:
      "Justine's forward-thinking approach and profound insight into modern marketing, particularly its intersection with AI, have been a game-changer for our business.",
    name: "Mark A.",
  },
  {
    quote:
      "Just By Design did an amazing job redesigning and launching our website! Modern, user-friendly, and exactly what we needed to move the business forward.",
    name: "Molly B.",
  },
  {
    quote:
      "Justine did a fantastic job — it looks very professional and has really helped increase my business. I couldn't be more pleased with the results.",
    name: "Keri D.",
  },
  {
    quote:
      "Working with Justine at Just By Design was a 10/10 experience. She worked quickly, had great ideas, and delivered exactly what I envisioned.",
    name: "Rachel T.",
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5 text-yellow-400 mb-3">
      {[...Array(5)].map((_, i) => (
        <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "right" ? 320 : -320, behavior: "smooth" });
  };

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl md:text-4xl text-brand-dark font-bold mb-4">
            Don&apos;t take our word for it&hellip;
          </h2>
          <div className="inline-flex items-center gap-2 bg-brand-offwhite rounded-full px-5 py-2 border border-yellow-200">
            <div className="flex gap-0.5 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="font-sans font-semibold text-sm text-gray-700">5.0 Google Reviews</span>
          </div>
        </div>

        {/* Scroll row */}
        <div className="relative">
          {/* Left arrow */}
          <button
            onClick={() => scroll("left")}
            className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-200 shadow-md rounded-full p-2 hover:bg-brand-offwhite transition-colors hidden md:flex"
            aria-label="Scroll left"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto pb-4 scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="flex-shrink-0 w-72 sm:w-80 card-shadow p-6 flex flex-col"
              >
                <StarRating />
                <p className="font-sans text-gray-600 text-sm leading-relaxed italic flex-1 mb-4">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="font-sans font-bold text-brand-dark text-sm">— {t.name}</p>
              </div>
            ))}
          </div>

          {/* Right arrow */}
          <button
            onClick={() => scroll("right")}
            className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-200 shadow-md rounded-full p-2 hover:bg-brand-offwhite transition-colors hidden md:flex"
            aria-label="Scroll right"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
