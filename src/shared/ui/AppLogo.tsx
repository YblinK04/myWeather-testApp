'use client';

import { CloudSun } from 'lucide-react';
import { useResetWeather } from '@/store/selectors';

export function AppLogo() {
  const resetWeather = useResetWeather();

  return (
    <button
      type="button"
      onClick={resetWeather}
      className="
        flex items-center gap-2 text-xl font-black transition-colors duration-500
        text-slate-800 hover:text-slate-600
        dark:text-white dark:hover:text-slate-300
      "
      aria-label="Вернуться на главный экран"
    >
      <CloudSun 
        className="
          h-7 w-7 transition-colors duration-500
          /* Светлая тема */
          text-slate-800
          /* Темная тема */
          dark:text-amber-400
        "
        aria-hidden="true"
      />

      <span>
        myWeather
      </span>
    </button>
  );
}
