import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';

const DAYS = [
  { id: 'lun', label: 'Lunes' },
  { id: 'mar', label: 'Martes' },
  { id: 'mie', label: 'Miércoles' },
  { id: 'jue', label: 'Jueves' },
  { id: 'vie', label: 'Viernes' },
  { id: 'sab', label: 'Sábado' },
];

export default function AdminSchedule() {
  const [day, setDay] = useState('jue');
  const [classes, setClasses] = useState([]);
  const [bookings, setBookings] = useState({});
  const [loading, setLoading] = useState(true);

  async function loadData() {
    setLoading(true);
    const { data: classesData } = await supabase
      .from('classes')
      .select('*')
      .eq('day', day)
      .eq('active', true)
      .order('time');

    setClasses(classesData || []);

    if (classesData && classesData.length > 0) {
      const ids = classesData.map((c) => c.id);
      const { data: bookingsData } = await supabase
        .from('bookings')
        .select('*, member:member_id (id, name, avatar)')
        .in('class_id', ids)
        .order('bed');

      const grouped = {};
      (bookingsData || []).forEach((b) => {
        if (!grouped[b.class_id]) grouped[b.class_id] = [];
        grouped[b.class_id].push(b);
      });
      setBookings(grouped);
    } else {
      setBookings({});
    }
    setLoading(false);
  }

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [day]);

  async function markAttended(bookingId) {
    const { error } = await supabase
      .from('bookings')
      .update({ attended: true, attended_at: new Date().toISOString() })
      .eq('id', bookingId);
    if (error) {
      alert('Error: ' + error.message);
      return;
    }
    await loadData();
  }

  return (
    <div>
      <h2 className="font-display text-2xl text-espresso mb-4">Horarios · {DAYS.find((d) => d.id === day)?.label}</h2>

      <div className="flex gap-2 mb-5 overflow-x-auto pb-2">
        {DAYS.map((d) => (
          <button
            key={d.id}
            onClick={() => setDay(d.id)}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold shrink-0 transition-colors ${
              day === d.id ? 'bg-terracotta text-cream' : 'bg-beige/60 text-espresso hover:bg-beige-dark'
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="h-32 rounded-2xl bg-beige/50 animate-pulse" />
      ) : classes.length === 0 ? (
        <p className="text-sm text-espresso-muted">No hay clases este día.</p>
      ) : (
        <div className="space-y-4">
          {classes.map((cls) => {
            const list = bookings[cls.id] || [];
            const attended = list.filter((b) => b.attended).length;
            return (
              <div key={cls.id} className="rounded-2xl border border-beige-dark bg-white p-5">
                <div className="flex items-baseline justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-display text-xl text-espresso">{cls.modality}</h3>
                    <p className="text-xs text-espresso-muted font-montserrat">
                      {cls.time} · Coach {cls.coach_id} · Máx. {cls.max_beds} camas
                    </p>
                  </div>
                  <span className="text-[11px] font-montserrat font-semibold text-olive-deep bg-olive-light px-2.5 py-1 rounded-full whitespace-nowrap">
                    {attended}/{list.length} asistieron
                  </span>
                </div>

                {list.length === 0 ? (
                  <p className="text-xs text-espresso-muted italic">Sin reservas aún.</p>
                ) : (
                  <div className="grid gap-2">
                    {list.map((b) => (
                      <div
                        key={b.id}
                        className="flex items-center justify-between gap-3 py-2 px-3 rounded-xl bg-beige/40"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-montserrat text-xs font-semibold text-espresso w-8 shrink-0">
                            #{b.bed}
                          </span>
                          <span className="text-sm text-espresso truncate">
                            {b.member?.name || 'Alumna'}
                          </span>
                        </div>
                        {b.attended ? (
                          <span className="text-[10px] font-montserrat font-semibold text-olive-deep bg-olive-light px-2 py-1 rounded-full whitespace-nowrap">
                            ✓ Asistió
                          </span>
                        ) : (
                          <button
                            onClick={() => markAttended(b.id)}
                            className="px-3 py-1 rounded-full bg-terracotta hover:bg-terracotta-dark text-cream text-[10px] font-semibold whitespace-nowrap transition-colors"
                          >
                            Marcar asistencia
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <p className="text-xs text-espresso-muted mt-6">
        💡 Al marcar asistencia se dispara automáticamente la mención al muro si es primera clase o hito (25/50/100/200).
      </p>
    </div>
  );
}