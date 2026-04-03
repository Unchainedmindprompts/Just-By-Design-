import Image from "next/image";

const posts = [
  {
    date: "Feb 25, 2026",
    title: "How to Improve Your Google Maps Ranking",
    excerpt:
      "For businesses in Bend, Central Oregon, and nationwide, your Google Maps ranking matters more than you think. Here's what you can do to move up.",
    image: "https://placehold.co/600x400/2d4e4e/ffffff?text=Blog+Post+1",
  },
  {
    date: "Feb 18, 2026",
    title: "Your Competitor Didn't Get Better. They Got Found.",
    excerpt:
      "If a competitor recently started winning business that used to come to you, chances are they didn't become better — they became easier to find.",
    image: "https://placehold.co/600x400/1a3a3a/ffffff?text=Blog+Post+2",
  },
  {
    date: "Jan 19, 2026",
    title: "Why So Many Business Websites Fail After Launch",
    excerpt:
      "Launching a new website should feel like a win. But for many business owners, the leads don't come — and the silence is deafening.",
    image: "https://placehold.co/600x400/3a5e5e/ffffff?text=Blog+Post+3",
  },
];

export default function BlogGrid() {
  return (
    <section className="bg-brand-offwhite py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl text-brand-dark font-bold">
            New + Noteworthy
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.title} className="card-shadow overflow-hidden group">
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  unoptimized
                />
              </div>
              <div className="p-6">
                <p className="font-sans text-xs text-brand-coral font-semibold uppercase tracking-widest mb-2">
                  {post.date}
                </p>
                <h3 className="font-display font-bold text-lg text-brand-dark leading-snug mb-3">
                  {post.title}
                </h3>
                <p className="font-sans text-gray-600 text-sm leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <a
                  href="#"
                  className="font-sans text-brand-coral font-semibold text-sm hover:text-brand-coral-dark transition-colors duration-200"
                >
                  Read More →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
