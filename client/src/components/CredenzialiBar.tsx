/*
 * CredenzialiBar — L'Accademia di Savona
 * Design: Sfondo oro/champagne tenue, testo scuro
 * Animazioni: GSAP count-up allo scroll
 */
import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const credenziali = [
  { label: 'Fondazione', value: '2012', prefix: 'Dal ', suffix: '', isYear: true },
  { label: 'Recensioni Positive', value: '100', prefix: '', suffix: '%', isNumber: true },
  { label: 'Recensioni Totali', value: '109', prefix: '', suffix: '', isNumber: true },
  { label: 'Sedi Operative', value: '2', prefix: '', suffix: ' Sedi', isNumber: true },
  { label: 'Distributore Ufficiale', value: 'Crystal Nails', prefix: '', suffix: '', isText: true },
];

export default function CredenzialiBar() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const countersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      credenziali.forEach((item, i) => {
        if (!item.isNumber) return;
        const el = countersRef.current[i];
        if (!el) return;

        const targetValue = parseInt(item.value);
        gsap.fromTo(
          el,
          { textContent: '0' },
          {
            textContent: targetValue,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="credenziali"
      ref={sectionRef}
      className="py-24 lg:py-20 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #f5e8d8 0%, #ede0d0 50%, #f5e8d8 100%)' }}
    >
      {/* Subtle pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, rgba(201,160,101,0.1) 0px, rgba(201,160,101,0.1) 1px, transparent 1px, transparent 20px)',
        }}
      />

      <div className="container relative z-10">
        <div className="flex flex-col md:grid md:grid-cols-3 lg:grid-cols-5 gap-16 md:gap-8 lg:gap-6 py-4 lg:py-0">
          {credenziali.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-3 lg:gap-1 py-4 lg:py-2"
            >
              {/* Ornament */}
              <div className="w-6 h-px bg-[#C9A065] mb-2" />

              {/* Value */}
              <div
                className="font-display text-3xl lg:text-4xl font-600 text-[#1A1A1A]"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                {item.prefix}
                {item.isNumber ? (
                  <span ref={(el) => { countersRef.current[i] = el; }}>
                    {item.value}
                  </span>
                ) : (
                  <span>{item.value}</span>
                )}
                {item.suffix}
              </div>

              {/* Label */}
              <div
                className="font-body text-xs uppercase tracking-[0.15em] text-[#7a6a5a]"
                style={{ fontWeight: 500 }}
              >
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
