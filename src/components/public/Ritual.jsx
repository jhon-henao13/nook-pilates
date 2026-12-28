import { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import heroFallback from '../../assets/background-hero.avif';

export default function Ritual({
  videoSrc = null, // Pasa aquí una URL o import de .mp4 si ya tienes el video del estudio
  posterSrc = heroFallback,
}) {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) {
      setPaused((prev) => !prev);
      return;
    }
    if (el.paused) {
      el.play().catch(() => {});
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  return (
    <section
      id="sec-estudio"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Media editorial con marco suave */}
        <div className="lg:col-span-7">
          <div className="p-3 sm:p-4 rounded-[2rem] bg-beige-niche border border-beige-dark/80 shadow-sm">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.5rem] bg-espresso">
              {videoSrc ? (
                <video
                  ref={videoRef}
                  src={videoSrc}
                  poster={posterSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover grayscale contrast-110"
                />
              ) : (
                <img
                  src={posterSrc}
                  alt="Práctica de Pilates en Nook Pilates"
                  className={`w-full h-full object-cover grayscale contrast-110 transition-transform duration-700 ${
                    paused ? 'scale-100' : 'scale-[1.03]'
                  }`}
                />
              )}

              <button
                type="button"
                onClick={togglePlayback}
                aria-label={paused ? 'Reproducir' : 'Pausar'}
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-espresso/85 hover:bg-espresso text-cream text-[11px] font-montserrat font-medium backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
              >
                {paused ? (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    <span>Reproducir</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3 h-3 fill-current" />
                    <span>Pausar</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Copy editorial y tarjetas de métricas */}
        <div className="lg:col-span-5">
          <span className="font-montserrat text-[11px] uppercase tracking-[0.18em] text-olive-deep font-semibold">
            El estudio
          </span>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] text-espresso mt-3 leading-[1.1]">
            Fuerza real, cero ego y atención personalizada.
          </h2>

          <p className="font-montserrat text-sm sm:text-[15px] text-espresso-muted mt-4 leading-relaxed">
            Un espacio cálido de luz natural y camas reformer de madera clara diseñado para cuidar
            tu cuerpo en grupos íntimos.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-beige-niche/80 border border-beige-dark p-5">
              <p className="font-display text-2xl sm:text-3xl text-terracotta leading-none">
                10 camas
              </p>
              <p className="font-montserrat text-[11px] sm:text-xs text-espresso-muted mt-2">
                Cupo máximo por sesión
              </p>
            </div>

            <div className="rounded-2xl bg-beige-niche/80 border border-beige-dark p-5">
              <p className="font-display text-2xl sm:text-3xl text-olive-deep leading-none">
                50 min
              </p>
              <p className="font-montserrat text-[11px] sm:text-xs text-espresso-muted mt-2">
                Técnica, postura y control
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}