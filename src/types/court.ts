type Court = {
  id: number;
  name: string;
  image: string;
  sport: number;
  location: string;
  distanceKm: string;
  rating: number;
  reviewCount: number;
  pricePerHour: number;
  currency: string;
  slot: Slot[];
};

type Slot = {
  label: string;
  available: boolean;
};
