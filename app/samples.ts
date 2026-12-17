import { DEMO_PRODUCTS } from '../lib/demo.js';
import type { DiscoveryFeed, DiscoveryLead } from '../lib/discovery.js';

// A separate catalog lets visitors save a new listing to an already populated board.
const listings = [
  [
    'Pocket lint roller',
    'Moss & Paw',
    14.99,
    4.8,
    1346,
    'demo-pet',
    [26800, 27012, 27183, 27594, 27821, 27983, 28568],
  ],
  [
    'Travel cable pouch',
    'Orbit Goods',
    18.5,
    4.6,
    924,
    'demo-travel',
    [17840, 18031, 18223, 18251, 18309, 18415, 18502],
  ],
  [
    'Aluminum laptop riser',
    'Orbit Goods',
    42,
    4.9,
    636,
    'demo-desk',
    [12713, 12783, 12806, 12942, 13036, 13192, 13259],
  ],
  [
    'Twist cap water bottle',
    'Daypath',
    27.99,
    4.4,
    708,
    'demo-bottle',
    [11450, 11551, 11555, 11586, 11610, 11610, 11617],
  ],
  [
    'Velvet curling set',
    'Petal Works',
    12,
    4.2,
    322,
    'demo-beauty',
    [9588, 9597, 9669, 9891, 9959, 10118, 10319],
  ],
  [
    'Clip-on book light',
    'Small Hours',
    22,
    4.7,
    259,
    'demo-light',
    [5712, 5871, 5993, 6100, 6360, 6688, 7193],
  ],
  [
    'Drawer organizer set',
    'Small Hours',
    36.95,
    4.5,
    187,
    'demo-kitchen',
    [4528, 4528, 4536, 4559, 4682, 4735, 4773],
  ],
  [
    'Travel resistance bands',
    'Daypath',
    31.5,
    4.3,
    84,
    'demo-fitness',
    [2732, 2766, 2810, 2902, 2938, 3082, 3203],
  ],
] as const;

const today = Date.now();
const history: NonNullable<DiscoveryFeed['history']> = {};
const leads = listings.map(
  (
    [name, sellerName, listingPrice, rating, reviewCount, , sold],
    index,
  ): DiscoveryLead => {
    const productId = String(90001 + index);
    const id = 'tiktok-' + productId;
    history[id] = sold.map((lifetimeSold, day) => ({
      observedAt: new Date(
        today - (sold.length - 1 - day) * 86400000,
      ).toISOString(),
      lifetimeSold,
      listingPrice,
      acquisition: 'demo',
    }));
    return {
      id,
      productId,
      name,
      productUrl: '',
      imageUrl: '',
      sellerName,
      sellerUrl: '',
      listingPrice,
      currency: 'USD',
      lifetimeSold: sold[sold.length - 1],
      rating,
      reviewCount,
      rank: index + 1,
      observedAt: new Date(today).toISOString(),
      market: 'US',
      acquisition: 'demo',
    };
  },
);
export const sampleFeed: DiscoveryFeed = {
  leads,
  history,
  updatedAt: new Date(today).toISOString(),
};

export function illustrationName(name: string) {
  const artworkId = listings.find((item) => item[0] === name)?.[5];
  return (
    DEMO_PRODUCTS.find((product) => product.id === artworkId)?.name ?? name
  );
}
