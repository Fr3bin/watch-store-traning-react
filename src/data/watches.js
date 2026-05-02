/**
 * Sample catalog — classic and sport brands (no Apple products).
 * Each imageUrl is chosen to match the product style (diver, dress, digital, field, GPS, etc.).
 * Query string asks Unsplash for a consistent crop/size (needs network in the app).
 */

const q = '?auto=format&fit=crop&w=800&q=80';

export const WATCHES = [
  {
    id: 'seiko-5-sports',
    brand: 'Seiko',
    name: '5 Sports Automatic',
    price: 275,
    description:
      'Automatic movement, day/date display, and 100m water resistance. A dependable daily wearer inspired by vintage dive designs.',
    // Diver-style watch on the wrist (underwater / tool-watch mood).
    imageUrl: `https://images.unsplash.com/photo-1524592094714-0f0654e20314${q}`,
  },
  {
    id: 'citizen-eco-chandler',
    brand: 'Citizen',
    name: 'Eco-Drive Chandler',
    price: 165,
    description:
      'Solar-powered Eco-Drive means no battery changes. Clean dial, leather strap, and light-powered convenience.',
    // Everyday dress watch on the wrist with a shirt — solar / office-friendly look.
    imageUrl: `https://images.unsplash.com/photo-1769240141559-ac3d6fa87ae8${q}`,
  },
  {
    id: 'casio-gshock-dw',
    brand: 'Casio',
    name: 'G-Shock DW-5600',
    price: 99,
    description:
      'The square digital icon: shock resistance, 200m water resistance, backlight, and stopwatch. Built for rough use.',
    // Actual G-Shock-style digital square in hand (matches product category).
    imageUrl: `https://images.unsplash.com/photo-1771646752362-adbae785e731${q}`,
  },
  {
    id: 'orient-bambino',
    brand: 'Orient',
    name: 'Bambino Automatic',
    price: 195,
    description:
      'Domed crystal, slim case, and a quiet automatic movement. A popular dress watch for work and evenings out.',
    // Classic leather dress watch at a table.
    imageUrl: `https://images.unsplash.com/photo-1765446904966-19047633ced7${q}`,
  },
  {
    id: 'tissot-prx',
    brand: 'Tissot',
    name: 'PRX Powermatic 80',
    price: 695,
    description:
      'Integrated bracelet look with an 80-hour power reserve. Swiss-made automatic in a compact, sporty case.',
    // Round Swiss automatic close-up (similar sporty-luxe dial energy to a PRX).
    imageUrl: `https://images.unsplash.com/photo-1768062251819-651433f1108b${q}`,
  },
  {
    id: 'hamilton-khaki-field',
    brand: 'Hamilton',
    name: 'Khaki Field Mechanical',
    price: 525,
    description:
      'Hand-wound mechanical movement and a clear, military-style dial. Lightweight on the wrist and easy to read.',
    // Field / tool-watch vibe with a green strap on a dark surface.
    imageUrl: `https://images.unsplash.com/photo-1712760394014-55dc664c5d3a${q}`,
  },
  {
    id: 'timex-weekender',
    brand: 'Timex',
    name: 'Weekender Chronograph',
    price: 75,
    description:
      'Indiglo night light, chronograph subdials, and interchangeable slip-through straps. Simple and affordable.',
    // Casual watch on the wrist — simple, everyday Timex-type energy.
    imageUrl: `https://images.unsplash.com/photo-1667483629944-6414ad0648c5${q}`,
  },
  {
    id: 'bulova-lunar-pilot',
    brand: 'Bulova',
    name: 'Lunar Pilot Chronograph',
    price: 450,
    description:
      'High-frequency quartz chronograph with a story tied to space history. Bold case and precise timing.',
    // Chronograph on the wrist — busy dial / timing focus.
    imageUrl: `https://images.unsplash.com/photo-1769240152912-24c1f7d26cee${q}`,
  },
  {
    id: 'garmin-forerunner',
    brand: 'Garmin',
    name: 'Forerunner 55',
    price: 199,
    description:
      'GPS running watch with daily suggested workouts, pace guidance, and battery life measured in days — focused on training, not a phone on your wrist.',
    // Fitness tracker / workout check (training watch context, not a lifestyle smartwatch grid).
    imageUrl: `https://images.unsplash.com/photo-1773399452188-a42e29543bf2${q}`,
  },
  {
    id: 'frederique-slimline',
    brand: 'Frederique Constant',
    name: 'Slimline Moonphase',
    price: 1895,
    description:
      'Dress watch with moonphase complication and a thin profile. For when you want something refined on a leather strap.',
    // Gold dress watch on leather, display-style — luxury dress mood.
    imageUrl: `https://images.unsplash.com/photo-1763923025466-fa424ebe01b1${q}`,
  },
];

export function getWatchById(id) {
  return WATCHES.find((w) => w.id === id) ?? null;
}
