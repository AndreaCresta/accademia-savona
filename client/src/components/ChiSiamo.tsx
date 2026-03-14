/*
 * ChiSiamo — L'Accademia di Savona
 * Design: Layout due colonne asimmetriche (55/45), sfondo bianco
 * Animazioni: fade-in scroll con Framer Motion
 */
import { motion } from 'framer-motion';
import { Award, Star, Users } from 'lucide-react';

const ABOUT_IMAGE = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663437136037/GVJARy3VeC9awsRU4NoHkD/about-irene-7FDL2L3ij8QqJNhdA5SNZv.webp';
const CLASSROOM_IMAGE = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663437136037/GVJARy3VeC9awsRU4NoHkD/academy-classroom-VWT9DvXsQa6qS2abBsm9bj.webp';

export default function ChiSiamo() {
  return (
    <section id="chi-siamo" className="py-28 lg:py-32 bg-white overflow-hidden">
      <div className="container">
        {/* Section Header */}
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
            La nostra storia
          </span>
          <h2
            className="font-display text-4xl lg:text-5xl font-600 text-[#1A1A1A]"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            Chi Siamo
          </h2>
        </motion.div>

        {/* Main content — Irene */}
        <div className="flex flex-col lg:grid lg:grid-cols-[55%_45%] gap-28 lg:gap-16 items-center mb-32 lg:mb-24">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-10 lg:gap-6"
          >
            <div>
              <span
                className="font-body text-xs uppercase tracking-[0.2em] text-[#C9A065] block mb-3"
                style={{ fontWeight: 600 }}
              >
                La Fondatrice
              </span>
              <h3
                className="font-display text-3xl lg:text-4xl font-600 text-[#1A1A1A] mb-4"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                Irene
              </h3>
              <div className="w-12 h-0.5 bg-[#C9A065] mb-6" />
            </div>

            <p className="font-body text-base text-[#555] leading-relaxed">
              Dal <strong className="text-[#1A1A1A]">2010</strong> Irene organizza formazione nel mondo delle nail art, 
              portando la sua passione e professionalità in ogni corso. Formatrice certificata e nail artist di alto livello, 
              ha costruito nel tempo una rete di professioniste eccellenti in tutta la Liguria.
            </p>

            <p className="font-body text-base text-[#555] leading-relaxed">
              La sua visione è semplice ma potente: la formazione non è solo tecnica, è una 
              <strong className="text-[#1A1A1A]"> trasformazione professionale e personale</strong>. 
              Ogni studentessa che passa per L'Accademia porta con sé non solo competenze, 
              ma una nuova identità professionale.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-10 lg:pt-4 border-t border-[#F9F0EC]">
              {[
                { icon: Award, label: 'Formatrice', sub: 'Certificata' },
                { icon: Star, label: 'Dal 2010', sub: 'Nel settore' },
                { icon: Users, label: 'Liguria', sub: 'Referente' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex flex-col items-center text-center gap-1">
                  <div className="w-8 h-8 rounded-full bg-[#F9F0EC] flex items-center justify-center mb-1">
                    <Icon size={14} className="text-[#C9A065]" />
                  </div>
                  <span
                    className="font-body text-sm font-600 text-[#1A1A1A]"
                    style={{ fontWeight: 600 }}
                  >
                    {label}
                  </span>
                  <span className="font-body text-xs text-[#888]">{sub}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div
              className="absolute -inset-3 rounded-2xl"
              style={{ background: 'linear-gradient(135deg, #F9F0EC 0%, rgba(201,160,101,0.08) 100%)' }}
            />
            <div className="relative rounded-xl overflow-hidden shadow-[0_20px_60px_rgba(201,160,101,0.2)]">
              <img
                src={ABOUT_IMAGE}
                alt="Irene — Fondatrice L'Accademia di Savona"
                className="w-full h-auto object-cover"
                style={{ aspectRatio: '3/4', maxHeight: '500px', objectFit: 'cover' }}
              />
            </div>
            {/* Decorative quote */}
            <div
              className="absolute -bottom-6 -right-4 bg-white rounded-xl shadow-lg p-4 max-w-[200px] border border-[#C9A065]/20"
            >
              <div className="text-[#C9A065] text-2xl font-display mb-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>"</div>
              <p className="font-body text-xs text-[#555] italic leading-relaxed">
                Non è solo formazione. È una scelta che cambia le cose.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Academy section */}
        <div className="flex flex-col lg:grid lg:grid-cols-[45%_55%] gap-28 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-xl overflow-hidden shadow-[0_20px_60px_rgba(201,160,101,0.15)]">
              <img
                src={CLASSROOM_IMAGE}
                alt="L'Accademia di Savona — Aula formazione"
                className="w-full h-auto object-cover"
                style={{ aspectRatio: '4/3' }}
              />
              {/* Overlay */}
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(44,24,16,0.3) 0%, transparent 60%)' }}
              />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 border border-[#C9A065]/20">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#C9A065]" />
                    <span className="font-body text-xs text-[#1A1A1A]" style={{ fontWeight: 500 }}>
                      Sedi a Savona & Genova
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-10 lg:gap-6 order-1 lg:order-2"
          >
            <div>
              <span
                className="font-body text-xs uppercase tracking-[0.2em] text-[#C9A065] block mb-3"
                style={{ fontWeight: 600 }}
              >
                L'Accademia
              </span>
              <h3
                className="font-display text-3xl lg:text-4xl font-600 text-[#1A1A1A] mb-4"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                Beauty Academy
                <br />
                <span className="italic text-[#C9A065]">Professionale</span>
              </h3>
              <div className="w-12 h-0.5 bg-[#C9A065] mb-6" />
            </div>

            <p className="font-body text-base text-[#555] leading-relaxed">
              Dal <strong className="text-[#1A1A1A]">2012</strong>, L'Accademia di Savona è il punto di riferimento 
              per la formazione professionale nel mondo delle nail art in Liguria. Con sedi a 
              <strong className="text-[#1A1A1A]"> Savona e Genova</strong>, offriamo corsi per tutti i livelli: 
              dalla base assoluta alle masterclass avanzate.
            </p>

            <p className="font-body text-base text-[#555] leading-relaxed">
              Siamo <strong className="text-[#1A1A1A]">Distributori Ufficiali Crystal Nails per la Liguria</strong>, 
              il che significa che le nostre studentesse lavorano con i migliori prodotti professionali 
              del mercato fin dal primo giorno.
            </p>

            {/* Philosophy quote */}
            <div
              className="border-l-2 border-[#C9A065] pl-5 py-2"
              style={{ background: 'linear-gradient(to right, rgba(201,160,101,0.05), transparent)' }}
            >
              <p
                className="font-display text-xl italic text-[#1A1A1A]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                "Non è solo formazione. È una scelta che cambia le cose."
              </p>
            </div>

            <button
              className="btn-gold self-start w-full sm:w-auto mt-8 lg:mt-2 text-center"
              onClick={() => document.querySelector('#corsi')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Scopri i nostri corsi
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
