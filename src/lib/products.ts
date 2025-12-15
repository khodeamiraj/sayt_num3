import type { Product } from './types';

export const products: Product[] = [
  {
    id: 'brake-pads-1',
    name: 'Ceramic Brake Pads',
    specifications: 'Fits most sedans. Low dust, quiet operation. Includes hardware.',
    price: 59.99,
    image: {
      src: 'https://picsum.photos/seed/101/600/400',
      alt: 'A set of high-performance ceramic brake pads.',
      hint: 'brake pads',
    },
  },
  {
    id: 'oil-filter-1',
    name: 'Premium Oil Filter',
    specifications: 'Up to 10,000 miles of engine protection. 99% filtration efficiency.',
    price: 12.49,
    image: {
      src: 'https://picsum.photos/seed/102/600/400',
      alt: 'A premium oil filter for synthetic oil.',
      hint: 'oil filter',
    },
  },
  {
    id: 'spark-plugs-1',
    name: 'Iridium Spark Plugs',
    specifications: 'Set of 4. Fine-wire iridium tip for better ignitability and longer life.',
    price: 35.00,
    image: {
      src: 'https://picsum.photos/seed/103/600/400',
      alt: 'A set of 4 iridium spark plugs.',
      hint: 'spark plugs',
    },
  },
  {
    id: 'air-filter-1',
    name: 'Engine Air Filter',
    specifications: 'Increases horsepower and acceleration. Washable and reusable.',
    price: 28.95,
    image: {
      src: 'https://picsum.photos/seed/104/600/400',
      alt: 'High-flow engine air filter.',
      hint: 'air filter',
    },
  },
  {
    id: 'headlight-bulb-1',
    name: 'Halogen Headlight Bulbs',
    specifications: 'H11, 2-pack. Brighter downroad with no added glare.',
    price: 22.89,
    image: {
      src: 'https://picsum.photos/seed/105/600/400',
      alt: 'A pair of H11 halogen headlight bulbs.',
      hint: 'headlight car',
    },
  },
  {
    id: 'windshield-wipers-1',
    name: 'All-Weather Wipers',
    specifications: '26-inch and 18-inch blades. Streak-free wipe in all weather conditions.',
    price: 25.50,
    image: {
      src: 'https://picsum.photos/seed/106/600/400',
      alt: 'Set of all-weather windshield wiper blades.',
      hint: 'wiper blades',
    },
  },
];
