import Header from "../components/sections/header";
import HeroSection from "../components/sections/hero-section";
import EventTicker from "../components/sections/event-ticker";
import AboutSection from "../components/sections/about-section";
import GallerySection from "../components/sections/gallery-section";
import ServicesSection from "../components/sections/services-section";
import ContactSection from "../components/sections/contact-section";
import SiteFooter from "../components/sections/site-footer";

export default function Home() {
  return (
    <main id="home">
      <Header />

      <HeroSection />

      <EventTicker />

      <AboutSection />

      <GallerySection />

      <ServicesSection />

      <ContactSection />

      <SiteFooter />
    </main>
  );
}
