import { z } from 'zod';

const OWMWeatherConditionSchema = z.object({
  description: z.string().catch('No description available'),
  icon: z.string().catch('01d'), 
});

export const OWMCurrentResponseSchema = z.object({
  name: z.string().catch('Unknown City'),
  sys: z.object({
    country: z.string().catch('??'),
  }),
  main: z.object({
    temp: z.number(),
    feels_like: z.number(),
    humidity: z.number(),
  }),
  wind: z.object({
    speed: z.number(),
  }),
  weather: z.array(OWMWeatherConditionSchema).catch([{ description: 'No data', icon: '01d' }]),
});

export const OWMForecastItemSchema = z.object({
  dt: z.number(), 
  dt_txt: z.string(), 
  main: z.object({
    temp: z.number(),
    temp_min: z.number(),
    temp_max: z.number(),
  }),
  weather: z.array(OWMWeatherConditionSchema).catch([{ description: 'No data', icon: '01d' }]),
});

export const OWMForecastResponseSchema = z.object({
  list: z.array(OWMForecastItemSchema),
});

export type OWMCurrentRaw = z.infer<typeof OWMCurrentResponseSchema>;
export type OWMForecastRaw = z.infer<typeof OWMForecastResponseSchema>;

export interface AppHourlyForecast {
  time: string;        
  temp: number;
  icon: string;
  description: string;
}

export interface AppForecastDay {
  date: string;       
  dateRaw: string;     
  tempMin: number;
  tempMax: number;
  description: string;
  icon: string;
  hourly: AppHourlyForecast[];
}

export interface AppWeather {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
  forecast: AppForecastDay[];
}

export interface AppWeatherError {
  code: 'NOT_FOUND' | 'VALIDATION_ERROR' | 'SERVER_ERROR' | 'NETWORK_ERROR' | 'TIMEOUT';
  message: string;
}
