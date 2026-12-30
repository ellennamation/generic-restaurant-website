/** Tags: V vegetarian, VG vegan, GF gluten-free, GFA gluten-free pasta or crust available, N contains nuts. */
export type Dish = { name: string; price: string; desc: string; tags?: string[]; raw?: boolean; drink?: boolean; togo?: boolean };
export type Section = { id: string; title: string; note: string; photo?: string; dishes: Dish[] };

export const tagNames: Record<string, string> = {
  V: 'Vegetarian', VG: 'Vegan', GF: 'Gluten-free', GFA: 'Gluten-free on request', N: 'Contains nuts',
};

export const menu: Section[] = [
  { id: 'antipasti', title: 'Antipasti', note: 'To share while you decide.', photo: 'bruschetta', dishes: [
    { name: 'Red wheat focaccia', price: '8', desc: 'Baked twice a day, with whipped ricotta and honey', tags: ['V'] },
    { name: 'Bruschetta', price: '11', desc: 'Tomato, basil, garlic and olive oil on grilled bread', tags: ['VG'] },
    { name: 'Arancini', price: '13', desc: 'Saffron rice, smoked provolone, tomato sauce', tags: ['V'] },
    { name: 'Polpette', price: '14', desc: 'Beef and pork meatballs in Sunday sauce, pecorino' },
    { name: 'Beef carpaccio', price: '17', desc: 'Nebraska tenderloin, arugula, capers, lemon', tags: ['GF'], raw: true },
    { name: 'Beet and orange salad', price: '12', desc: 'Roasted beets, fennel, pistachio, goat cheese', tags: ['V', 'GF', 'N'] },
  ] },
  { id: 'pasta', title: 'Pasta', note: 'Rolled every afternoon from semola and Nebraska red wheat.', photo: 'tagliatelle', dishes: [
    { name: 'Bucatini al pomodoro', price: '18', desc: 'Slow tomato sauce, cherry tomatoes, basil, parmesan', tags: ['V', 'GFA'] },
    { name: 'Tagliatelle al ragù', price: '23', desc: 'Beef and pork cooked for six hours, grated grana', tags: ['GFA'] },
    { name: 'Ravioli di ricotta', price: '22', desc: 'Ricotta and lemon filling, brown butter, herbs', tags: ['V'] },
    { name: 'Spaghetti alla carbonara', price: '21', desc: 'Guanciale, egg yolk, pecorino, black pepper', tags: ['GFA'], raw: true },
    { name: 'Spaghetti alle vongole', price: '26', desc: 'Clams, white wine, garlic, chile, tomato', tags: ['GFA'] },
    { name: 'Cavatelli with sweet corn', price: '21', desc: 'Corn, basil, smoked butter, toasted breadcrumbs', tags: ['V'] },
  ] },
  { id: 'pizza', title: 'Pizza', note: 'Twelve inches, two-day dough, very hot oven.', photo: 'margherita', dishes: [
    { name: 'Margherita', price: '16', desc: 'Tomato, fresh mozzarella, basil, olive oil', tags: ['V', 'GFA'] },
    { name: 'Marinara', price: '13', desc: 'Tomato, garlic, oregano, no cheese', tags: ['VG', 'GFA'] },
    { name: 'Salsiccia', price: '19', desc: 'House fennel sausage, roasted peppers, provolone', tags: ['GFA'] },
    { name: 'Funghi', price: '19', desc: 'Roasted mushrooms, fontina, thyme, garlic cream', tags: ['V', 'GFA'] },
    { name: 'Diavola', price: '19', desc: 'Spicy salami, chile oil, mozzarella, local honey', tags: ['GFA'] },
  ] },
  { id: 'secondi', title: 'Secondi', note: 'Larger plates, each with a side.', photo: 'steak', dishes: [
    { name: 'Bistecca', price: '39', desc: '14 oz Nebraska strip, rosemary salt, roasted potatoes', tags: ['GF'], raw: true },
    { name: 'Chicken Milanese', price: '26', desc: 'Crisp red wheat crumb, arugula, tomato, lemon' },
    { name: 'Eggplant parmigiana', price: '23', desc: 'Layered and baked with tomato, basil and mozzarella', tags: ['V'] },
    { name: 'Trout al cartoccio', price: '29', desc: 'Baked in paper with fennel, olives and white wine', tags: ['GF'] },
  ] },
  { id: 'dolci', title: 'Dolci', note: 'Made here. Save room.', photo: 'tiramisu', dishes: [
    { name: 'Tiramisu', price: '10', desc: 'Espresso, mascarpone, cocoa, a little marsala', tags: ['V'] },
    { name: 'Lemon ricotta kolache', price: '7', desc: 'A Czech-Nebraskan pastry with an Italian filling', tags: ['V'] },
    { name: 'Olive oil cake', price: '9', desc: 'Orange, almond, whipped cream', tags: ['V', 'N'] },
    { name: 'Gelato', price: '7', desc: 'Two scoops. Ask what was churned today', tags: ['V', 'GF'] },
  ] },
  { id: 'drinks', title: 'Drinks', note: 'Wine by the glass, cocktails, and things without alcohol.', photo: 'wine', dishes: [
    { name: 'House red or white', price: '9', drink: true, desc: 'Montepulciano or Trebbiano, from Abruzzo' },
    { name: 'Barbera d’Asti', price: '12', drink: true, desc: 'Bright, dark cherry, good with ragù' },
    { name: 'Franciacorta brut', price: '15', drink: true, desc: 'Dry sparkling wine from Lombardy' },
    { name: 'Negroni', price: '12', drink: true, desc: 'Gin, Campari, sweet vermouth, orange' },
    { name: 'Basil spritz', price: '11', drink: true, desc: 'Prosecco, basil, lemon, soda' },
    { name: 'Blood orange soda', price: '5', drink: true, desc: 'House syrup, sparkling water, rosemary', togo: true },
    { name: 'Espresso', price: '4', drink: true, desc: 'Or a macchiato, for the same price' },
  ] },
  { id: 'happy-hour', title: 'Happy hour', note: 'Tuesday to Friday, 4:30 to 6 pm, at the bar.', photo: 'spritz', dishes: [
    { name: 'Bruschetta', price: '7', desc: 'The full plate, for less', tags: ['VG'] },
    { name: 'Arancini', price: '8', desc: 'Saffron rice, smoked provolone, tomato sauce', tags: ['V'] },
    { name: 'Margherita', price: '11', desc: 'Our twelve-inch pizza', tags: ['V', 'GFA'] },
    { name: 'Polpette', price: '9', desc: 'Three meatballs in Sunday sauce' },
    { name: 'House red or white', price: '6', desc: 'Montepulciano or Trebbiano', drink: true },
    { name: 'Basil spritz or Negroni', price: '8', desc: 'Either one, made the usual way', drink: true },
  ] },
];

/** What can be ordered for pickup: all food, plus drinks marked `togo`. */
export const takeout = menu
  .filter((s) => s.id !== 'happy-hour')
  .map((s) => ({ ...s, dishes: s.dishes.filter((d) => !d.drink || d.togo) }));
