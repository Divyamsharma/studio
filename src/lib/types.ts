export type Shoe = {
  id: string;
  name: string;
  brand: string;
  price: number;
  description: string;
  category: 'Running' | 'Lifestyle' | 'Basketball' | 'Formal';
  images: { id: string; hint: string; description: string }[];
  rating: number;
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: { id: string; hint: string; description: string };
  quantity: number;
  size: number;
};

export type Store = {
  id: string;
  name: string;
  address: string;
  city: string;
  hours: string;
  position: {
    lat: number;
    lng: number;
  };
};
