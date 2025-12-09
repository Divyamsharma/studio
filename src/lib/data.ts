import type { Shoe, Store } from './types';

export const shoes: Shoe[] = [
  {
    id: '1',
    name: 'Nebula Racer',
    brand: 'Orion Kicks',
    price: 180,
    description:
      'Engineered for the cosmos, the Nebula Racer features a zero-gravity sole and breathable mesh upper. Perfect for runners who want to feel weightless.',
    category: 'Running',
    rating: 4.8,
    images: [
      { id: 'shoe1_1', description: 'Side view of the Nebula Racer', hint: 'running shoe' },
      { id: 'shoe1_2', description: 'Top view of the Nebula Racer', hint: 'running shoe top' },
      { id: 'shoe1_3', description: 'Back view of the Nebula Racer', hint: 'shoe back' },
    ],
  },
  {
    id: '2',
    name: 'Astro Glide',
    brand: 'Galaxy Gear',
    price: 145,
    description:
      'The Astro Glide combines retro-futuristic style with modern comfort. Its cushioned footbed and sleek silhouette make it a versatile choice for daily wear.',
    category: 'Lifestyle',
    rating: 4.6,
    images: [
      { id: 'shoe2_1', description: 'Side view of the Astro Glide', hint: 'lifestyle sneaker' },
      { id: 'shoe2_2', description: 'Angled view of the Astro Glide', hint: 'sneaker angle' },
      { id: 'shoe2_3', description: 'Detail of the Astro Glide sole', hint: 'shoe sole' },
    ],
  },
  {
    id: '3',
    name: 'Orbit Dunk',
    brand: 'Cosmic Courts',
    price: 220,
    description:
      'Dominate the court with the Orbit Dunk. Featuring high-traction outsoles and ankle support, these shoes are built for explosive performance.',
    category: 'Basketball',
    rating: 4.9,
    images: [
      { id: 'shoe3_1', description: 'Side view of the Orbit Dunk', hint: 'basketball shoe' },
      { id: 'shoe3_2', description: 'Action shot of the Orbit Dunk', hint: 'basketball action' },
      { id: 'shoe3_3', description: 'Close up of the Orbit Dunk material', hint: 'shoe texture' },
    ],
  },
  {
    id: '4',
    name: 'Galaxy Walker',
    brand: 'Orion Kicks',
    price: 130,
    description:
      'A minimalist sneaker for the modern explorer. The Galaxy Walker is crafted from sustainable materials and designed for all-day comfort and style.',
    category: 'Lifestyle',
    rating: 4.7,
    images: [
      { id: 'shoe4_1', description: 'Side view of the Galaxy Walker', hint: 'lifestyle shoe' },
      { id: 'shoe4_2', description: 'Pair of Galaxy Walkers', hint: 'pair shoes' },
      { id: 'shoe4_3', description: 'Heel detail of the Galaxy Walker', hint: 'shoe heel' },
    ],
  },
  {
    id: '5',
    name: 'Comet Dash',
    brand: 'Galaxy Gear',
    price: 165,
    description:
      'Feel the speed of a comet. The Comet Dash is a lightweight running shoe with a responsive foam midsole that propels you forward with every step.',
    category: 'Running',
    rating: 4.5,
    images: [
      { id: 'shoe5_1', description: 'Side view of the Comet Dash', hint: 'running sneaker' },
      { id: 'shoe5_2', description: 'Top down view of the Comet Dash', hint: 'sneaker top' },
      { id: 'shoe5_3', description: 'Sole of the Comet Dash', hint: 'sneaker sole' },
    ],
  },
  {
    id: '6',
    name: 'Midnight Loafer',
    brand: 'Cosmic Courts',
    price: 250,
    description:
      'Sophistication meets comfort in the Midnight Loafer. Made from premium full-grain leather with a memory foam insole, it’s perfect for any formal occasion.',
    category: 'Formal',
    rating: 4.8,
    images: [
      { id: 'shoe6_1', description: 'Side view of the Midnight Loafer', hint: 'black loafer' },
      { id: 'shoe6_2', description: 'Angled front view of the Midnight Loafer', hint: 'dress shoe' },
      { id: 'shoe6_3', description: 'Leather detail of the Midnight Loafer', hint: 'leather texture' },
    ],
  },
  {
    id: '7',
    name: 'Eclipse High-Top',
    brand: 'Orion Kicks',
    price: 195,
    description:
      'A street-style icon, the Eclipse High-Top features a bold design with premium materials. Its durable construction is ready for the urban jungle.',
    category: 'Lifestyle',
    rating: 4.7,
    images: [
      { id: 'shoe7_1', description: 'Side view of the Eclipse High-Top', hint: 'high-top sneaker' },
      { id: 'shoe7_2', description: 'Back of the Eclipse High-Top', hint: 'sneaker back' },
      { id: 'shoe7_3', description: 'Laces of the Eclipse High-Top', hint: 'shoe laces' },
    ],
  },
  {
    id: '8',
    name: 'Stardust Runner',
    brand: 'Galaxy Gear',
    price: 175,
    description:
      'Light up your run with the Stardust Runner. The iridescent upper and energy-return cushioning make this shoe both a style statement and a performance powerhouse.',
    category: 'Running',
    rating: 4.9,
    images: [
      { id: 'shoe8_1', description: 'Side view of the Stardust Runner', hint: 'womens running' },
      { id: 'shoe8_2', description: 'Pair of Stardust Runners', hint: 'pair sneakers' },
      { id: 'shoe8_3', description: 'Detail of Stardust Runner fabric', hint: 'fabric texture' },
    ],
  },
];

export const featuredShoes = shoes.slice(0, 4);

export const stores: Store[] = [
  {
    id: '1',
    name: 'Midnight Strides - Downtown',
    address: '123 Cosmos Ave',
    city: 'New York, NY',
    hours: '10 AM - 9 PM',
    position: { lat: 40.7128, lng: -74.006 },
  },
  {
    id: '2',
    name: 'Midnight Strides - West Coast',
    address: '456 Galaxy Blvd',
    city: 'Los Angeles, CA',
    hours: '10 AM - 9 PM',
    position: { lat: 34.0522, lng: -118.2437 },
  },
  {
    id: '3',
    name: 'Midnight Strides - The Loop',
    address: '789 Orbit St',
    city: 'Chicago, IL',
    hours: '10 AM - 8 PM',
    position: { lat: 41.8781, lng: -87.6298 },
  },
  {
    id: '4',
    name: 'Midnight Strides - South',
    address: '101 Meteor Ln',
    city: 'Houston, TX',
    hours: '11 AM - 9 PM',
    position: { lat: 29.7604, lng: -95.3698 },
  },
];
