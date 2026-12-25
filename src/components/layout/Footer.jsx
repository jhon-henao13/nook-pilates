import BrandLogo from '../brand/BrandLogo';

export default function Footer() {
  return (
    <footer className="bg-beige/80 border-t border-beige-dark mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <div className="inline-block bg-terracotta px-6 py-4 rounded-2xl mb-4 shadow-sm">
              <div className="min-w-[124px] w-[132px]">
                <BrandLogo variant="cream-on-terracotta" />
              </div>
            </div>
            <p className="text-sm text-espresso-muted max-w-sm leading-relaxed">
              Un rincón arquitectónico de reformer en Zapopan. Máximo 10 camas de madera clara, luz natural de mañana, olivos y movimiento que cuida tu cuerpo.
            </p>
            <p className="nook-eyebrow text-[10px] text-olive-deep font-semibold mt-4">
              EL CAPULLO, 45150 ZAPOPAN · ENTRADA POR SANTA ELENA
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="nook-eyebrow text-[11px] font-semibold text-espresso mb-3">Recorrer Nook</h4>
            <ul className="space-y-2 text-sm text-espresso-muted">
              {['El Estudio', 'Modalidades Reformer', 'Coaches', 'Ritual', 'Paquetes'].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-terracotta transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="nook-eyebrow text-[11px] font-semibold text-espresso mb-3">Horarios</h4>
            <ul className="space-y-1.5 text-sm text-espresso-muted font-montserrat">
              <li className="flex justify-between"><span>Lun a Vie</span><span className="font-medium text-espresso">7:00 AM – 7:30 PM</span></li>
              <li className="flex justify-between"><span>Sábados</span><span className="font-medium text-espresso">8:00 AM – 1:00 PM</span></li>
              <li className="flex justify-between"><span>Domingos</span><span className="text-olive-mid font-semibold">Descanso y calma</span></li>
            </ul>
            <p className="text-xs text-espresso-muted mt-3">
              Aurelio Ortega 650, El Capullo, 45150 Zapopan, Jal.
            </p>
          </div>
        </div>

        <div className="border-t border-beige-dark mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-espresso-muted gap-2">
          <p>© 2026 Nook Pilates. Muévete a tu ritmo.</p>
          <p className="font-montserrat text-[11px]">Plataforma Editorial & Operativa</p>
        </div>
      </div>
    </footer>
  );
}