/** Invented sample reviews. Replace with a real reviews feed for a live client. */
export type Review = { name: string; stars: number; when: string; daysAgo: number; text: string; reply?: string };

export const reviews: Review[] = [
  { name: 'Dana K.', stars: 5, when: '1 week ago', daysAgo: 7, text: 'The bucatini is the one to get. Simple sauce, pasta with actual chew. We split the focaccia and then immediately ordered a second one.' },
  { name: 'Marcus T.', stars: 5, when: '2 weeks ago', daysAgo: 14, text: 'Took my parents for their anniversary. Our server noticed and brought out a kolache with a candle. My mom still talks about it.', reply: 'Happy anniversary to them both! Come back for thirty-six.' },
  { name: 'Priya S.', stars: 4, when: '3 weeks ago', daysAgo: 21, text: 'Excellent carbonara and a really good basil spritz. It gets loud after seven on a Friday, so ask for a table along the back wall.' },
  { name: 'Joel H.', stars: 5, when: '1 month ago', daysAgo: 30, text: 'I farm wheat, so I had questions. The owner came out and answered every one of them. Then I had the ragù and stopped asking.' },
  { name: 'Annika R.', stars: 5, when: '1 month ago', daysAgo: 34, text: 'Vegetarian here, and for once I had more than two choices. The sweet corn cavatelli tastes like August.' },
  { name: 'Chris O.', stars: 3, when: '2 months ago', daysAgo: 58, text: 'Food was very good, but we waited 25 minutes past our reservation on a game day. Staff were kind about it.', reply: 'That wait was too long and we are sorry. We now space out bookings on home game days. Please give us another try.' },
  { name: 'Leah M.', stars: 5, when: '2 months ago', daysAgo: 61, text: 'Came in alone with a book, sat at the bar and was treated like a regular. Ravioli, a glass of Barbera, perfect evening.' },
  { name: 'Sam W.', stars: 4, when: '2 months ago', daysAgo: 66, text: 'Great pizza with a properly blistered crust. I wish the Diavola were a touch hotter, but the honey on it is a smart idea.' },
  { name: 'Teresa V.', stars: 5, when: '3 months ago', daysAgo: 90, text: 'Three kids, one spilled lemonade, zero side-eye. They brought plain buttered noodles without us having to ask.' },
  { name: 'Ibrahim N.', stars: 5, when: '3 months ago', daysAgo: 95, text: 'The Milanese is enormous and stays crisp to the last bite. Easy to book online, and the table was ready when we walked in.' },
  { name: 'Grace L.', stars: 5, when: '4 months ago', daysAgo: 121, text: 'We sat on the patio at sunset with the olive oil cake and two espressos. My favorite hour of the whole summer.' },
  { name: 'Peter D.', stars: 4, when: '4 months ago', daysAgo: 128, text: 'Small menu, but everything on it is done with care. The strip steak was cooked exactly as I asked. Parking took a while.' },
  { name: 'Monique B.', stars: 5, when: '5 months ago', daysAgo: 152, text: 'My daughter has celiac disease and the kitchen talked us through each step for the gluten-free pasta. We felt looked after.' },
  { name: 'Will F.', stars: 5, when: '6 months ago', daysAgo: 183, text: 'Went for the pasta, now dream about the lemon ricotta kolache. My Czech grandmother would approve, and she approved of very little.', reply: 'This is the highest praise we have ever received.' },
];

export const average = reviews.reduce((sum, r) => sum + r.stars, 0) / reviews.length;
export const spread = [5, 4, 3, 2, 1].map((s) => ({ stars: s, count: reviews.filter((r) => r.stars === s).length }));
