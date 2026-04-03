const aboutLinks = [
  "AI Visibility Guide",
  "What We Do",
  "How We Work",
  "Portfolio",
  "Who We Are",
  "Resource Hub",
  "Let's Connect",
];

const serviceLinks = [
  "The Visibility Blueprint",
  "SEO & Content Strategy",
  "AI Visibility & LLM Discovery",
  "Website Design & Development",
  "Brand Voice Architecture",
  "Branding & Logo Design",
  "Email Marketing Campaigns",
];

const locations = [
  "SEO Agency in Bend Oregon",
  "Portland OR Digital Marketing",
  "Coeur d'Alene ID Digital Marketing",
];

function SocialIcon({ label, path }: { label: string; path: string }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="text-white/60 hover:text-white transition-colors duration-200"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d={path} />
      </svg>
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-1 mb-6">
              <span className="text-white text-2xl font-script">Just</span>
              <span className="text-white text-base font-display font-bold tracking-wide">By Design</span>
            </div>
            <h4 className="font-sans font-semibold text-white/60 text-xs uppercase tracking-widest mb-4">About</h4>
            <ul className="space-y-2">
              {aboutLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="font-sans text-white/70 text-sm hover:text-white transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-sans font-semibold text-white/60 text-xs uppercase tracking-widest mb-4">Services</h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="font-sans text-white/70 text-sm hover:text-white transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans font-semibold text-white/60 text-xs uppercase tracking-widest mb-4">Contact</h4>
            <p className="font-sans text-white/70 text-sm mb-1">
              Phone / Text:
            </p>
            <a href="tel:5415263406" className="font-sans text-white font-semibold text-sm hover:text-brand-coral transition-colors mb-6 block">
              541-526-3406
            </a>
            {/* Social Icons */}
            <div className="flex gap-4 mb-6">
              {/* Facebook */}
              <SocialIcon label="Facebook" path="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              {/* Instagram */}
              <SocialIcon label="Instagram" path="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              {/* LinkedIn */}
              <SocialIcon label="LinkedIn" path="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              {/* Twitter/X */}
              <SocialIcon label="Twitter" path="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </div>
            <a href="#contact" className="btn-coral text-sm px-5 py-2.5">
              Book A Discovery Call
            </a>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-sans font-semibold text-white/60 text-xs uppercase tracking-widest mb-4">Locations</h4>
            <ul className="space-y-2">
              {locations.map((loc) => (
                <li key={loc}>
                  <a href="#" className="font-sans text-white/70 text-sm hover:text-white transition-colors duration-200">
                    {loc}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 space-y-2 text-center">
          <p className="font-sans text-white/50 text-xs">
            © 2026 Just By Design Digital Marketing Agency – All Rights Reserved
            {" "}|{" "}
            <a href="#" className="hover:text-white/80 transition-colors">Privacy Policy</a>
            {" "}|{" "}
            <a href="#" className="hover:text-white/80 transition-colors">Terms of Service</a>
          </p>
          <p className="font-sans text-white/40 text-xs">
            Proudly serving Bend, Portland, Coeur d&apos;Alene and businesses across Oregon, Washington and Idaho.
          </p>
        </div>
      </div>
    </footer>
  );
}
