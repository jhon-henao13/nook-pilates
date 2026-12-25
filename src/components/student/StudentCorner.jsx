import { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { supabase } from '../../lib/supabaseClient';
import MonitoAvatar from '../brand/MonitoAvatar';
import SalonMap from './SalonMap';
import BookBedModal from './BookBedModal';
import WallFeed from './WallFeed';
import WallComposer from './WallComposer';
import AvatarEditor from './AvatarEditor';
import WeeklyCalendar from './WeeklyCalendar';

const DAYS = [
  { id: 'lun', label: 'Lun' },
  { id: 'mar', label: 'Mar' },
  { id: 'mie', label: 'Mié' },
  { id: 'jue', label: 'Jue' },
  { id: 'vie', label: 'Vie' },
  { id: 'sab', label: 'Sáb' },
];

export default function StudentCorner() {
  const { profile, refreshProfile } = useApp();
  const [tab, setTab] = useState('salon');
  const [day, setDay] = useState('jue');
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [bedModalOpen, setBedModalOpen] = useState(false);
  const [selectedBed, setSelectedBed] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [avatarOpen, setAvatarOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data } = await supabase
        .from('classes')
        .select('*')
        .eq('day', day)
        .eq('active', true)
        .order('time');
      if (cancelled) return;
      setClasses(data || []);
      setSelectedClass((prev) => {
        if (prev && data?.some((c) => c.id === prev.id)) return prev;
        return data?.[0] || null;
      });
    })();
    return () => { cancelled = true; };
  }, [day]);

  if (!profile) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <span className="nook-eyebrow text-[11px] text-olive-deep">Mi Rincón</span>
        <h2 className="font-display text-3xl sm:text-4xl text-espresso mt-2">
          Inicia sesión para entrar
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-4 mb-6">
        <MonitoAvatar avatar={profile.avatar || {}} size="w-16 h-16" />
        <div className="flex-1">
          <span className="nook-eyebrow text-[11px] text-olive-deep">Mi Rincón</span>
          <h1 className="font-display text-3xl sm:text-4xl text-espresso mt-1">
            Hola, {profile.name?.split(' ')[0]}
          </h1>
          <p className="text-espresso-muted mt-1 text-sm">
            {profile.credits ?? 0} créditos disponibles
          </p>
        </div>
        <button
          onClick={() => setAvatarOpen(true)}
          className="px-3.5 py-2 rounded-full bg-beige hover:bg-beige-dark text-espresso text-xs font-semibold shrink-0"
        >
          Editar monito
        </button>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 border-b border-beige">
        {[
          { id: 'salon', label: 'Salón' },
          { id: 'calendario', label: 'Calendario' },
          { id: 'muro', label: 'Muro' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              tab === t.id ? 'bg-terracotta text-cream' : 'bg-beige/60 text-espresso hover:bg-beige-dark'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'salon' && (
        <>
          <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
            {DAYS.map((d) => (
              <button
                key={d.id}
                onClick={() => setDay(d.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold shrink-0 transition-colors ${
                  day === d.id ? 'bg-olive-deep text-cream' : 'bg-beige/60 text-espresso hover:bg-beige-dark'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          {classes.length === 0 ? (
            <p className="text-sm text-espresso-muted py-6">No hay clases este día.</p>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mb-6">
                {classes.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedClass(c)}
                    className={`text-left p-3 rounded-xl border transition-all ${
                      selectedClass?.id === c.id
                        ? 'border-terracotta bg-terracotta-light'
                        : 'border-beige-dark bg-white hover:border-terracotta/50'
                    }`}
                  >
                    <span className="font-montserrat text-[11px] font-semibold text-terracotta block">
                      {c.time}
                    </span>
                    <span className="text-sm font-semibold text-espresso block">{c.modality}</span>
                  </button>
                ))}
              </div>

              {selectedClass && (
                <>
                  <div className="mb-3">
                    <h2 className="font-display text-2xl text-espresso">
                      {selectedClass.modality} · {selectedClass.time}
                    </h2>
                    <p className="text-xs text-espresso-muted">Elige tu cama reformer</p>
                  </div>
                  <SalonMap
                    key={`${selectedClass.id}-${refreshKey}`}
                    classId={selectedClass.id}
                    maxBeds={selectedClass.max_beds}
                    onSelectBed={({ bed, occupant, isMine }) => {
                      if (isMine) return;
                      if (occupant) {
                        alert(`Cama ocupada por ${occupant.name}`);
                        return;
                      }
                      setSelectedBed(bed);
                      setBedModalOpen(true);
                    }}
                  />
                </>
              )}
            </>
          )}
        </>
      )}

      {tab === 'calendario' && (
        <WeeklyCalendar
          onSelectClass={(cls) => {
            setDay(cls.day);
            setSelectedClass(cls);
            setTab('salon');
          }}
        />
      )}

      {tab === 'muro' && (
        <div>
          <WallComposer onPosted={() => setRefreshKey((k) => k + 1)} />
          <WallFeed key={refreshKey} />
        </div>
      )}

      {selectedBed !== null && selectedClass && (
        <BookBedModal
          open={bedModalOpen}
          onClose={() => { setBedModalOpen(false); setSelectedBed(null); }}
          bed={selectedBed}
          classInfo={selectedClass}
          onSuccess={() => {
            setRefreshKey((k) => k + 1);
            refreshProfile?.();
          }}
        />
      )}

      <AvatarEditor open={avatarOpen} onClose={() => setAvatarOpen(false)} />
    </div>
  );
}