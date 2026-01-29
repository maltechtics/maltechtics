import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import ServicesSection from '@/components/ServicesSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import PaymentSection from '@/components/PaymentSection';
import ContactSection from '@/components/ContactSection';
import SocialLinks from '@/components/SocialLinks';
import LoadingScreen from '@/components/LoadingScreen';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import AcademySection from '@/components/AcademySection';

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for assets
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      <div className={`min-h-screen bg-background text-foreground transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Navigation />
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ServicesSection />
        <AcademySection />
        <TestimonialsSection />
        <PaymentSection />
        <FAQSection />
        <ContactSection />
        <SocialLinks />
        <Footer />
        <BackToTop />
      </div>
    </>
  );
};

export default Index;
