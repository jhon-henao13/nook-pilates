import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import heroAvif from '../../assets/background-hero.avif';
import heroFallback from '../../assets/hero.png';

export default function Hero({
  onReserveClick,
  onPackagesClick,
  address = 'Aurelio Ortega 650, El Capullo · Entrada por Santa Elena',
}) {
  return (
    <section
      id="sec-hero"
      className="relative min-h-[78vh] lg:min-h-[84vh] flex items-center justify-center overflow-hidden bg-espresso"
    >
      <picture className="absolute inset-0 w-full h-full">
        <source srcSet={heroAvif} type="image/avif" />
        <img
          src={heroFallback}
          alt="Sesión de Pilates Reformer en Nook Pilates"
          className="w-full h-full object-cover object-center scale-[1.02] brightness-110"
          fetchPriority="high"
        />
      </picture>

      {/* Velo vertical más suave */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-espresso/25 via-espresso/20 to-espresso/50"
      />

      {/* Viñeta radial más ligera al centro */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(36,30,27,0.2)_0%,rgba(36,30,27,0.55)_100%)]"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center py-16">
        {/* <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center px-4 py-1.5 rounded-full bg-cream/15 backdrop-blur-sm border border-cream/25 text-cream text-[11px] font-montserrat uppercase tracking-[0.2em] mb-5"
        >
          Estudio Boutique · Grupos Reducidos
        </motion.p> */}

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="font-display text-5xl sm:text-6xl lg:text-[3.7rem] text-cream font-normal tracking-wide leading-[1.06] drop-shadow-sm"
        >
          Muévete a <span className="italic font-normal text-beige">tu ritmo</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-4 max-w-2xl mx-auto font-montserrat text-base sm:text-xl text-cream/95 font-normal tracking-[-0.01em]"
        >
          Pilates reformer boutique con atención personalizada.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            type="button"
            onClick={onReserveClick}
            className="px-7 py-3.5 rounded-full bg-terracotta text-cream font-montserrat text-sm font-semibold shadow-lg shadow-espresso/30 hover:bg-terracotta-dark transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
          >
            Reservar mi cama
          </button>

          <a
            href="#sec-paquetes"
            onClick={onPackagesClick}
            className="px-7 py-3.5 rounded-full bg-cream/95 text-espresso font-montserrat text-sm font-semibold hover:bg-cream transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
          >
            Paquetes
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.34 }}
          className="mt-7 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-espresso/75 backdrop-blur-md  ring-offset-[13px] ring-offset-transparent text-white/95 text-[12px] font-montserrat tracking-[-0.01em]"
        >
          <MapPin className="w-3 h-3 text-rose-400 shrink-0" />
          <span>{address}</span>
        </motion.div>

        
      </div>
    </section>
  );
}