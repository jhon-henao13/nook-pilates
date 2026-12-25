import { useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useApp } from '../../context/AppContext';

export default function BookBedModal({ open, onClose, bed, classInfo, onSuccess }) {
  const { profile, refreshProfile } = useApp();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleConfirm = async () => {
    if (!profile) return;
    if ((profile.credits ?? 0) < 1) {
      setError('No tienes créditos suficientes. Compra un paquete para reservar.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const { error: errBooking } = await supabase.from('bookings').insert({
        class_id: classInfo.id,
        member_id: profile.id,
        bed,
        attended: false,
      });
      if (errBooking) throw errBooking;

      const { error: errCredit } = await supabase
        .from('profiles')
        .update({ credits: (profile.credits ?? 0) - 1 })
        .eq('id', profile.id);
      if (errCredit) throw errCredit;

      await refreshProfile?.();
      onSuccess?.();
      onClose?.();
    } catch (err) {
      const msg = err?.message || 'Error al reservar';
      if (msg.includes('duplicate key')) {
        setError('Esa cama acaba de ser reservada por otra persona. Elige otra.');
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/60 backdrop-blur-sm p-4">
      <div className="bg-cream rounded-[2rem] max-w-md w-full p-6 sm:p-7 shadow-2xl border border-beige-dark relative animate-pop">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-beige hover:bg-beige-dark flex items-center justify-center text-espresso text-sm"
        >
          ✕
        </button>

        <span className="nook-eyebrow text-[10px] font-semibold text-olive-mid block">
          Confirmar reserva
        </span>
        <h3 className="font-display text-2xl text-espresso mt-1">
          Cama reformer #{bed}
        </h3>
        <p className="text-sm text-espresso-muted mt-1">
          {classInfo.modality} · {classInfo.time}
        </p>

        <div className="arch-niche rounded-2xl p-4 mt-5 border border-beige-dark">
          <div className="flex items-center justify-between text-sm">
            <span className="text-espresso-muted">Créditos disponibles</span>
            <span className="font-montserrat font-bold text-espresso">{profile?.credits ?? 0}</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-2">
            <span className="text-espresso-muted">Después de reservar</span>
            <span className="font-montserrat font-bold text-olive-deep">{(profile?.credits ?? 0) - 1}</span>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 mt-6">
          <button
            onClick={onClose}
            disabled={loading}
            className="py-3 rounded-xl bg-beige hover:bg-beige-dark text-espresso text-sm font-semibold disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            onClick={handleConfirm}
            disabled={loading || (profile?.credits ?? 0) < 1}
            className="py-3 rounded-xl bg-terracotta hover:bg-terracotta-dark disabled:opacity-50 text-cream text-sm font-semibold"
          >
            {loading ? 'Reservando…' : 'Confirmar'}
          </button>
        </div>
      </div>
    </div>
  );
}