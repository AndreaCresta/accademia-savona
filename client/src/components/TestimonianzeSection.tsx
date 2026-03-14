/*
 * TestimonianzeSection — L'Accademia di Savona
 * Design: Sfondo rosa nude, carousel recensioni, stelle oro
 * Animazioni: Swiper autoplay + stagger reveal
 */
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Star, Quote } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';

const recensioni = [
  {
    nome: 'Valentina M.',
    ruolo: 'Nail Artist — Savona',
    testo: 'Ho iniziato da zero con il corso base e ora lavoro nel mio salone. Irene è una formatrice eccezionale, precisa e appassionata. I prodotti Crystal Nails che ho imparato a usare sono incredibili.',
    stelle: 5,
    corso: 'Infinity Pack',
  },
  {
    nome: 'Giulia R.',
    ruolo: 'Onicotecnica — Genova',
    testo: 'La masterclass DOLLS con Eufemia è stata un\'esperienza unica. Tecnica, creatività e professionalità in un solo giorno. Tornerò sicuramente per altri corsi!',
    stelle: 5,
    corso: 'DOLLS Masterclass',
  },
  {
    nome: 'Sara B.',
    ruolo: 'Estetista — Savona',
    testo: 'Il corso di laminazione ciglia è stato perfetto. In una sola giornata ho imparato tutto il necessario per offrire questo servizio nel mio centro. Kit prodotti incluso — ottimo!',
    stelle: 5,
    corso: 'Laminazione Ciglia',
  },
  {
    nome: 'Martina C.',
    ruolo: 'Nail Artist — La Spezia',
    testo: 'Expert Pack è stata la scelta migliore. Ho potuto scegliere i corsi più adatti alla mia specializzazione e le date erano super flessibili. Staff gentilissimo e professionale.',
    stelle: 5,
    corso: 'Expert Pack',
  },
  {
    nome: 'Federica L.',
    ruolo: 'Titolare Salone — Genova',
    testo: 'Ho portato tutto il mio staff al corso Xtreme Shapes. La tecnica del Doppio Muretto è esclusiva e i miei clienti sono rimasti a bocca aperta dai risultati. Consigliatissima!',
    stelle: 5,
    corso: 'Xtreme Shapes',
  },
  {
    nome: 'Alessia T.',
    ruolo: 'Nail Artist — Savona',
    testo: 'Salon Trend con Ketty Mangraviti è stato fantastico. Ho imparato nail art veloci e d\'effetto che hanno letteralmente triplicato le richieste nel mio salone. Grazie L\'Accademia!',
    stelle: 5,
    corso: 'Salon Trend',
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} className="text-[#C9A065] fill-[#C9A065]" />
      ))}
    </div>
  );
}

export default function TestimonianzeSection() {
  return (
    <section
      id="testimonianze"
      className="py-24 lg:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #F9F0EC 0%, #f2e6df 50%, #F9F0EC 100%)' }}
    >
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="ornament-line">
            <span className="text-[#C9A065] text-sm">◆</span>
          </div>
          <span
            className="font-script text-3xl text-[#D4A5A5] block mb-2"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            Le nostre studentesse
          </span>
          <h2
            className="font-display text-4xl lg:text-5xl font-600 text-[#1A1A1A] mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            Cosa Dicono di Noi
          </h2>

          {/* Rating summary */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map(s => (
                <Star key={s} size={18} className="text-[#C9A065] fill-[#C9A065]" />
              ))}
            </div>
            <span
              className="font-display text-2xl font-600 text-[#1A1A1A]"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
            >
              5.0
            </span>
            <span className="font-body text-sm text-[#888]">
              · 109 recensioni su Facebook · 100% positive
            </span>
          </div>
        </motion.div>
      </div>

      {/* Swiper */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1.1}
          centeredSlides={true}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true, dynamicBullets: true }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1.5 },
            1024: { slidesPerView: 2.5 },
            1280: { slidesPerView: 3 },
          }}
          className="pb-12"
          style={{ paddingLeft: '1rem', paddingRight: '1rem' }}
        >
          {recensioni.map((rec, i) => (
            <SwiperSlide key={i}>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-[#C9A065]/10 h-full flex flex-col gap-4">
                {/* Quote icon */}
                <Quote size={24} className="text-[#C9A065]/30" />

                {/* Stars */}
                <StarRating count={rec.stelle} />

                {/* Text */}
                <p className="font-body text-sm text-[#555] leading-relaxed flex-1 italic">
                  "{rec.testo}"
                </p>

                {/* Corso badge */}
                <div
                  className="inline-block self-start px-2.5 py-1 rounded text-xs"
                  style={{
                    background: 'rgba(201,160,101,0.1)',
                    color: '#C9A065',
                    fontWeight: 600,
                    fontSize: '0.65rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  {rec.corso}
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 pt-3 border-t border-[#F9F0EC]">
                  <div className="w-9 h-9 rounded-full bg-[#F9F0EC] flex items-center justify-center">
                    <span
                      className="font-display text-base font-600 text-[#C9A065]"
                      style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                    >
                      {rec.nome[0]}
                    </span>
                  </div>
                  <div>
                    <div
                      className="font-body text-sm font-600 text-[#1A1A1A]"
                      style={{ fontWeight: 600 }}
                    >
                      {rec.nome}
                    </div>
                    <div className="font-body text-xs text-[#888]">{rec.ruolo}</div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>

      {/* Facebook CTA */}
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-6"
        >
          <p className="font-body text-sm text-[#888]">
            Leggi tutte le 109 recensioni su{' '}
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C9A065] hover:underline font-500"
              style={{ fontWeight: 500 }}
            >
              Facebook — L'Accademia
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
