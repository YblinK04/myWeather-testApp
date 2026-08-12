'use client';

import { useEffect } from 'react';
import {
  useWeatherData,
  useWeatherStatus,
  useSelectedLocation,
  useWeatherUnit,
  useStoreActions,
  useStoreHasHydrated, 
} from '@/store/selectors';

import { CurrentWeather } from './CurrentWeather';
import { ForecastList } from './ForecastList';
import { WeatherSkeleton } from './WeatherSkeleton';
import { ErrorState } from '@/shared/ui/ErrorState';
import { WelcomeWeather } from './WelcomeWth';

export function WeatherDashboard() {
  const weather = useWeatherData();
  const location = useSelectedLocation();
  const unit = useWeatherUnit();
  const hasHydrated = useStoreHasHydrated(); 

  const { isLoading, error } = useWeatherStatus();
  const { fetchWeather } = useStoreActions();

  useEffect(() => {
    if (!hasHydrated) return;

    if (location && !weather && !isLoading && !error) {
      fetchWeather(location);
    }
  }, [hasHydrated, location, weather, isLoading, error, fetchWeather]);

  if (!hasHydrated) {
    return <WeatherSkeleton />;
  }

  if (isLoading && !weather) {
    return <WeatherSkeleton />;
  }

  if (error && location) {
    return (
      <ErrorState
        message={error.message}
        onRetry={() => fetchWeather(location)}
        isRetrying={isLoading}
      />
    );
  }

  if (!weather) {
    return <WelcomeWeather />;
  }

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      <CurrentWeather weather={weather} unit={unit} />
      <ForecastList forecast={weather.forecast} unit={unit} />
    </div>
  );
}
