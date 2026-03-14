/*
 * Home — L'Accademia di Savona
 * Design: Luxury Beauty Editorial
 * Stack: React + Framer Motion + GSAP + Lenis + Swiper
 * 
 * Sezioni:
 * 1. Navbar
 * 2. Hero
 * 3. Credenziali Bar
 * 4. Chi Siamo
 * 5. Corsi
 * 6. Calendario
 * 7. Crystal Nails
 * 8. Galleria
 * 9. Perché Sceglierci
 * 10. Testimonianze
 * 11. Prenota
 * 12. Contatti
 * 13. Footer
 * 14. WhatsApp Float
 */
import { useEffect } from 'react';
import Lenis from 'lenis';

import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import CredenzialiBar from '../components/CredenzialiBar';
import ChiSiamo from '../components/ChiSiamo';
import CorsiSection from '../components/CorsiSection';
import CalendarioSection from '../components/CalendarioSection';
import CrystalNailsSection from '../components/CrystalNailsSection';
import GalleriaSection from '../components/GalleriaSection';
import PercheSceglierci from '../components/PercheSceglierci';
import TestimonianzeSection from '../components/TestimonianzeSection';
import PrenotaSection from '../components/PrenotaSection';
import ContattiSection from '../components/ContattiSection';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';

export default function Home() {
  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Navigation */}
      <Navbar />

      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Credenziali Bar */}
      <CredenzialiBar />

      {/* 3. Crystal Nails */}
      <CrystalNailsSection />

      {/* 4. Chi Siamo */}
      <ChiSiamo />

      {/* 5. Corsi */}
      <CorsiSection />

      {/* 6. Calendario */}
      <CalendarioSection />

      {/* 7. Galleria */}
      <GalleriaSection />

      {/* 8. Perché Sceglierci */}
      <PercheSceglierci />

      {/* 9. Testimonianze */}
      <TestimonianzeSection />

      {/* 10. Prenota */}
      <PrenotaSection />

      {/* 11. Contatti */}
      <ContattiSection />

      {/* 12. Footer */}
      <Footer />

      {/* WhatsApp Float + Toast */}
      <WhatsAppFloat />
    </div>
  );
}
