// Minimal stroke icon set (24×24, currentColor). Geometry follows common
// open-source icon conventions (Feather-style) and is embedded at build time.

const PATHS = {
  device:
    '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/>',
  user:
    '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.4 3.6-5 7-5s6.2 1.6 7 5"/>',
  play:
    '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>',
  chart:
    '<path d="M4 20h16"/><path d="M7 16v-5"/><path d="M12 16V7"/><path d="M17 16v-8"/>',
  shield:
    '<path d="M12 3l7 3v5c0 4.4-2.9 8-7 10-4.1-2-7-5.6-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  'wifi-off':
    '<line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.58 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
  lock:
    '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  scale:
    '<path d="M12 3.5v17"/><path d="M5 7h14"/><path d="M5 7l-2.6 5.6a3.1 3.1 0 0 0 5.2 0z"/><path d="M19 7l-2.6 5.6a3.1 3.1 0 0 0 5.2 0z"/><path d="M8 20.5h8"/>',
  file:
    '<path d="M6.5 3h7L18 7.5V19a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M13.5 3v4.5H18"/><path d="M8.5 13h6"/><path d="M8.5 16.5h4"/>',
  clock:
    '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  mail:
    '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7.5l8 5.5 8-5.5"/>',
  arrowRight:
    '<path d="M4.5 12h15"/><path d="M13 5.5l6.5 6.5-6.5 6.5"/>',
  arrowLeft:
    '<path d="M19.5 12h-15"/><path d="M11 5.5L4.5 12l6.5 6.5"/>',
  arrowDown:
    '<path d="M12 4.5v15"/><path d="M5.5 13l6.5 6.5 6.5-6.5"/>',
  arrowUpRight:
    '<path d="M7 17L17 7"/><path d="M8 7h9v9"/>',
  list:
    '<path d="M8.5 6.5h11.5M8.5 12h11.5M8.5 17.5h11.5"/><circle cx="4.5" cy="6.5" r=".6" fill="currentColor"/><circle cx="4.5" cy="12" r=".6" fill="currentColor"/><circle cx="4.5" cy="17.5" r=".6" fill="currentColor"/>',
  sun:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.5 4.5l1.6 1.6M17.9 17.9l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.5 19.5l1.6-1.6M17.9 6.1l1.6-1.6"/>',
  moon:
    '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  chevronRight:
    '<path d="M9.5 6l6 6-6 6"/>',
  chevronDown:
    '<path d="M6 9.5l6 6 6-6"/>',
  sparkle:
    '<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/>',
  grid:
    '<rect x="4" y="4" width="16" height="16" rx="3.2"/><path d="M4 9.4h16M4 14.6h16M9.4 4v16M14.6 4v16"/>',
  star:
    '<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.6 9.7l5.8-.8z"/>',
  bulb:
    '<path d="M9.5 18h5"/><path d="M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/>',
  zap:
    '<path d="M13 2.5L5 13.5h6L10 21.5l8-11h-6z"/>',
  archive:
    '<rect x="3.5" y="4" width="17" height="5" rx="1.6"/><path d="M5 9v9.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V9"/><path d="M10 13h4"/>',
};

export function icon(name, size = 20, className = "") {
  const inner = PATHS[name];
  if (!inner) throw new Error(`Unknown icon: ${name}`);
  const cls = className ? `icon ${className}` : "icon";
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner}</svg>`;
}

export const ICON_NAMES = Object.keys(PATHS);
