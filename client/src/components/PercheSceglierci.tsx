/*
 * PercheSceglierci — L'Accademia di Savona
 * Design: Sfondo rosa nude, grid asimmetrica, icone Lucide
 * Animazioni: scroll staggered con Framer Motion
 */
import { motion } from 'framer-motion';
import {
  Calendar, Award, Users, Star, FileCheck, Gift, CreditCard,
  Home, Clock, ThumbsUp, MapPin, Gem
} from 'lucide-react';

const punti = [
  {
    icon: Calendar,
    titolo: 'Dal 2012',
    descrizione: 'Oltre 12 anni di esperienza nella formazione professionale nail art in Liguria.',
  },
  {
    icon: Award,
    titolo: 'Distributore Crystal Nails',
    descrizione: 'Unico distributore ufficiale Crystal Nails per la Liguria. Prodotti top di gamma.',
  },
  {
    icon: Star,
    titolo: 'Master Certificate',
    descrizione: 'Tutte le nostre insegnanti sono master professioniste certificate di alto livello.',
  },
  {
    icon: Users,
    titolo: 'Piccoli Gruppi',
    descrizione: 'Formazione personalizzata in piccoli gruppi per garantire attenzione individuale.',
  },
  {
    icon: FileCheck,
    titolo: '2 Attestati Inclusi',
    descrizione: 'Ogni corso include 2 attestati di partecipazione e competenza riconosciuti.',
  },
  {
    icon: Gift,
    titolo: 'Kit Prodotti Incluso',
    descrizione: 'Ogni corso include un kit di prodotti Crystal Nails per iniziare subito a lavorare.',
  },
  {
    icon: CreditCard,
    titolo: 'Pagamenti Rateali',
    descrizione: 'Possibilità di pagamento rateale per rendere la formazione accessibile a tutti.',
  },
  {
    icon: Home,
    titolo: 'Nel Tuo Salone',
    descrizione: 'Organizziamo corsi direttamente nel tuo salone per te e il tuo staff.',
  },
  {
    icon: Clock,
    titolo: 'Date Personalizzabili',
    descrizione: 'Date flessibili su richiesta per adattarsi alle tue esigenze lavorative.',
  },
  {
    icon: ThumbsUp,
    titolo: '100% Recensioni Positive',
    descrizione: '109 recensioni su Facebook, tutte positive. La qualità parla da sola.',
  },
  {
    icon: MapPin,
    titolo: '2 Sedi',
    descrizione: 'Sedi a Savona e Genova per coprire tutta la Liguria con facilità.',
  },
  {
    icon: Gem,
    titolo: 'Qualità Premium',
    descrizione: 'Standard formativi di eccellenza, materiali professionali, risultati garantiti.',
  },
];

export default function PercheSceglierci() {
  return (
    <section
      id="perche-sceglierci"
      className="py-24 lg:py-32 grain-texture relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #F9F0EC 0%, #f2e6df 50%, #F9F0EC 100%)' }}
    >
      <div className="container relative z-10">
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
            La nostra differenza
          </span>
          <h2
            className="font-display text-4xl lg:text-5xl font-600 text-[#1A1A1A] mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            Perché Scegliere
            <br />
            <span className="italic text-[#C9A065]">L'Accademia</span>
          </h2>
          <p className="font-body text-base text-[#666] max-w-xl mx-auto">
            Non siamo solo una scuola. Siamo il tuo punto di partenza verso una 
            carriera professionale di successo nel mondo nail art.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {punti.map((punto, i) => {
            const Icon = punto.icon;
            return (
              <motion.div
                key={punto.titolo}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.07 }}
                className="bg-white rounded-xl p-5 border border-[#C9A065]/10 shadow-sm hover:shadow-[0_8px_30px_rgba(201,160,101,0.15)] hover:-translate-y-1 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-10 h-10 rounded-lg bg-[#F9F0EC] flex items-center justify-center mb-4">
                  <Icon size={18} className="text-[#C9A065]" />
                </div>

                {/* Content */}
                <h3
                  className="font-display text-lg font-600 text-[#1A1A1A] mb-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                >
                  {punto.titolo}
                </h3>
                <p className="font-body text-sm text-[#666] leading-relaxed">
                  {punto.descrizione}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mt-16"
        >
          <div
            className="inline-block border border-[#C9A065]/30 rounded-2xl px-8 py-6"
            style={{ background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(10px)' }}
          >
            <p
              className="font-display text-2xl lg:text-3xl italic text-[#1A1A1A] mb-2"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              "Non è solo formazione. È una scelta che cambia le cose."
            </p>
            <span
              className="font-body text-sm text-[#C9A065] uppercase tracking-wider"
              style={{ fontWeight: 600 }}
            >
              — Irene, Fondatrice
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
