/*
 * Navbar — L'Accademia di Savona
 * Design: Transparent → white with shadow on scroll
 * Layout: Logo centrato, voci menu ai lati (simmetrico)
 * Font: DM Sans uppercase letterspaced per le voci
 */
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';

const navLeft = [
  { label: 'Chi Siamo', href: '#chi-siamo' },
  { label: 'Corsi', href: '#corsi' },
  { label: 'Calendario', href: '#calendario' },
];

const navRight = [
  { label: 'Crystal Nails', href: '#crystal-nails' },
  { label: 'Galleria', href: '#galleria' },
  { label: 'Contatti', href: '#contatti' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(201,160,101,0.12)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-20">
            {/* Left Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLeft.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className={`font-body text-xs font-500 uppercase tracking-[0.12em] transition-colors duration-300 hover:text-[#C9A065] ${
                    scrolled ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]'
                  }`}
                  style={{ fontWeight: 500 }}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Center Logo */}
            <button
              onClick={() => handleNavClick('#hero')}
              className="flex flex-col items-center gap-0.5 group"
            >
              <span
                className="font-display text-2xl font-600 tracking-wide text-[#1A1A1A] group-hover:text-[#C9A065] transition-colors duration-300"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                L'Accademia
              </span>
              <span
                className="font-body text-[0.6rem] uppercase tracking-[0.25em] text-[#C9A065]"
                style={{ fontWeight: 500 }}
              >
                Beauty Academy · ESTB 2012
              </span>
            </button>

            {/* Right Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navRight.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className="font-body text-xs font-500 uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors duration-300 hover:text-[#C9A065]"
                  style={{ fontWeight: 500 }}
                >
                  {item.label}
                </button>
              ))}
              <a
                href="tel:+393924983127"
                className="hidden xl:flex items-center gap-2 btn-gold text-xs py-2 px-4"
              >
                <Phone size={12} />
                Prenota
              </a>
            </nav>

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden p-2 text-[#1A1A1A]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-0 right-0 z-40 bg-white/98 backdrop-blur-md shadow-lg border-t border-[#C9A065]/20"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
              {[...navLeft, ...navRight].map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className="text-left font-body text-sm uppercase tracking-[0.12em] text-[#1A1A1A] hover:text-[#C9A065] transition-colors py-2 border-b border-[#F9F0EC]"
                  style={{ fontWeight: 500 }}
                >
                  {item.label}
                </button>
              ))}
              <a
                href="https://wa.me/393924983127"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold text-center mt-2"
              >
                Scrivici su WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
