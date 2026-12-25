import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';

const EMPTY = {
  id: '', name: '', subtitle: '', credits: 1, price: 0,
  validity: '', tag: '', desc: '', featured: false,
};

export default function AdminPackages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const { data } = await supabase.from('packages').select('*').order('price');
    setPackages(data || []);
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
      credits: Number(editing.credits) || 1,
      price: Number(editing.price) || 0,
    };
    const { error } = await supabase.from('packages').upsert(payload);
    setSaving(false);
    if (error) { alert('Error: ' + error.message); return; }
    setEditing(null);
    load();
  }

  async function remove(id) {
    if (!confirm('¿Eliminar este paquete?')) return;
    const { error } = await supabase.from('packages').delete().eq('id', id);
    if (error) { alert('Error: ' + error.message); return; }
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-2xl text-espresso">Paquetes</h2>
        <button
          onClick={() => setEditing({ ...EMPTY })}
          className="px-4 py-2 rounded-full bg-terracotta hover:bg-terracotta-dark text-cream text-xs font-semibold"
        >
          + Nuevo paquete
        </button>
      </div>

      {loading ? (
        <div className="h-32 rounded-2xl bg-beige/50 animate-pulse" />
      ) : packages.length === 0 ? (
        <p className="text-sm text-espresso-muted">Sin paquetes todavía.</p>
      ) : (
        <div className="grid gap-3">
          {packages.map((p) => (
            <div key={p.id} className="rounded-2xl border border-beige-dark bg-white p-4 flex items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-espresso">{p.name}</span>
                  {p.featured && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-terracotta-light text-terracotta">
                      Destacado
                    </span>
                  )}
                  {p.tag && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-beige text-espresso-muted">
                      {p.tag}
                    </span>
                  )}
                </div>
                <p className="text-xs text-espresso-muted mt-0.5">{p.subtitle}</p>
                <p className="font-montserrat text-sm font-bold text-olive-deep mt-1">
                  ${Number(p.price).toLocaleString('es-MX')} · {p.credits} créditos · {p.validity}
                </p>
              </div>
              <button
                onClick={() => setEditing({ ...p })}
                className="px-3 py-1.5 rounded-lg bg-beige hover:bg-beige-dark text-espresso text-xs font-semibold"
              >
                Editar
              </button>
              <button
                onClick={() => remove(p.id)}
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
          <div className="bg-cream rounded-[2rem] max-w-lg w-full p-6 shadow-2xl border border-beige-dark relative animate-pop max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setEditing(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-beige hover:bg-beige-dark flex items-center justify-center text-espresso text-sm"
            >
              ✕
            </button>

            <h3 className="font-display text-2xl text-espresso mb-4">
              {editing.name || 'Nuevo paquete'}
            </h3>

            <div className="grid gap-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-espresso mb-1">ID (slug)</label>
                  <input
                    type="text"
                    value={editing.id}
                    onChange={(e) => setEditing({ ...editing, id: e.target.value })}
                    disabled={packages.some((p) => p.id === editing.id)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-espresso mb-1">Nombre</label>
                  <input
                    type="text"
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-espresso mb-1">Subtítulo</label>
                <input
                  type="text"
                  value={editing.subtitle || ''}
                  onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-espresso mb-1">Créditos</label>
                  <input
                    type="number" min="1"
                    value={editing.credits}
                    onChange={(e) => setEditing({ ...editing, credits: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-espresso mb-1">Precio (MXN)</label>
                  <input
                    type="number" min="0"
                    value={editing.price}
                    onChange={(e) => setEditing({ ...editing, price: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-espresso mb-1">Vigencia</label>
                  <input
                    type="text"
                    value={editing.validity || ''}
                    onChange={(e) => setEditing({ ...editing, validity: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-espresso mb-1">Etiqueta</label>
                  <input
                    type="text"
                    value={editing.tag || ''}
                    onChange={(e) => setEditing({ ...editing, tag: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-espresso mb-1">Descripción</label>
                <textarea
                  value={editing.desc || ''}
                  onChange={(e) => setEditing({ ...editing, desc: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-beige-dark text-sm focus:outline-none focus:border-terracotta resize-none"
                />
              </div>

              <label className="flex items-center gap-2 text-sm text-espresso">
                <input
                  type="checkbox"
                  checked={!!editing.featured}
                  onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                  className="w-4 h-4 rounded"
                />
                Destacar en el home (tarjeta terracota)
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