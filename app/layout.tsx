import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Just By Design | Visibility By Design",
  description:
    "Just By Design helps businesses clarify their brand, strengthen their websites, and grow through strategic design, SEO, and AI-visibility consulting.",
  keywords:
    "digital marketing, SEO, web design, Bend Oregon, AI visibility, brand strategy",
  openGraph: {
    title: "Just By Design | Visibility By Design",
    description:
      "Just By Design helps businesses clarify their brand, strengthen their websites, and grow through strategic design, SEO, and AI-visibility consulting.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;0,900;1,400;1,700&family=Dancing+Script:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-white text-brand-dark">
        {children}
      </body>
    </html>
  );
}
