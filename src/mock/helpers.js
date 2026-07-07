/**
 * Shared helpers for generating consistent mock data.
 */

/** Unsplash image URL builder */
export const unsplash = (photoId, width = 800) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&q=80`;

/** Generate sample reviews for a destination */
export const makeReviews = (destinationName, count = 4, baseRating = 4.5) => {
  const authors = [
    'Sarah Mitchell', 'James Chen', 'Emma Wilson', 'Michael Torres',
    'Priya Sharma', 'David Kim', 'Lisa Anderson', 'Robert Brown',
  ];
  const comments = [
    `Absolutely stunning! ${destinationName} exceeded all our expectations.`,
    `Great experience overall. Would definitely recommend visiting ${destinationName}.`,
    `Beautiful scenery and friendly locals. A must-visit destination.`,
    `Perfect for both adventure seekers and relaxation lovers.`,
    `The food, culture, and views were incredible. Planning to return!`,
    `Well worth the trip. Book accommodations early during peak season.`,
  ];

  return Array.from({ length: count }, (_, i) => ({
    id: `review_${destinationName.replace(/\s/g, '_').toLowerCase()}_${i}`,
    author: authors[i % authors.length],
    avatar: unsplash('1535713875002-d1d0cf377fde', 100),
    rating: Number(Math.min(5, Math.max(3.5, baseRating + (Math.random() * 0.6 - 0.3))).toFixed(1)),
    comment: comments[i % comments.length],
    date: new Date(2025, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
  }));
};

/** Standard activity templates */
export const activityTemplates = {
  cultural: ['Museum Tour', 'Historic Walking Tour', 'Local Market Visit', 'Temple Visit'],
  adventure: ['Hiking Expedition', 'Scuba Diving', 'Paragliding', 'Safari Tour'],
  leisure: ['Beach Day', 'Spa Retreat', 'Sunset Cruise', 'Wine Tasting'],
  food: ['Street Food Tour', 'Cooking Class', 'Fine Dining Experience', 'Food Market Tour'],
};
