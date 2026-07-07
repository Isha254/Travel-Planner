/**
 * Weather display formatters.
 */
export const formatTemperature = (temp, unit = 'C') => `${Math.round(temp)}°${unit}`;

export const formatHumidity = (humidity) => `${humidity}%`;

export const formatWind = (speed, unit = 'km/h') => `${speed} ${unit}`;

export const getWeatherIcon = (condition) => {
  const map = {
    sunny: '☀️',
    cloudy: '☁️',
    rainy: '🌧️',
    snowy: '❄️',
    stormy: '⛈️',
    partly_cloudy: '⛅',
  };
  return map[condition?.toLowerCase()] ?? '🌤️';
};

export const getUvLabel = (uvIndex) => {
  if (uvIndex <= 2) return 'Low';
  if (uvIndex <= 5) return 'Moderate';
  if (uvIndex <= 7) return 'High';
  if (uvIndex <= 10) return 'Very High';
  return 'Extreme';
};

export const getConditionLabel = (condition) =>
  condition?.replace(/_/g, ' ') ?? 'Unknown';
