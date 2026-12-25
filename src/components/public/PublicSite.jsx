import PackagesBar from './PackagesBar';

export default function PublicSite() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <span className="nook-eyebrow text-[11px] font-semibold text-olive-deep">
          Reformer boutique · Zapopan
        </span>
        <h1 className="font-display text-4xl sm:text-6xl text-espresso mt-3 max-w-3xl leading-[1.05]">
          Vuelve a tu cuerpo, <em className="text-terracotta">a tu ritmo</em>.
        </h1>
        <p className="text-espresso-muted mt-5 max-w-xl leading-relaxed">
          Máximo 10 camas de madera clara, luz natural de mañana y olivos en el ventanal.
          Movimiento que cuida tu cuerpo en lugar de castigarlo.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#sec-paquetes"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-terracotta hover:bg-terracotta-dark text-cream text-sm font-semibold transition-all shadow-sm"
          >
            Ver paquetes
          </a>
          <a
            href="#sec-horarios"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-beige hover:bg-beige-dark text-espresso text-sm font-semibold transition-all"
          >
            Horarios
          </a>
        </div>
      </section>

      <PackagesBar />

      {/* Secciones placeholder — se implementan en la siguiente iteración */}
      <section id="sec-horarios" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <span className="nook-eyebrow text-[11px] font-semibold text-olive-deep">Días y horarios</span>
        <h2 className="font-display text-3xl sm:text-4xl text-espresso mt-1.5">Próximamente: calendario público</h2>
      </section>

      <section id="sec-coaches" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-beige">
        <span className="nook-eyebrow text-[11px] font-semibold text-olive-deep">Equipo</span>
        <h2 className="font-display text-3xl sm:text-4xl text-espresso mt-1.5">Conoce a tus coaches</h2>
      </section>

      <section id="sec-galeria" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-beige">
        <span className="nook-eyebrow text-[11px] font-semibold text-olive-deep">El rincón</span>
        <h2 className="font-display text-3xl sm:text-4xl text-espresso mt-1.5">Galería</h2>
      </section>

      <section id="sec-contacto" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-beige">
        <span className="nook-eyebrow text-[11px] font-semibold text-olive-deep">Contacto</span>
        <h2 className="font-display text-3xl sm:text-4xl text-espresso mt-1.5">Aurelio Ortega 650, El Capullo, Zapopan</h2>
      </section>
    </>
  );
}