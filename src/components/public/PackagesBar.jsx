import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';

// Fallback por si Supabase no está configurado todavía
const FALLBACK = [
  { id: 'welcome', name: 'Tu primera vez', subtitle: '1 clase · $290 MXN', credits: 1, price: 290, validity: 'Vigencia 15 días', tag: 'Bienvenida', desc: 'Conoce el estudio y las camas reformer.', featured: false },
  { id: 'pack5', name: 'Ritmo Propio', subtitle: '5 clases · $330 por sesión', credits: 5, price: 1650, validity: 'Vigencia 30 días', tag: 'Flexible', desc: 'Mantén tu rutina semanal con libertad de horarios.', featured: false },
  { id: 'pack10', name: 'Constancia Nook', subtitle: '10 clases · $295 por sesión', credits: 10, price: 2950, validity: 'Vigencia 45 días', tag: 'Más elegido', desc: 'Ganar fuerza profunda y mejorar tu postura.', featured: true },
  { id: 'monthly', name: 'Mi Rincón Diario', subtitle: 'Ilimitado · 30 días', credits: 30, price: 3850, validity: '30 días naturales', tag: 'Acceso total', desc: '1 sesión diaria todo el mes.', featured: false },
];

export default function PackagesBar() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const trackRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data, error } = await supabase
          .from('packages')
          .select('*')
          .order('price', { ascending: true });
        if (cancelled) return;
        if (error || !data?.length) {
          setPackages(FALLBACK);
        } else {
          setPackages(data);
        }
      } catch {
        if (!cancelled) setPackages(FALLBACK);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const isCarousel = isMobile || packages.length > 4;

  const scroll = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(300, el.clientWidth * 0.8), behavior: 'smooth' });
  };

  if (loading) {
    return (
      <section id="sec-paquetes" className="py-16 bg-beige/55 border-b border-beige-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-8 w-40 bg-beige-dark/40 rounded-full animate-pulse mb-10" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-72 rounded-[2rem] bg-cream/70 border border-beige-dark animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="sec-paquetes" className="py-14 sm:py-20 bg-beige/55 border-b border-beige-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <span className="nook-eyebrow text-[11px] font-semibold text-olive-deep">
              Sin inscripciones ni plazos forzosos
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-espresso mt-1.5">Paquetes</h2>
          </div>

          {isCarousel && (
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                type="button"
                aria-label="Anterior"
                onClick={() => scroll(-1)}
                className="w-10 h-10 rounded-full bg-cream hover:bg-terracotta text-espresso hover:text-cream border border-beige-dark flex items-center justify-center transition-colors shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Siguiente"
                onClick={() => scroll(1)}
                className="w-10 h-10 rounded-full bg-cream hover:bg-terracotta text-espresso hover:text-cream border border-beige-dark flex items-center justify-center transition-colors shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div
          ref={trackRef}
          className={
            isCarousel
              ? 'flex gap-4 sm:gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth -mx-4 px-4 md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5'
          }
        >
          {packages.map((pkg) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              className={
                isCarousel
                  ? 'w-[82vw] max-w-[320px] md:w-[300px] shrink-0 snap-start'
                  : ''
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function PackageCard({ pkg, className = '' }) {
  const featured = pkg.featured;
  return (
    <div
      className={`relative rounded-[2rem] p-6 sm:p-7 flex flex-col justify-between transition-all ${
        featured
          ? 'bg-terracotta text-cream shadow-xl'
          : 'bg-cream text-espresso border border-beige-dark shadow-card'
      } ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className={`inline-block px-3 py-1 rounded-full font-montserrat text-[10px] uppercase tracking-wider font-semibold ${
            featured ? 'bg-cream text-terracotta' : 'bg-olive-light text-olive-deep'
          }`}>
            {pkg.tag}
          </span>
          <span className={`font-montserrat text-[11px] ${featured ? 'text-cream/85' : 'text-espresso-muted'}`}>
            {pkg.credits === 30 ? 'Ilimitado' : `${pkg.credits} ${pkg.credits === 1 ? 'clase' : 'clases'}`}
          </span>
        </div>

        <h3 className="font-display text-2xl leading-snug">{pkg.name}</h3>
        <p className={`text-xs mt-1 ${featured ? 'text-cream/85' : 'text-terracotta font-medium'}`}>
          {pkg.subtitle}
        </p>

        <div className="mt-5 flex items-baseline gap-1 font-montserrat">
          <span className="text-3xl sm:text-4xl font-semibold">
            ${Number(pkg.price).toLocaleString('es-MX')}
          </span>
          <span className="text-xs opacity-80">MXN</span>
        </div>
        <p className={`font-montserrat text-[11px] mt-1 ${featured ? 'text-cream/85' : 'text-olive-deep font-medium'}`}>
          {pkg.validity}
        </p>
        <p className={`text-sm mt-4 leading-relaxed ${featured ? 'text-cream/90' : 'text-espresso-muted'}`}>
          {pkg.desc}
        </p>
      </div>

      <div className={`mt-7 pt-4 border-t ${featured ? 'border-cream/20' : 'border-beige-dark'}`}>
        <button
          type="button"
          className={`w-full py-3.5 px-4 rounded-xl font-semibold text-xs sm:text-sm transition-all ${
            featured
              ? 'bg-cream hover:bg-beige text-espresso shadow-sm'
              : 'bg-terracotta hover:bg-terracotta-dark text-cream'
          }`}
        >
          Comprar paquete
        </button>
      </div>
    </div>
  );
}