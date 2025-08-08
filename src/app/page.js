import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import FeaturesSection from "../components/FeaturesSection";
import PortfolioSection from "../components/PortfolioSection";
import TestimonialSection from "../components/TestimonialSection";
import PricingSection from "../components/PricingSection";
import FaqSection from "../components/FaqSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import AnimatedStats from "../components/AnimatedStats";
import ParallaxSection from "../components/ParallaxSection";
import LiveChat from "../components/LiveChat";
import Preloader from "../components/Preloader";
import ScrollProgress from "../components/ScrollProgress";
import InteractiveFaqSection from "../components/InteractiveFaqSection";
import ImageGallery from "../components/ImageGallery";
import CookieConsent from "../components/CookieConsent";

export default function Home() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Navbar />
      <main>
        <section id="home">
          <HeroSection />
        </section>
        <section id="features">
          <FeaturesSection />
        </section>
        <AnimatedStats />
        <section id="portfolio">
          <PortfolioSection />
        </section>
        <ImageGallery />
        <ParallaxSection />
        <TestimonialSection />
        <section id="pricing">
          <PricingSection />
        </section>
        <FaqSection />
        <InteractiveFaqSection />
        <section id="contact">
          <ContactSection />
        </section>
      </main>
      <Footer />
      <ScrollToTop />
      <LiveChat />
      <CookieConsent />
    </>
  );
}
