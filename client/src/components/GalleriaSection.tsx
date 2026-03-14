/*
 * GalleriaSection — L'Accademia di Savona
 * Design: Carousel fullwidth con Swiper, filtri per categoria
 * Immagini: nail art, gel, stiletto, edge, decorazioni
 */
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const NAIL_ART_IMAGE = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663437136037/GVJARy3VeC9awsRU4NoHkD/nail-art-gallery-1-REmDLMUZSDHnkXM6itC3fd.webp';
const HERO_IMAGE = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663437136037/GVJARy3VeC9awsRU4NoHkD/hero-nails-3LyT7FHR9JJXahcYsQEp6b.webp';
const PRODUCTS_IMAGE = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663437136037/GVJARy3VeC9awsRU4NoHkD/crystal-nails-products-6HikEUFVgna8RHXvqnZyQn.webp';
const CLASSROOM_IMAGE = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663437136037/GVJARy3VeC9awsRU4NoHkD/academy-classroom-VWT9DvXsQa6qS2abBsm9bj.webp';

const filtriGalleria = ['Tutti', 'Nail Art', 'Forme Estreme', 'Base', 'Laminazione'];

const immagini = [
  { src: NAIL_ART_IMAGE, alt: 'Nail Art artistica — stiletto e forme estreme', categoria: 'Forme Estreme', titolo: 'Stiletto & Edge' },
  { src: HERO_IMAGE, alt: 'Nail art oro floreale — gel champagne', categoria: 'Nail Art', titolo: 'Nail Art Oro' },
  { src: PRODUCTS_IMAGE, alt: 'Prodotti Crystal Nails professionali', categoria: 'Base', titolo: 'Crystal Nails Collection' },
  { src: CLASSROOM_IMAGE, alt: 'Aula formazione L\'Accademia di Savona', categoria: 'Laminazione', titolo: 'Academy Studio' },
  { src: NAIL_ART_IMAGE, alt: 'Nail art floreale rosa e oro', categoria: 'Nail Art', titolo: 'Floral Art' },
  { src: HERO_IMAGE, alt: 'Gel champagne con decorazioni', categoria: 'Base', titolo: 'Gel Base' },
  { src: PRODUCTS_IMAGE, alt: 'Kit professionale nail art', categoria: 'Nail Art', titolo: 'Pro Kit' },
  { src: CLASSROOM_IMAGE, alt: 'Corso laminazione ciglia', categoria: 'Laminazione', titolo: 'Laminazione Ciglia' },
];

export default function GalleriaSection() {
  const [filtroAttivo, setFiltroAttivo] = useState('Tutti');

  const immaginiFiltrate = filtroAttivo === 'Tutti'
    ? immagini
    : immagini.filter(img => img.categoria === filtroAttivo);

  return (
    <section
      id="galleria"
      className="py-24 lg:py-32 bg-white overflow-hidden"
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
            I nostri lavori
          </span>
          <h2
            className="font-display text-4xl lg:text-5xl font-600 text-[#1A1A1A] mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            Galleria
          </h2>
          <p className="font-body text-base text-[#666] max-w-xl mx-auto">
            Ogni unghia è un'opera d'arte. Scopri i lavori delle nostre studentesse 
            e delle nostre master.
          </p>
        </motion.div>

        {/* Filtri */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {filtriGalleria.map((f) => (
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
      </div>

      {/* Swiper — Full Width */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full"
      >
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1.2}
          centeredSlides={true}
          navigation={true}
          pagination={{ clickable: true, dynamicBullets: true }}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
            1280: { slidesPerView: 3.5, spaceBetween: 24 },
          }}
          className="pb-12"
          style={{ paddingLeft: '1rem', paddingRight: '1rem' }}
        >
          {immaginiFiltrate.map((img, i) => (
            <SwiperSlide key={`${img.src}-${i}`}>
              <div
                className="group relative overflow-hidden rounded-xl cursor-pointer"
                style={{
                  boxShadow: '0 4px 20px rgba(201,160,101,0.1)',
                  transition: 'box-shadow 0.3s ease',
                }}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                {/* Overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                  style={{ background: 'linear-gradient(to top, rgba(44,24,16,0.7) 0%, transparent 60%)' }}
                >
                  <div>
                    <div
                      className="font-body text-xs uppercase tracking-wider text-[#C9A065] mb-1"
                      style={{ fontWeight: 600 }}
                    >
                      {img.categoria}
                    </div>
                    <div
                      className="font-display text-lg text-white"
                      style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                    >
                      {img.titolo}
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </section>
  );
}
