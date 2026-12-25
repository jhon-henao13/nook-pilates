export default function BrandLogo({
  variant = 'black-on-cream',
  className = 'w-full h-auto min-w-[120px]',
}) {
  const stroke =
    variant === 'cream-on-terracotta' || variant === 'cream-on-sage'
      ? '#F9F7F0'
      : '#000000';

  return (
    <svg
      viewBox="0 0 260 132"
      className={`${className} select-none block`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Nook Pilates"
    >
      <path d="M 24 84 L 35 16 L 63 86 L 74 15"
        stroke={stroke} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 118 52 C 104 38, 86 48, 85 68 C 84 85, 106 89, 118 73 C 125 63, 123 47, 112 48 C 103 49, 109 65, 127 64 C 138 63, 146 56, 154 52"
        stroke={stroke} strokeWidth="8.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 173 52 C 159 38, 142 48, 141 68 C 140 85, 162 89, 174 73 C 181 63, 178 47, 168 48 C 159 49, 166 65, 184 64 C 194 63, 202 58, 208 53"
        stroke={stroke} strokeWidth="8.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 227 14 L 203 78 M 208 64 L 235 44 M 214 59 L 225 79 C 229 86, 240 85, 247 78"
        stroke={stroke} strokeWidth="8.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 94 126 L 105 95 C 108 91, 118 92, 117 101 C 116 109, 104 111, 101 106 C 107 108, 118 106, 124 98 L 121 109 C 120 113, 127 113, 132 106 L 145 77 L 136 107 C 134 113, 143 114, 150 105 M 125 88 L 126 88.5"
        stroke={stroke} strokeWidth="3.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 167 99 C 159 94, 150 101, 150 109 C 150 115, 160 114, 166 104 L 165 110 C 165 114, 173 113, 179 104 L 190 76 L 180 107 C 178 114, 187 115, 195 106 C 201 100, 207 97, 204 94 C 200 92, 193 99, 194 107 C 195 114, 206 113, 214 104 C 218 99, 224 98, 224 104 C 224 110, 218 124, 213 123 C 209 122, 213 113, 229 108 M 176 87 L 195 87"
        stroke={stroke} strokeWidth="3.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}