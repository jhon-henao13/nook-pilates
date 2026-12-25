import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';

const DAYS = [
  { id: 'lun', label: 'Lun' },
  { id: 'mar', label: 'Mar' },
  { id: 'mie', label: 'Mié' },
  { id: 'jue', label: 'Jue' },
  { id: 'vie', label: 'Vie' },
  { id: 'sab', label: 'Sáb' },
];

export default function WeeklyCalendar({ onSelectClass }) {
  const [schedule, setSchedule] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: classes } = await supabase
        .from('classes')
        .select('*')
        .eq('active', true)
        .order('time');

      const { data: bookings } = await supabase
        .from('bookings')
        .select('class_id');

      const counts = {};
      (bookings || []).forEach((b) => {
        counts[b.class_id] = (counts[b.class_id] || 0) + 1;
      });

      const grouped = {};
      DAYS.forEach((d) => { grouped[d.id] = []; });
      (classes || []).forEach((c) => {
        if (grouped[c.day]) {
          grouped[c.day].push({ ...c, booked: counts[c.id] || 0 });
        }
      });

      setSchedule(grouped);
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-6 gap-2 min-w-[600px]">
        {DAYS.map((d) => (
          <div key={d.id} className="h-48 rounded-2xl bg-beige/50 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="grid grid-cols-6 gap-2 min-w-[600px]">
          {DAYS.map((d) => (
            <div key={d.id}>
              <h3 className="nook-eyebrow text-[10px] font-semibold text-olive-deep text-center mb-2">
                {d.label}
              </h3>
              <div className="space-y-1.5">
                {(schedule[d.id] || []).length === 0 ? (
                  <p className="text-[10px] text-espresso-muted text-center italic py-3">—</p>
                ) : (
                  (schedule[d.id] || []).map((c) => {
                    const full = c.booked >= c.max_beds;
                    return (
                      <button
                        key={c.id}
                        onClick={() => !full && onSelectClass?.(c)}
                        disabled={full}
                        className={`w-full text-left p-2 rounded-lg border transition-all ${
                          full
                            ? 'border-beige-dark bg-beige/40 opacity-60 cursor-not-allowed'
                            : 'border-beige-dark bg-white hover:border-terracotta hover:bg-terracotta-light'
                        }`}
                      >
                        <span className="font-montserrat text-[10px] font-semibold text-terracotta block">
                          {c.time}
                        </span>
                        <span className="text-[11px] font-medium text-espresso block leading-tight">
                          {c.modality}
                        </span>
                        <span className="font-montserrat text-[9px] text-espresso-muted block mt-1">
                          {c.booked}/{c.max_beds} camas
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="text-[11px] text-espresso-muted mt-4 text-center">
        Toca una clase para ver el mapa del salón y reservar tu cama
      </p>
    </div>
  );
}