/*
 * PrenotaSection — L'Accademia di Savona
 * Design: Form elegante su sfondo bianco, 3 bottoni WhatsApp separati
 * Animazioni: fade-in scroll
 */
import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Send, Phone, MapPin, CreditCard } from 'lucide-react';

const corsiOptions = [
  'Infinity Pack (8 giorni)',
  'Expert Pack (6 giorni)',
  'Laminazione Ciglia & Sopracciglia',
  'Salon Trend – Nail Art',
  'DOLLS – Masterclass',
  'Xtreme Shapes – Stiletto & Edge',
  'Corso personalizzato',
];

const whatsappNumbers = [
  { numero: '+39 333 123 4567', link: 'https://wa.me/393331234567', label: 'Irene' },
  { numero: '+39 340 472 1494', link: 'https://wa.me/393404721494', label: 'Segreteria' },
  { numero: '+39 351 520 4828', link: 'https://wa.me/393515204828', label: 'Info Corsi' },
];

export default function PrenotaSection() {
  const [formData, setFormData] = useState({
    nome: '',
    telefono: '',
    corso: '',
    sede: '',
    messaggio: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Ciao! Mi chiamo ${formData.nome}.\nSono interessata al corso: ${formData.corso}\nSede preferita: ${formData.sede}\nTelefono: ${formData.telefono}\n${formData.messaggio ? 'Messaggio: ' + formData.messaggio : ''}`;
    window.open(`https://wa.me/393331234567?text=${encodeURIComponent(msg)}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="prenota" className="py-24 lg:py-32 bg-white overflow-hidden">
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
            Inizia il tuo percorso
          </span>
          <h2
            className="font-display text-4xl lg:text-5xl font-600 text-[#1A1A1A] mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            Prenota il Tuo Corso
          </h2>
          <p className="font-body text-base text-[#666] max-w-xl mx-auto">
            Compila il modulo o contattaci direttamente su WhatsApp. 
            Risponderemo entro poche ore.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Nome + Telefono */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-body text-xs uppercase tracking-[0.12em] text-[#888]"
                    style={{ fontWeight: 600 }}
                  >
                    Nome *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nome}
                    onChange={e => setFormData({ ...formData, nome: e.target.value })}
                    placeholder="Il tuo nome"
                    className="w-full px-4 py-3 border border-[#ddd] rounded-sm font-body text-sm text-[#1A1A1A] placeholder-[#bbb] focus:outline-none focus:border-[#C9A065] transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    className="font-body text-xs uppercase tracking-[0.12em] text-[#888]"
                    style={{ fontWeight: 600 }}
                  >
                    Telefono *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.telefono}
                    onChange={e => setFormData({ ...formData, telefono: e.target.value })}
                    placeholder="+39 000 000 0000"
                    className="w-full px-4 py-3 border border-[#ddd] rounded-sm font-body text-sm text-[#1A1A1A] placeholder-[#bbb] focus:outline-none focus:border-[#C9A065] transition-colors"
                  />
                </div>
              </div>

              {/* Corso */}
              <div className="flex flex-col gap-1.5">
                <label
                  className="font-body text-xs uppercase tracking-[0.12em] text-[#888]"
                  style={{ fontWeight: 600 }}
                >
                  Corso di interesse *
                </label>
                <select
                  required
                  value={formData.corso}
                  onChange={e => setFormData({ ...formData, corso: e.target.value })}
                  className="w-full px-4 py-3 border border-[#ddd] rounded-sm font-body text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C9A065] transition-colors bg-white"
                >
                  <option value="">Seleziona un corso</option>
                  {corsiOptions.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Sede */}
              <div className="flex flex-col gap-1.5">
                <label
                  className="font-body text-xs uppercase tracking-[0.12em] text-[#888]"
                  style={{ fontWeight: 600 }}
                >
                  Sede preferita *
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['Savona', 'Genova', 'Nel mio salone'].map(sede => (
                    <button
                      key={sede}
                      type="button"
                      onClick={() => setFormData({ ...formData, sede })}
                      className={`py-3 px-3 border rounded-sm font-body text-xs uppercase tracking-wider transition-all duration-200 ${
                        formData.sede === sede
                          ? 'bg-[#C9A065] text-white border-[#C9A065]'
                          : 'bg-white text-[#888] border-[#ddd] hover:border-[#C9A065] hover:text-[#C9A065]'
                      }`}
                      style={{ fontWeight: 500 }}
                    >
                      {sede}
                    </button>
                  ))}
                </div>
              </div>

              {/* Messaggio */}
              <div className="flex flex-col gap-1.5">
                <label
                  className="font-body text-xs uppercase tracking-[0.12em] text-[#888]"
                  style={{ fontWeight: 600 }}
                >
                  Messaggio (opzionale)
                </label>
                <textarea
                  value={formData.messaggio}
                  onChange={e => setFormData({ ...formData, messaggio: e.target.value })}
                  placeholder="Domande, preferenze di date, informazioni aggiuntive..."
                  rows={4}
                  className="w-full px-4 py-3 border border-[#ddd] rounded-sm font-body text-sm text-[#1A1A1A] placeholder-[#bbb] focus:outline-none focus:border-[#C9A065] transition-colors resize-none"
                />
              </div>

              {/* Note acconto */}
              <div className="flex items-start gap-2 p-3 rounded-lg bg-[#F9F0EC] border border-[#C9A065]/20">
                <CreditCard size={14} className="text-[#C9A065] mt-0.5 shrink-0" />
                <p className="font-body text-xs text-[#666]">
                  <strong className="text-[#1A1A1A]">Blocca il tuo posto con un acconto.</strong>{' '}
                  I posti sono limitati — ti consigliamo di prenotare in anticipo.
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn-gold w-full justify-center py-4 text-sm"
              >
                <Send size={15} />
                {submitted ? 'Richiesta inviata! ✓' : 'Invia richiesta via WhatsApp'}
              </button>
            </form>
          </motion.div>

          {/* Right: WhatsApp + Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* WhatsApp direct */}
            <div>
              <h3
                className="font-display text-2xl font-600 text-[#1A1A1A] mb-2"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                Contattaci Direttamente
              </h3>
              <p className="font-body text-sm text-[#888] mb-5">
                Preferisci scrivere direttamente? Scegli il numero più comodo.
              </p>

              <div className="flex flex-col gap-3">
                {whatsappNumbers.map((wa) => (
                  <a
                    key={wa.numero}
                    href={wa.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-[#F9F0EC] rounded-xl border border-[#C9A065]/15 hover:border-[#C9A065]/40 hover:shadow-[0_4px_15px_rgba(201,160,101,0.15)] transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                      <MessageCircle size={18} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <div
                        className="font-body text-sm font-600 text-[#1A1A1A] group-hover:text-[#C9A065] transition-colors"
                        style={{ fontWeight: 600 }}
                      >
                        {wa.label}
                      </div>
                      <div className="font-body text-xs text-[#888]">{wa.numero}</div>
                    </div>
                    <div className="text-[#C9A065] opacity-0 group-hover:opacity-100 transition-opacity">
                      →
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Phone */}
            <div className="p-5 bg-[#2C1810] rounded-xl text-white">
              <div className="flex items-center gap-3 mb-3">
                <Phone size={16} className="text-[#C9A065]" />
                <span
                  className="font-body text-xs uppercase tracking-[0.15em] text-[#C9A065]"
                  style={{ fontWeight: 600 }}
                >
                  Chiamaci
                </span>
              </div>
              <a
                href="tel:+393331234567"
                className="font-display text-2xl font-600 text-white hover:text-[#C9A065] transition-colors block"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                333 123 4567
              </a>
              <p className="font-body text-xs text-[#aaa] mt-1">
                Disponibili su appuntamento
              </p>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3 p-4 border border-[#C9A065]/20 rounded-xl">
              <MapPin size={16} className="text-[#C9A065] mt-0.5 shrink-0" />
              <div>
                <div
                  className="font-body text-sm font-600 text-[#1A1A1A] mb-0.5"
                  style={{ fontWeight: 600 }}
                >
                  Sede Principale — Savona
                </div>
                <div className="font-body text-sm text-[#666]">
                  C.so Tardy & Benech 89r
                  <br />
                  17100 Savona (SV)
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
