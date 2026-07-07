import { mockDestinations } from './destinations';

const conditions = ['sunny', 'partly_cloudy', 'cloudy', 'rainy', 'stormy'];
const descriptions = {
  sunny: 'Clear skies with abundant sunshine',
  partly_cloudy: 'Partly cloudy with pleasant temperatures',
  cloudy: 'Overcast skies throughout the day',
  rainy: 'Light to moderate rainfall expected',
  stormy: 'Thunderstorms possible in the afternoon',
};

const generateForecast = (baseTemp, condition) =>
  Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    const tempVariation = Math.floor(Math.random() * 6) - 3;
    return {
      date: date.toISOString().split('T')[0],
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      high: baseTemp + tempVariation + 3,
      low: baseTemp + tempVariation - 4,
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      humidity: Math.floor(Math.random() * 30) + 40,
      wind: Math.floor(Math.random() * 20) + 5,
      rain: Math.floor(Math.random() * 80),
    };
  });

/**
 * 10 weather objects for major destinations.
 */
export const mockWeather = mockDestinations.slice(0, 10).map((dest) => {
  const condition = conditions[Math.floor(Math.random() * 3)];
  return {
    id: `weather_${dest.id}`,
    city: dest.city,
    country: dest.country,
    destinationId: dest.id,
    temperature: dest.temperature,
    feelsLike: dest.temperature + Math.floor(Math.random() * 4) - 2,
    condition,
    description: descriptions[condition],
    humidity: Math.floor(Math.random() * 35) + 45,
    wind: Math.floor(Math.random() * 25) + 8,
    windDirection: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.floor(Math.random() * 8)],
    rain: condition === 'rainy' ? Math.floor(Math.random() * 60) + 40 : Math.floor(Math.random() * 20),
    pressure: Math.floor(Math.random() * 30) + 1000,
    uvIndex: Math.floor(Math.random() * 8) + 2,
    visibility: Math.floor(Math.random() * 5) + 8,
    icon: condition,
    forecast: generateForecast(dest.temperature, condition),
    lastUpdated: new Date().toISOString(),
  };
});

export const getWeatherByCity = (city) =>
  mockWeather.find((w) => w.city.toLowerCase() === city.toLowerCase()) ?? null;

export const getWeatherByDestination = (destinationId) =>
  mockWeather.find((w) => w.destinationId === destinationId) ?? null;
