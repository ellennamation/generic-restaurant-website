/** Everything here is fictional. Edit this file to change business details site-wide. */
export const site = {
  name: 'Grano Rosso',
  street: '12 Grain Alley',
  district: 'The Haymarket',
  city: 'Lincoln, NE 68508',
  /** Placeholder, so it is shown as plain text. Link it with tel: once there is a real number. */
  phone: '(402)\u00a0XXX-\u2060XXXX', // invisible joiners keep it on one line
  email: 'ciao@granorosso.example',
  opened: 2014,
};

/** Index matches Date.getDay(): 0 = Sunday. Times are minutes after midnight. */
export const hours: ({ open: number; close: number } | null)[] = [
  { open: 16 * 60, close: 20 * 60 + 30 },
  null,
  { open: 16 * 60 + 30, close: 21 * 60 },
  { open: 16 * 60 + 30, close: 21 * 60 },
  { open: 16 * 60 + 30, close: 21 * 60 },
  { open: 16 * 60 + 30, close: 22 * 60 },
  { open: 16 * 60 + 30, close: 22 * 60 },
];

/** MM-DD dates the restaurant is closed every year. */
export const closedDates = ['12-24', '12-25', '01-01'];
export const maxParty = 8;
export const bookingWindowDays = 60;

export const hoursTable = [
  ['Monday', 'Closed'],
  ['Tuesday to Thursday', '4:30 to 9 pm'],
  ['Friday and Saturday', '4:30 to 10 pm'],
  ['Sunday', '4 to 8:30 pm'],
];

export const nav = [
  ['Menu', 'menu/'],
  ['Order', 'order/'],
  ['Catering', 'catering/'],
  ['Gift cards', 'gift-cards/'],
  ['About', 'about/'],
  ['Reviews', 'reviews/'],
  ['Contact', 'contact/'],
];

export const footerNav = [
  ...nav,
  ['Reservations', 'reservations/'],
  ['Happy hour', 'menu/#happy-hour'],
  ['FAQ', 'faq/'],
  ['Jobs', 'jobs/'],
];

/** The restaurant is fictional, so these open each network's home page. Swap in real profiles. */
export const social = [
  ['Instagram', 'https://www.instagram.com/'],
  ['Facebook', 'https://www.facebook.com/'],
];

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const url = (path = '') => base + path;
