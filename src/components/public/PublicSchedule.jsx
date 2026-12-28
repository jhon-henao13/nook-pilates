import { useState } from 'react';
import { useApp } from '../../context/AppContext';

const DEFAULT_DAYS = [
  { id: 'lun', short: 'Lun', date: '7 Dic', hasClasses: true },
  { id: 'mar', short: 'Mar', date: '8 Dic', hasClasses: true },
  { id: 'mie', short: 'Mié', date: '9 Dic', hasClasses: true },
  { id: 'jue', short: 'Jue', date: '10 Dic', hasClasses: true },
  { id: 'vie', short: 'Vie', date: '11 Dic', hasClasses: true },
  { id: 'sab', short: 'Sáb', date: '12 Dic', hasClasses: true },
];

const DEFAULT_CLASSES = [
  {
    id: 'c1',
    dayId: 'sab',
    time: '8:00 AM',
    title: 'Fuerza & Centro',
    coach: 'Coach Vale',
    available: 3,
  },
  {
    id: 'c2',
    dayId: 'sab',
    time: '9:30 AM',
    title: 'Primeros Resortes',
    coach: 'Coach Fer',
    available: 4,
  },
  {
    id: 'c3',
    dayId: 'sab',
    time: '11:00 AM',
    title: 'Postura & Respiro',
    coach: 'Coach Santi',
    available: 6,
  },
];

export default function PublicSchedule({
  days = DEFAULT_DAYS,
  classes = DEFAULT_CLASSES,
  onReserve,
  onViewAllWeek,
}) {
  const app = useApp();
  const [selectedDay, setSelectedDay] = useState(days[days.length - 1]?.id ?? 'sab');
  const [showAll, setShowAll] = useState(false);

  const visibleClasses = showAll
    ? classes
    : classes.filter((item) => item.dayId === selectedDay);

  const handleReserve = (session) => {
    if (onReserve) {
      onReserve(session);
      return;
    }
    if (app.profile) {
      app.setMainView('student');
      return;
    }
    app.openLogin?.();
  };

  const handleToggleWeek = () => {
    if (onViewAllWeek) {
      onViewAllWeek();
      return;
    }
    setShowAll((prev) => !prev);
  };

  return (
    <section
      id="sec-horarios"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24"
    >
      <div className="rounded-[2rem] bg-white/85 border border-beige-dark/80 p-6 sm:p-9 shadow-sm">
        {/* Cabecera */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-montserrat text-[11px] uppercase tracking-[0.16em] text-espresso-muted font-medium">
              50 min · Máx. 10 camas
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-espresso mt-1">
              Días y horarios
            </h2>
          </div>

          <button
            type="button"
            onClick={handleToggleWeek}
            className="px-4 py-2 rounded-full bg-cream border border-beige-dark text-xs font-montserrat font-medium text-espresso hover:border-terracotta hover:text-terracotta transition-colors"
          >
            {showAll ? 'Ver por día' : 'Toda la semana'}
          </button>
        </div>

        {/* Selector de días */}
        <div className="mt-6 grid grid-cols-3 sm:grid-cols-6 gap-3">
          {days.map((day) => {
            const active = !showAll && selectedDay === day.id;
            return (
              <button
                key={day.id}
                type="button"
                onClick={() => {
                  setShowAll(false);
                  setSelectedDay(day.id);
                }}
                className={`rounded-2xl py-3.5 px-3 border text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                  active
                    ? 'bg-olive-deep text-cream border-olive-deep shadow-sm'
                    : 'bg-cream/60 text-espresso border-beige-dark hover:border-olive-sage hover:bg-beige-niche/60'
                }`}
              >
                <span className="block font-montserrat text-xs font-semibold">
                  {day.short}
                </span>
                <span
                  className={`block font-montserrat text-[11px] mt-0.5 ${
                    active ? 'text-cream/80' : 'text-espresso-muted'
                  }`}
                >
                  {day.date}
                </span>
                <span
                  className={`block w-1.5 h-1.5 rounded-full mx-auto mt-2 ${
                    active
                      ? 'bg-cream'
                      : day.hasClasses
                        ? 'bg-terracotta/80'
                        : 'bg-transparent'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Lista de clases */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleClasses.length > 0 ? (
            visibleClasses.map((session) => (
              <article
                key={session.id}
                className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 rounded-2xl bg-cream/65 border border-beige-dark/90 px-4 py-3.5 hover:border-terracotta/45 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="shrink-0 px-3 py-1.5 rounded-full bg-terracotta-light text-terracotta text-[11px] font-montserrat font-semibold whitespace-nowrap">
                    {session.time}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg text-espresso truncate leading-tight">
                      {session.title}
                    </h3>
                    <p className="font-montserrat text-xs text-espresso-muted truncate mt-0.5">
                      {session.coach}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 ml-auto">
                  <span className="px-2.5 py-1 rounded-full bg-olive-light text-olive-deep text-[11px] font-montserrat font-semibold whitespace-nowrap">
                    {session.available} lib.
                  </span>
                  <button
                    type="button"
                    onClick={() => handleReserve(session)}
                    className="px-4 py-2 rounded-full bg-terracotta hover:bg-terracotta-dark text-cream text-xs font-montserrat font-medium transition-colors"
                  >
                    Reservar
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="md:col-span-2 rounded-2xl bg-cream/60 border border-dashed border-beige-dark py-8 text-center">
              <p className="font-montserrat text-sm text-espresso-muted">
                No hay sesiones cargadas para este día.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}