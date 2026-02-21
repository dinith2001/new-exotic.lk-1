export interface Listing {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  image: string;
  healthScore: number;
  predictedDaysToSell: number;
  marketPriceVariance: number;
  views: number;
  favorites: number;
  leads: number;
  status: 'available' | 'sold' | 'pending';
}

export const MOCK_LISTINGS: Listing[] = [
  {
    id: '1',
    make: 'Lamborghini',
    model: 'Huracán EVO',
    year: 2022,
    price: 125000000,
    image: 'https://picsum.photos/seed/lambo/800/600',
    healthScore: 92,
    predictedDaysToSell: 12,
    marketPriceVariance: -2,
    views: 2450,
    favorites: 180,
    leads: 15,
    status: 'available'
  },
  {
    id: '2',
    make: 'Rolls-Royce',
    model: 'Ghost',
    year: 2021,
    price: 185000000,
    image: 'https://picsum.photos/seed/rr/800/600',
    healthScore: 85,
    predictedDaysToSell: 25,
    marketPriceVariance: 5,
    views: 1200,
    favorites: 45,
    leads: 4,
    status: 'available'
  },
  {
    id: '3',
    make: 'Porsche',
    model: '911 GT3',
    year: 2023,
    price: 95000000,
    image: 'https://picsum.photos/seed/porsche/800/600',
    healthScore: 98,
    predictedDaysToSell: 7,
    marketPriceVariance: -5,
    views: 3800,
    favorites: 320,
    leads: 28,
    status: 'available'
  },
  {
    id: '4',
    make: 'Land Rover',
    model: 'Defender P400',
    year: 2022,
    price: 65000000,
    image: 'https://picsum.photos/seed/defender/800/600',
    healthScore: 78,
    predictedDaysToSell: 18,
    marketPriceVariance: 12,
    views: 1500,
    favorites: 62,
    leads: 8,
    status: 'available'
  },
  {
    id: '5',
    make: 'Mercedes-Benz',
    model: 'G63 AMG',
    year: 2021,
    price: 88000000,
    image: 'https://picsum.photos/seed/g63/800/600',
    healthScore: 65,
    predictedDaysToSell: 35,
    marketPriceVariance: 15,
    views: 900,
    favorites: 30,
    leads: 2,
    status: 'available'
  }
];

export const MARKET_TRENDS = [
  { model: 'Civic Turbo', growth: 18, searches: 4500 },
  { model: 'Land Cruiser Sahara', growth: 12, searches: 3200 },
  { model: 'Defender P400', growth: 25, searches: 5100 },
  { model: 'Vitz Safety', growth: -5, searches: 1200 },
  { model: 'Allion 260', growth: 8, searches: 2100 }
];

export const HEATMAP_DATA = [
  { location: 'Colombo', percentage: 45 },
  { location: 'Kandy', percentage: 20 },
  { location: 'Galle', percentage: 15 },
  { location: 'Negombo', percentage: 12 },
  { location: 'Kurunegala', percentage: 8 }
];

export const FUNNEL_DATA = [
  { name: 'Views', value: 1200, fill: '#3b82f6' },
  { name: 'Clicks', value: 450, fill: '#6366f1' },
  { name: 'Favorites', value: 80, fill: '#8b5cf6' },
  { name: 'Leads', value: 12, fill: '#ec4899' },
  { name: 'Sales', value: 1, fill: '#f43f5e' }
];

export const DEPRECIATION_DATA = [
  { day: 'Day 1', value: 450000000 },
  { day: 'Day 30', value: 442000000 },
  { day: 'Day 60', value: 435000000 },
  { day: 'Day 90', value: 428000000 }
];

export const SENTIMENT_DATA = [
  { name: 'Positive', value: 65, fill: '#10b981' },
  { name: 'Neutral', value: 25, fill: '#f59e0b' },
  { name: 'Negative', value: 10, fill: '#ef4444' }
];
