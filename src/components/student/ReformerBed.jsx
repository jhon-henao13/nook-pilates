import MonitoAvatar from '../brand/MonitoAvatar';

export default function ReformerBed({
  bed,
  occupant,
  isMine = false,
  isClosedByCap = false,
  onClick,
}) {
  if (isClosedByCap) {
    return (
      <div className="flex flex-col items-center justify-between w-full py-1 px-0.5 sm:p-1.5 opacity-45 select-none">
        <span className="font-montserrat text-[9px] sm:text-[10px] font-medium text-espresso-muted mb-0.5">
          #{bed}
        </span>
        <div className="relative w-full max-w-[56px] sm:max-w-[80px] mx-auto">
          <svg viewBox="0 0 92 146" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="4" width="80" height="138" rx="9" fill="#B9B2A6" />
            <rect x="12" y="10" width="68" height="126" rx="6" fill="#DDD7CC" />
            <rect x="16" y="33" width="60" height="78" rx="7" fill="#EAE6DD" stroke="#C5BEB2" strokeWidth="1.5" />
          </svg>
        </div>
        <span className="mt-1 px-1.5 py-0.5 rounded-md text-[8px] sm:text-[9px] font-medium bg-beige-dark/70 text-espresso-muted">
          Cerrada
        </span>
      </div>
    );
  }

  const frameColor = isMine ? '#9A664D' : '#C6AA8B';
  const carriageFill = isMine ? '#F3E8E2' : '#FAF8F3';
  const carriageStroke = isMine ? '#9A664D' : occupant ? '#B8AEA0' : '#7A825E';

  let badgeClass = 'bg-olive-light text-olive-deep border border-olive-mid/40';
  let label = 'Libre';
  if (isMine) {
    badgeClass = 'bg-terracotta text-cream shadow-sm';
    label = 'Tu cama';
  } else if (occupant) {
    badgeClass = 'bg-espresso text-cream';
    label = occupant.name?.split(' ')[0] || 'Ocupada';
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex flex-col items-center justify-between w-full py-1 px-0.5 sm:p-1.5 rounded-xl transition-transform active:scale-95 sm:hover:-translate-y-0.5 focus:outline-none"
      aria-label={`Cama reformer #${bed} - ${label}`}
    >
      <span
        className={`font-montserrat text-[9px] sm:text-[10px] font-semibold mb-0.5 ${
          isMine ? 'text-terracotta font-bold' : 'text-espresso-muted'
        }`}
      >
        #{bed}
      </span>

      <div className="relative w-full max-w-[58px] sm:max-w-[82px] mx-auto">
        <svg viewBox="0 0 92 146" className="w-full h-auto drop-shadow-sm" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="4" width="80" height="138" rx="9" fill={frameColor} />
          <rect x="12" y="10" width="68" height="126" rx="6" fill="#DFD8CC" />
          <line x1="17" y1="14" x2="17" y2="132" stroke="#B7AEA0" strokeWidth="2" />
          <line x1="75" y1="14" x2="75" y2="132" stroke="#B7AEA0" strokeWidth="2" />
          <rect x="3" y="13" width="86" height="6" rx="3" fill="#241E1B" />
          <line x1="34" y1="20" x2="34" y2="33" stroke="#9A664D" strokeWidth="2.2" strokeDasharray="2 1.5" />
          <line x1="42" y1="20" x2="42" y2="33" stroke="#7A825E" strokeWidth="2.2" strokeDasharray="2 1.5" />
          <line x1="50" y1="20" x2="50" y2="33" stroke="#9A664D" strokeWidth="2.2" strokeDasharray="2 1.5" />
          <line x1="58" y1="20" x2="58" y2="33" stroke="#4A4733" strokeWidth="2.2" strokeDasharray="2 1.5" />
          <rect x="16" y="33" width="60" height="78" rx="7" fill={carriageFill} stroke={carriageStroke} strokeWidth="1.8" />
          <rect x="23" y="96" width="13" height="10" rx="3" fill="#9A664D" />
          <rect x="56" y="96" width="13" height="10" rx="3" fill="#9A664D" />
          <rect x="35" y="113" width="22" height="14" rx="4" fill={carriageFill} stroke={carriageStroke} strokeWidth="1.4" />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {occupant ? (
            <div className={`-mt-1 rounded-full ${isMine ? 'ring-2 ring-terracotta ring-offset-1 ring-offset-cream' : ''}`}>
              <MonitoAvatar avatar={occupant.avatar || {}} size="w-9 h-9 sm:w-12 sm:h-12 md:w-14 md:h-14" />
            </div>
          ) : (
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-cream/95 border border-dashed border-olive-mid flex items-center justify-center text-olive-deep group-hover:bg-olive-mid group-hover:text-cream transition-colors">
              <span className="text-sm sm:text-base font-medium leading-none">+</span>
            </div>
          )}
        </div>
      </div>

      <span
        className={`mt-1 px-1.5 sm:px-2 py-0.5 rounded-md text-[8px] sm:text-[10px] font-semibold leading-tight truncate max-w-[60px] sm:max-w-[84px] ${badgeClass}`}
      >
        {label}
      </span>
    </button>
  );
}