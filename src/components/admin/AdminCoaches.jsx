import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import MonitoAvatar from '../brand/MonitoAvatar';

const EMPTY = {
  id: '',
  name: '',
  role: '',
  specialty: '',
  schedule_hint: '',
  photo_url: '',
  active: true,
  quote: '',
  note: '',
  avatar: {
    gender: 'female', skin: '#E6B89C', hair: 'bun',
    hairColor: '#5A3826', outfit: '#9A664D', accessory: 'headband',
  },
};

export default function AdminCoaches() {
  const [coaches, setCoaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const { data } = await supabase.from('coaches').select('*').order('name');
    setCoaches(data || []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function save() {
    if (!editing) return;
    if (!editing.id?.trim() || !editing.name?.trim()) {
      alert('ID y nombre son obligatorios');
      return;
    }
    setSaving(true);
    const payload = {
      ...editing,
      avatar: editing.avatar || EMPTY.avatar,
    };
    const { error } = await supabase.from('coaches').upsert(payload);
    setSaving(false);
    if (error) { alert('Error: ' + error.message); return; }
    setEditing(null);
    load();
  }

  async function remove(id) {
    if (!confirm('¿Eliminar este coach?')) return;
    const { error } = await supabase.from('coaches').delete().eq('id', id);
    if (error) { alert('Error: ' + error.message); return; }
    load();
  }

  const openEdit = (coach) => {
    if (!coach) return setEditing({ ...EMPTY });
    setEditing({ ...EMPTY, ...coach, avatar: coach.avatar || EMPTY.avatar });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-2xl text-espresso">Coaches</h2>
        <button
          onClick={() => openEdit(null)}
          className="px-4 py-2 rounded-full bg-terracotta hover:bg-terracotta-dark text-cream text-xs font-semibold"
        >
          + Nuevo coach
        </button>
      </div>

      {loading ? (
        <div className="h-32 rounded-2xl bg-beige/50 animate-pulse" />
      ) : coaches.length === 0 ? (
        <p className="text-sm text-espresso-muted">Aún no hay coaches. Crea el primero.</p>
      ) : (
        <div className="grid gap-3">
          {coaches.map((c) => (
            <div key={c.id} className="rounded-2xl border border-beige-dark bg-white p-4 flex items-center gap-4">
              <MonitoAvatar avatar={c.avatar || {}} size="w-12 h-12" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-espresso">{c.name}</span>
                  {!c.active && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-beige text-espresso-muted">
                      Inactivo
                    </span>
                  )}
                </div>
                <p className="text-xs text-espresso-muted">{c.role}</p>
                <p className="text-[11px] text-terracotta font-medium">{c.specialty}</p>
              </div>
              <button
                onClick={() => openEdit(c)}
                className="px-3 py-1.5 rounded-lg bg-beige hover:bg-beige-dark text-espresso text-xs font-semibold"
              >
                Editar
              </button>
              <button
                onClick={() => remove(c.id)}
                className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold"
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/60 backdrop-blur-sm p-4">
          <div className="bg-cream rounded-[2rem] max-w-2xl w-full p-6 shadow-2xl border border-beige-dark relative animate-pop max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setEditing(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-beige hover:bg-beige-dark flex items-center justify-center text-espresso text-sm"
            >
              ✕
            </button>

            <h3 className="font-display text-2xl text-espresso mb-4">
              {editing.name || 'Nuevo coach'}
            </h3>

            <div className="grid gap-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-espresso mb-1">ID (slug único)</label>
                  <input
                    type="text"
                    value={editing.id}
                    onChange={(e) => setEditing({ ...editing, id: e.target.value })}
                    disabled={coaches.some((c) => c.id === editing.id)}
                    placeholder="vale"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-espresso mb-1">Nombre</label>
                  <input
                    type="text"
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    placeholder="Coach Vale"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta"
                  />
                </div>
              </div>

              {[
                ['role', 'Rol / título'],
                ['specialty', 'Especialidad'],
                ['schedule_hint', 'Horarios'],
                ['photo_url', 'Foto URL'],
              ].map(([key, label]) => (
                <div key={key}>
                  <label className="block text-xs font-semibold text-espresso mb-1">{label}</label>
                  <input
                    type="text"
                    value={editing[key] || ''}
                    onChange={(e) => setEditing({ ...editing, [key]: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta"
                  />
                </div>
              ))}

              {[
                ['quote', 'Frase / cita'],
                ['note', 'Nota del día'],
              ].map(([key, label]) => (
                <div key={key}>
                  <label className="block text-xs font-semibold text-espresso mb-1">{label}</label>
                  <textarea
                    value={editing[key] || ''}
                    onChange={(e) => setEditing({ ...editing, [key]: e.target.value })}
                    rows={2}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta resize-none"
                  />
                </div>
              ))}

              <label className="flex items-center gap-2 text-sm text-espresso">
                <input
                  type="checkbox"
                  checked={editing.active !== false}
                  onChange={(e) => setEditing({ ...editing, active: e.target.checked })}
                  className="w-4 h-4 rounded"
                />
                Activo
              </label>
            </div>

            <div className="flex gap-2 mt-5">
              <button
                onClick={() => setEditing(null)}
                disabled={saving}
                className="flex-1 py-3 rounded-xl bg-beige hover:bg-beige-dark text-espresso text-sm font-semibold"
              >
                Cancelar
              </button>
              <button
                onClick={save}
                disabled={saving}
                className="flex-1 py-3 rounded-xl bg-terracotta hover:bg-terracotta-dark text-cream text-sm font-semibold disabled:opacity-50"
              >
                {saving ? 'Guardando…' : 'Guardar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}