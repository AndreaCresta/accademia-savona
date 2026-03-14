/*
 * Footer — L'Accademia di Savona
 * Design: Sfondo #2C1810 (marrone scuro), testo bianco/oro
 * Contenuto: Logo, tagline, link sezioni, contatti, social, badge Crystal Nails
 */
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, Facebook, Heart, Award } from 'lucide-react';

const linkSezioni = [
  { label: 'Chi Siamo', href: '#chi-siamo' },
  { label: 'I Nostri Corsi', href: '#corsi' },
  { label: 'Calendario', href: '#calendario' },
  { label: 'Crystal Nails', href: '#crystal-nails' },
  { label: 'Galleria', href: '#galleria' },
  { label: 'Testimonianze', href: '#testimonianze' },
  { label: 'Prenota', href: '#prenota' },
  { label: 'Contatti', href: '#contatti' },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer
      id="footer"
      style={{ background: 'linear-gradient(135deg, #2C1810 0%, #1a0f08 100%)' }}
      className="text-white"
    >
      {/* Top section */}
      <div className="container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <div
                className="font-display text-3xl font-600 text-white mb-1"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                L'Accademia
              </div>
              <div
                className="font-body text-xs uppercase tracking-[0.25em] text-[#C9A065]"
                style={{ fontWeight: 500 }}
              >
                Beauty Academy · ESTB 2012
              </div>
            </div>
            <p className="font-body text-sm text-[#aaa] leading-relaxed mb-5">
              Dal 2012 formiamo le migliori nail artist di Liguria. 
              Professionalità, passione e qualità in ogni corso.
            </p>

            {/* Crystal Nails Badge */}
            <div className="inline-flex items-center gap-2 border border-[#C9A065]/40 rounded-lg px-3 py-2">
              <Award size={14} className="text-[#C9A065]" />
              <div>
                <div
                  className="font-body text-xs text-[#C9A065] uppercase tracking-wider"
                  style={{ fontWeight: 700, fontSize: '0.6rem' }}
                >
                  Distributore Ufficiale
                </div>
                <div
                  className="font-body text-xs text-white"
                  style={{ fontWeight: 500, fontSize: '0.65rem' }}
                >
                  Crystal Nails · Liguria
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="font-body text-xs uppercase tracking-[0.2em] text-[#C9A065] mb-5"
              style={{ fontWeight: 700 }}
            >
              Navigazione
            </h4>
            <ul className="flex flex-col gap-2.5">
              {linkSezioni.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="font-body text-sm text-[#ccc] hover:text-[#C9A065] transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Corsi */}
          <div>
            <h4
              className="font-body text-xs uppercase tracking-[0.2em] text-[#C9A065] mb-5"
              style={{ fontWeight: 700 }}
            >
              I Nostri Corsi
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                'Infinity Pack',
                'Expert Pack',
                'Laminazione Ciglia',
                'Salon Trend',
                'DOLLS Masterclass',
                'Xtreme Shapes',
              ].map((corso) => (
                <li key={corso}>
                  <button
                    onClick={() => handleNavClick('#corsi')}
                    className="font-body text-sm text-[#ccc] hover:text-[#C9A065] transition-colors text-left"
                  >
                    {corso}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contatti */}
          <div>
            <h4
              className="font-body text-xs uppercase tracking-[0.2em] text-[#C9A065] mb-5"
              style={{ fontWeight: 700 }}
            >
              Contatti
            </h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2.5">
                <MapPin size={14} className="text-[#C9A065] mt-0.5 shrink-0" />
                <div>
                  <div className="font-body text-sm text-[#ccc]">C.so Tardy & Benech 89r</div>
                  <div className="font-body text-sm text-[#ccc]">17100 Savona (SV)</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={14} className="text-[#C9A065] shrink-0" />
                <a
                  href="tel:+393924983127"
                  className="font-body text-sm text-[#ccc] hover:text-[#C9A065] transition-colors"
                >
                  392 498 3127
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={14} className="text-[#C9A065] shrink-0" />
                <a
                  href="mailto:crystalnailssavona@gmail.com"
                  className="font-body text-xs text-[#ccc] hover:text-[#C9A065] transition-colors break-all"
                >
                  crystalnailssavona@gmail.com
                </a>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#ccc] hover:text-[#C9A065] hover:border-[#C9A065] transition-all"
              >
                <Facebook size={14} />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#ccc] hover:text-[#C9A065] hover:border-[#C9A065] transition-all"
              >
                <Instagram size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/10" />

      {/* Bottom */}
      <div className="container py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-[#666]">
            © {new Date().getFullYear()} L'Accademia di Savona – Beauty Academy. Tutti i diritti riservati.
          </p>
          <p className="font-body text-xs text-[#666] flex items-center gap-1">
            Fatto con <Heart size={10} className="text-[#C9A065]" /> in Liguria
          </p>
        </div>
      </div>
    </footer>
  );
}
