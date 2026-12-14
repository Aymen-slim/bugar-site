export interface MenuItem {
  id: string;
  code: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  calories: string;
  pattySpec: string;
  image: string;
  badge?: string;
  category: 'burger' | 'side' | 'combo';
  ingredients: string[];
}

export const LINEUP_BURGERS: MenuItem[] = [
  {
    id: 'free-throw-shot',
    code: '01 / CLASSIC',
    name: 'Free Throw Shot Burger',
    tagline: 'Clean, automatic, nothing but net.',
    description:
      'Single 3oz prime chuck smash patty with lacy seared edges, draped sharp American cheddar, house dill pickles, shaved sweet onion, and All-Star court sauce on butter-griddled sesame brioche.',
    price: 10.5,
    calories: '580 CAL',
    pattySpec: 'SINGLE SMASH · 3OZ',
    image: '/images/menu/free-throw-shot.webp',
    badge: 'FUNDAMENTAL',
    category: 'burger',
    ingredients: ['Sesame Brioche', '3oz Smash Patty', 'Aged Cheddar', 'House Pickles', 'All-Star Sauce'],
  },
  {
    id: 'layup-burger',
    code: '02 / SIGNATURE',
    name: 'Layup Burger',
    tagline: 'Smooth off the flat-top. Built for everyday dominance.',
    description:
      'Double 3oz smashed prime chuck patties layered with double melted aged cheddar, ice-cold shredded iceberg lettuce, vine-ripened tomato, griddled sweet onions, and tangy All-Star sauce.',
    price: 13.5,
    calories: '790 CAL',
    pattySpec: 'DOUBLE SMASH · 6OZ',
    image: '/images/menu/layup-burger.webp',
    badge: 'FAN FAVORITE',
    category: 'burger',
    ingredients: ['Toasted Brioche', 'Double Smash Patties', 'Double Cheddar', 'Shredded Lettuce', 'Vine Tomato'],
  },
  {
    id: 'hook-shot-burger',
    code: '03 / HEAVYWEIGHT',
    name: 'Hook Shot Burger',
    tagline: 'Unstoppable signature move with smoky crunch.',
    description:
      'Double 3oz smashed prime chuck patties stacked with thick-cut hickory smoked bacon, smoked sharp cheddar, crispy shoestring onions, pickled jalapeños, and charred smokehouse BBQ glaze.',
    price: 15.5,
    calories: '910 CAL',
    pattySpec: 'DOUBLE SMASH + BACON',
    image: '/images/menu/hook-shot-burger.webp',
    badge: 'ALL-STAR PICK',
    category: 'burger',
    ingredients: ['Sesame Brioche', 'Double Smash Patties', 'Hickory Bacon', 'Shoestring Onions', 'Smoked BBQ Glaze'],
  },
];

export const GAME_DAY_EXTRAS: MenuItem[] = [
  {
    id: 'game-day-combo',
    code: 'COMBO / 00',
    name: 'The Game Day Combo',
    tagline: 'The full court press.',
    description:
      'Our flagship Double All-Star Smash Burger paired with seasoned skin-on crinkle fries, signature dipping sauce cup, and a hand-spun classic milkshake.',
    price: 16.5,
    calories: '1,240 CAL',
    pattySpec: 'BURGER + FRIES + DIP + SHAKE',
    image: '/images/menu/layup-burger.webp',
    badge: 'BEST VALUE',
    category: 'combo',
    ingredients: ['Double All-Star Burger', 'Seasoned Fries', 'All-Star Dip Cup', 'Hand-Spun Milkshake'],
  },
  {
    id: 'courtside-fries',
    code: 'SIDE / 01',
    name: 'Seasoned Skin-On Fries',
    tagline: 'Twice-fried Idaho Russets dusted in varsity pepper salt.',
    description:
      'Crisp golden exterior with fluffy centers, served piping hot alongside a chilled ramekin of house All-Star dipping sauce.',
    price: 4.75,
    calories: '410 CAL',
    pattySpec: 'INCLUDES HOUSE DIP',
    image: '/images/menu/free-throw-shot.webp',
    category: 'side',
    ingredients: ['Idaho Russets', 'Varsity Salt', 'All-Star Dip'],
  },
  {
    id: 'hand-spun-shake',
    code: 'SHAKE / 02',
    name: 'Hand-Spun Classic Shake',
    tagline: 'Madagascar vanilla bean, Dutch cocoa, or crushed strawberry.',
    description:
      'Spun thick to order with sweet cream custard and topped with whipped cream. Built to balance a 450°F flat-top sear.',
    price: 6.25,
    calories: '540 CAL',
    pattySpec: '16OZ · SPUN TO ORDER',
    image: '/images/menu/hook-shot-burger.webp',
    category: 'side',
    ingredients: ['Sweet Cream Custard', 'Whole Milk', 'Whipped Cream'],
  },
];
