import React from 'react';

/**
 * GoldIcon
 * Luxury vector SVG icons styled for Palaka Resorts.
 * Accepts either semantic icon names (e.g. 'dining', 'coffee', 'bar')
 * or fallback emoji characters (e.g. '🍽️', '☕', '🍸') and maps them
 * to refined, high-precision metallic gold SVG line art.
 */
export default function GoldIcon({ name, size = 20, className = '', color = 'currentColor', style = {} }) {
  const iconSize = typeof size === 'number' ? `${size}px` : size;

  const baseSvgProps = {
    width: iconSize,
    height: iconSize,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    style: { display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style },
    'aria-hidden': 'true',
  };

  // Normalize icon key from name or emoji
  const key = (name || '').toLowerCase().trim();

  // 1. DINING / LUNCH / MEALS / CUTLERY
  if (['dining', 'lunch', 'meal', 'meals', 'food', 'buffet', '🍽️', '🍽', '🍛', '🍲', 'fork-knife', 'restaurant'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        {/* Elegant cloche dome + plate */}
        <path d="M3 18h18" />
        <path d="M4 18a8 8 0 0 1 16 0" />
        <path d="M12 6V4" />
        <circle cx="12" cy="3.5" r="1.5" fill={color} />
        <path d="M8 14h8" strokeWidth={1.2} strokeDasharray="1 2" />
      </svg>
    );
  }

  // 2. BREAKFAST / MORNING / SUN
  if (['breakfast', 'morning', 'sun', 'sunrise', '🍳', '☀️', '🥞'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        {/* Radiant morning sun rising over horizon */}
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" />
      </svg>
    );
  }

  // 3. COFFEE / TEA / SNACKS / EVENING
  if (['coffee', 'tea', 'snacks', 'high-tea', '☕', '🍵', 'cup'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        {/* Steaming teacup on saucer */}
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" />
        <path d="M6 1v3M10 1v3M14 1v3" />
        <path d="M2 21h18" strokeWidth={1.5} />
      </svg>
    );
  }

  // 4. DINNER / NIGHT / CANDLELIT
  if (['dinner', 'night', 'candlelit', 'evening', '✨', '🌙', 'moon'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        {/* Crescent moon with 4-point sparkle stars */}
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        <path d="M18 5l.6 1.4L20 7l-1.4.6L18 9l-.6-1.4L16 7l1.4-.6L18 5z" fill={color} strokeWidth={0} />
      </svg>
    );
  }

  // 5. BAR / COCKTAIL / WINE / DRINKS
  if (['bar', 'cocktail', 'wine', 'drinks', 'alcohol', '🍸', '🍷', '🍹', 'glass'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        {/* Martini glass with olive & citrus rim */}
        <path d="M4 4h16l-8 9-8-9z" />
        <path d="M12 13v7M8 20h8" />
        <path d="M6 7h12" strokeWidth={1.2} strokeDasharray="2 2" />
      </svg>
    );
  }

  // 6. BONFIRE / FIRE / FLAME / MUSIC
  if (['bonfire', 'fire', 'flame', 'music', '🔥', '🎵', 'campfire'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        {/* Elegant twin flame with campfire base */}
        <path d="M12 2c1 3.5 4 6 4 10a6 6 0 1 1-12 0c0-3.5 2-6 4-8 1 2 2 3 4-2z" />
        <path d="M12 14a2 2 0 0 0 0-4 3 3 0 0 0-2 3c0 1.1.9 2 2 2z" fill={color} strokeWidth={0} />
        <path d="M4 22l16-4M4 18l16 4" strokeWidth={1.3} />
      </svg>
    );
  }

  // 7. WATERSPORTS / BOATING / WAVES
  if (['watersports', 'boating', 'wave', 'waves', 'cruise', 'boat', 'speedboat', 'kayak', '🌊', '🚤', '⛵', '🛶'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        {/* Triple crested water ripples with sleek boat hull */}
        <path d="M2 17c2.5-1 4.5 1 7 1s4.5-2 7-1 3.5 1 6 0" />
        <path d="M2 21c2.5-1 4.5 1 7 1s4.5-2 7-1 3.5 1 6 0" strokeWidth={1.3} />
        <path d="M4 13l3.5-6h9l3.5 6H4z" />
        <path d="M12 7V3l4 3-4 1z" fill={color} strokeWidth={1} />
      </svg>
    );
  }

  // 8. POOL / SWIMMING / RAIN DANCE
  if (['pool', 'swimming', 'swimmer', 'raindance', '🏊', '🏊‍♂️', '🏊‍♀️'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        {/* Swimmer glide through crystal pool wave */}
        <circle cx="17.5" cy="5.5" r="2" fill={color} strokeWidth={0} />
        <path d="M3 18c2.5-1 4.5 1 7 1s4.5-2 7-1 3.5 1 5 0" />
        <path d="M3 21c2.5-1 4.5 1 7 1s4.5-2 7-1 3.5 1 5 0" strokeWidth={1.3} />
        <path d="M5 14l5-4 4 2 4-2" />
        <path d="M10 10l2-4" />
      </svg>
    );
  }

  // 9. SPORTS / GAMES / CRICKET / VOLLEYBALL
  if (['sports', 'games', 'cricket', 'volleyball', 'shuttle', 'badminton', '🏏', '🏸', '⚽', 'outdoor'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        {/* Crossed cricket bat & badminton racquet with ball */}
        <path d="M6 3l12 12-2 2L4 5l2-2z" />
        <path d="M17 14l4 4-2 2-4-4" />
        <circle cx="17" cy="7" r="3" />
        <path d="M15.5 5.5l3 3M18.5 5.5l-3 3" strokeWidth={1} />
      </svg>
    );
  }

  // 10. KIDS / PLAY AREA / CAROUSEL
  if (['kids', 'play', 'playarea', 'carousel', '🎠', '👶', 'child', 'family'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        {/* Carousel tent / playful merry-go-round */}
        <path d="M12 2l9 5H3l9-5z" />
        <path d="M12 7v14" />
        <path d="M6 7v10M18 7v10" strokeDasharray="1 2" />
        <path d="M4 21h16" />
        <circle cx="12" cy="14" r="2.5" />
      </svg>
    );
  }

  // 11. PHONE / CALL
  if (['phone', 'call', 'tel', '📞', 'direct-call'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    );
  }

  // 12. WHATSAPP / CHAT
  if (['whatsapp', 'chat', 'message', '💬', 'enquire'].includes(key)) {
    return (
      <svg {...baseSvgProps} strokeWidth={1.7}>
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        <path d="M9.5 9.5c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.3.1.5-.1.7l-.4.5c-.1.2-.3.3-.1.6.4.7 1 1.3 1.7 1.7.3.2.4 0 .6-.1l.5-.4c.2-.2.4-.2.7-.1l1.7.7c.3.1.4.3.4.5v.5c0 .2-.1.5-.4.6-.7.4-1.8.5-3.3-.3-1.8-1-3-2.7-3.8-4.2-.4-.9-.3-1.5.2-1.8z" fill={color} strokeWidth={0} />
      </svg>
    );
  }

  // 13. LOCATION / PIN / MAP
  if (['location', 'pin', 'map', 'address', '📍'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    );
  }

  // 14. INSTAGRAM / CAMERA
  if (['instagram', 'camera', 'photo', '📷', '📸'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth={2.5} />
      </svg>
    );
  }

  // 15. GLOBE / WEBSITE
  if (['globe', 'web', 'website', '🌐'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    );
  }

  // 16. RULES / GUIDELINES / DOCUMENT / NOTES
  if (['rules', 'guidelines', 'document', 'clipboard', '📋', 'note'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
        <path d="M9 12h6M9 16h4" />
      </svg>
    );
  }

  // 17. CANCELLATION / CALENDAR / DATE
  if (['calendar', 'cancellation', 'date', 'schedule', '📅'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <circle cx="8" cy="14" r="1" fill={color} />
        <circle cx="12" cy="14" r="1" fill={color} />
        <circle cx="16" cy="14" r="1" fill={color} />
        <circle cx="8" cy="18" r="1" fill={color} />
        <circle cx="12" cy="18" r="1" fill={color} />
      </svg>
    );
  }

  // 18. ID / VERIFICATION / SECURITY / PASSPORT
  if (['id', 'identity', 'verification', 'badge', '🪪', 'shield'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <circle cx="8" cy="11" r="2.5" />
        <path d="M5.5 16a2.5 2.5 0 0 1 5 0" />
        <line x1="14" y1="9" x2="18" y2="9" />
        <line x1="14" y1="13" x2="18" y2="13" />
      </svg>
    );
  }

  // 19. PAYMENT / TARIFF / CARD / ADVANCE
  if (['card', 'payment', 'tariff', 'advance', 'credit-card', '💳'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
        <rect x="4" y="14" width="4" height="2.5" fill={color} strokeWidth={0} />
      </svg>
    );
  }

  // 20. STARTERS / SKEWER / APPETIZER
  if (['starter', 'starters', 'skewers', 'bbq', '🍢', 'kebab'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        <path d="M4 20l16-16" strokeWidth={2} />
        <rect x="6.5" y="13.5" width="4" height="4" rx="1" transform="rotate(45 8.5 15.5)" fill={color} strokeWidth={0} />
        <rect x="10.5" y="9.5" width="4" height="4" rx="1" transform="rotate(45 12.5 11.5)" fill={color} strokeWidth={0} />
        <rect x="14.5" y="5.5" width="4" height="4" rx="1" transform="rotate(45 16.5 7.5)" fill={color} strokeWidth={0} />
      </svg>
    );
  }

  // 21. PROHIBITED / DRUGS / OUTSIDE FOOD / NO
  if (['prohibited', 'no', 'strict', 'ban', '⛔', '🚫', 'stop'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        <circle cx="12" cy="12" r="10" />
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
      </svg>
    );
  }

  // 22. DRIVER / CAR / TRANSPORT
  if (['driver', 'car', 'vehicle', 'transport', '🚗'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        <path d="M5 17h14v-5l-2-5H7L5 12v5z" />
        <circle cx="7.5" cy="17.5" r="2.5" />
        <circle cx="16.5" cy="17.5" r="2.5" />
        <path d="M5 12h14" />
      </svg>
    );
  }

  // 23. WEATHER / CLOUD / FORECAST
  if (['weather', 'cloud', 'forecast', 'condition', '⛅', 'climate'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        <path d="M17.5 19H9a5 5 0 0 1-.8-9.94A7 7 0 0 1 21.5 13a4.5 4.5 0 0 1-4 6z" />
        <path d="M12 3v2M4.9 6.9l1.4 1.4M19.1 6.9l-1.4 1.4" strokeWidth={1.2} />
      </svg>
    );
  }

  // 24. SPARKLE / ACCENT / STAR
  if (['sparkle', 'star', 'luxury', 'vip', '★'].includes(key)) {
    return (
      <svg {...baseSvgProps}>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill={color} strokeWidth={1} />
      </svg>
    );
  }

  // Fallback: Elegant Gold Crest Diamond
  return (
    <svg {...baseSvgProps}>
      <polygon points="12,2 22,12 12,22 2,12" />
      <circle cx="12" cy="12" r="3" fill={color} strokeWidth={0} />
    </svg>
  );
}
