/*
 * ContattiSection — L'Accademia di Savona
 * Design: Layout due colonne — info a sinistra, mappa a destra
 * Mappa: Google Maps embed in stile grayscale
 */
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Facebook } from 'lucide-react';

export default function ContattiSection() {
  return (
    <section id="contatti" className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="ornament-line">
            <span className="text-[#C9A065] text-sm">◆</span>
          </div>
          <span
            className="font-script text-3xl text-[#D4A5A5] block mb-2"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            Vieni a trovarci
          </span>
          <h2
            className="font-display text-4xl lg:text-5xl font-600 text-[#1A1A1A]"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            Contatti
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            {/* Sede Savona */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-px bg-[#C9A065]" />
                <span
                  className="font-body text-xs uppercase tracking-[0.2em] text-[#C9A065]"
                  style={{ fontWeight: 600 }}
                >
                  Sede Principale
                </span>
              </div>
              <h3
                className="font-display text-2xl font-600 text-[#1A1A1A] mb-4"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                Savona
              </h3>
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-[#C9A065] mt-0.5 shrink-0" />
                  <div>
                    <div className="font-body text-sm text-[#1A1A1A]" style={{ fontWeight: 500 }}>
                      C.so Tardy & Benech 89r
                    </div>
                    <div className="font-body text-sm text-[#666]">17100 Savona (SV)</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-[#C9A065] shrink-0" />
                  <a
                    href="tel:+393331234567"
                    className="font-body text-sm text-[#1A1A1A] hover:text-[#C9A065] transition-colors"
                    style={{ fontWeight: 500 }}
                  >
                    333 123 4567
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-[#C9A065] shrink-0" />
                  <a
                    href="mailto:crystalnailssavona@gmail.com"
                    className="font-body text-sm text-[#1A1A1A] hover:text-[#C9A065] transition-colors"
                    style={{ fontWeight: 500 }}
                  >
                    crystalnailssavona@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-[#C9A065] shrink-0" />
                  <span className="font-body text-sm text-[#666]">
                    Su appuntamento — contattaci per disponibilità
                  </span>
                </div>
              </div>
            </div>

            {/* Sede Genova */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-px bg-[#C9A065]" />
                <span
                  className="font-body text-xs uppercase tracking-[0.2em] text-[#C9A065]"
                  style={{ fontWeight: 600 }}
                >
                  Seconda Sede
                </span>
              </div>
              <h3
                className="font-display text-2xl font-600 text-[#1A1A1A] mb-3"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                Genova
              </h3>
              <p className="font-body text-sm text-[#666]">
                Contattaci per l'indirizzo esatto della sede di Genova e per 
                verificare la disponibilità dei corsi in questa città.
              </p>
            </div>

            {/* WhatsApp buttons */}
            <div>
              <h4
                className="font-display text-xl font-600 text-[#1A1A1A] mb-4"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                Scrivici su WhatsApp
              </h4>
              <div className="flex flex-col gap-2">
                {[
                  { label: 'Irene', numero: '+39 333 123 4567', link: 'https://wa.me/393331234567' },
                  { label: 'Segreteria', numero: '+39 340 472 1494', link: 'https://wa.me/393404721494' },
                  { label: 'Info Corsi', numero: '+39 351 520 4828', link: 'https://wa.me/393515204828' },
                ].map((wa) => (
                  <a
                    key={wa.numero}
                    href={wa.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg border border-[#ddd] hover:border-[#C9A065] hover:bg-[#F9F0EC] transition-all duration-200 group"
                  >
                    <MessageCircle size={15} className="text-[#25D366]" />
                    <div className="flex-1">
                      <span className="font-body text-sm text-[#1A1A1A] group-hover:text-[#C9A065] transition-colors" style={{ fontWeight: 500 }}>
                        {wa.label}
                      </span>
                      <span className="font-body text-xs text-[#888] ml-2">{wa.numero}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#888] hover:text-[#C9A065] transition-colors"
              >
                <Facebook size={18} />
                <span className="font-body text-sm">L'Accademia</span>
              </a>
              <div className="w-px h-4 bg-[#ddd]" />
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#888] hover:text-[#C9A065] transition-colors"
              >
                <Instagram size={18} />
                <span className="font-body text-sm">Instagram</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-xl overflow-hidden shadow-[0_10px_40px_rgba(201,160,101,0.15)] border border-[#C9A065]/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2876.5!2d8.4773!3d44.3071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12d2a0c4f5e8d1a3%3A0x1234567890abcdef!2sCorsoCso+Tardy+%26+Benech+89r%2C+17100+Savona+SV!5e0!3m2!1sit!2sit!4v1710000000000!5m2!1sit!2sit"
                width="100%"
                height="420"
                style={{ border: 0, filter: 'grayscale(40%) contrast(1.05)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="L'Accademia di Savona — Mappa"
              />
            </div>

            {/* Map overlay card */}
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-[#C9A065]/20 max-w-[200px]">
              <div
                className="font-display text-sm font-600 text-[#1A1A1A] mb-1"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                L'Accademia di Savona
              </div>
              <div className="font-body text-xs text-[#888]">C.so Tardy & Benech 89r</div>
              <div className="flex items-center gap-1 mt-1">
                <div className="w-1.5 h-1.5 rounded-full bg-[#C9A065]" />
                <span className="font-body text-xs text-[#C9A065]" style={{ fontWeight: 500 }}>
                  Beauty Academy
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
