/*
 * HeroSection — L'Accademia di Savona
 * Design: Sfondo bianco/rosa nude con bokeh dorati CSS
 * Animazioni: Stagger reveal con Framer Motion
 * Layout: Due colonne — testo a sinistra, immagine a destra
 */
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ChevronDown, Award } from 'lucide-react';

const HERO_IMAGE = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663437136037/GVJARy3VeC9awsRU4NoHkD/hero-nails-3LyT7FHR9JJXahcYsQEp6b.webp';

const stagger = {
  container: {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.12, delayChildren: 0.3 },
    },
  },
  item: {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  },
};

// Bokeh particles data
const bokehParticles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: Math.random() * 60 + 20,
  x: Math.random() * 100,
  y: Math.random() * 100,
  opacity: Math.random() * 0.15 + 0.05,
  duration: Math.random() * 6 + 4,
  delay: Math.random() * 3,
}));

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] lg:min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #FFFFFF 0%, #F9F0EC 50%, #FFFFFF 100%)' }}
    >
      {/* Bokeh particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {bokehParticles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
              background: `radial-gradient(circle, rgba(201,160,101,${p.opacity * 2}) 0%, rgba(201,160,101,0) 70%)`,
              filter: 'blur(8px)',
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [p.opacity, p.opacity * 1.5, p.opacity],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E")`,
          opacity: 0.5,
        }}
      />

      <div className="container relative z-10 pt-24 pb-20 lg:pt-40 lg:pb-32">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left: Text Content */}
          <div className="min-h-[85vh] lg:min-h-0 flex flex-col justify-center">
          <motion.div
            variants={stagger.container}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-10 lg:gap-6"
          >
            {/* Badge Crystal Nails */}
            <motion.div variants={stagger.item}>
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-[#C9A065]/30 rounded-full px-4 py-2 shadow-sm">
                <Award size={14} className="text-[#C9A065]" />
                <span
                  className="font-body text-xs uppercase tracking-[0.15em] text-[#C9A065]"
                  style={{ fontWeight: 600 }}
                >
                  Distributore Ufficiale Crystal Nails Liguria
                </span>
              </div>
            </motion.div>

            {/* Script subtitle */}
            <motion.div variants={stagger.item} className="hidden md:block">
              <span
                className="font-script text-3xl text-[#D4A5A5]"
                style={{ fontFamily: "'Great Vibes', cursive" }}
              >
                La tua carriera inizia qui
              </span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              variants={stagger.item}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-600 text-[#1A1A1A] leading-[1.05]"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
            >
              La Formazione
              <br />
              <span className="italic text-[#C9A065]">che Cambia</span>
              <br />
              le Cose.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={stagger.item}
              className="font-body text-lg text-[#555] leading-relaxed max-w-md mt-4 lg:mt-0"
            >
              Dal 2012 formiamo le migliori nail artist di Liguria.
              <br />
              <span className="text-[#1A1A1A] font-500" style={{ fontWeight: 500 }}>
                Savona · Genova · Nel tuo salone
              </span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={stagger.item}
              className="flex flex-col sm:flex-row gap-6 lg:gap-4 pt-6 lg:pt-2"
            >
              <button
                className="btn-gold w-full sm:w-auto text-center justify-center flex items-center"
                onClick={() => document.querySelector('#corsi')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Scopri i corsi
              </button>
              <a
                href="https://wa.me/393331234567"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold w-full sm:w-auto text-center justify-center flex items-center gap-2"
              >
                <MessageCircle size={16} />
                Scrivici su WhatsApp
              </a>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              variants={stagger.item}
              className="flex items-center justify-between lg:justify-start gap-6 pt-10 lg:pt-4 border-t border-[#C9A065]/20"
            >
              <div className="text-center">
                <div
                  className="font-display text-3xl font-600 text-[#C9A065]"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                >
                  2012
                </div>
                <div className="font-body text-xs text-[#888] uppercase tracking-wider">Fondazione</div>
              </div>
              <div className="w-px h-10 bg-[#C9A065]/30" />
              <div className="text-center">
                <div
                  className="font-display text-3xl font-600 text-[#C9A065]"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                >
                  109
                </div>
                <div className="font-body text-xs text-[#888] uppercase tracking-wider">Recensioni</div>
              </div>
              <div className="w-px h-10 bg-[#C9A065]/30" />
              <div className="text-center">
                <div
                  className="font-display text-3xl font-600 text-[#C9A065]"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                >
                  100%
                </div>
                <div className="font-body text-xs text-[#888] uppercase tracking-wider">Positive</div>
              </div>
            </motion.div>
          </motion.div>
          </div>

          {/* Right: Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
            className="relative"
          >
            {/* Decorative background shape */}
            <div
              className="absolute -inset-4 rounded-2xl"
              style={{ background: 'linear-gradient(135deg, #F9F0EC 0%, rgba(201,160,101,0.1) 100%)' }}
            />

            {/* Main image */}
            <div className="relative rounded-xl overflow-hidden shadow-[0_30px_80px_rgba(201,160,101,0.25)]">
              <img
                src={HERO_IMAGE}
                alt="Nail art professionale - L'Accademia di Savona"
                className="w-full h-auto object-cover"
                style={{ aspectRatio: '4/3' }}
              />
              {/* Overlay gradient */}
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(201,160,101,0.1) 0%, transparent 50%)' }}
              />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] p-4 border border-[#C9A065]/20"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F9F0EC] flex items-center justify-center">
                  <span className="text-lg">💅</span>
                </div>
                <div>
                  <div
                    className="font-display text-sm font-600 text-[#1A1A1A]"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                  >
                    Beauty Academy
                  </div>
                  <div className="font-body text-xs text-[#C9A065]" style={{ fontWeight: 500 }}>
                    Professionale dal 2012
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Stars badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="absolute -top-4 -right-4 bg-[#2C1810] rounded-xl shadow-lg p-3 text-center"
            >
              <div className="text-[#C9A065] text-sm mb-0.5">★★★★★</div>
              <div className="font-body text-white text-xs" style={{ fontWeight: 500 }}>
                109 Recensioni
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => document.querySelector('#credenziali')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="font-body text-xs uppercase tracking-[0.2em] text-[#888]">Scopri</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} className="text-[#C9A065]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
