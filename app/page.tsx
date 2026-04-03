import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import About from "@/components/About";
import AIVisibilityBanner from "@/components/AIVisibilityBanner";
import ServicesGrid from "@/components/ServicesGrid";
import Differentiators from "@/components/Differentiators";
import CTABanner from "@/components/CTABanner";
import VisionToVisibility from "@/components/VisionToVisibility";
import Testimonials from "@/components/Testimonials";
import BlogGrid from "@/components/BlogGrid";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20">
        <HeroCarousel />
        <About />
        <AIVisibilityBanner />
        <ServicesGrid />
        <Differentiators />
        <CTABanner />
        <VisionToVisibility />
        <Testimonials />
        <BlogGrid />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
