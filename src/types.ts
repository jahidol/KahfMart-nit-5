export interface Product {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  specs?: { label: string; value: string }[];
  price: number;
  category: string;
  image: string;
  rating: number;
  featured?: boolean;
}

export type Category = 'All' | 'Electronics' | 'Fashion' | 'Home' | 'Accessories';
