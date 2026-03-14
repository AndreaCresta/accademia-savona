/*
 * CorsiSection — L'Accademia di Savona
 * Design: Card corsi con hover lift + ombra oro, filtri per categoria
 * Animazioni: stagger reveal + hover translateY(-6px)
 */
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Package, Star, Gift, Calendar, MapPin, Users, ChevronRight, MessageCircle } from 'lucide-react';

const filtri = ['Tutti', 'Pacchetti', 'Nail Art', 'Beauty', 'Masterclass'];

const corsi = [
  {
    id: 1,
    categoria: 'Pacchetti',
    badge: '⚜️ INFINITY PACK',
    titolo: 'Infinity Pack',
    sottotitolo: 'Formazione Completa',
    descrizione: 'Per chi parte da zero e vuole una base solida. Il pacchetto più completo per iniziare la tua carriera.',
    durata: '8 giorni',
    incluso: ['2 corsi fondamentali (base + avanzato)', '4 corsi personalizzati a scelta', '300€ in prodotti Crystal Nails', 'Pagamento rateale disponibile'],
    highlight: '50€ in prodotti per ogni corso',
    cta: 'Richiedi info',
    posti: false,
    featured: true,
    color: '#C9A065',
  },
  {
    id: 2,
    categoria: 'Pacchetti',
    badge: '🔱 EXPERT PACK',
    titolo: 'Expert Pack',
    sottotitolo: 'Formazione Avanzata',
    descrizione: 'Per chi ha già esperienza e vuole scegliere liberamente. Massima flessibilità di date.',
    durata: '6 giorni',
    incluso: ['6 corsi da 1 giorno a scelta libera', '210€ in prodotti Crystal Nails', 'Date flessibili', 'Massima personalizzazione'],
    highlight: '35€ in prodotti per ogni giornata',
    cta: 'Richiedi info',
    posti: false,
    featured: true,
    color: '#D4A5A5',
  },
  {
    id: 3,
    categoria: 'Beauty',
    badge: '✨ BEAUTY',
    titolo: 'Laminazione Ciglia & Sopracciglia',
    sottotitolo: '1 Giornata Completa',
    descrizione: 'Tecnica completa su ciglia e sopracciglia. Risultato: ciglia disciplinate, sopracciglia ordinate, look luminoso.',
    durata: '1 giorno',
    incluso: ['2 attestati inclusi', 'Kit prodotti incluso', 'Corso privato o per staff disponibile', 'Pagamenti rateali'],
    highlight: '2 attestati + kit prodotti incluso',
    cta: 'Prenota ora',
    posti: false,
    date: [
      { data: '12 Aprile', sede: 'Savona' },
      { data: '10 Maggio', sede: 'Savona / Genova' },
      { data: '21 Giugno', sede: 'Savona / Genova' },
    ],
    featured: false,
    color: '#C9A065',
  },
  {
    id: 4,
    categoria: 'Nail Art',
    badge: '🌟 SALON TREND',
    titolo: 'Salon Trend – Nail Art',
    sottotitolo: 'Con la Master Ketty Mangraviti',
    descrizione: 'Corso pratico per nail art veloci e d\'effetto. Semipermanenti Crystal Nails + accessori decorativi.',
    durata: '1 giorno',
    incluso: ['Nail art veloci e d\'effetto', 'Semipermanenti Crystal Nails', 'Accessori decorativi', 'Attestato incluso'],
    highlight: 'Aumenta il valore dei servizi in salone',
    cta: 'Prenota ora',
    posti: true,
    date: [{ data: '28 Giugno', sede: 'Savona' }],
    featured: false,
    color: '#C9A065',
  },
  {
    id: 5,
    categoria: 'Masterclass',
    badge: '✨ MASTERCLASS',
    titolo: 'DOLLS – Masterclass',
    sottotitolo: 'Con la Master Eufemia Rivello',
    descrizione: 'Nail art ispirata alle bamboline Gorjuss. Tecnica, precisione, personalizzazione artistica.',
    durata: '1 giorno',
    incluso: ['Nail art Gorjuss style', 'Tecnica avanzata', 'Precisione artistica', 'Attestato incluso'],
    highlight: 'Tecnica esclusiva Gorjuss',
    cta: 'Prenota ora',
    posti: true,
    date: [{ data: '25 Maggio', sede: 'Savona' }],
    featured: false,
    color: '#D4A5A5',
  },
  {
    id: 6,
    categoria: 'Nail Art',
    badge: '💅 AVANZATO',
    titolo: 'Xtreme Shapes – Stiletto & Edge',
    sottotitolo: 'Con la Master Irene Merlo',
    descrizione: 'Forme estreme: Stiletto e Edge. Tecnica Doppio Muretto in esclusiva. Corso avanzato.',
    durata: '1 giorno',
    incluso: ['Stiletto & Edge shapes', 'Tecnica Doppio Muretto esclusiva', 'Richiede formazione base', 'Attestato incluso'],
    highlight: 'Tecnica Doppio Muretto in esclusiva',
    cta: 'Prenota ora',
    posti: false,
    date: [{ data: '16 Marzo', sede: 'Savona' }],
    featured: false,
    color: '#C9A065',
  },
];

export default function CorsiSection() {
  const [filtroAttivo, setFiltroAttivo] = useState('Tutti');

  const corsiFiltrati = filtroAttivo === 'Tutti'
    ? corsi
    : corsi.filter(c => c.categoria === filtroAttivo);

  return (
    <section id="corsi" className="py-24 lg:py-32 bg-white">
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
            Scegli il tuo percorso
          </span>
          <h2
            className="font-display text-4xl lg:text-5xl font-600 text-[#1A1A1A] mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            I Nostri Corsi
          </h2>
          <p className="font-body text-base text-[#666] max-w-xl mx-auto">
            Dalla formazione base alle masterclass avanzate, ogni corso è pensato per 
            farti crescere come professionista.
          </p>
        </motion.div>

        {/* Filtri */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filtri.map((f) => (
            <button
              key={f}
              onClick={() => setFiltroAttivo(f)}
              className={`font-body text-xs uppercase tracking-[0.12em] px-5 py-2.5 rounded-full border transition-all duration-300 ${
                filtroAttivo === f
                  ? 'bg-[#C9A065] text-white border-[#C9A065] shadow-[0_4px_15px_rgba(201,160,101,0.3)]'
                  : 'bg-white text-[#888] border-[#ddd] hover:border-[#C9A065] hover:text-[#C9A065]'
              }`}
              style={{ fontWeight: 500 }}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filtroAttivo}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {corsiFiltrati.map((corso, i) => (
              <motion.div
                key={corso.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`card-corso flex flex-col ${corso.featured ? 'ring-1 ring-[#C9A065]/40' : ''}`}
              >
                {/* Card Header */}
                <div
                  className="p-5 pb-4"
                  style={{
                    background: corso.featured
                      ? `linear-gradient(135deg, ${corso.color}15 0%, ${corso.color}05 100%)`
                      : '#F9F0EC',
                  }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <span
                      className="font-body text-xs uppercase tracking-[0.15em] text-[#C9A065]"
                      style={{ fontWeight: 700 }}
                    >
                      {corso.badge}
                    </span>
                    {corso.posti && (
                      <span className="badge-sold-out">Posti Limitati</span>
                    )}
                  </div>
                  <h3
                    className="font-display text-2xl font-600 text-[#1A1A1A] mb-1"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                  >
                    {corso.titolo}
                  </h3>
                  <p
                    className="font-body text-xs text-[#C9A065] uppercase tracking-wider"
                    style={{ fontWeight: 500 }}
                  >
                    {corso.sottotitolo}
                  </p>
                </div>

                {/* Card Body */}
                <div className="p-5 flex flex-col gap-4 flex-1">
                  <p className="font-body text-sm text-[#666] leading-relaxed">
                    {corso.descrizione}
                  </p>

                  {/* Durata */}
                  <div className="flex items-center gap-2 text-[#888]">
                    <Clock size={13} className="text-[#C9A065]" />
                    <span className="font-body text-xs" style={{ fontWeight: 500 }}>
                      Durata: <span className="text-[#1A1A1A]">{corso.durata}</span>
                    </span>
                  </div>

                  {/* Highlight */}
                  <div
                    className="flex items-start gap-2 p-3 rounded-lg"
                    style={{ background: 'rgba(201,160,101,0.08)', borderLeft: '2px solid #C9A065' }}
                  >
                    <Gift size={13} className="text-[#C9A065] mt-0.5 shrink-0" />
                    <span className="font-body text-xs text-[#555]">{corso.highlight}</span>
                  </div>

                  {/* Include list */}
                  <ul className="flex flex-col gap-1.5">
                    {corso.incluso.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#C9A065] mt-1.5 shrink-0" />
                        <span className="font-body text-xs text-[#666]">{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Date */}
                  {corso.date && corso.date.length > 0 && (
                    <div className="flex flex-col gap-1.5 pt-2 border-t border-[#F9F0EC]">
                      <span
                        className="font-body text-xs uppercase tracking-wider text-[#888]"
                        style={{ fontWeight: 600 }}
                      >
                        Date disponibili
                      </span>
                      {corso.date.map((d) => (
                        <div key={d.data} className="flex items-center gap-2">
                          <Calendar size={11} className="text-[#C9A065]" />
                          <span className="font-body text-xs text-[#555]">
                            {d.data} — <span className="text-[#C9A065]">{d.sede}</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* CTA */}
                  <div className="mt-auto pt-4">
                    <a
                      href={`https://wa.me/393924983127?text=Ciao! Sono interessata al corso: ${corso.titolo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full flex items-center justify-center gap-2 py-3 text-xs uppercase tracking-[0.1em] transition-all duration-300 rounded-sm ${
                        corso.featured
                          ? 'btn-gold'
                          : 'btn-outline-gold'
                      }`}
                      style={{ fontWeight: 500 }}
                    >
                      <MessageCircle size={13} />
                      {corso.cta}
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-14"
        >
          <p className="font-body text-sm text-[#888] mb-4">
            Non trovi il corso che cerchi? Possiamo organizzare corsi personalizzati nel tuo salone.
          </p>
          <a
            href="https://wa.me/393924983127?text=Ciao! Vorrei informazioni sui corsi personalizzati."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-gold inline-flex"
          >
            <MessageCircle size={14} />
            Richiedi un corso personalizzato
          </a>
        </motion.div>
      </div>
    </section>
  );
}
