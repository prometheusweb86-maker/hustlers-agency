// Inline SVG icon set — keeps the site free of icon-font requests.

const base = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
}

export const IconPalette = (p) => (
  <svg {...base} width="24" height="24" {...p}>
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.7-.7 1.7-1.7 0-.4-.2-.8-.5-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.7 1.7-1.7H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.4-10-8.4z" />
  </svg>
)

export const IconCamera = (p) => (
  <svg {...base} width="24" height="24" {...p}>
    <path d="M14.5 4h-5L8 6.5H4.5A2.5 2.5 0 0 0 2 9v8.5A2.5 2.5 0 0 0 4.5 20h15a2.5 2.5 0 0 0 2.5-2.5V9a2.5 2.5 0 0 0-2.5-2.5H16z" />
    <circle cx="12" cy="13" r="3.6" />
  </svg>
)

export const IconSocial = (p) => (
  <svg {...base} width="24" height="24" {...p}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
  </svg>
)

export const IconMegaphone = (p) => (
  <svg {...base} width="24" height="24" {...p}>
    <path d="m3 11 18-6v14L3 13z" />
    <path d="M3 11v2a2 2 0 0 0 2 2h1v4a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-4" />
  </svg>
)

export const IconChart = (p) => (
  <svg {...base} width="24" height="24" {...p}>
    <path d="M3 3v16.5A1.5 1.5 0 0 0 4.5 21H21" />
    <path d="m7 15 3.5-4L14 14l4.5-6" />
  </svg>
)

export const IconWhatsApp = (p) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24" aria-hidden="true" focusable="false" {...p}>
    <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.66.15-.2.3-.76.96-.93 1.16-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.6-.9-2.19-.24-.57-.48-.5-.66-.5h-.57c-.2 0-.52.07-.79.37s-1.03 1.01-1.03 2.46 1.06 2.86 1.2 3.06c.15.2 2.08 3.18 5.04 4.46.7.3 1.25.48 1.68.62.71.22 1.35.19 1.86.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.85 9.85 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.16 8.16 0 0 1-1.25-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 8.23 8.25c0 4.54-3.7 8.23-8.24 8.23z" />
  </svg>
)

export const IconPhone = (p) => (
  <svg {...base} width="24" height="24" strokeWidth="2" {...p}>
    <path d="M21.5 16.9v2.4a2 2 0 0 1-2.2 2 19.6 19.6 0 0 1-8.5-3 19.3 19.3 0 0 1-6-6 19.6 19.6 0 0 1-3-8.6 2 2 0 0 1 2-2.2h2.4a2 2 0 0 1 2 1.7c.1 1 .3 1.9.6 2.8a2 2 0 0 1-.4 2.1l-1 1a16 16 0 0 0 6 6l1-1a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.8.6a2 2 0 0 1 1.7 2z" />
  </svg>
)

export const IconMail = (p) => (
  <svg {...base} width="24" height="24" {...p}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="m3 7 8.1 5.4a1.6 1.6 0 0 0 1.8 0L21 7" />
  </svg>
)

export const IconPin = (p) => (
  <svg {...base} width="24" height="24" {...p}>
    <path d="M20 10.5c0 5.5-8 12-8 12s-8-6.5-8-12a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10.4" r="2.9" />
  </svg>
)

export const IconInstagram = (p) => (
  <svg {...base} width="22" height="22" {...p}>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r=".9" fill="currentColor" stroke="none" />
  </svg>
)

export const IconYouTube = (p) => (
  <svg {...base} width="22" height="22" {...p}>
    <rect x="2" y="5" width="20" height="14" rx="4.5" />
    <path d="m10.2 9.3 4.6 2.7-4.6 2.7z" fill="currentColor" stroke="none" />
  </svg>
)

export const IconArrowRight = (p) => (
  <svg {...base} width="18" height="18" strokeWidth="2.2" {...p}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
)

export const IconClose = (p) => (
  <svg {...base} width="20" height="20" strokeWidth="2" {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

export const IconCheck = (p) => (
  <svg {...base} width="18" height="18" strokeWidth="2.4" {...p}>
    <path d="m4 12.5 5 5L20 6.5" />
  </svg>
)

export const IconInfo = (p) => (
  <svg {...base} width="18" height="18" {...p}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 11v5.5M12 7.6v.1" strokeWidth="2" />
  </svg>
)

export const IconLock = (p) => (
  <svg {...base} width="14" height="14" {...p}>
    <rect x="4" y="10.5" width="16" height="10.5" rx="2.5" />
    <path d="M7.8 10.5V7.4a4.2 4.2 0 0 1 8.4 0v3.1" />
  </svg>
)

/** Maps a service id to its icon so data stays free of JSX. */
export const serviceIcons = {
  'brand-identity': IconPalette,
  'content-production': IconCamera,
  'social-media': IconSocial,
  'event-promotion': IconMegaphone,
  'digital-marketing': IconChart,
}
