import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

import { AppLocation } from '@/shared/schemas/geocode.schema';
import { AppWeather, AppWeatherError } from '@/shared/schemas/weather.schema';
import { getWeather } from '@/shared/api/client';


interface WeatherState {
  selectedLocation: AppLocation | null;
  weatherData: AppWeather | null;
  searchHistory: AppLocation[];

  unit: 'C' | 'F';
  theme: 'light' | 'dark';

  isWeatherLoading: boolean;
  weatherError: AppWeatherError | null;
  hasHydrated: boolean;

  actions: {
    setUnit: (unit: 'C' | 'F') => void;
    setTheme: (theme: 'light' | 'dark') => void;
    selectLocation: (location: AppLocation) => void;
    removeFromHistory: (id: string) => void;
    resetWeather: () => void;
    setHasHydrated: (value: boolean) => void;
    fetchWeather: (location: AppLocation) => Promise<void>;
  };
}


let currentAbortController: AbortController | null = null;

export const useAppStore = create<WeatherState>()(
  persist(
    (set, get) => ({
      selectedLocation: null,
      weatherData: null,
      searchHistory: [],

      unit: 'C',
      theme: 'light',

      isWeatherLoading: false,
      weatherError: null,
      hasHydrated: false,


        actions: {
        setUnit: (unit) => set({ unit }),

        setTheme: (theme) => set({ theme }),

          selectLocation: (location) => {
          const history = get().searchHistory.filter(
            item => item.id !== location.id
          );

          set({
            selectedLocation: location,
            weatherError: null,
            searchHistory: [location, ...history].slice(0, 5),
          });

          get().actions.fetchWeather(location);
        },

          removeFromHistory: (id) => {
          set(state => ({
            searchHistory: state.searchHistory.filter(
              item => item.id !== id
            ),
          }));
        },
         
        resetWeather: () => {
          currentAbortController?.abort();
          currentAbortController = null;

          set({
            selectedLocation: null,
            weatherData: null,
            weatherError: null,
            isWeatherLoading: false,
          });
        },


        setHasHydrated: (value) => {
          set({ hasHydrated: value });
        },

        fetchWeather: async (location) => {
          currentAbortController?.abort();

          const controller = new AbortController();
          currentAbortController = controller;

          set({
            isWeatherLoading: true,
            weatherError: null,
          });

            try {
            const data = await getWeather(
              location.lat,
              location.lon,
              controller.signal
            );
             
            if (controller.signal.aborted) return;
             set({
              weatherData: data,
              isWeatherLoading: false,
            });


          } catch (error) {
            if (
              error instanceof DOMException &&
              error.name === 'AbortError'
            ) {
              return;
            }


            if (controller.signal.aborted) return;
             set({
              weatherError: {
                code: 'SERVER_ERROR',
                message: 'Не удалось загрузить данные о погоде.',
              },
              weatherData: null,
              isWeatherLoading: false,
            });

          } finally {

            if (currentAbortController === controller) {
              currentAbortController = null;
            }

          }
        },
      },
    }),
      {
      name: 'iweather-storage',

      storage: createJSONStorage(
        () => localStorage
      ),
      partialize: (state) => ({
        selectedLocation: state.selectedLocation,
        weatherData: state.weatherData,
        searchHistory: state.searchHistory,
        unit: state.unit,
        theme: state.theme,
      }),
       onRehydrateStorage: () => (state) => {
        state?.actions.setHasHydrated(true);
      },
    }
  )
);