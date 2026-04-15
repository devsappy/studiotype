/* Original SVG illustrations, playful/line-drawn style.
   All strokes set to 2 for consistency per icon-style-consistent rule. */

const S = 2; // default stroke

export const RocketArt = ({ color = "#fff" }) => (
  <svg viewBox="0 0 220 160" fill="none" aria-hidden="true">
    <path
      d="M30 118 L70 98 L120 50 Q150 20 190 20 Q190 60 160 90 L112 140 L92 130"
      stroke={color}
      strokeWidth={S}
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    <circle cx="160" cy="50" r="10" stroke={color} strokeWidth={S} />
    <path
      d="M70 98 L60 128 L92 130"
      stroke={color}
      strokeWidth={S}
      strokeLinejoin="round"
      fill="none"
    />
    <path
      d="M30 140 L48 128 M22 130 L40 120 M28 148 L44 142"
      stroke="#ff5a1f"
      strokeWidth={S + 0.5}
      strokeLinecap="round"
    />
    <path
      d="M120 50 L142 72"
      stroke={color}
      strokeWidth={S}
      strokeLinecap="round"
    />
  </svg>
);

export const CocktailArt = () => (
  <svg viewBox="0 0 200 180" fill="none" aria-hidden="true">
    <path
      d="M40 70 L160 70 L110 140 L90 140 Z"
      stroke="#0a0a0a"
      strokeWidth={S}
      strokeLinejoin="round"
    />
    <path
      d="M50 80 L150 80 L110 130 L90 130 Z"
      fill="#ff5a1f"
      opacity="0.9"
    />
    <path d="M100 140 L100 165" stroke="#0a0a0a" strokeWidth={S} />
    <ellipse cx="100" cy="168" rx="24" ry="5" stroke="#0a0a0a" strokeWidth={S} />
    <path
      d="M120 35 Q128 48 120 60 M115 30 Q130 48 118 64"
      stroke="#0a0a0a"
      strokeWidth={S}
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="70" cy="90" r="3" fill="#0a0a0a" />
    <circle cx="128" cy="100" r="3" fill="#0a0a0a" />
    <path
      d="M145 40 L160 20 M140 38 L155 18 M150 42 L165 22"
      stroke="#0a0a0a"
      strokeWidth={S}
      strokeLinecap="round"
    />
    <circle cx="160" cy="20" r="5" fill="#0a0a0a" />
  </svg>
);

export const PigArt = ({ color = "#fff" }) => (
  <svg viewBox="0 0 220 160" fill="none" aria-hidden="true">
    <ellipse
      cx="110"
      cy="90"
      rx="55"
      ry="38"
      stroke={color}
      strokeWidth={S}
    />
    <circle cx="100" cy="82" r="3" fill={color} />
    <ellipse cx="68" cy="92" rx="8" ry="10" stroke={color} strokeWidth={S} />
    <circle cx="66" cy="90" r="1.5" fill={color} />
    <circle cx="70" cy="94" r="1.5" fill={color} />
    <path
      d="M135 60 Q145 48 155 55 Q160 65 150 70"
      stroke={color}
      strokeWidth={S}
      strokeLinejoin="round"
      fill="none"
    />
    <path
      d="M95 128 L95 140 M115 128 L115 140"
      stroke={color}
      strokeWidth={S}
      strokeLinecap="round"
    />
    <path
      d="M160 85 Q180 70 175 50 Q170 58 165 62"
      stroke={color}
      strokeWidth={S}
      strokeLinejoin="round"
      fill="none"
    />
    <circle cx="150" cy="92" r="4" fill="#ff5a1f" />
    <circle cx="145" cy="110" r="3" fill="#ff5a1f" />
    <text
      x="146"
      y="95"
      fontFamily="Archivo Black, sans-serif"
      fontSize="5"
      fill={color}
      textAnchor="middle"
    >
      $
    </text>
  </svg>
);

export const ThumbsUpArt = ({ color = "#ff5a1f" }) => (
  <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
    <rect
      x="20"
      y="20"
      width="140"
      height="140"
      rx="18"
      stroke={color}
      strokeWidth={S + 0.5}
    />
    <path
      d="M60 110 L60 135 L70 135 L70 110 Z"
      stroke={color}
      strokeWidth={S}
    />
    <path
      d="M70 110 Q75 78 90 68 Q98 62 95 80 L95 95 L120 95 Q128 95 128 103 L125 128 Q124 135 116 135 L70 135"
      stroke={color}
      strokeWidth={S}
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

export const BowlArt = () => (
  <svg viewBox="0 0 220 160" fill="none" aria-hidden="true">
    <path
      d="M50 88 Q50 140 110 140 Q170 140 170 88 Z"
      stroke="#0a0a0a"
      strokeWidth={S}
      fill="#f4f1ea"
    />
    <path
      d="M55 95 Q110 108 165 95"
      stroke="#0a0a0a"
      strokeWidth={S}
      fill="none"
    />
    <path
      d="M80 80 Q88 55 100 60 Q108 35 120 45 Q128 30 140 40 Q148 45 140 70"
      stroke="#ff5a1f"
      strokeWidth={S + 0.5}
      strokeLinejoin="round"
      fill="none"
    />
    <path
      d="M90 78 Q95 62 102 68 M115 75 Q122 58 128 66 M135 72 Q140 58 148 68"
      stroke="#ff5a1f"
      strokeWidth={S}
      fill="none"
    />
    <path
      d="M45 140 L175 140"
      stroke="#0a0a0a"
      strokeWidth={S}
      strokeLinecap="round"
    />
  </svg>
);

export const HeadphonesArt = ({ color = "#fff" }) => (
  <svg viewBox="0 0 220 160" fill="none" aria-hidden="true">
    <path
      d="M40 100 Q40 40 110 40 Q180 40 180 100"
      stroke={color}
      strokeWidth={S + 0.5}
      strokeLinecap="round"
      fill="none"
    />
    <rect
      x="28"
      y="90"
      width="32"
      height="50"
      rx="8"
      stroke={color}
      strokeWidth={S + 0.5}
    />
    <rect
      x="160"
      y="90"
      width="32"
      height="50"
      rx="8"
      stroke={color}
      strokeWidth={S + 0.5}
    />
    <path
      d="M68 115 L72 110 L78 125 L86 100 L94 130 L102 108 L110 120 L118 112 L126 125 L134 108 L142 118 L152 115"
      stroke={color}
      strokeWidth={S}
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

/* Hero collage pieces */
export const ThisWayUpBox = () => (
  <svg viewBox="0 0 160 140" fill="none" aria-hidden="true">
    <rect
      x="4"
      y="4"
      width="152"
      height="132"
      rx="6"
      stroke="#0a0a0a"
      strokeWidth="2"
      fill="#f4f1ea"
    />
    <path
      d="M50 90 L50 40 M50 40 L38 52 M50 40 L62 52"
      stroke="#ff5a1f"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M110 90 L110 40 M110 40 L98 52 M110 40 L122 52"
      stroke="#ff5a1f"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <text
      x="80"
      y="115"
      fontFamily="Archivo Black, sans-serif"
      fontSize="12"
      fill="#0a0a0a"
      textAnchor="middle"
      letterSpacing="-0.3"
    >
      THIS WAY UP
    </text>
  </svg>
);

export const HandleWithCareBox = () => (
  <svg viewBox="0 0 160 140" fill="none" aria-hidden="true">
    <rect
      x="4"
      y="4"
      width="152"
      height="132"
      rx="6"
      fill="#ff5a1f"
      stroke="#0a0a0a"
      strokeWidth="2"
    />
    <text
      x="80"
      y="44"
      fontFamily="Archivo Black, sans-serif"
      fontSize="15"
      fill="#fff"
      textAnchor="middle"
    >
      PLEASE
    </text>
    <text
      x="80"
      y="66"
      fontFamily="Archivo Black, sans-serif"
      fontSize="15"
      fill="#fff"
      textAnchor="middle"
    >
      HANDLE
    </text>
    <text
      x="80"
      y="88"
      fontFamily="Archivo Black, sans-serif"
      fontSize="15"
      fill="#fff"
      textAnchor="middle"
    >
      WITH
    </text>
    <text
      x="80"
      y="110"
      fontFamily="Archivo Black, sans-serif"
      fontSize="15"
      fill="#fff"
      textAnchor="middle"
    >
      CARE
    </text>
  </svg>
);

export const TargetIllustration = ({ size = 200 }) => (
  <svg viewBox="0 0 200 200" width={size} height={size} fill="none" aria-hidden="true">
    <circle cx="100" cy="100" r="94" fill="#ff5a1f" />
    <circle cx="100" cy="100" r="72" fill="#fff" />
    <circle cx="100" cy="100" r="52" fill="#ff5a1f" />
    <circle cx="100" cy="100" r="32" fill="#fff" />
    <circle cx="100" cy="100" r="14" fill="#ff5a1f" />
    <circle cx="100" cy="100" r="4" fill="#0a0a0a" />
  </svg>
);

export const StartSign = () => (
  <svg viewBox="0 0 140 120" fill="none" aria-hidden="true">
    <rect
      x="4"
      y="4"
      width="132"
      height="112"
      rx="8"
      fill="#0a0a0a"
    />
    <text
      x="70"
      y="68"
      fontFamily="Archivo Black, sans-serif"
      fontSize="34"
      fill="#fff"
      textAnchor="middle"
      letterSpacing="-1"
    >
      START
    </text>
    <circle cx="34" cy="28" r="12" fill="#ff5a1f" />
    <text
      x="34"
      y="33"
      fontFamily="Archivo Black, sans-serif"
      fontSize="14"
      fill="#fff"
      textAnchor="middle"
    >
      1
    </text>
  </svg>
);

export const SmileyFace = ({ size = 80 }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} fill="none" aria-hidden="true">
    <circle cx="50" cy="50" r="44" fill="#ff5a1f" stroke="#0a0a0a" strokeWidth="2" />
    <circle cx="36" cy="44" r="5" fill="#0a0a0a" />
    <circle cx="64" cy="44" r="5" fill="#0a0a0a" />
    <path
      d="M32 62 Q50 82 68 62"
      stroke="#0a0a0a"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="50" cy="16" r="4" fill="#ff5a1f" stroke="#0a0a0a" strokeWidth="2" />
    <path d="M50 14 L50 6" stroke="#0a0a0a" strokeWidth="2" />
  </svg>
);

export const FistArt = ({ color = "#ff5a1f", size = 60 }) => (
  <svg viewBox="0 0 80 80" width={size} height={size} fill="none" aria-hidden="true">
    <path
      d="M20 36 Q20 24 32 24 L52 24 Q62 24 62 34 L62 56 Q62 66 52 66 L28 66 Q20 66 20 58 Z"
      fill={color}
      stroke="#0a0a0a"
      strokeWidth="2"
    />
    <path
      d="M30 36 L30 46 M40 36 L40 46 M50 36 L50 46"
      stroke="#0a0a0a"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <rect x="14" y="54" width="14" height="4" fill="#0a0a0a" />
  </svg>
);

export const SkullBox = () => (
  <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
    <circle cx="50" cy="42" r="30" fill="#0a0a0a" />
    <circle cx="40" cy="40" r="5" fill="#fff" />
    <circle cx="60" cy="40" r="5" fill="#fff" />
    <rect x="42" y="54" width="16" height="6" fill="#fff" />
    <path
      d="M30 78 L20 88 M30 78 L40 88 M70 78 L60 88 M70 78 L80 88"
      stroke="#0a0a0a"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

/* Feature icons (three-up, inverted on black) */
export const HandPointArt = ({ color = "#ff5a1f" }) => (
  <svg viewBox="0 0 120 100" fill="none" aria-hidden="true">
    <path
      d="M10 60 L38 60 L48 50 Q52 46 58 46 L80 46 Q90 46 92 56 L92 72 Q92 82 82 82 L28 82 Q10 82 10 70 Z"
      fill={color}
      stroke="#fff"
      strokeWidth="2"
    />
    <path
      d="M48 50 L48 30 Q48 22 56 22 Q64 22 64 30 L64 46"
      stroke="#fff"
      strokeWidth="2"
      fill={color}
    />
  </svg>
);

export const SwipeArt = ({ color = "#ff5a1f" }) => (
  <svg viewBox="0 0 140 80" fill="none" aria-hidden="true">
    <text
      x="70"
      y="34"
      fontFamily="Archivo Black, sans-serif"
      fontSize="20"
      fill="#fff"
      textAnchor="middle"
      letterSpacing="1"
    >
      SWIPE
    </text>
    <path
      d="M30 60 L110 60 M110 60 L98 50 M110 60 L98 70"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

export const HMBLBadge = ({ color = "#ff5a1f" }) => (
  <svg viewBox="0 0 140 80" fill="none" aria-hidden="true">
    <text
      x="70"
      y="50"
      fontFamily="Archivo Black, sans-serif"
      fontSize="42"
      fill={color}
      textAnchor="middle"
      letterSpacing="-1"
    >
      STDO
    </text>
  </svg>
);

/* Chains */
export const ChainLinks = ({ color = "#ff5a1f" }) => (
  <svg viewBox="0 0 120 40" fill="none" aria-hidden="true">
    <ellipse
      cx="25"
      cy="20"
      rx="18"
      ry="10"
      stroke={color}
      strokeWidth="3"
      fill="none"
    />
    <ellipse
      cx="60"
      cy="20"
      rx="18"
      ry="10"
      stroke="#0a0a0a"
      strokeWidth="3"
      fill="none"
    />
    <ellipse
      cx="95"
      cy="20"
      rx="18"
      ry="10"
      stroke={color}
      strokeWidth="3"
      fill="none"
    />
  </svg>
);

/* Work shout supporting art */
export const HandThrowingArt = () => (
  <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
    <path
      d="M20 70 L50 70 L60 60 Q65 56 72 58 L96 64 Q104 66 102 74 L96 96 Q94 104 86 102 L30 90 Q18 86 20 78 Z"
      fill="#ff5a1f"
      stroke="#0a0a0a"
      strokeWidth="2"
    />
    <circle cx="80" cy="20" r="6" fill="#ff5a1f" stroke="#0a0a0a" strokeWidth="2" />
    <path
      d="M80 28 L80 50 M76 34 L84 40 M84 34 L76 40"
      stroke="#0a0a0a"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const HeadphoneBoy = () => (
  <svg viewBox="0 0 100 120" fill="none" aria-hidden="true">
    <circle cx="50" cy="60" r="30" fill="#f4f1ea" stroke="#0a0a0a" strokeWidth="2" />
    <path
      d="M20 60 Q20 30 50 30 Q80 30 80 60"
      stroke="#ff5a1f"
      strokeWidth="4"
      fill="none"
    />
    <rect x="14" y="55" width="12" height="22" rx="3" fill="#ff5a1f" stroke="#0a0a0a" strokeWidth="2" />
    <rect x="74" y="55" width="12" height="22" rx="3" fill="#ff5a1f" stroke="#0a0a0a" strokeWidth="2" />
    <circle cx="42" cy="58" r="3" fill="#0a0a0a" />
    <circle cx="58" cy="58" r="3" fill="#0a0a0a" />
    <path d="M42 76 Q50 82 58 76" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" fill="none" />
    <rect x="36" y="88" width="28" height="24" rx="4" fill="#ff5a1f" stroke="#0a0a0a" strokeWidth="2" />
  </svg>
);
