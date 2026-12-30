import { useRef, useState } from 'react';
import { Sparkles, Heart, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import heroFallback from '../../assets/hero.png';
import heroAvif from '../../assets/background-hero.avif';

const DEFAULT_COACHES = [
  {
    id: 'vale',
    name: 'Coach Vale',
    role: 'Fuerza & Centro',
    schedule: 'Lun a Vie',
    photo: heroAvif || heroFallback,
    quote:
      'Entrenar profundo no tiene por qué doler en el ego. Aquí vienes a habitar tu cuerpo con paciencia y técnica real.',
    badges: [
      { label: 'Corrección precisa', count: 17 },
      { label: 'Cuidado postural', count: 16 },
    ],
    testimonial: {
      text: 'Volver a sentir fuerza en mi abdomen en postparto sin sentir presión ni prisa no tiene precio. Gracias por cuidar cada detalle.',
      author: 'Mari',
    },
    thanksCount: 17,
  },
  {
    id: 'fer',
    name: 'Coach Fer',
    role: 'Primeros Resortes',
    schedule: 'Lun a Sáb',
    photo: heroFallback,
    quote:
      'Me encanta recibir a quien nunca ha pisado un reformer y ver cómo sale sonriendo desde su primera sesión.',
    badges: [
      { label: 'Paciencia infinita', count: 20 },
      { label: 'Gran energía', count: 17 },
    ],
    testimonial: {
      text: 'Tenía nervios de no entenderle a las correas en mi primera semana y Fer me explicó todo con una calma hermosa.',
      author: 'Cami',
    },
    thanksCount: 20,
  },
  {
    id: 'santi',
    name: 'Coach Santi',
    role: 'Espalda sana',
    schedule: 'Lun a Vie',
    photo: heroAvif || heroFallback,
    quote:
      'El reformer es el mejor aliado para ganar fuerza articular duradera sin castigar rodillas ni espalda baja.',
    badges: [
      { label: 'Cuidado postural', count: 20 },
      { label: 'Corrección precisa', count: 19 },
    ],
    testimonial: {
      text: 'Después de 9 horas frente al monitor mi espalda baja llegó tensa y salí flotando. Qué nivel de ojo clínico para ajustar.',
      author: 'Diego · Post-Of',
    },
    thanksCount: 19,
  },
];

export default function Coaches({ coaches = DEFAULT_COACHES, onThankCoach }) {
  const [thankedIds, setThankedIds] = useState(() => new Set());
  const trackRef = useRef(null);

  const handleThank = (coach) => {
    setThankedIds((prev) => {
      const next = new Set(prev);
      if (next.has(coach.id)) next.delete(coach.id);
      else next.add(coach.id);
      return next;
    });
    onThankCoach?.(coach);
  };

  return (
    <section
      id="sec-coaches"
      className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-beige-dark/70 bg-beige/55"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-montserrat text-[11px] uppercase tracking-[0.2em] text-olive-deep font-semibold">
              Equipo Nook
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-espresso mt-1.5">
              Conoce a tus Coaches
            </h2>
          </div>

          <div className="flex md:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label="Coach anterior"
              onClick={() => trackRef.current?.scrollBy({ left: -320, behavior: 'smooth' })}
              className="w-9 h-9 rounded-full bg-cream border border-beige-dark flex items-center justify-center text-espresso"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Siguiente coach"
              onClick={() => trackRef.current?.scrollBy({ left: 320, behavior: 'smooth' })}
              className="w-9 h-9 rounded-full bg-cream border border-beige-dark flex items-center justify-center text-espresso"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible pb-3 md:pb-0 snap-x snap-mandatory scroll-smooth -mx-4 px-4 md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {coaches.map((coach) => {
            const isThanked = thankedIds.has(coach.id);
            const totalThanks = (coach.thanksCount ?? 0) + (isThanked ? 1 : 0);

            return (
              <article
                key={coach.id}
                className="w-[84vw] max-w-[340px] md:w-auto md:max-w-none shrink-0 snap-start rounded-[2rem] bg-cream border border-beige-dark/90 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                {/* Foto superior con degradado editorial */}
                <div className="relative h-60 w-full overflow-hidden bg-espresso">
                  <img
                    src={coach.photo}
                    alt={`${coach.name} · ${coach.role}`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/25 to-transparent"
                  />

                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl text-cream leading-tight">
                        {coach.name}
                      </h3>
                      <p className="font-montserrat text-xs text-cream/85 mt-1.5">
                        {coach.role}
                      </p>
                    </div>

                    <span
                      title={coach.name}
                      className="w-9 h-9 rounded-full bg-cream/95 text-terracotta border border-beige-dark flex items-center justify-center shrink-0 shadow-sm"
                    >
                      <Sparkles className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* Cuerpo editorial */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3.5">
                    <p className="font-montserrat text-xs sm:text-[13px] italic text-espresso-muted leading-relaxed">
                      “{coach.quote}”
                    </p>

                    {coach.badges?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {coach.badges.map((badge) => (
                          <span
                            key={badge.label}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-olive-light/80 text-olive-deep text-[11px] font-montserrat font-medium"
                          >
                            <Heart className="w-3 h-3 text-terracotta shrink-0" />
                            <span>
                              {badge.label} · {badge.count}
                            </span>
                          </span>
                        ))}
                      </div>
                    )}

                    {coach.testimonial && (
                      <blockquote className="rounded-2xl bg-beige-niche/80 border border-beige-dark/70 p-3.5">
                        <p className="font-montserrat text-xs italic text-espresso/85 leading-relaxed line-clamp-3">
                          “{coach.testimonial.text}”
                        </p>
                        <footer className="mt-1.5 font-montserrat text-[11px] font-semibold text-espresso-muted">
                          — {coach.testimonial.author}
                        </footer>
                      </blockquote>
                    )}
                  </div>

                  <div className="pt-3 border-t border-beige-dark/70 flex items-center justify-between text-xs font-montserrat">
                    <span className="text-espresso-muted">{coach.schedule}</span>

                    <button
                      type="button"
                      onClick={() => handleThank(coach)}
                      aria-pressed={isThanked}
                      className={`inline-flex items-center gap-1.5 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-full px-2.5 py-1 ${
                        isThanked
                          ? 'bg-terracotta text-cream'
                          : 'text-espresso hover:text-terracotta'
                      }`}
                    >
                      <span>{isThanked ? `Agradecido (${totalThanks})` : 'Agradecer'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}