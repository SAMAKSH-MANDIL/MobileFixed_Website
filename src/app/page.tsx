import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { ServicesSection } from "@/components/landing/ServicesSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { TeamBanner } from "@/components/landing/TeamBanner";
import { OffersSection } from "@/components/landing/OffersSection";
import { ProcessSection } from "@/components/landing/ProcessSection";
import { WaterResistantSection } from "../components/landing/WaterResistantSection";
// import { Testimonials } from "@/components/landing/Testimonials";
import { BlogSection } from "@/components/landing/BlogSection";
import { AppCTASection } from "@/components/landing/AppCTASection";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Landing />
    </div>
  );
}

function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <FeaturesSection />
        <TeamBanner />
        <OffersSection />
        <ProcessSection />
        <WaterResistantSection />
        {/* <Testimonials /> */}
        <section id="blogs">
          <BlogSection />
        </section>
        <section id="about">
          <AppCTASection />
        </section>
      </main>
      <Footer />
    </>
  );
}

