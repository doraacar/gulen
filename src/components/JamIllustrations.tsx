interface JamIllustrationProps {
  flavor: 'strawberry' | 'apricot' | 'cherry' | 'fig' | 'blackberry' | 'quince';
  className?: string;
}

export default function JamIllustration({ flavor, className = '' }: JamIllustrationProps) {
  const illustrations = {
    strawberry: (
      <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
        <path
          d="M100 40 Q95 30 90 35 Q85 28 80 33 Q78 25 70 30 L65 50 Q60 55 62 65 L68 90 Q70 100 75 105 L80 110 Q85 115 90 115 L110 115 Q115 115 120 110 L125 105 Q130 100 132 90 L138 65 Q140 55 135 50 L130 30 Q122 25 120 33 Q115 28 110 35 Q105 30 100 40Z"
          fill="#DC2626"
          opacity="0.9"
        />
        <circle cx="75" cy="60" r="2" fill="#fff" opacity="0.8" />
        <circle cx="85" cy="70" r="2" fill="#fff" opacity="0.8" />
        <circle cx="95" cy="65" r="2" fill="#fff" opacity="0.8" />
        <circle cx="105" cy="75" r="2" fill="#fff" opacity="0.8" />
        <circle cx="115" cy="70" r="2" fill="#fff" opacity="0.8" />
        <circle cx="125" cy="60" r="2" fill="#fff" opacity="0.8" />
        <circle cx="90" cy="85" r="2" fill="#fff" opacity="0.8" />
        <circle cx="110" cy="90" r="2" fill="#fff" opacity="0.8" />
        <path
          d="M95 35 Q92 28 90 25 L88 20 Q87 15 90 12 Q93 10 95 12 L98 10 Q100 8 102 10 L105 12 Q108 10 110 12 Q113 15 112 20 L110 25 Q108 28 105 35"
          fill="#059669"
          opacity="0.85"
        />
        <rect x="85" y="125" width="30" height="45" rx="3" fill="#F3E8D7" opacity="0.95" />
        <rect x="88" y="128" width="24" height="38" rx="2" fill="#FEF3C7" opacity="0.6" />
        <path d="M95 145 L100 150 L105 145" stroke="#D1D5DB" strokeWidth="1.5" fill="none" opacity="0.5" />
      </svg>
    ),
    apricot: (
      <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="85" rx="35" ry="38" fill="#EA580C" opacity="0.9" />
        <path
          d="M100 47 Q95 40 92 38 L90 32 Q89 28 91 26 Q93 24 95 26 L97 24 Q99 22 101 24 L103 26 Q105 24 107 26 Q109 28 108 32 L106 38 Q103 40 100 47"
          fill="#16A34A"
          opacity="0.85"
        />
        <path
          d="M80 75 Q75 85 75 95 Q76 105 85 110"
          stroke="#FFF"
          strokeWidth="2"
          fill="none"
          opacity="0.4"
        />
        <ellipse cx="110" cy="80" rx="8" ry="10" fill="#FFF" opacity="0.25" />
        <rect x="85" y="130" width="30" height="45" rx="3" fill="#F3E8D7" opacity="0.95" />
        <rect x="88" y="133" width="24" height="38" rx="2" fill="#FEF3C7" opacity="0.6" />
        <circle cx="100" cy="155" r="3" fill="#EA580C" opacity="0.3" />
      </svg>
    ),
    cherry: (
      <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
        <path
          d="M85 30 Q80 50 78 70"
          stroke="#16A34A"
          strokeWidth="2.5"
          fill="none"
          opacity="0.8"
        />
        <path
          d="M115 30 Q120 50 122 70"
          stroke="#16A34A"
          strokeWidth="2.5"
          fill="none"
          opacity="0.8"
        />
        <path
          d="M85 30 Q95 25 105 28 Q115 25 115 30"
          stroke="#16A34A"
          strokeWidth="2"
          fill="none"
          opacity="0.8"
        />
        <circle cx="78" cy="80" r="22" fill="#BE123C" opacity="0.95" />
        <circle cx="122" cy="80" r="22" fill="#BE123C" opacity="0.95" />
        <ellipse cx="72" cy="75" rx="6" ry="8" fill="#FFF" opacity="0.3" />
        <ellipse cx="116" cy="75" rx="6" ry="8" fill="#FFF" opacity="0.3" />
        <rect x="85" y="125" width="30" height="45" rx="3" fill="#F3E8D7" opacity="0.95" />
        <rect x="88" y="128" width="24" height="38" rx="2" fill="#FEF3C7" opacity="0.6" />
        <circle cx="95" cy="145" r="2.5" fill="#BE123C" opacity="0.4" />
        <circle cx="105" cy="150" r="2.5" fill="#BE123C" opacity="0.4" />
      </svg>
    ),
    fig: (
      <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
        <path
          d="M100 40 Q85 45 75 55 Q68 65 68 80 Q68 95 75 105 Q85 115 100 118 Q115 115 125 105 Q132 95 132 80 Q132 65 125 55 Q115 45 100 40Z"
          fill="#7C2D12"
          opacity="0.9"
        />
        <path
          d="M95 38 Q92 32 90 28 L88 22 Q87 18 89 16 Q91 14 93 16 L95 14 Q97 12 99 14 L101 16 Q103 14 105 16 Q107 18 106 22 L104 28 Q102 32 100 38"
          fill="#16A34A"
          opacity="0.85"
        />
        <ellipse cx="95" cy="75" rx="12" ry="15" fill="#D97706" opacity="0.5" transform="rotate(-15 95 75)" />
        <path
          d="M90 70 L95 80 M95 72 L100 82 M100 75 L105 85"
          stroke="#D97706"
          strokeWidth="1"
          opacity="0.6"
        />
        <rect x="85" y="135" width="30" height="45" rx="3" fill="#F3E8D7" opacity="0.95" />
        <rect x="88" y="138" width="24" height="38" rx="2" fill="#FEF3C7" opacity="0.6" />
        <ellipse cx="100" cy="160" rx="4" ry="3" fill="#7C2D12" opacity="0.3" />
      </svg>
    ),
    blackberry: (
      <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
        <path
          d="M100 35 Q90 38 85 45 L80 55 Q78 65 80 75 L85 90 Q90 100 100 103 Q110 100 115 90 L120 75 Q122 65 120 55 L115 45 Q110 38 100 35Z"
          fill="#581C87"
          opacity="0.9"
        />
        <circle cx="95" cy="60" r="5" fill="#7C3AED" opacity="0.7" />
        <circle cx="105" cy="60" r="5" fill="#7C3AED" opacity="0.7" />
        <circle cx="100" cy="70" r="5" fill="#7C3AED" opacity="0.7" />
        <circle cx="92" cy="75" r="5" fill="#7C3AED" opacity="0.7" />
        <circle cx="108" cy="75" r="5" fill="#7C3AED" opacity="0.7" />
        <circle cx="100" cy="85" r="5" fill="#7C3AED" opacity="0.7" />
        <circle cx="95" cy="92" r="4" fill="#7C3AED" opacity="0.7" />
        <circle cx="105" cy="92" r="4" fill="#7C3AED" opacity="0.7" />
        <path
          d="M95 33 Q92 27 90 23 L88 18 Q87 14 89 12 Q91 10 93 12 L95 10 Q97 8 99 10 L101 12 Q103 10 105 12 Q107 14 106 18 L104 23 Q102 27 100 33"
          fill="#059669"
          opacity="0.85"
        />
        <rect x="85" y="125" width="30" height="45" rx="3" fill="#F3E8D7" opacity="0.95" />
        <rect x="88" y="128" width="24" height="38" rx="2" fill="#FEF3C7" opacity="0.6" />
        <circle cx="98" cy="150" r="2" fill="#581C87" opacity="0.3" />
      </svg>
    ),
    quince: (
      <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
        <path
          d="M100 45 Q88 47 80 55 Q72 65 70 78 Q70 90 75 100 Q82 110 92 115 Q100 118 108 115 Q118 110 125 100 Q130 90 130 78 Q128 65 120 55 Q112 47 100 45Z"
          fill="#CA8A04"
          opacity="0.9"
        />
        <path
          d="M95 43 Q92 37 90 33 L88 27 Q87 23 89 21 Q91 19 93 21 L95 19 Q97 17 99 19 L101 21 Q103 19 105 21 Q107 23 106 27 L104 33 Q102 37 100 43"
          fill="#16A34A"
          opacity="0.85"
        />
        <ellipse cx="110" cy="70" rx="10" ry="12" fill="#FFF" opacity="0.25" />
        <path
          d="M85 75 Q82 85 85 95"
          stroke="#FFF"
          strokeWidth="1.5"
          fill="none"
          opacity="0.3"
        />
        <rect x="85" y="135" width="30" height="45" rx="3" fill="#F3E8D7" opacity="0.95" />
        <rect x="88" y="138" width="24" height="38" rx="2" fill="#FEF3C7" opacity="0.6" />
        <ellipse cx="100" cy="158" rx="5" ry="4" fill="#CA8A04" opacity="0.3" />
      </svg>
    ),
  };

  return illustrations[flavor];
}
