/*
 * CalendarioSection — L'Accademia di Savona
 * Design: Sfondo rosa nude/cipria, tabella animata con date
 * Badge SOLD OUT rosso con pulse animation
 */
import { motion } from 'framer-motion';
import { Calendar, MapPin, MessageCircle, Clock } from 'lucide-react';

const eventi = [
  {
    data: '16 Marzo 2025',
    corso: 'Xtreme Shapes – Stiletto & Edge',
    sede: 'Savona',
    master: 'Master Irene Merlo',
    durata: '1 giorno',
    soldOut: false,
    categoria: 'Nail Art',
  },
  {
    data: '12 Aprile 2025',
    corso: 'Laminazione Ciglia & Sopracciglia',
    sede: 'Savona',
    master: 'Staff Accademia',
    durata: '1 giorno',
    soldOut: false,
    categoria: 'Beauty',
  },
  {
    data: '10 Maggio 2025',
    corso: 'Laminazione Ciglia & Sopracciglia',
    sede: 'Savona / Genova',
    master: 'Staff Accademia',
    durata: '1 giorno',
    soldOut: false,
    categoria: 'Beauty',
  },
  {
    data: '25 Maggio 2025',
    corso: 'DOLLS – Masterclass Gorjuss',
    sede: 'Savona',
    master: 'Master Eufemia Rivello',
    durata: '1 giorno',
    soldOut: false,
    categoria: 'Masterclass',
  },
  {
    data: '21 Giugno 2025',
    corso: 'Laminazione Ciglia & Sopracciglia',
    sede: 'Savona / Genova',
    master: 'Staff Accademia',
    durata: '1 giorno',
    soldOut: false,
    categoria: 'Beauty',
  },
  {
    data: '28 Giugno 2025',
    corso: 'Salon Trend – Nail Art',
    sede: 'Savona',
    master: 'Master Ketty Mangraviti',
    durata: '1 giorno',
    soldOut: false,
    categoria: 'Nail Art',
  },
];

const categoriaColor: Record<string, string> = {
  'Nail Art': '#C9A065',
  'Beauty': '#D4A5A5',
  'Masterclass': '#9B7B9B',
  'Pacchetti': '#7B9B9B',
};

export default function CalendarioSection() {
  return (
    <section
      id="calendario"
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
          className="text-center mb-12"
        >
          <div className="ornament-line">
            <span className="text-[#C9A065] text-sm">◆</span>
          </div>
          <span
            className="font-script text-3xl text-[#D4A5A5] block mb-2"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            Prossimi appuntamenti
          </span>
          <h2
            className="font-display text-4xl lg:text-5xl font-600 text-[#1A1A1A] mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            Calendario Corsi
          </h2>
          <p className="font-body text-base text-[#666] max-w-xl mx-auto">
            Tutte le date disponibili per il 2025. I posti sono limitati — prenota in anticipo 
            per assicurarti il tuo posto.
          </p>
        </motion.div>

        {/* Desktop Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="hidden md:block bg-white rounded-xl overflow-hidden shadow-[0_10px_40px_rgba(201,160,101,0.12)] border border-[#C9A065]/10 mb-10"
        >
          <table className="w-full">
            <thead>
              <tr style={{ background: 'linear-gradient(135deg, #2C1810 0%, #3d2518 100%)' }}>
                {['Data', 'Corso', 'Sede', 'Master', 'Durata', 'Stato'].map((h) => (
                  <th
                    key={h}
                    className="px-5 py-4 text-left font-body text-xs uppercase tracking-[0.15em] text-[#C9A065]"
                    style={{ fontWeight: 600 }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {eventi.map((evento, i) => (
                <motion.tr
                  key={`${evento.data}-${evento.corso}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="border-b border-[#F9F0EC] hover:bg-[#F9F0EC]/50 transition-colors"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Calendar size={13} className="text-[#C9A065]" />
                      <span className="font-body text-sm text-[#1A1A1A]" style={{ fontWeight: 500 }}>
                        {evento.data}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div>
                      <span className="font-body text-sm text-[#1A1A1A]" style={{ fontWeight: 500 }}>
                        {evento.corso}
                      </span>
                      <div
                        className="inline-block ml-2 px-2 py-0.5 rounded text-xs"
                        style={{
                          background: `${categoriaColor[evento.categoria]}20`,
                          color: categoriaColor[evento.categoria],
                          fontWeight: 600,
                          fontSize: '0.65rem',
                        }}
                      >
                        {evento.categoria}
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={12} className="text-[#C9A065]" />
                      <span className="font-body text-sm text-[#666]">{evento.sede}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="font-body text-sm text-[#666]">{evento.master}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <Clock size={12} className="text-[#C9A065]" />
                      <span className="font-body text-sm text-[#666]">{evento.durata}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    {evento.soldOut ? (
                      <span className="badge-sold-out">SOLD OUT</span>
                    ) : (
                      <span
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-600 text-green-700"
                        style={{ background: 'rgba(34,197,94,0.1)', fontWeight: 600, fontSize: '0.7rem' }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        Disponibile
                      </span>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Mobile Cards */}
        <div className="md:hidden flex flex-col gap-4 mb-10">
          {eventi.map((evento, i) => (
            <motion.div
              key={`${evento.data}-${evento.corso}-mobile`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white rounded-xl p-4 shadow-sm border border-[#C9A065]/10"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <Calendar size={12} className="text-[#C9A065]" />
                    <span className="font-body text-xs text-[#C9A065]" style={{ fontWeight: 600 }}>
                      {evento.data}
                    </span>
                  </div>
                  <h4
                    className="font-display text-base font-600 text-[#1A1A1A]"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                  >
                    {evento.corso}
                  </h4>
                </div>
                {evento.soldOut ? (
                  <span className="badge-sold-out">SOLD OUT</span>
                ) : (
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-1" />
                )}
              </div>
              <div className="flex items-center gap-4 text-xs text-[#888]">
                <span className="flex items-center gap-1">
                  <MapPin size={10} className="text-[#C9A065]" />
                  {evento.sede}
                </span>
                <span>{evento.master}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="font-body text-sm text-[#888] mb-4">
            Vuoi una data personalizzata? Possiamo organizzare corsi su misura.
          </p>
          <a
            href="https://wa.me/393924983127?text=Ciao! Vorrei richiedere il calendario corsi aggiornato."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex"
          >
            <MessageCircle size={14} />
            Richiedi il tuo calendario
          </a>
        </motion.div>
      </div>
    </section>
  );
}
