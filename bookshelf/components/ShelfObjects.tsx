// Cute flat SVG objects: plant, trophy, camera
// Pure presentational, no interaction

export function Plant() {
  return (
    <div aria-hidden="true">
      <svg width="52" height="66" viewBox="0 0 52 66" fill="none">
        {/* pot */}
        <path d="M14 42 H38 L35 60 Q26 64 17 60 Z" fill="#c0392b"/>
        <rect x="12" y="40" width="28" height="6" rx="3" fill="#e74c3c"/>
        {/* soil */}
        <ellipse cx="26" cy="45" rx="12" ry="3.5" fill="#7a4e2a"/>
        {/* stem */}
        <line x1="26" y1="44" x2="26" y2="22" stroke="#5a9e4e" strokeWidth="2.5" strokeLinecap="round"/>
        {/* leaves */}
        <ellipse cx="16" cy="29" rx="9" ry="4.5" fill="#6ab85c" transform="rotate(-30 16 29)"/>
        <ellipse cx="36" cy="25" rx="9" ry="4.5" fill="#5a9e4e" transform="rotate(30 36 25)"/>
        <ellipse cx="26" cy="19" rx="6.5" ry="3.5" fill="#7ecb6e" transform="rotate(-10 26 19)"/>
      </svg>
    </div>
  );
}

export function Trophy() {
  return (
    <div aria-hidden="true">
      <svg width="48" height="62" viewBox="0 0 48 62" fill="none">
        <path d="M10 6 H38 L34 30 Q24 40 14 30 Z" fill="#f5c842" stroke="#d4a010" strokeWidth="1.5"/>
        <path d="M10 10 Q4 10 4 18 Q4 26 14 28" stroke="#d4a010" strokeWidth="2" fill="none"/>
        <path d="M38 10 Q44 10 44 18 Q44 26 34 28" stroke="#d4a010" strokeWidth="2" fill="none"/>
        <rect x="20" y="36" width="8" height="10" rx="2" fill="#c4873a"/>
        <rect x="13" y="46" width="22" height="8" rx="3" fill="#9c6020"/>
        <text x="24" y="27" textAnchor="middle" fontSize="13" fill="white" fontWeight="bold" fontFamily="serif">★</text>
      </svg>
    </div>
  );
}

export function Camera() {
  return (
    <div aria-hidden="true">
      <svg width="56" height="46" viewBox="0 0 56 46" fill="none">
        <rect x="4" y="12" width="48" height="30" rx="6" fill="#3d4a5c"/>
        <rect x="18" y="6" width="20" height="10" rx="4" fill="#3d4a5c"/>
        <circle cx="28" cy="27" r="11" fill="#222b38" stroke="#5a6880" strokeWidth="2.5"/>
        <circle cx="28" cy="27" r="7" fill="#1a2230"/>
        <circle cx="30.5" cy="24.5" r="2.5" fill="rgba(255,255,255,0.22)"/>
        <circle cx="9" cy="18" r="3" fill="#f5c842"/>
      </svg>
    </div>
  );
}
