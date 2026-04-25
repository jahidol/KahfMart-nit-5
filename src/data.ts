import { Product } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'N607 High-Speed Turbocharged Handheld Fan',
    description: 'Digital Display Mini Hanging Neck USB Charging Easy to Carry Foldable Fan',
    longDescription: 'Stay cool wherever you go with the N607 High-Speed Turbocharged Handheld Fan. This mini foldable fan features a digital display to show battery levels, a turbocharged high-speed motor for strong wind, and a convenient hanging neck strap so you can go hands-free. Easily rechargeable via USB, it’s the perfect compact cooling solution for travel, outdoor activities, or daily commutes.',
    specs: [
      { label: 'Model', value: 'N607' },
      { label: 'Type', value: 'Handheld / Hanging Neck' },
      { label: 'Display', value: 'Digital LED Battery Display' },
      { label: 'Charging', value: 'USB Charging' },
      { label: 'Feature', value: 'Foldable, Turbocharged High-Speed' }
    ],
    price: 1250,
    category: 'Electronics',
    image: '/fan.jpg',
    rating: 4.8,
    featured: true
  }
];
