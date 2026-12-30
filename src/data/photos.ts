/** Stock photography, served by Unsplash under the Unsplash License. */
type Photo = { id: string; alt: string; x?: number; y?: number; zoom?: number };

export const photos = {
  bucatini: { id: '1598866594230-a7c12756260f', alt: 'Bucatini in tomato sauce on a ridged grey plate, seen from above', x: 0.413, y: 0.523, zoom: 1.24 },
  ravioli: { id: '1587740908075-9e245070dfaa', alt: 'Ravioli with shaved parmesan and herbs on a dark plate', x: 0.55 },
  margherita: { id: '1574071318508-1cdbab80d002', alt: 'Margherita pizza with blistered crust and basil', x: 0.56 },
  carbonara: { id: '1612874742237-6526221588e3', alt: 'Spaghetti topped with crisp pork on a cream plate', x: 0.47 },
  vongole: { id: '1595295333158-4742f28fbd85', alt: 'Spaghetti with clams, tomato and lemon' , x: 0.56 },
  tagliatelle: { id: '1579684947550-22e945225d9a', alt: 'A nest of tagliatelle with ragù and grated cheese' },
  nests: { id: '1498579150354-977475b7ea0b', alt: 'Nests of fresh pasta beside tomatoes, mozzarella and basil' },
  tiramisu: { id: '1571877227200-a0d98ea607e9', alt: 'A square of tiramisu dusted with cocoa' },
  wine: { id: '1510812431401-41d2bd2722f3', alt: 'Glasses of red wine raised in a toast' },
  bruschetta: { id: '1572695157366-5e585ab2b69f', alt: 'Tomato and basil bruschetta on a wooden board' },
  room: { id: '1544148103-0773bf10d330', alt: 'Dining tables set with napkins and glassware' },
  evening: { id: '1517248135467-4c7edcad34c4', alt: 'A dark dining room at evening, lit from the ceiling' },
  dough: { id: '1595854341625-f33ee10dbf94', alt: 'An unbaked pizza with tomato and basil on a floured board' },
  bread: { id: '1509440159596-0249088772ff', alt: 'Dark loaves of bread with ears of wheat' },
  grain: { id: '1574323347407-f5e1ad6d020b', alt: 'Wheat grain, close up' },
  steak: { id: '1529692236671-f1f6cf9683ba', alt: 'Sliced rare beef on a board' },
  table: { id: '1481931098730-318b6f776db0', alt: 'Three plates of spaghetti with herbs and a glass of red wine' },
  spritz: { id: '1470337458703-46ad1756a187', alt: 'A cocktail being strained into a glass at the bar', x: 0.57 },
  fork: { id: '1556761223-4c4282c73f77', alt: 'Spaghetti twirled around a fork' },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export function src(key: PhotoKey, w: number, h?: number) {
  const p: Photo = photos[key];
  const crop = h ? `&h=${h}&fit=crop&crop=focalpoint&fp-x=${p.x ?? 0.5}&fp-y=${p.y ?? 0.5}&fp-z=${p.zoom ?? 1}` : '';
  return `https://images.unsplash.com/photo-${p.id}?auto=format&q=70&w=${w}${crop}`;
}
