'use client';

import { SearchInput } from '@/features/search/components/SearchInput';
import { WeatherDashboard } from '@/features/weather/components/WeatherDashboard';
import { UnitToggle } from '@/shared/ui/UnitToggle';
import { ThemeToggle } from '@/shared/ui/ThemeToggle';
import { AppLogo } from '@/shared/ui/AppLogo';
import { useWeatherTheme, useStoreHasHydrated } from '@/store/selectors';

export default function HomePage() {
  const theme = useWeatherTheme();
  const hasHydrated = useStoreHasHydrated(); 

  const isDark = theme === 'dark';

  return (
    <main
      className={`min-h-screen px-4 py-8 transition-colors duration-500 ${
        hasHydrated && isDark ? 'dark bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-slate-100' : 'bg-gradient-to-br from-slate-100 via-white to-sky-100 text-slate-900'
      }`}
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        
        <header className="flex items-start justify-between">
          <div>
            <AppLogo />
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 transition-colors duration-500">
              Точный прогноз погоды в вашем городе
            </p>
          </div>

          <div className="flex items-center gap-2">
            <UnitToggle />
            <ThemeToggle />
          </div>
        </header>

        <section aria-label="Поиск местоположения">
          <SearchInput />
        </section>

        <WeatherDashboard />
      </div>
    </main>
  );
}

