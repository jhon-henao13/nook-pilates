import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useApp } from '../../context/AppContext';
import ReformerBed from './ReformerBed';

export default function SalonMap({ classId, maxBeds = 10, onSelectBed }) {
  const { profile } = useApp();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!classId) return;
    let cancelled = false;
    setLoading(true);
    (async () => {
      const { data } = await supabase
        .from('bookings')
        .select('*, member:member_id (id, name, avatar)')
        .eq('class_id', classId);
      if (!cancelled) {
        setBookings(data || []);
        setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [classId]);

  const byBed = {};
  bookings.forEach((b) => { byBed[b.bed] = b; });

  const beds = Array.from({ length: maxBeds }, (_, i) => i + 1);

  if (loading) {
    return <div className="h-64 rounded-2xl bg-beige/50 animate-pulse" />;
  }

  return (
    <div className="bg-white rounded-[2rem] p-4 sm:p-5 border border-beige-dark">
      <div className="grid grid-cols-5 gap-2 sm:gap-3">
        {beds.map((n) => {
          const booking = byBed[n];
          const occupant = booking?.member || null;
          const isMine = booking?.member_id === profile?.id;
          return (
            <ReformerBed
              key={n}
              bed={n}
              occupant={occupant}
              isMine={isMine}
              onClick={() => {
                if (isMine) return;
                onSelectBed?.({ bed: n, occupant, isMine, booking: booking || null });
              }}
            />
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3 mt-5 text-[11px] font-montserrat text-espresso-muted">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-terracotta" /> Tu cama
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-espresso" /> Ocupada
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full border-2 border-dashed border-olive-mid" /> Libre
        </span>
      </div>
    </div>
  );
}