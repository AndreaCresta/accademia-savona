/*
 * WhatsAppFloat — L'Accademia di Savona
 * Design: Bottone WhatsApp flottante fisso (oro/verde), minimal
 * Popup toast di benvenuto opzionale
 */
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, GraduationCap } from 'lucide-react';

export default function WhatsAppFloat() {
  const [showToast, setShowToast] = useState(false);
  const [toastDismissed, setToastDismissed] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    // Show welcome toast after 3 seconds
    const timer = setTimeout(() => {
      if (!toastDismissed) setShowToast(true);
    }, 3000);

    // Auto-hide after 8 seconds
    const hideTimer = setTimeout(() => {
      setShowToast(false);
    }, 11000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  const numbers = [
    { label: 'Irene', link: 'https://wa.me/393331234567?text=Ciao! Vorrei informazioni sui corsi.' },
    { label: 'Segreteria', link: 'https://wa.me/393404721494?text=Ciao! Vorrei informazioni sui corsi.' },
    { label: 'Info Corsi', link: 'https://wa.me/393515204828?text=Ciao! Vorrei informazioni sui corsi.' },
  ];

  return (
    <>
      {/* Welcome Toast */}
      <AnimatePresence>
        {showToast && !toastDismissed && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 10, x: 10 }}
            transition={{ duration: 0.4 }}
            className="fixed bottom-24 right-4 z-50 max-w-[280px]"
          >
            <div
              className="bg-[#2C1810] text-white rounded-xl p-4 shadow-xl border-l-4 border-[#C9A065]"
              style={{ boxShadow: '0 10px 40px rgba(0,0,0,0.3)' }}
            >
              <button
                onClick={() => { setShowToast(false); setToastDismissed(true); }}
                className="absolute top-2 right-2 text-[#888] hover:text-white transition-colors"
              >
                <X size={14} />
              </button>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#C9A065]/20 flex items-center justify-center shrink-0">
                  <GraduationCap size={16} className="text-[#C9A065]" />
                </div>
                <div>
                  <div
                    className="font-body text-xs font-700 text-[#C9A065] uppercase tracking-wider mb-1"
                    style={{ fontWeight: 700 }}
                  >
                    🎓 Nuovo calendario disponibile
                  </div>
                  <p className="font-body text-xs text-[#ccc] leading-relaxed">
                    Richiedi le date aggiornate per i corsi 2025!
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Menu */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-4 z-50 flex flex-col gap-2"
          >
            {numbers.map((n) => (
              <a
                key={n.label}
                href={n.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-white rounded-full px-4 py-2.5 shadow-lg border border-[#C9A065]/20 hover:border-[#C9A065] transition-all group"
                onClick={() => setShowMenu(false)}
              >
                <div className="w-6 h-6 rounded-full bg-[#25D366] flex items-center justify-center">
                  <MessageCircle size={12} className="text-white" />
                </div>
                <span
                  className="font-body text-sm text-[#1A1A1A] group-hover:text-[#C9A065] transition-colors"
                  style={{ fontWeight: 500 }}
                >
                  {n.label}
                </span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Float Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1.5 }}
        onClick={() => setShowMenu(!showMenu)}
        className="fixed bottom-5 right-4 z-50 w-14 h-14 rounded-full shadow-[0_8px_30px_rgba(37,211,102,0.4)] flex items-center justify-center transition-transform hover:scale-110"
        style={{ background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)' }}
        aria-label="Contattaci su WhatsApp"
      >
        <AnimatePresence mode="wait">
          {showMenu ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={22} className="text-white" />
            </motion.div>
          ) : (
            <motion.div
              key="wa"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle size={24} className="text-white" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulse ring */}
        <span
          className="absolute inset-0 rounded-full animate-ping opacity-20"
          style={{ background: '#25D366' }}
        />
      </motion.button>
    </>
  );
}
