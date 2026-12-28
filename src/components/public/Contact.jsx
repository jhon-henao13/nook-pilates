import { useState } from 'react';
import { MapPin, MessageCircle, ExternalLink, CheckCircle2, Send } from 'lucide-react';
import BrandLogo from '../brand/BrandLogo';

const STUDIO_HOURS = [
  { label: 'Acceso principal', value: 'Por calle Santa Elena' },
  { label: 'Lunes a Viernes', value: '7:00 AM – 7:30 PM' },
  { label: 'Sábados', value: '8:00 AM – 1:00 PM' },
  { label: 'Calcetines con grip', value: 'Disponibles en estudio' },
];

export default function Contact({
  addressLine1 = 'Aurelio Ortega 650, El Capullo, 45150',
  cityNote = 'Zapopan, Jal. · La entrada es por calle Santa Elena.',
  mapsUrl = 'https://maps.google.com/?q=Aurelio+Ortega+650+El+Capullo+Zapopan',
  whatsappUrl = 'https://wa.me/523300000000',
  onSubmitForm,
}) {
  const [form, setForm] = useState({
    name: '',
    whatsapp: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'sent' | 'error'
  const [feedback, setFeedback] = useState('');

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (status === 'sent' || status === 'error') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.message.trim()) {
      setStatus('error');
      setFeedback('Escribe tu nombre y un breve mensaje.');
      return;
    }

    setStatus('submitting');
    try {
      if (onSubmitForm) {
        await onSubmitForm({
          name: form.name.trim(),
          whatsapp: form.whatsapp.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        });
      }
      setStatus('sent');
      setFeedback('Recibido. Te responderemos hoy mismo.');
      setForm({ name: '', whatsapp: '', email: '', message: '' });
    } catch {
      setStatus('error');
      setFeedback('No se pudo enviar ahora. Intenta de nuevo o escríbenos por WhatsApp.');
    }
  };

  return (
    <section
      id="sec-contacto"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-beige-dark/70"
    >
      {/* Fila superior: Ficha de ubicación + Mapa editorial */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Tarjeta izquierda */}
        <div className="lg:col-span-5 rounded-[2rem] bg-beige-niche border border-beige-dark/90 p-7 sm:p-9 flex flex-col justify-between shadow-sm">
          <div>
            <BrandLogo variant="dark" className="h-14 w-auto mb-6" />

            <p className="font-montserrat text-[11px] uppercase tracking-[0.2em] text-olive-deep font-semibold">
              Ubicación
            </p>
            <h2 className="font-display text-3xl sm:text-[2.35rem] text-espresso mt-2 leading-[1.12]">
              {addressLine1}
            </h2>
            <p className="font-montserrat text-xs sm:text-sm text-espresso-muted mt-2.5">
              {cityNote.includes('La entrada') ? (
                <>
                  Zapopan, Jal. ·{' '}
                  <span className="text-terracotta font-medium">
                    La entrada es por calle Santa Elena.
                  </span>
                </>
              ) : (
                cityNote
              )}
            </p>

            <dl className="mt-6 rounded-2xl bg-cream/90 border border-beige-dark/80 divide-y divide-beige-dark/60 px-4 py-1">
              {STUDIO_HOURS.map((row) => (
                <div
                  key={row.label}
                  className="py-2.5 flex items-center justify-between gap-4 text-xs font-montserrat"
                >
                  <dt className="text-espresso-muted">{row.label}</dt>
                  <dd className="font-semibold text-espresso text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-terracotta hover:bg-terracotta-dark text-cream text-xs sm:text-sm font-montserrat font-medium transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-olive-deep hover:bg-espresso text-cream text-xs sm:text-sm font-montserrat font-medium transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive-deep"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Mapa editorial estilizado (derecha) */}
        <div className="lg:col-span-7 rounded-[2rem] bg-beige-niche/80 border border-beige-dark/90 p-3.5 sm:p-4 shadow-sm flex">
          <div className="relative w-full min-h-[340px] sm:min-h-[420px] rounded-[1.5rem] bg-cream border border-beige-dark/80 overflow-hidden">
            {/* Calles y manzanas minimalistas */}
            <div
              aria-hidden="true"
              className="absolute inset-0 grid grid-cols-3 grid-rows-2 gap-5 p-6 pt-24"
            >
              <div className="rounded-2xl bg-olive-light/85 border border-olive-sage/30 flex flex-col items-center justify-center gap-2 p-3">
                <div className="w-12 h-12 rounded-full bg-olive-sage/45" />
                <div className="flex gap-2">
                  <span className="w-7 h-7 rounded-full bg-olive-sage/55" />
                  <span className="w-9 h-9 rounded-full bg-olive-sage/40 -mt-2" />
                </div>
                <span className="font-montserrat text-[10px] uppercase tracking-[0.18em] text-olive-deep/80 font-semibold mt-1">
                  Colonia
                </span>
              </div>

              <div className="rounded-2xl bg-beige/65 border border-beige-dark/60" />
              <div className="rounded-2xl bg-beige/65 border border-beige-dark/60" />
              <div className="rounded-2xl bg-beige/75 border border-dashed border-terracotta/55" />
              <div className="rounded-2xl bg-beige/55 border border-beige-dark/50" />
              <div className="rounded-2xl bg-beige/55 border border-beige-dark/50" />
            </div>

            {/* Ejes viales */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[56%] -translate-y-1/2 h-9 bg-cream/95 border-y border-beige-dark/70 flex items-center justify-center"
            >
              <span className="font-montserrat text-[10px] uppercase tracking-[0.26em] text-espresso-muted font-semibold">
                Av. Aurelio Ortega
              </span>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-[23%] -translate-x-1/2 w-8 bg-cream/95 border-x border-beige-dark/70 flex items-center justify-center"
            >
              <span className="font-montserrat text-[9px] uppercase tracking-[0.22em] text-espresso-muted font-semibold -rotate-90 whitespace-nowrap">
                Entrada Santa Elena
              </span>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-[25%] translate-x-1/2 w-7 bg-cream/95 border-x border-beige-dark/70 flex items-center justify-center"
            >
              <span className="font-montserrat text-[9px] uppercase tracking-[0.22em] text-espresso-muted font-semibold rotate-90 whitespace-nowrap">
                Zapopan Centro
              </span>
            </div>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 left-[44%] font-montserrat text-[10px] uppercase tracking-[0.22em] text-espresso-muted font-medium"
            >
              El Capullo · 45150
            </span>

            {/* Pin del estudio */}
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Abrir ubicación de Nook Pilates en Google Maps"
              className="group absolute left-[44%] top-[44%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus-visible:outline-none"
            >
              <span className="w-12 h-12 rounded-full bg-terracotta text-cream shadow-lg ring-4 ring-cream flex items-center justify-center transition-transform group-hover:scale-105">
                <MapPin className="w-5 h-5" />
              </span>
            </a>

            {/* Tarjeta flotante superior */}
            <div className="absolute top-4 left-4 right-4 sm:right-auto sm:max-w-sm rounded-2xl bg-cream/95 backdrop-blur-md border border-beige-dark shadow-md px-4 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-terracotta text-cream font-display text-xl flex items-center justify-center shrink-0">
                N
              </div>
              <div className="min-w-0">
                <p className="font-montserrat text-xs sm:text-sm font-semibold text-espresso truncate">
                  Nook Pilates · Aurelio Ortega 650
                </p>
                <p className="font-montserrat text-[11px] text-espresso-muted truncate">
                  El Capullo, 45150 · Entrada por Santa Elena
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fila inferior: Formulario Escríbenos */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 rounded-[2rem] bg-cream border border-beige-dark/90 p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
      >
        <div className="lg:col-span-4">
          <p className="font-montserrat text-[11px] uppercase tracking-[0.2em] text-olive-deep font-semibold">
            Contacto
          </p>
          <h3 className="font-display text-3xl text-espresso mt-1">Escríbenos</h3>
          <p className="font-montserrat text-xs sm:text-sm text-espresso-muted mt-1.5 leading-relaxed">
            ¿Primera vez o dudas sobre horarios? Te respondemos hoy mismo.
          </p>
        </div>

        <div className="lg:col-span-8 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={form.name}
              onChange={handleChange('name')}
              placeholder="Nombre"
              aria-label="Nombre"
              className="w-full rounded-xl bg-beige-niche/65 border border-beige-dark px-4 py-3 text-sm font-montserrat text-espresso placeholder:text-espresso-muted/70 focus:bg-cream focus:border-terracotta focus:outline-none transition-colors"
            />
            <input
              type="tel"
              value={form.whatsapp}
              onChange={handleChange('whatsapp')}
              placeholder="WhatsApp"
              aria-label="WhatsApp"
              className="w-full rounded-xl bg-beige-niche/65 border border-beige-dark px-4 py-3 text-sm font-montserrat text-espresso placeholder:text-espresso-muted/70 focus:bg-cream focus:border-terracotta focus:outline-none transition-colors"
            />
            <input
              type="email"
              value={form.email}
              onChange={handleChange('email')}
              placeholder="Correo"
              aria-label="Correo"
              className="w-full rounded-xl bg-beige-niche/65 border border-beige-dark px-4 py-3 text-sm font-montserrat text-espresso placeholder:text-espresso-muted/70 focus:bg-cream focus:border-terracotta focus:outline-none transition-colors"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={form.message}
              onChange={handleChange('message')}
              placeholder="Mensaje..."
              aria-label="Mensaje"
              className="flex-1 rounded-xl bg-beige-niche/65 border border-beige-dark px-4 py-3 text-sm font-montserrat text-espresso placeholder:text-espresso-muted/70 focus:bg-cream focus:border-terracotta focus:outline-none transition-colors"
            />

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-terracotta hover:bg-terracotta-dark disabled:opacity-60 text-cream text-sm font-montserrat font-medium transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              {status === 'sent' ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Enviado</span>
                </>
              ) : (
                <>
                  <span>{status === 'submitting' ? 'Enviando...' : 'Enviar'}</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>

          {feedback && (
            <p
              role="status"
              className={`text-xs font-montserrat ${
                status === 'error' ? 'text-terracotta-dark font-medium' : 'text-olive-deep font-medium'
              }`}
            >
              {feedback}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}