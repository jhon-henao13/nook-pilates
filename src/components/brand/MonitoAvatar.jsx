export default function MonitoAvatar({ avatar = {}, size = 'w-14 h-14' }) {
  const gender       = avatar.gender || 'female';
  const skin         = avatar.skin || '#E6B89C';
  const hair         = avatar.hair || 'bun';
  const hairColor    = avatar.hairColor || '#5A3826';
  const outfit       = avatar.outfit || '#9A664D';
  const outfitPattern = avatar.outfitPattern || 'solid';
  const rawAcc       = avatar.accessory || 'none';
  const accessory    = rawAcc === 'tea' ? 'matcha' : rawAcc === 'grip' ? 'gripsocks' : rawAcc;
  const eyeColor     = avatar.eyeColor || '#241E1B';
  const expression   = avatar.expression || 'smile';
  const bangs        = avatar.bangs || 'none';

  const outfitStroke = outfit === '#F9F7F0' || outfit === '#D8CCB8' ? '#B8AC99' : 'none';
  const trimColor    = outfit === '#F9F7F0' || outfit === '#D8CCB8' ? '#9A664D' : '#F9F7F0';

  const torsoPath =
    gender === 'male'
      ? 'M18 114 C19 88, 36 81, 60 81 C84 81, 101 88, 102 114 Z'
      : 'M26 114 C28 91, 42 83, 60 83 C78 83, 92 91, 94 114 Z';

  const faceX  = gender === 'male' ? 33 : 35;
  const faceW  = gender === 'male' ? 54 : 50;
  const faceRx = gender === 'male' ? 16 : 24;

  // ═════════════════════════════════════════════════════════════
  // BACK HAIR (silueta detrás de la cara — lo más visible)
  // ═════════════════════════════════════════════════════════════
  let backHair = '';

  if (hair === 'bun') {
    // Chongo con liga — silueta redonda en lo alto
    backHair = `
      <circle cx="60" cy="14" r="14" fill="${hairColor}"/>
      <rect x="49" y="23" width="22" height="5" rx="2.5"
            fill="${outfit === '#D8CCB8' ? '#9A664D' : outfit}"/>
    `;
  } else if (hair === 'bob') {
    // Bob a la mandíbula — más ancho que la cara, termina en y≈100
    backHair = `
      <path d="M26 55 C24 86, 30 100, 40 103 L80 103 C90 100, 96 86, 94 55 Z"
            fill="${hairColor}"/>
      <path d="M30 65 Q28 88 40 98 L46 98 Q36 88 38 65 Z"
            fill="${hairColor}" opacity="0.45"/>
    `;
  } else if (hair === 'long') {
    // Largo recto hasta pecho
    backHair = `
      <path d="M24 55 C22 105, 28 122, 42 125 L78 125 C92 122, 98 105, 96 55 Z"
            fill="${hairColor}"/>
      <line x1="32" y1="70" x2="30" y2="118" stroke="${hairColor}" strokeWidth="2" opacity="0.4"/>
      <line x1="88" y1="70" x2="90" y2="118" stroke="${hairColor}" strokeWidth="2" opacity="0.4"/>
    `;
  } else if (hair === 'wavy') {
    // Ondulado hasta hombros con ondas visibles
    backHair = `
      <path d="M26 55 C22 92, 26 112, 38 116 Q30 104 40 92 Q32 80 40 70 L40 55 Z"
            fill="${hairColor}"/>
      <path d="M94 55 C98 92, 94 112, 82 116 Q90 104 80 92 Q88 80 80 70 L80 55 Z"
            fill="${hairColor}"/>
    `;
  } else if (hair === 'curly') {
    // Nube de rizos — mucho volumen
    backHair = `
      <circle cx="30" cy="55" r="14" fill="${hairColor}"/>
      <circle cx="90" cy="55" r="14" fill="${hairColor}"/>
      <circle cx="32" cy="76" r="13" fill="${hairColor}"/>
      <circle cx="88" cy="76" r="13" fill="${hairColor}"/>
      <circle cx="44" cy="26" r="13" fill="${hairColor}"/>
      <circle cx="76" cy="26" r="13" fill="${hairColor}"/>
      <circle cx="60" cy="18" r="14" fill="${hairColor}"/>
    `;
  } else if (hair === 'ponytail') {
    // Coleta lateral visible a la izquierda
    backHair = `
      <path d="M58 22 Q42 22 40 40 Q38 58 48 66 Q50 52 54 42 Q57 32 60 28 Z"
            fill="${hairColor}"/>
      <circle cx="42" cy="38" r="3" fill="${outfit === '#D8CCB8' ? '#9A664D' : outfit}"/>
    `;
  } else if (hair === 'fade') {
    // Fade masculino — sin pelo en los lados, solo copete
    backHair = '';
  } else if (hair === 'short') {
    // Corto clásico — silueta apenas más ancha que la cara
    backHair = `
      <path d="M30 50 C28 62, 30 70, 40 72 L80 72 C90 70, 92 62, 90 50 Z"
            fill="${hairColor}" opacity="0.9"/>
    `;
  } else if (hair === 'pixie') {
    // Pixie — solo copete, sin back
    backHair = '';
  }

  // ═════════════════════════════════════════════════════════════
  // FRONT HAIR (corona visible sobre la frente)
  // ═════════════════════════════════════════════════════════════
  let frontHair = '';

  if (hair === 'fade') {
    frontHair = `<path d="M35 44 C36 27, 47 23, 60 23 C73 23, 84 27, 85 44
                        C79 34, 70 31, 60 31 C50 31, 41 34, 35 44 Z"
                        fill="${hairColor}" opacity="0.9"/>`;
  } else if (hair === 'short') {
    frontHair = `<path d="M33 48 C33 27, 46 22, 60 22 C74 22, 87 27, 87 48
                        C81 35, 72 32, 60 32 C48 32, 39 35, 33 48 Z"
                        fill="${hairColor}"/>`;
  } else if (hair === 'pixie') {
    frontHair = `<path d="M35 46 C35 28, 46 22, 60 22 C72 22, 82 26, 86 40
                        Q82 33, 74 31 Q78 40, 72 46 Q70 36, 60 35 Q50 35, 44 42
                        Q40 38, 35 46 Z"
                        fill="${hairColor}"/>`;
  } else if (hair === 'bun' || hair === 'ponytail') {
    // Pelo estirado hacia atrás — mínimo frente
    frontHair = `<path d="M35 50 C34 30, 46 24, 60 24 C74 24, 86 30, 85 50
                        C81 38, 71 34, 60 34 C49 34, 39 38, 35 50 Z"
                        fill="${hairColor}"/>`;
  } else {
    // bob, long, wavy, curly — volumen arriba
    frontHair = `<path d="M34 50 C34 29, 46 23, 60 23 C74 23, 86 29, 86 50
                        C81 38, 71 34, 60 35 C49 34, 39 38, 34 50 Z"
                        fill="${hairColor}"/>`;
  }

  // ═════════════════════════════════════════════════════════════
  // BANGS (flequillo opcional)
  // ═════════════════════════════════════════════════════════════
  let bangsOverlay = '';
  if (bangs === 'straight') {
    bangsOverlay = `<path d="M37 40 L37 51 Q60 55 83 51 L83 40 Q60 44 37 40 Z"
                          fill="${hairColor}"/>`;
  } else if (bangs === 'side') {
    bangsOverlay = `<path d="M37 40 Q58 40 72 53 Q80 48 83 44 L83 36 Q60 42 37 40 Z"
                          fill="${hairColor}"/>`;
  } else if (bangs === 'curtain') {
    bangsOverlay = `
      <path d="M38 40 Q48 50 54 53 Q46 44 38 40 Z" fill="${hairColor}"/>
      <path d="M82 40 Q72 50 66 53 Q74 44 82 40 Z" fill="${hairColor}"/>
    `;
  }

  // ═════════════════════════════════════════════════════════════
  // OUTFIT PATTERN (encima del torso)
  // ═════════════════════════════════════════════════════════════
  let outfitPatternOverlay = '';
  if (outfitPattern === 'stripes') {
    outfitPatternOverlay = `
      <line x1="30" y1="96" x2="90" y2="96" stroke="${trimColor}" strokeWidth="1.5" opacity="0.55"/>
      <line x1="28" y1="103" x2="92" y2="103" stroke="${trimColor}" strokeWidth="1.5" opacity="0.55"/>
      <line x1="28" y1="110" x2="92" y2="110" stroke="${trimColor}" strokeWidth="1.5" opacity="0.55"/>
    `;
  } else if (outfitPattern === 'dots') {
    outfitPatternOverlay = `
      <circle cx="42" cy="92" r="1.7" fill="${trimColor}" opacity="0.65"/>
      <circle cx="55" cy="96" r="1.7" fill="${trimColor}" opacity="0.65"/>
      <circle cx="68" cy="92" r="1.7" fill="${trimColor}" opacity="0.65"/>
      <circle cx="78" cy="100" r="1.7" fill="${trimColor}" opacity="0.65"/>
      <circle cx="48" cy="105" r="1.7" fill="${trimColor}" opacity="0.65"/>
      <circle cx="62" cy="108" r="1.7" fill="${trimColor}" opacity="0.65"/>
      <circle cx="74" cy="112" r="1.7" fill="${trimColor}" opacity="0.65"/>
    `;
  }

  // ═════════════════════════════════════════════════════════════
  // EXPRESIÓN (boca + ojos)
  // ═════════════════════════════════════════════════════════════
  let mouthOverlay = '';
  if (expression === 'neutral') {
    mouthOverlay = `<line x1="54" y1="66" x2="66" y2="66"
                          stroke="#241E1B" strokeWidth="2.1" strokeLinecap="round"/>`;
  } else if (expression === 'smirk') {
    mouthOverlay = `<path d="M54 66 Q60 68 66 63"
                          stroke="#241E1B" strokeWidth="2.1" strokeLinecap="round" fill="none"/>`;
  } else if (expression === 'grin') {
    mouthOverlay = `<path d="M52 64 Q60 73 68 64 Z"
                          stroke="#241E1B" strokeWidth="1.8" strokeLinecap="round" fill="#FFFFFF"/>`;
  } else {
    // smile (default) también para 'wink'
    mouthOverlay = `<path d="M53 65 Q60 70.5 67 65"
                          stroke="#241E1B" strokeWidth="2.1" strokeLinecap="round" fill="none"/>`;
  }

  const winkLeft  = expression === 'wink';
  const winkRight = false; // solo guiña ojo izquierdo

  const eyeOverlay = `
    ${winkLeft
      ? `<path d="M44 53 Q48 50 52 53" stroke="${eyeColor}" strokeWidth="2.3" strokeLinecap="round" fill="none"/>`
      : `<circle cx="48" cy="53" r="2.8" fill="${eyeColor}"/>
         <circle cx="49" cy="52" r="0.9" fill="#FFFFFF"/>`}
    ${winkRight
      ? `<path d="M68 53 Q72 50 76 53" stroke="${eyeColor}" strokeWidth="2.3" strokeLinecap="round" fill="none"/>`
      : `<circle cx="72" cy="53" r="2.8" fill="${eyeColor}"/>
         <circle cx="73" cy="52" r="0.9" fill="#FFFFFF"/>`}
  `;

  // ═════════════════════════════════════════════════════════════
  // ACCESORIOS (sin cambios — funcionan bien)
  // ═════════════════════════════════════════════════════════════
  const capOverlay = accessory === 'cap' ? `
    <g>
      <path d="M33 44 C34 23, 46 18, 60 18 C74 18, 86 23, 87 44 Z" fill="#9A664D"/>
      <path d="M31 43 Q60 36 94 45 C90 49, 73 46, 31 45 Z" fill="#84553F"/>
      <text x="58" y="36" textAnchor="middle" fill="#F9F7F0" fontSize="11"
            fontFamily="DM Serif Display, serif" fontWeight="700">N</text>
    </g>` : '';

  const visorOverlay = accessory === 'visor' ? `
    <g>
      <path d="M34 37 Q60 32 86 37 L86 43 Q60 38 34 43 Z"
            fill="#E5E0D6" stroke="#9A664D" strokeWidth="1.3"/>
      <path d="M32 42 Q62 36 93 45 C87 49, 68 46, 33 44 Z" fill="#4A4733"/>
    </g>` : '';

  const beardOverlay = accessory === 'beard' ? `
    <g opacity="0.88">
      <path d="M36 58 C36 74, 46 81, 60 81 C74 81, 84 74, 84 58 L81 58
               C80 70, 72 76, 60 76 C48 76, 40 70, 39 58 Z" fill="${hairColor}"/>
      <path d="M49 63 Q60 60 71 63 Q60 65 49 63 Z" fill="${hairColor}"/>
    </g>` : '';

  const toteOverlay = accessory === 'totebag' ? `
    <g>
      <path d="M77 83 L80 114 M85 86 L88 114" stroke="#E5E0D6" strokeWidth="4" strokeLinecap="round"/>
      <g transform="translate(74, 82)">
        <rect x="3" y="10" width="24" height="22" rx="4" fill="#E5E0D6" stroke="#9A664D" strokeWidth="1.8"/>
        <path d="M9 10 C9 3, 21 3, 21 10" stroke="#9A664D" strokeWidth="1.8" fill="none"/>
        <text x="15" y="25" textAnchor="middle" fill="#241E1B" fontSize="9"
              fontFamily="DM Serif Display, serif" fontWeight="700">N</text>
      </g>
    </g>` : '';

  const waterBadge = accessory === 'waterbottle' ? `
    <g transform="translate(76, 78)">
      <circle cx="16" cy="17" r="15" fill="#F9F7F0" stroke="#4A4733" strokeWidth="1.8"/>
      <rect x="11" y="9" width="10" height="18" rx="3.5" fill="#7A825E"/>
      <rect x="13" y="6" width="6" height="3.5" rx="1.2" fill="#241E1B"/>
      <line x1="11" y1="15" x2="21" y2="15" stroke="#F9F7F0" strokeWidth="1.3"/>
    </g>` : '';

  const matchaBadge = accessory === 'matcha' ? `
    <g transform="translate(76, 80)">
      <circle cx="16" cy="16" r="15" fill="#F9F7F0" stroke="#9A664D" strokeWidth="2"/>
      <rect x="9" y="13" width="12" height="10" rx="3" fill="#7A825E"/>
      <path d="M21 15 C24 15, 24 20, 21 20" stroke="#7A825E" strokeWidth="2" fill="none"/>
      <path d="M12 10 Q13 7 15 10 M17 10 Q18 7 19 10"
            stroke="#9A664D" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
    </g>` : '';

  const gripBadge = accessory === 'gripsocks' ? `
    <g transform="translate(76, 80)">
      <circle cx="16" cy="16" r="15" fill="#F9F7F0" stroke="#4A4733" strokeWidth="2"/>
      <path d="M10 9 L15 9 L15 17 C15 20, 11 21, 8.5 20 C7 19, 8 16.5, 10 15.5 Z" fill="#9A664D"/>
      <path d="M17 10 L22 10 L22 18 C22 21, 18 22, 15.5 21 C14 20, 15 17.5, 17 16.5 Z" fill="#4A4733"/>
      <circle cx="10" cy="19.2" r="0.9" fill="#F9F7F0"/>
      <circle cx="12.5" cy="19.4" r="0.9" fill="#F9F7F0"/>
      <circle cx="17" cy="20.2" r="0.9" fill="#F9F7F0"/>
      <circle cx="19.5" cy="20.4" r="0.9" fill="#F9F7F0"/>
    </g>` : '';

  return (
    <svg
      viewBox="0 0 120 120"
      className={`${size} select-none overflow-visible`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="60" cy="60" r="56" fill="#EFECE4" stroke="#D4CEC2" strokeWidth="2" />

      {accessory === 'cap' ? '' : backHair}

      <path d={torsoPath} fill={outfit} stroke={outfitStroke} strokeWidth="1.5" />
      <g dangerouslySetInnerHTML={{ __html: outfitPatternOverlay }} />

      {gender === 'female' ? (
        <>
          <path d="M46 84 Q60 96 74 84 L70 83 Q60 92 50 83 Z" fill={skin} />
          <path d="M45 84 L48 92 M75 84 L72 92"
                stroke={trimColor} strokeWidth="1.4" strokeLinecap="round" />
        </>
      ) : (
        <path d="M47 81 Q60 91 73 81 Z" fill={skin} />
      )}

      <rect x="53" y="72" width="14" height="14" rx="6" fill={skin} />
      <circle cx={faceX - 1} cy="56" r="5.2" fill={skin} />
      <circle cx={faceX + faceW + 1} cy="56" r="5.2" fill={skin} />
      <rect x={faceX} y="30" width={faceW} height="50" rx={faceRx} fill={skin} />

      {gender === 'female' && (
        <g>
          <ellipse cx="44" cy="61" rx="4.2" ry="2.2" fill="#C97A63" opacity="0.32" />
          <ellipse cx="76" cy="61" rx="4.2" ry="2.2" fill="#C97A63" opacity="0.32" />
        </g>
      )}

      <g dangerouslySetInnerHTML={{ __html: frontHair }} />
      <g dangerouslySetInnerHTML={{ __html: bangsOverlay }} />

      {gender === 'male' && (
        <path d="M42 46 Q48 44 53 46 M67 46 Q72 44 78 46"
              stroke={hairColor} strokeWidth="2.6" strokeLinecap="round" fill="none" />
      )}
      {gender === 'female' && (
        <path d="M43 47 Q48 44.5 52 47 M68 47 Q72 44.5 77 47"
              stroke={hairColor} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      )}

      <g dangerouslySetInnerHTML={{ __html: capOverlay + visorOverlay + beardOverlay }} />

      <g dangerouslySetInnerHTML={{ __html: eyeOverlay }} />

      {accessory === 'glasses' && (
        <g>
          <circle cx="48" cy="53" r="8" stroke="#241E1B" strokeWidth="1.9" fill="#FFFFFF" fillOpacity="0.18" />
          <circle cx="72" cy="53" r="8" stroke="#241E1B" strokeWidth="1.9" fill="#FFFFFF" fillOpacity="0.18" />
          <line x1="56" y1="53" x2="64" y2="53" stroke="#241E1B" strokeWidth="1.9" />
        </g>
      )}

      {accessory === 'headband' && (
        <path d="M35 40 Q60 35 85 40 L85 45 Q60 40 35 45 Z"
              fill={outfit === '#D8CCB8' ? '#9A664D' : outfit} />
      )}

      <g dangerouslySetInnerHTML={{ __html: mouthOverlay }} />

      <g dangerouslySetInnerHTML={{ __html: toteOverlay + waterBadge + matchaBadge + gripBadge }} />
    </svg>
  );
}