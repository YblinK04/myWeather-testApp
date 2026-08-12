import { OWMGeocodeResponseSchema, OWMGeocodeRawList } from '../schemas/geocode.schema';

const BASE_URL = 'https://api.openweathermap.org/geo/1.0';

function getApiKey(): string {
  const key = process.env.OWM_API_KEY;
  if (!key) {
    throw new Error('[GeocodeService] Missing OpenWeather API key in environment variables');
  }
  return key;
}


export async function fetchCoordinatesByQuery(query: string, signal?: AbortSignal): Promise<OWMGeocodeRawList> {
  const apiKey = getApiKey();
  const url = `${BASE_URL}/direct?q=${encodeURIComponent(query)}&limit=5&appid=${apiKey}`;
  
  const response = await fetch(url, {
    signal,
    next: { revalidate: 3600 } 
  });

  if (!response.ok) {
    throw new Error(`Geocoding API responded with status ${response.status}`);
  }

  const rawData = await response.json();
  const parsed = OWMGeocodeResponseSchema.safeParse(rawData);
  
  if (!parsed.success) {
    console.error('[GeocodeService] Schema validation failed:', parsed.error);
    throw new Error('Invalid data format received from Geocoding API');
  }

  return parsed.data;
}


export async function fetchCityByCoordinates(lat: number, lon: number, signal?: AbortSignal): Promise<OWMGeocodeRawList> {
  const apiKey = getApiKey();
  const url = `${BASE_URL}/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${apiKey}`;
  
  const response = await fetch(url, {
    signal,
    next: { revalidate: 3600 }
  });

  if (!response.ok) {
    throw new Error(`Reverse Geocoding API responded with status ${response.status}`);
  }

  const rawData = await response.json();
  const parsed = OWMGeocodeResponseSchema.safeParse(rawData);
  
  if (!parsed.success) {
    console.error('[GeocodeService Reverse] Schema validation failed:', parsed.error);
    throw new Error('Invalid data format received from Reverse Geocoding API');
  }

  return parsed.data;
}
