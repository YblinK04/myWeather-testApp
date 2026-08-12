
import { AppLocation } from '../schemas/geocode.schema';
import { AppWeather } from '../schemas/weather.schema';

export async function searchLocations(
  query: string,
  signal?: AbortSignal
): Promise<AppLocation[]> {
  const res = await fetch(
    `/api/geocode?query=${encodeURIComponent(query)}`,
    { signal }
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));

    throw new Error(
      errorData.message || 'Ошибка при поиске города'
    );
  }

  return res.json();
}

export async function getCityByCoords(
  lat: number,
  lon: number,
  signal?: AbortSignal
): Promise<AppLocation[]> {
  const res = await fetch(
    `/api/geocode?lat=${lat}&lon=${lon}`,
    { signal }
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));

    throw new Error(
      errorData.message || 'Ошибка определения города'
    );
  }

  return res.json();
}

export async function getWeather(
  lat: number,
  lon: number,
  signal?: AbortSignal
): Promise<AppWeather> {
  const res = await fetch(
    `/api/weather?lat=${lat}&lon=${lon}`,
    { signal }
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));

    throw new Error(
      errorData.message || 'Не удалось загрузить погоду'
    );
  }

  return res.json();
}

