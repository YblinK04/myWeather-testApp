import { useShallow } from 'zustand/react/shallow';
import { useAppStore } from './app.store';

export const useSelectedLocation = () => useAppStore((s) => s.selectedLocation);
export const useWeatherData = () => useAppStore((s) => s.weatherData);
export const useSearchHistory = () => useAppStore((s) => s.searchHistory);
export const useWeatherUnit = () => useAppStore((s) => s.unit);
export const useStoreHasHydrated = () => useAppStore((s) => s.hasHydrated);
export const useWeatherStatus = () => useAppStore(
  useShallow((s) => ({
    isLoading: s.isWeatherLoading,
    error: s.weatherError,
  }))
);
export const useResetWeather = () => useAppStore((state) => state.actions.resetWeather);
export const useWeatherTheme = () => useAppStore((state) => state.theme);
export const useSetTheme = () =>  useAppStore((state) => state.actions.setTheme);

export const useStoreActions = () => useAppStore((s) => s.actions);
