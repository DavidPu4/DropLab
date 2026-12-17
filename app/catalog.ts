import type { Scenario } from '../lib/simulation.js';

export interface Listing {
  id: string;
  brand: string;
  model: string;
  category: string;
  source?: string;
  basis?: string;
  tile?: number;
  base: Scenario;
}

// Only the reference price comes from the manufacturer. All other inputs
// are editable assumptions for a hypothetical one-item-per-order campaign.
export function campaign(
  price: number,
  cost: number,
  shipping: number,
  ads: number,
  orders: number,
): Scenario {
  return {
    price,
    cost,
    shipping,
    ads,
    orders,
    feePercent: 2.9,
    feeFixed: 0.3,
    refundRate: 4,
  };
}
export const catalog: Listing[] = [
  {
    id: 'sony',
    brand: 'Sony',
    model: 'WH-CH520',
    category: 'Headphones',
    tile: 0,
    source:
      'https://electronics.sony.com/audio/headphones/headband/p/whch520-l',
    basis: 'US list price',
    base: campaign(69.99, 34, 5, 350, 24),
  },
  {
    id: 'instax',
    brand: 'Fujifilm',
    model: 'Instax Mini 12',
    category: 'Cameras',
    tile: 1,
    source: 'https://www.instaxus.com/cameras/instax-mini-12/',
    basis: 'US MSRP',
    base: campaign(93.95, 61, 6, 420, 14),
  },
  {
    id: 'keys',
    brand: 'Logitech',
    model: 'Pebble Keys 2',
    category: 'Keyboards',
    tile: 2,
    source: 'https://www.logitech.com/en-us/shop/p/pebble-keys-2',
    basis: 'US reference price',
    base: campaign(39.99, 21, 4.5, 245, 29),
  },
  {
    id: 'go',
    brand: 'JBL',
    model: 'Go 4',
    category: 'Speakers',
    tile: 3,
    source: 'https://www.jbl.com/JBLGO4BLUAM.html',
    basis: 'US list price',
    base: campaign(49.95, 27, 4, 300, 33),
  },
  {
    id: 'ps5',
    brand: 'PlayStation',
    model: 'DualSense',
    category: 'Gaming',
    tile: 4,
    source:
      'https://blog.playstation.com/2020/09/16/playstation-5-launches-in-november-starting-at-399-for-ps5-digital-edition-and-499-for-ps5-with-ultra-hd-blu-ray-disc-drive/',
    basis: '2020 US launch price',
    base: campaign(69.99, 46, 6.5, 390, 27),
  },
  {
    id: 'flask',
    brand: 'Hydro Flask',
    model: '32 oz Wide Mouth',
    category: 'Drinkware',
    tile: 5,
    source: 'https://www.hydroflask.com/32-oz-wide-mouth-with-flex-straw-cap',
    basis: 'US starting price',
    base: campaign(49.95, 23, 7, 360, 21),
  },
];

export function photoPosition(tile: number) {
  return {
    backgroundPosition:
      String((tile % 3) * 50) + '% ' + String(Math.floor(tile / 3) * 100) + '%',
  };
}
