// services/weatherApi.ts
export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  windspeed: number;
  weathercode: number;
}

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

export const fetchWeatherByCity = async (cityName: string): Promise<WeatherData> => {
  // 1. Cari koordinat kota
  const geoRes = await fetch(
    `${GEO_URL}?name=${encodeURIComponent(cityName.trim())}&count=1&language=id&format=json`
  );
  if (!geoRes.ok) throw new Error('Gagal mencari kota. Coba lagi.');

  const geoData = await geoRes.json();
  if (!geoData.results?.length) throw new Error('Kota tidak ditemukan.');

  const location = geoData.results[0];

  // 2. Ambil cuaca berdasarkan koordinat
  const weatherRes = await fetch(
    `${WEATHER_URL}?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true`
  );
  if (!weatherRes.ok) throw new Error('Gagal memuat data cuaca.');

  const { current_weather } = await weatherRes.json();

  return {
    city: location.name,
    country: location.country ?? '',
    temperature: current_weather.temperature,
    windspeed: current_weather.windspeed,
    weathercode: current_weather.weathercode,
  };
};
