/*
 * CrystalNailsSection — L'Accademia di Savona
 * Design: Sfondo bianco con accenti oro, layout asimmetrico
 * Sezione: Distributore Ufficiale Crystal Nails Liguria
 */
import { motion } from 'framer-motion';
import { Award, ShoppingBag, Star, MessageCircle, CheckCircle } from 'lucide-react';

const PRODUCTS_IMAGE = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663437136037/GVJARy3VeC9awsRU4NoHkD/crystal-nails-products-6HikEUFVgna8RHXvqnZyQn.webp';

const prodotti = [
  'Semipermanenti Crystalac',
  'Gel costruttore Xtreme',
  'Top coat e base coat',
  'Accessori nail art',
  'Strumenti professionali',
  'Kit completi per corsi',
];

export default function CrystalNailsSection() {
  return (
    <section
      id="crystal-nails"
      className="py-28 lg:py-32 bg-white overflow-hidden"
    >
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-24 lg:mb-16"
        >
          <div className="ornament-line">
            <span className="text-[#C9A065] text-sm">◆</span>
          </div>
          <span
            className="font-script text-3xl text-[#D4A5A5] block mb-2"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            Partner ufficiale
          </span>
          <h2
            className="font-display text-4xl lg:text-5xl font-600 text-[#1A1A1A]"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            Crystal Nails
          </h2>
        </motion.div>

        {/* Main Content */}
        <div className="flex flex-col lg:grid lg:grid-cols-[45%_55%] gap-28 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Background decoration */}
            <div
              className="absolute -inset-4 rounded-2xl"
              style={{ background: 'linear-gradient(135deg, rgba(201,160,101,0.08) 0%, rgba(249,240,236,0.5) 100%)' }}
            />
            <div className="relative rounded-xl overflow-hidden shadow-[0_20px_60px_rgba(201,160,101,0.2)]">
              <img
                src={PRODUCTS_IMAGE}
                alt="Prodotti Crystal Nails — L'Accademia di Savona"
                className="w-full h-auto object-cover"
                style={{ aspectRatio: '4/3' }}
              />
            </div>

            {/* Official Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-5 -right-5 bg-[#2C1810] rounded-xl p-4 shadow-xl text-center"
            >
              <Award size={20} className="text-[#C9A065] mx-auto mb-1" />
              <div
                className="font-body text-white text-xs uppercase tracking-wider"
                style={{ fontWeight: 700, fontSize: '0.6rem' }}
              >
                Distributore
              </div>
              <div
                className="font-body text-[#C9A065] text-xs uppercase tracking-wider"
                style={{ fontWeight: 700, fontSize: '0.6rem' }}
              >
                Ufficiale Liguria
              </div>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-10 lg:gap-6"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#F9F0EC] border border-[#C9A065]/30 rounded-full px-4 py-2 self-start">
              <Award size={14} className="text-[#C9A065]" />
              <span
                className="font-body text-xs uppercase tracking-[0.15em] text-[#C9A065]"
                style={{ fontWeight: 600 }}
              >
                Distributore Ufficiale Crystal Nails Liguria
              </span>
            </div>

            <div>
              <h3
                className="font-display text-3xl lg:text-4xl font-600 text-[#1A1A1A] mb-2"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                The Nail Innovator
              </h3>
              <div className="w-12 h-0.5 bg-[#C9A065] mb-4" />
            </div>

            <p className="font-body text-base text-[#555] leading-relaxed">
              Crystal Nails è il brand di riferimento mondiale per i professionisti del nail art. 
              Con oltre 30 anni di innovazione, offre prodotti di altissima qualità utilizzati 
              dalle migliori nail artist del mondo.
            </p>

            <p className="font-body text-base text-[#555] leading-relaxed">
              Come <strong className="text-[#1A1A1A]">Distributori Ufficiali per la Liguria</strong>, 
              garantiamo l'accesso diretto a tutta la gamma Crystal Nails: dalle semipermanenti 
              Crystalac ai gel costruttori, dagli accessori decorativi agli strumenti professionali.
            </p>

            {/* Products list */}
            <div>
              <span
                className="font-body text-xs uppercase tracking-[0.15em] text-[#888] block mb-3"
                style={{ fontWeight: 600 }}
              >
                Prodotti disponibili
              </span>
              <div className="grid grid-cols-2 gap-2">
                {prodotti.map((p) => (
                  <div key={p} className="flex items-center gap-2">
                    <CheckCircle size={13} className="text-[#C9A065] shrink-0" />
                    <span className="font-body text-sm text-[#555]">{p}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stars */}
            <div className="flex items-center gap-2 pt-2">
              {[1,2,3,4,5].map(s => (
                <Star key={s} size={14} className="text-[#C9A065] fill-[#C9A065]" />
              ))}
              <span className="font-body text-sm text-[#888] ml-1">Qualità professionale garantita</span>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-5 lg:gap-3 pt-8 lg:pt-2">
              <a
                href="https://wa.me/393331234567?text=Ciao! Vorrei informazioni sui prodotti Crystal Nails."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex justify-center"
              >
                <ShoppingBag size={14} />
                Acquista i prodotti
              </a>
              <a
                href="https://wa.me/393331234567?text=Ciao! Vorrei informazioni su Crystal Nails."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold inline-flex justify-center"
              >
                <MessageCircle size={14} />
                Richiedi info
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
