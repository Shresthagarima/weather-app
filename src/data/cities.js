export const cities = [
  {
    name: "Kathmandu",
    country: "Nepal",
    latitude: 27.7172,
    longitude: 85.3240
  },
  {
    name: "London",
    country: "UK",
    latitude: 51.5072,
    longitude: -0.1276
  },
  {
    name: "Tokyo",
    country: "Japan",
    latitude: 35.6762,
    longitude: 139.6503
  },
  {
    name: "New York",
    country: "USA",
    latitude: 40.7128,
    longitude: -74.0060
  },
  {
    name: "Sydney",
    country: "Australia",
    latitude: -33.8688,
    longitude: 151.2093
  },
  {
    name: "Dubai",
    country: "UAE",
    latitude: 25.2048,
    longitude: 55.2708
  }
];

export function describeWeatherCode(code) {
  if (code === 0) return "Clear Sky";
  if ([1, 2].includes(code)) return "Partly Cloudy";
  if (code === 3) return "Overcast";
  if ([45, 48].includes(code)) return "Fog";
  if ([51, 53, 55, 56, 57].includes(code))
    return "Drizzle";
  if ([61, 63, 65, 80, 81, 82].includes(code))
    return "Rain";
  if ([71, 73, 75, 77, 85, 86].includes(code))
    return "Snow";
  if ([95, 96, 99].includes(code))
    return "Thunderstorm";

  return "Unknown";
}