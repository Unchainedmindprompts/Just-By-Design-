"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-brand-teal transition-shadow duration-300 ${
        scrolled ? "shadow-lg" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-1 flex-shrink-0">
            <span className="text-white text-2xl md:text-3xl font-script leading-none">
              Just
            </span>
            <span className="text-white text-lg md:text-xl font-display font-bold tracking-wide leading-none">
              By Design
            </span>
          </div>

          {/* Center: Phone */}
          <div className="hidden md:flex items-center gap-2 text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-brand-coral"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            <span className="text-xs font-sans font-semibold tracking-widest uppercase">
              Call or Text Us: 541.526.3406
            </span>
          </div>

          {/* Right: CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 bg-brand-coral text-white text-sm font-sans font-semibold px-5 py-2.5 rounded hover:bg-brand-coral-dark transition-colors duration-200"
            >
              Let&apos;s Chat
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white p-1.5 rounded hover:bg-white/10 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="bg-brand-teal border-t border-white/20 md:hidden">
          <div className="px-4 py-4 space-y-3">
            <div className="flex items-center gap-2 text-white py-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-brand-coral" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-sm font-sans font-semibold tracking-wide">Call or Text: 541.526.3406</span>
            </div>
            {["What We Do", "How We Work", "Portfolio", "Who We Are", "Let's Connect"].map((item) => (
              <a
                key={item}
                href="#"
                className="block text-white/90 hover:text-white font-sans text-sm py-2 border-b border-white/10 last:border-0 transition-colors"
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              className="btn-coral w-full justify-center mt-2 text-sm"
              onClick={() => setMenuOpen(false)}
            >
              Let&apos;s Chat →
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
