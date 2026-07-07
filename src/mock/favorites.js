import { mockDestinations } from './destinations';

/**
 * 20 favorite places — references to saved destinations.
 */
export const mockFavorites = mockDestinations.slice(0, 20).map((dest, index) => ({
  id: dest.id,
  name: dest.name,
  country: dest.country,
  city: dest.city,
  image: dest.images[0],
  rating: dest.rating,
  price: dest.price,
  temperature: dest.temperature,
  bestSeason: dest.bestSeason,
  savedAt: new Date(2025, index % 12, (index % 28) + 1).toISOString(),
}));

export const isFavoriteDestination = (id) =>
  mockFavorites.some((f) => f.id === id);
