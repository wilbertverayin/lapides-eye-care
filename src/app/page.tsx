import Header from "@/components/header";
import HeroSection from "@/components/sections/hero-section";
import AboutSection from "@/components/sections/about-section";
import ServicesSection from "@/components/sections/services-section";
import WhyChooseUsSection from "@/components/sections/why-choose-us-section";
import ScheduleSection from "@/components/sections/schedule-section";
import FaqSection from "@/components/sections/faq-section";
import ContactSection from "@/components/sections/contact-section";
import Footer from "@/components/footer";
import { MarqueeBand } from "@/components/sections/marquee-band";
import { MobileBookingBar } from "@/components/mobile-booking-bar";
import { services } from "@/lib/site";

const locations = [
  "PERC, Ermita",
  "Ideal Vision Center, SM MOA",
  "Maxicare Cubao",
  "Maxicare Metroeast",
  "Maxicare Hemady",
  "Maxicare VV Soliven",
  "Maxicare Otis",
];

export default function Home() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-background">
      <Header />
      <main id="main" className="flex-1">
        <HeroSection />
        <MarqueeBand label="Services" items={services.map((s) => s.title)} tone="signal" speed={0.8} />
        <AboutSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <MarqueeBand label="Clinic locations" items={locations} tone="paper" speed={0.7} size="md" />
        <ScheduleSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <MobileBookingBar />
    </div>
  );
}
