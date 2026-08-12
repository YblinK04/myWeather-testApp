'use client';

import { useWeatherUnit, useStoreActions, useStoreHasHydrated } from '@/store/selectors';

export function UnitToggle() {
  const unit = useWeatherUnit();
  const hasHydrated = useStoreHasHydrated();
  const { setUnit } = useStoreActions();

  if (!hasHydrated) {
    return <div className="h-9 w-[76px]" />;
  }

  return (
    <div 
      role="group" 
      aria-label="Выбор единицы измерения температуры"
      className="inline-flex p-0.5 bg-slate-100 rounded-xl border border-slate-200/50 shadow-sm"
    >
      <button
        type="button"
        onClick={() => setUnit('C')}
        aria-pressed={unit === 'C'}
        className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
          unit === 'C'
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        °C
      </button>
      <button
        type="button"
        onClick={() => setUnit('F')}
        aria-pressed={unit === 'F'}
        className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
          unit === 'F'
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        °F
      </button>
    </div>
  );
}
