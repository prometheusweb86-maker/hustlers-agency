// Single source of truth for contact details and page content.
// Change the number in one place and every link, button and form updates.

export const contact = {
  // Local format shown to humans, international format used in links.
  phoneDisplay: '067 931 2561',
  phoneIntl: '+27679312561',
  whatsappNumber: '27679312561', // wa.me expects no "+" and no spaces
  location: 'Polokwane, Limpopo, South Africa',
  instagramHandle: '@hustlersagency.za',
  instagramUrl: 'https://www.instagram.com/hustlersagency.za',
  youtubeHandle: '@hustlersagencynetwork',
  youtubeUrl: 'https://www.youtube.com/@hustlersagencynetwork',
}

export const telHref = `tel:${contact.phoneIntl}`

/** Build a wa.me deep link with an optional pre-filled message. */
export function whatsappHref(message) {
  const base = `https://wa.me/${contact.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const services = [
  {
    id: 'brand-identity',
    title: 'Brand Identity & Design',
    blurb:
      'Logos, colour, type and the full brand kit — a look that holds up on a shopfront, a shirt and a story alike.',
    points: ['Logo & visual identity', 'Brand guidelines', 'Print & packaging', 'Profile design'],
  },
  {
    id: 'content-production',
    title: 'Content Production',
    blurb:
      'Photo and video shot to sell. Product stills, brand films, reels and behind-the-scenes that stop the scroll.',
    points: ['Photography', 'Video & reels', 'Product shoots', 'Editing & grading'],
  },
  {
    id: 'social-media',
    title: 'Social Media Management',
    blurb:
      'Your pages, handled. Strategy, content calendars, captions, posting and community management that grows a real audience.',
    points: ['Content calendars', 'Copy & captions', 'Posting & scheduling', 'Community replies'],
  },
  {
    id: 'event-promotion',
    title: 'Event Promotion & Coverage',
    blurb:
      'From the first teaser to the after-movie. We build the hype, then capture the night so it lives on long after.',
    points: ['Promo campaigns', 'On-site coverage', 'Recap videos', 'Live content'],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing Campaigns',
    blurb:
      'Paid and organic campaigns built around a goal — reach, leads or sales — and reported on in plain language.',
    points: ['Meta & Google ads', 'Audience targeting', 'Landing pages', 'Monthly reporting'],
  },
]

/** Options for the "service interested in" field. */
export const serviceOptions = [...services.map((s) => s.title), 'Full brand package', 'Something else']

export const portfolio = [
  { src: '/images/work-brand-identity.jpg', category: 'Brand Identity', title: 'Identity systems & brand kits' },
  { src: '/images/work-content-shoot.jpg', category: 'Content Production', title: 'Studio & product shoots' },
  { src: '/images/work-social-media.jpg', category: 'Social Media', title: 'Always-on page management' },
  { src: '/images/work-event-coverage.jpg', category: 'Event Coverage', title: 'Capturing the crowd' },
  { src: '/images/work-artist-branding.jpg', category: 'Artists & Music', title: 'Artist branding & rollouts' },
  { src: '/images/work-event-promo.jpg', category: 'Event Promotion', title: 'Building the hype' },
  { src: '/images/work-campaigns.jpg', category: 'Digital Campaigns', title: 'Paid media & reporting' },
  { src: '/images/work-hospitality.jpg', category: 'Restaurants', title: 'Menus, food & venue content' },
  { src: '/images/work-live-stage.jpg', category: 'Live & Stage', title: 'After-movies & recaps' },
]

export const clientTypes = [
  'Entrepreneurs',
  'Small businesses',
  'Startups',
  'Corporates',
  'Artists',
  'Clothing brands',
  'Restaurants',
  'Events',
  'NGOs',
]

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#contact', label: 'Contact' },
]
