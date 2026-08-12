'use client';

import { CloudSun } from 'lucide-react';
import { useResetWeather, useWeatherTheme } from '@/store/selectors';

export function AppLogo() {
  const resetWeather = useResetWeather();
  const theme = useWeatherTheme();

  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={resetWeather}
      className={`flex items-center gap-2 text-xl font-black transition-colors duration-500 ${
        isDark ? 'text-white hover:text-slate-300' : 'text-slate-800 hover:text-slate-600'
      }`}
      aria-label="Вернуться на главный экран"
    >
      <CloudSun 
        className={`h-7 w-7 transition-colors duration-500 ${
          isDark ? 'text-amber-400' : 'text-slate-800'
        }`}
        aria-hidden="true"
      />

      <span>
        myWeather
      </span>
    </button>
  );
}
