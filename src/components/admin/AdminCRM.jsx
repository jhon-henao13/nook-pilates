import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import MonitoAvatar from '../brand/MonitoAvatar';

const STATUS_FILTERS = ['Todos', 'Activos', 'Primera vez', 'Por vencer', 'Inactivos'];

export default function AdminCRM() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Todos');
  const [selected, setSelected] = useState(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .in('role', ['student', 'coach'])
      .order('name');
    setMembers(data || []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  const filtered = members.filter((m) => {
    if (filter !== 'Todos' && m.status !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      if (
        !m.name?.toLowerCase().includes(q) &&
        !m.email?.toLowerCase().includes(q) &&
        !m.phone?.toLowerCase().includes(q)
      ) return false;
    }
    return true;
  });

  async function saveNote() {
    if (!selected) return;
    setSaving(true);
    const { error } = await supabase
      .from('profiles')
      .update({ care_notes: noteDraft })
      .eq('id', selected.id);
    setSaving(false);
    if (error) { alert('Error: ' + error.message); return; }
    await load();
    setSelected(null);
  }

  async function adjustCredits(delta) {
    if (!selected) return;
    const newCredits = Math.max(0, (selected.credits ?? 0) + delta);
    const { error } = await supabase
      .from('profiles')
      .update({ credits: newCredits })
      .eq('id', selected.id);
    if (error) { alert('Error: ' + error.message); return; }
    await load();
    setSelected({ ...selected, credits: newCredits });
  }

  return (
    <div>
      <h2 className="font-display text-2xl text-espresso mb-4">CRM · Comunidad</h2>

      <div className="flex flex-col sm:flex-row gap-2 mb-5">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nombre, correo o teléfono…"
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta"
        />
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                filter === f ? 'bg-terracotta text-cream' : 'bg-beige/60 text-espresso hover:bg-beige-dark'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="h-32 rounded-2xl bg-beige/50 animate-pulse" />
      ) : filtered.length === 0 ? (
        <p className="text-sm text-espresso-muted">No hay miembros que coincidan.</p>
      ) : (
        <div className="grid gap-2">
          {filtered.map((m) => (
            <button
              key={m.id}
              onClick={() => { setSelected(m); setNoteDraft(m.care_notes || ''); }}
              className="w-full text-left p-4 rounded-2xl border border-beige-dark bg-white hover:border-terracotta/50 transition-all flex items-center gap-3"
            >
              <MonitoAvatar avatar={m.avatar || {}} size="w-11 h-11" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-espresso truncate">{m.name}</span>
                  <span className={`text-[10px] font-montserrat font-semibold px-2 py-0.5 rounded-full ${
                    m.status === 'Activos' ? 'bg-olive-light text-olive-deep' :
                    m.status === 'Por vencer' ? 'bg-terracotta-light text-terracotta' :
                    m.status === 'Primera vez' ? 'bg-beige text-espresso' :
                    'bg-beige-dark text-espresso-muted'
                  }`}>
                    {m.status}
                  </span>
                </div>
                <p className="text-xs text-espresso-muted truncate">{m.email}</p>
              </div>
              <div className="text-right shrink-0">
                <span className="font-montserrat text-sm font-bold text-olive-deep block">
                  {m.credits ?? 0}
                </span>
                <span className="text-[10px] text-espresso-muted">créditos</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/60 backdrop-blur-sm p-4">
          <div className="bg-cream rounded-[2rem] max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-beige-dark relative animate-pop max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-beige hover:bg-beige-dark flex items-center justify-center text-espresso text-sm"
            >
              ✕
            </button>

            <div className="flex items-start gap-4 mb-5">
              <MonitoAvatar avatar={selected.avatar || {}} size="w-16 h-16" />
              <div className="flex-1">
                <h3 className="font-display text-2xl text-espresso">{selected.name}</h3>
                <p className="text-xs text-espresso-muted">{selected.email}</p>
                {selected.phone && <p className="text-xs text-espresso-muted">{selected.phone}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="arch-niche rounded-2xl p-3">
                <span className="nook-eyebrow text-[9px] text-espresso-muted block">Créditos</span>
                <span className="font-display text-2xl text-espresso">{selected.credits ?? 0}</span>
              </div>
              <div className="arch-niche rounded-2xl p-3">
                <span className="nook-eyebrow text-[9px] text-espresso-muted block">Paquete</span>
                <span className="text-sm font-semibold text-espresso">{selected.package || '—'}</span>
              </div>
            </div>

            <div className="flex gap-2 mb-5">
              <button
                onClick={() => adjustCredits(1)}
                className="flex-1 py-2 rounded-lg bg-olive-deep hover:bg-espresso text-cream text-xs font-semibold"
              >
                +1 crédito
              </button>
              <button
                onClick={() => adjustCredits(5)}
                className="flex-1 py-2 rounded-lg bg-olive-deep hover:bg-espresso text-cream text-xs font-semibold"
              >
                +5 créditos
              </button>
              <button
                onClick={() => adjustCredits(-1)}
                className="flex-1 py-2 rounded-lg bg-beige hover:bg-beige-dark text-espresso text-xs font-semibold"
              >
                -1
              </button>
            </div>

            <label className="block text-xs font-semibold text-espresso mb-1">
              Nota de cuidado (interna)
            </label>
            <textarea
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              rows={3}
              placeholder="Ej: Cuidar espalda baja, prefiere cama cerca del ventanal…"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta resize-none"
            />

            {selected.bio && (
              <div className="mt-4 p-3 rounded-xl bg-beige/50">
                <span className="nook-eyebrow text-[9px] text-espresso-muted block">Bio pública</span>
                <p className="text-sm text-espresso mt-1">{selected.bio}</p>
              </div>
            )}

            <div className="flex gap-2 mt-5">
              <button
                onClick={() => setSelected(null)}
                disabled={saving}
                className="flex-1 py-3 rounded-xl bg-beige hover:bg-beige-dark text-espresso text-sm font-semibold"
              >
                Cerrar
              </button>
              <button
                onClick={saveNote}
                disabled={saving}
                className="flex-1 py-3 rounded-xl bg-terracotta hover:bg-terracotta-dark text-cream text-sm font-semibold disabled:opacity-50"
              >
                {saving ? 'Guardando…' : 'Guardar nota'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}