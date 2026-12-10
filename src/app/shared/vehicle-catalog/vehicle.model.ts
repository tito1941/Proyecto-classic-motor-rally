export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number | null;
  category: string;
  power: string | null;
  image: string;
  imageAlt: string;
  description: string;
  history: string;
  illustration?: 'roadster' | 'saloon' | 'touring';
}
