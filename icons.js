"use strict";

/* ===== Icônes SVG fines (traits de contour) =====
   Chaque entrée est un SVG inline : viewBox 24, stroke currentColor,
   épaisseur et couleurs gérées par les règles CSS .icon et .icon *. */
const ICONS = {
  /* Général */
  backpack: '<svg class="icon" viewBox="0 0 24 24"><path d="M9 3h6a3 3 0 0 1 3 3v13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a3 3 0 0 1 3-3z"/><path d="M9.5 21v-5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 16v5"/><path d="M9.5 6h5"/></svg>',
  bowl: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M9 21h6"/></svg>',
  bulb: '<svg class="icon" viewBox="0 0 24 24"><path d="M9.5 18h5"/><path d="M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.4 10.9c.8.6 1.4 1.3 1.4 2.1v.5h4V16c0-.8.6-1.5 1.4-2.1A6 6 0 0 0 12 3z"/></svg>',
  copy: '<svg class="icon" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="1"/><path d="M5 15H4V4h11v1"/></svg>',
  print: '<svg class="icon" viewBox="0 0 24 24"><path d="M6.5 9V3.5h11V9"/><path d="M6.5 17.5h-2A1.5 1.5 0 0 1 3 16v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a1.5 1.5 0 0 1-1.5 1.5h-2"/><path d="M6.5 14h11v6.5h-11z"/></svg>',
  undo: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9h10a5 5 0 0 1 0 10H8.5"/><path d="M8 5L4 9l4 4"/></svg>',
  refresh: '<svg class="icon" viewBox="0 0 24 24"><path d="M19.5 12a7.5 7.5 0 1 1-7.5-7.5c3 0 5.6 1.7 6.8 4.3"/><path d="M19.5 4v5h-5"/></svg>',
  cart: '<svg class="icon" viewBox="0 0 24 24"><path d="M3 4h2.5l2.4 10.5h9.6l2.5-8H6.5"/><circle cx="10" cy="19.5" r="1.5"/><circle cx="16.5" cy="19.5" r="1.5"/></svg>',
  x: '<svg class="icon" viewBox="0 0 24 24"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>',
  warning: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 3.5L22 20H2L12 3.5z"/><path d="M12 10v4.5"/><path d="M12 17.2h.01"/></svg>',
  chain: '<svg class="icon" viewBox="0 0 24 24"><circle cx="8" cy="12" r="4.2"/><circle cx="16" cy="12" r="4.2"/></svg>',
  wrench: '<svg class="icon" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  road: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 21L9.5 3M20 21L14.5 3"/><path d="M12 7v2M12 12v2M12 17v2"/></svg>',

  /* Catégories */
  shirt: '<svg class="icon" viewBox="0 0 24 24"><path d="M8 3l4 2 4-2 4 4-2.5 2v11h-11V9L4 7l4-4z"/></svg>',
  gear: '<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/></svg>',
  compass: '<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2z"/></svg>',
  fork: '<svg class="icon" viewBox="0 0 24 24"><path d="M7 3v5a2.5 2.5 0 0 0 5 0V3"/><path d="M9.5 3v18"/><path d="M16.5 3c2.8 1.2 2.8 6.8 0 8v10"/></svg>',
  droplet: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 3.5S6.5 9.6 6.5 13.5a5.5 5.5 0 0 0 11 0c0-3.9-5.5-10-5.5-10z"/></svg>',
  car: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 16l1.5-5.2A2 2 0 0 1 7.4 9.2h9.2a2 2 0 0 1 1.9 1.6L20 16"/><path d="M3 16h18v3h-1.5"/><path d="M5.5 19H3"/><circle cx="7.5" cy="18.8" r="1.7"/><circle cx="16.5" cy="18.8" r="1.7"/></svg>',
  bag: '<svg class="icon" viewBox="0 0 24 24"><path d="M6.5 8h11l.9 12a1 1 0 0 1-1 1.1H6.6a1 1 0 0 1-1-1.1l.9-12z"/><path d="M9 10.5v-4a3 3 0 0 1 6 0v4"/></svg>',

  /* Activités */
  boot: '<svg class="icon" viewBox="0 0 24 24"><path d="M8 3h5v8h1.5A6.5 6.5 0 0 1 21 17.5V21H4v-5.5A9 9 0 0 1 8 8.5V3z"/><path d="M4 18h17"/></svg>',
  run: '<svg class="icon" viewBox="0 0 24 24"><circle cx="14.5" cy="4.5" r="1.8"/><path d="M13.5 8.5l-3.5 2.5 2.5 3-2.5 7"/><path d="M13.5 8.5l4 2 3.5.5"/><path d="M13.5 8.5L8 10.5l-4-.5"/><path d="M12.5 14l4 2 1.5 5"/></svg>',
  climb: '<svg class="icon" viewBox="0 0 24 24"><circle cx="9" cy="4" r="1.8"/><path d="M9.5 6.5l3 3-1 4 3 7"/><path d="M12.5 9.5l4-2 3.5 3"/><path d="M9.5 6.5L5 9l-2.5 3"/><path d="M11.5 13.5l-3 1.5-2 5"/></svg>',
  carabiner: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 2.5c3.6 0 5.5 4.3 5.5 9.5s-1.9 9.5-5.5 9.5S6.5 17.2 6.5 12 8.4 2.5 12 2.5z"/><path d="M17.5 5.5L12 9"/></svg>',
  mountain: '<svg class="icon" viewBox="0 0 24 24"><path d="M3 20l7-13 4.5 7 2-3.5L21 20H3z"/></svg>',
  ski: '<svg class="icon" viewBox="0 0 24 24"><path d="M6 21L16 7"/><path d="M10 21L20 7"/><path d="M3.5 9.5L20 15"/></svg>',
  skitour: '<svg class="icon" viewBox="0 0 24 24"><path d="M3 20l7-13 4.5 7 2-3.5L21 20H3z"/><path d="M8 5.5v-3M8 2.5L6.5 4M8 2.5L9.5 4"/></svg>',
  snowshoe: '<svg class="icon" viewBox="0 0 24 24"><path d="M9 2.5c3.5 0 6 3 6 7.5s-2.5 11.5-6 11.5S3 18.5 3 14 5.5 2.5 9 2.5z"/><path d="M4 8h10M3.5 12h11M5 16h8M9 2.5v19"/></svg>',
  wave: '<svg class="icon" viewBox="0 0 24 24"><path d="M2.5 10.5c2-2.8 4.3-2.8 6.3 0s4.3 2.8 6.3 0 4.3-2.8 6.3 0"/><path d="M2.5 15.5c2-2.8 4.3-2.8 6.3 0s4.3 2.8 6.3 0 4.3-2.8 6.3 0"/></svg>',
  bike: '<svg class="icon" viewBox="0 0 24 24"><circle cx="6" cy="17.5" r="3.2"/><circle cx="18" cy="17.5" r="3.2"/><path d="M6 17.5L10 9h4.5L18 17.5"/><path d="M10 9H7.5"/><path d="M14.5 9l-2 8.5"/></svg>',

  /* Météo */
  sun: '<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/></svg>',
  rain: '<svg class="icon" viewBox="0 0 24 24"><path d="M17.5 16.5a4 4 0 0 0 .5-8 6 6 0 0 0-11.6 1.6A3.8 3.8 0 0 0 7 16.5h10.5z"/><path d="M8.5 19.5l-.8 1.8M12.5 19.5l-.8 1.8M16.5 19.5l-.8 1.8"/></svg>',
  snow: '<svg class="icon" viewBox="0 0 24 24"><path d="M17.5 15.5a4 4 0 0 0 .5-8 6 6 0 0 0-11.6 1.6A3.8 3.8 0 0 0 7 15.5h10.5z"/><path d="M8.5 19v2M7.7 20h1.6M12.5 19v2M11.7 20h1.6M16.5 19v2M15.7 20h1.6"/></svg>',
  wind: '<svg class="icon" viewBox="0 0 24 24"><path d="M3 8.5h9.5a2.3 2.3 0 1 0-2.3-2.3"/><path d="M3 12.5h13.5a2.6 2.6 0 1 1-2.6 2.6"/><path d="M3 16.5h6"/></svg>',
  cold: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M8.5 5.5L12 8l3.5-2.5M8.5 18.5L12 16l3.5 2.5"/></svg>',
  heat: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 3c1.2 3 4.5 4.8 4.5 9a4.5 4.5 0 0 1-9 0c0-1.8.8-3.4 1.8-4.6.1 1.6.9 2.6 2 3-.6-2.6.2-5.4.7-7.4z"/></svg>',
  fog: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 8h16M2.5 12h19M5 16h14M3.5 20h13"/></svg>',

  /* Équipement de cuisson */
  stove: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 20.5h16"/><path d="M6.5 16.5h11"/><path d="M12 13.5c-2.5 0-3.5-1.8-3.5-3.5 0-2.5 2-3.5 3.5-6 1.5 2.5 3.5 3.5 3.5 6 0 1.7-1 3.5-3.5 3.5z"/></svg>',
  pot: '<svg class="icon" viewBox="0 0 24 24"><path d="M5 9.5h14v5a4.5 4.5 0 0 1-4.5 4.5h-5A4.5 4.5 0 0 1 5 14.5v-5z"/><path d="M5 10.5H2.5M19 10.5h2.5"/><path d="M9.5 9.5V6.5M14.5 9.5V6.5"/></svg>',
  pan: '<svg class="icon" viewBox="0 0 24 24"><circle cx="9.5" cy="14" r="6.5"/><path d="M16 12.5h5.5"/></svg>',
  kettle: '<svg class="icon" viewBox="0 0 24 24"><path d="M6 11a5 5 0 0 1 10 0v5.5a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 6 16.5V11z"/><path d="M16 13h1.5a2 2 0 0 1 0 4H16"/><path d="M9 6l1.5-3M13 6l1-2"/></svg>',
  fire: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 3.5c1.2 2.6 4 4.4 4 7.8a4 4 0 0 1-8 0c0-3.4 2.8-5.2 4-7.8z"/><path d="M5 21l14-5M19 21L5 16"/></svg>',
  grill: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9a8 8 0 0 1 16 0H4z"/><path d="M7 12.5l-2 8.5M17 12.5l2 8.5"/><path d="M6.5 9h11"/></svg>',
  cooler: '<svg class="icon" viewBox="0 0 24 24"><path d="M4.5 8.5h15V20h-15z"/><path d="M3.5 8.5h17"/><path d="M9.5 8.5V6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2.5"/><path d="M9.5 12v4"/></svg>',
  thermos: '<svg class="icon" viewBox="0 0 24 24"><path d="M8 6.5h8V20a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V6.5z"/><path d="M9.5 6.5V4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2.5"/><path d="M8 12.5h8"/></svg>',
  hob: '<svg class="icon" viewBox="0 0 24 24"><path d="M3.5 3.5h17v17h-17z"/><circle cx="8" cy="8" r="1.6"/><circle cx="16" cy="8" r="1.6"/><circle cx="8" cy="16" r="1.6"/><circle cx="16" cy="16" r="1.6"/></svg>',
  oven: '<svg class="icon" viewBox="0 0 24 24"><path d="M3.5 3.5h17v17h-17z"/><path d="M3.5 8.5h17"/><path d="M6.5 6h.01M9 6h.01"/><path d="M7 12h10v5.5H7z"/></svg>',
  microwave: '<svg class="icon" viewBox="0 0 24 24"><path d="M3 6.5h18v11H3z"/><path d="M6 9.5h9v5H6z"/><path d="M18 9.5v2"/></svg>',
  fridge: '<svg class="icon" viewBox="0 0 24 24"><path d="M6 2.5h12v19H6z"/><path d="M6 10h12"/><path d="M9 5.5V8M9 13v3"/></svg>',
  cheese: '<svg class="icon" viewBox="0 0 24 24"><path d="M3 10.5L21 5.5v14H3v-9z"/><path d="M7 14.5h.01M12 16.5h.01M15.5 12.5h.01"/></svg>',
  fondue: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 12h16v3.5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V12z"/><path d="M2.5 13h1.5M20 13h1.5"/><path d="M15.5 12V2.5M13.5 4.5l2-2 2 2"/></svg>',
  coffee: '<svg class="icon" viewBox="0 0 24 24"><path d="M4.5 9h12v5.5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V9z"/><path d="M16.5 10.5H18a2.5 2.5 0 0 1 0 5h-1.5"/><path d="M8 5.5c0-1.2 1-1.3 1-2.5M12 5.5c0-1.2 1-1.3 1-2.5"/></svg>',
};

const icon = (name) => (name && ICONS[name]) || "";
