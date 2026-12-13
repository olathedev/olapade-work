// PartyStack app icon, from partystack-1/brand/partystack-icon.svg.
export function PartyStackLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden className={className}>
      <rect width="200" height="200" rx="44" fill="#17141F" />
      <g transform="translate(100 100) scale(0.82) translate(-100 -106)">
        <path
          transform="rotate(-9 100 140)"
          d="M45 108 H155 A10 10 0 0 1 165 118 V132 A9 9 0 0 0 165 150 V164 A10 10 0 0 1 155 174 H45 A10 10 0 0 1 35 164 V150 A9 9 0 0 0 35 132 V118 A10 10 0 0 1 45 108 Z"
          fill="#6C3FE0"
        />
        <path
          transform="rotate(5 100 106)"
          d="M45 74 H155 A10 10 0 0 1 165 84 V98 A9 9 0 0 0 165 116 V130 A10 10 0 0 1 155 140 H45 A10 10 0 0 1 35 130 V116 A9 9 0 0 0 35 98 V84 A10 10 0 0 1 45 74 Z"
          fill="#FF8A1F"
        />
        <g transform="rotate(-3 100 70)">
          <path
            d="M45 38 H155 A10 10 0 0 1 165 48 V62 A9 9 0 0 0 165 80 V94 A10 10 0 0 1 155 104 H45 A10 10 0 0 1 35 94 V80 A9 9 0 0 0 35 62 V48 A10 10 0 0 1 45 38 Z"
            fill="#E8306F"
          />
          <line x1="128" y1="46" x2="128" y2="96" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="5 5" />
          <rect x="54" y="58" width="56" height="9" rx="4" fill="#FFFFFF" />
          <rect x="54" y="74" width="38" height="9" rx="4" fill="#FFFFFF" opacity="0.7" />
        </g>
      </g>
    </svg>
  );
}
