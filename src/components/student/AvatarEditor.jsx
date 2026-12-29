import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useApp } from '../../context/AppContext';
import MonitoAvatar from '../brand/MonitoAvatar';

const CONFIG = {
  genders: [
    { id: 'female', label: 'Mujer' },
    { id: 'male',   label: 'Hombre' },
  ],
  skins: [
    { hex: '#F6DAC7', label: 'Porcelana' },
    { hex: '#E6B89C', label: 'Arena' },
    { hex: '#C98E6B', label: 'Miel' },
    { hex: '#9E6445', label: 'Bronce' },
    { hex: '#683F2C', label: 'Cacao' },
  ],
  hairs: [
    { id: 'bun',      label: 'Chongo' },
    { id: 'bob',      label: 'Bob' },
    { id: 'long',     label: 'Largo' },
    { id: 'wavy',     label: 'Ondulado' },
    { id: 'curly',    label: 'Rizado' },
    { id: 'ponytail', label: 'Coleta' },
    { id: 'short',    label: 'Corto' },
    { id: 'fade',     label: 'Fade' },
    { id: 'pixie',    label: 'Pixie' },
  ],
  hairColors: [
    { hex: '#231F1D', label: 'Negro' },
    { hex: '#5A3826', label: 'Castaño' },
    { hex: '#C69B53', label: 'Miel' },
    { hex: '#9B482B', label: 'Cobrizo' },
    { hex: '#9E9B95', label: 'Plata' },
  ],
  eyeColors: [
    { hex: '#241E1B', label: 'Café oscuro' },
    { hex: '#5A3826', label: 'Café miel' },
    { hex: '#4A6B8A', label: 'Azul' },
    { hex: '#5A7A4D', label: 'Verde olivo' },
    { hex: '#7A5A3A', label: 'Avellana' },
  ],
  bangs: [
    { id: 'none',     label: 'Sin flequillo' },
    { id: 'straight', label: 'Recto' },
    { id: 'side',     label: 'Lateral' },
    { id: 'curtain',  label: 'Cortina' },
  ],
  expressions: [
    { id: 'smile',   label: 'Sonrisa' },
    { id: 'neutral', label: 'Serena' },
    { id: 'smirk',   label: 'Pícara' },
    { id: 'grin',    label: 'Risa' },
    { id: 'wink',    label: 'Guiño' },
  ],
  outfits: [
    { hex: '#9A664D', label: 'Terracota' },
    { hex: '#4A4733', label: 'Olivo' },
    { hex: '#241E1B', label: 'Espresso' },
    { hex: '#D8CCB8', label: 'Arena' },
    { hex: '#7A825E', label: 'Salvia' },
  ],
  outfitPatterns: [
    { id: 'solid',   label: 'Liso' },
    { id: 'stripes', label: 'Rayas' },
    { id: 'dots',    label: 'Puntos' },
  ],
  accessories: [
    { id: 'none',        label: 'Ninguno' },
    { id: 'headband',    label: 'Banda' },
    { id: 'glasses',     label: 'Lentes' },
    { id: 'matcha',      label: 'Matcha' },
    { id: 'gripsocks',   label: 'Calcetines' },
    { id: 'cap',         label: 'Gorra' },
    { id: 'totebag',     label: 'Tote bag' },
    { id: 'waterbottle', label: 'Termo' },
    { id: 'visor',       label: 'Visera' },
    { id: 'beard',       label: 'Barba' },
  ],
};

const DEFAULT_AVATAR = {
  gender: 'female',
  skin: '#E6B89C',
  hair: 'bun',
  hairColor: '#5A3826',
  eyeColor: '#241E1B',
  bangs: 'none',
  expression: 'smile',
  outfit: '#9A664D',
  outfitPattern: 'solid',
  accessory: 'headband',
};

export default function AvatarEditor({ open, onClose }) {
  const { profile, refreshProfile } = useApp();
  const [avatar, setAvatar] = useState({ ...DEFAULT_AVATAR });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setAvatar({ ...DEFAULT_AVATAR, ...(profile?.avatar || {}) });
    }
  }, [open, profile]);

  if (!open) return null;

  const update = (key, value) => setAvatar((prev) => ({ ...prev, [key]: value }));

  const handleSave = async () => {
    if (!profile) return;
    setSaving(true);
    const { error } = await supabase
      .from('profiles')
      .update({ avatar })
      .eq('id', profile.id);
    setSaving(false);
    if (error) {
      alert('Error: ' + error.message);
      return;
    }
    await refreshProfile?.();
    onClose?.();
  };

  const Section = ({ title, children }) => (
    <div className="mb-4">
      <label className="block text-xs font-semibold text-espresso mb-1.5">{title}</label>
      {children}
    </div>
  );

  const swatch = (hex, active, onClick, title) => (
    <button
      key={hex}
      onClick={onClick}
      title={title}
      className={`w-9 h-9 rounded-full border-2 transition-all ${
        active ? 'border-terracotta scale-110' : 'border-beige-dark'
      }`}
      style={{ backgroundColor: hex }}
    />
  );

  const chip = (active, onClick, label, key) => (
    <button
      key={key || label}
      onClick={onClick}
      className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-all ${
        active ? 'bg-terracotta text-cream' : 'bg-beige/60 text-espresso hover:bg-beige-dark'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/60 backdrop-blur-sm p-4">
      <div className="bg-cream rounded-[2rem] max-w-lg w-full p-5 sm:p-7 shadow-2xl border border-beige-dark relative animate-pop max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-beige hover:bg-beige-dark flex items-center justify-center text-espresso text-sm"
        >
          ✕
        </button>

        <span className="nook-eyebrow text-[10px] font-semibold text-olive-mid block">
          Comunidad Nook
        </span>
        <h3 className="font-display text-2xl text-espresso mt-1">Personaliza tu monito</h3>

        <div className="flex justify-center my-6">
          <MonitoAvatar avatar={avatar} size="w-36 h-36" />
        </div>

        <Section title="Género">
          <div className="grid grid-cols-2 gap-2">
            {CONFIG.genders.map((g) => chip(avatar.gender === g.id, () => update('gender', g.id), g.label, g.id))}
          </div>
        </Section>

        <Section title="Tono de piel">
          <div className="flex gap-2 flex-wrap">
            {CONFIG.skins.map((s) => swatch(s.hex, avatar.skin === s.hex, () => update('skin', s.hex), s.label))}
          </div>
        </Section>

        <Section title="Peinado">
          <div className="grid grid-cols-3 gap-1.5">
            {CONFIG.hairs.map((h) => chip(avatar.hair === h.id, () => update('hair', h.id), h.label, h.id))}
          </div>
        </Section>

        <Section title="Flequillo">
          <div className="grid grid-cols-2 gap-1.5">
            {CONFIG.bangs.map((b) => chip(avatar.bangs === b.id, () => update('bangs', b.id), b.label, b.id))}
          </div>
        </Section>

        <Section title="Color de pelo">
          <div className="flex gap-2 flex-wrap">
            {CONFIG.hairColors.map((h) => swatch(h.hex, avatar.hairColor === h.hex, () => update('hairColor', h.hex), h.label))}
          </div>
        </Section>

        <Section title="Color de ojos">
          <div className="flex gap-2 flex-wrap">
            {CONFIG.eyeColors.map((e) => swatch(e.hex, avatar.eyeColor === e.hex, () => update('eyeColor', e.hex), e.label))}
          </div>
        </Section>

        <Section title="Expresión">
          <div className="grid grid-cols-3 gap-1.5">
            {CONFIG.expressions.map((e) => chip(avatar.expression === e.id, () => update('expression', e.id), e.label, e.id))}
          </div>
        </Section>

        <Section title="Outfit">
          <div className="flex gap-2 flex-wrap">
            {CONFIG.outfits.map((o) => swatch(o.hex, avatar.outfit === o.hex, () => update('outfit', o.hex), o.label))}
          </div>
        </Section>

        <Section title="Patrón del outfit">
          <div className="grid grid-cols-3 gap-1.5">
            {CONFIG.outfitPatterns.map((p) => chip(avatar.outfitPattern === p.id, () => update('outfitPattern', p.id), p.label, p.id))}
          </div>
        </Section>

        <Section title="Accesorio">
          <div className="grid grid-cols-3 gap-1.5">
            {CONFIG.accessories.map((a) => chip(avatar.accessory === a.id, () => update('accessory', a.id), a.label, a.id))}
          </div>
        </Section>

        <div className="flex gap-2 mt-5">
          <button
            onClick={onClose}
            disabled={saving}
            className="flex-1 py-3 rounded-xl bg-beige hover:bg-beige-dark text-espresso text-sm font-semibold disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex-1 py-3 rounded-xl bg-terracotta hover:bg-terracotta-dark text-cream text-sm font-semibold disabled:opacity-50"
          >
            {saving ? 'Guardando…' : 'Guardar monito'}
          </button>
        </div>
      </div>
    </div> 
  );
}