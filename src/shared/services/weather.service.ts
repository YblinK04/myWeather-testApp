import { 
  OWMCurrentResponseSchema, 
  OWMForecastResponseSchema,
  OWMCurrentRaw,
  OWMForecastRaw
} from '../schemas/weather.schema';

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

function getApiKey(): string {
  const key = process.env.OWM_API_KEY;
  if (!key) {
    throw new Error('[WeatherService] Missing OpenWeather API key in environment variables');
  }
  return key;
}


export async function fetchCurrentWeather(
  lat: number, 
  lon: number, 
  lang: string = 'ru', 
  signal?: AbortSignal
): Promise<OWMCurrentRaw> {
  const apiKey = getApiKey();
  const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&lang=${lang}&appid=${apiKey}`;
  
  const response = await fetch(url, { 
    signal,
    cache: 'no-store' 
  });

  if (!response.ok) {
    throw new Error(`Current Weather API responded with status ${response.status}`);
  }

  const rawData = await response.json();
  const parsed = OWMCurrentResponseSchema.safeParse(rawData);
  
  if (!parsed.success) {
    console.error('[WeatherService Current] Schema validation failed:', parsed.error);
    throw new Error('Invalid data format received from Current Weather API');
  }

  return parsed.data;
}


export async function fetchForecast(
  lat: number, 
  lon: number, 
  lang: string = 'ru', 
  signal?: AbortSignal
): Promise<OWMForecastRaw> {
  const apiKey = getApiKey();
  const url = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&lang=${lang}&appid=${apiKey}`;
  
  const response = await fetch(url, { 
    signal,
    ...(typeof window === 'undefined' ? { next: { revalidate: 600 } } : {})
  });

  if (!response.ok) {
    throw new Error(`Forecast API responded with status ${response.status}`);
  }

  const rawData = await response.json();
  const parsed = OWMForecastResponseSchema.safeParse(rawData);
  
  if (!parsed.success) {
    console.error('[WeatherService Forecast] Schema validation failed:', parsed.error);
    throw new Error('Invalid data format received from Forecast Weather API');
  }

  return parsed.data;
}
