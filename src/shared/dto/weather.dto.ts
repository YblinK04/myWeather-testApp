import { 
  OWMCurrentRaw, 
  OWMForecastRaw, 
  AppWeather, 
  AppForecastDay, 
  AppHourlyForecast 
} from '../schemas/weather.schema';


export function mapToAppWeather(
  current: OWMCurrentRaw,
  forecast: OWMForecastRaw,
  locale: string = 'ru-RU' 
): AppWeather {
  
  const groupedDays: Record<string, {
    minTemps: number[];
    maxTemps: number[];
    items: OWMForecastRaw['list'];
    representativeTimestamp: number; 
  }> = {};

  const keyFormatter = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' });

  forecast.list.forEach((item) => {
    const dateObj = new Date(item.dt * 1000);
    const dateKey = keyFormatter.format(dateObj);
    
    if (!groupedDays[dateKey]) {
      groupedDays[dateKey] = { 
        minTemps: [], 
        maxTemps: [], 
        items: [],
        representativeTimestamp: item.dt 
      };
    }
    
    groupedDays[dateKey].minTemps.push(item.main.temp_min);
    groupedDays[dateKey].maxTemps.push(item.main.temp_max);
    groupedDays[dateKey].items.push(item);
  });

  const forecastDays: AppForecastDay[] = Object.entries(groupedDays).map(([dateKey, data]) => {
    const dayTempMin = Math.min(...data.minTemps);
    const dayTempMax = Math.max(...data.maxTemps);

    const midDayItem = data.items.find((item) => item.dt_txt.includes('12:00:00'))
      || data.items.find((item) => item.dt_txt.includes('15:00:00'))
      || data.items[0];

    const displayFormatter = new Intl.DateTimeFormat(locale, { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long' 
    });
    
    const dateInstance = new Date(data.representativeTimestamp * 1000);
    const formattedDate = displayFormatter.format(dateInstance);

    const hourlyForecasts: AppHourlyForecast[] = data.items.map((hourItem) => {
      const hourDate = new Date(hourItem.dt * 1000);
      const timeStr = hourDate.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
      
      return {
        time: timeStr,
        temp: Math.round(hourItem.main.temp),
        icon: hourItem.weather?.[0]?.icon ?? '01d',
        description: hourItem.weather?.[0]?.description ?? 'Нет данных',
      };
    });

    return {
      date: formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1),
      dateRaw: dateKey,
      tempMin: Math.round(dayTempMin),
      tempMax: Math.round(dayTempMax),
      description: midDayItem.weather?.[0]?.description ?? 'Нет данных',
      icon: midDayItem.weather?.[0]?.icon ?? '01d',
      hourly: hourlyForecasts,
    };
  });

  const optimizedForecast = forecastDays.slice(0, 5);

  return {
    city: current.name,
    country: current.sys.country,
    temperature: Math.round(current.main.temp),
    feelsLike: Math.round(current.main.feels_like),
    humidity: current.main.humidity,
    windSpeed: current.wind.speed,
    description: current.weather?.[0]?.description ?? 'Нет данных',
    icon: current.weather?.[0]?.icon ?? '01d',
    forecast: optimizedForecast,
  };
}
