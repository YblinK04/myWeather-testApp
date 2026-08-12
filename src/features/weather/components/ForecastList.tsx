'use client';

import { useState } from 'react';
import { AppForecastDay } from '@/shared/schemas/weather.schema';
import { ForecastCard } from './ForecastCard';

interface ForecastListProps {
  forecast: AppForecastDay[];
  unit: 'C' | 'F';
}

export function ForecastList({ forecast, unit }: ForecastListProps) {
  const [expandedDayKey, setExpandedDayKey] = useState<string | null>(null);

  const handleToggleDay = (dateRaw: string) => {
    setExpandedDayKey((prevKey) => (prevKey === dateRaw ? null : dateRaw));
  };

  return (
    <section 
      aria-labelledby="forecast-title"
      className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm rounded-3xl p-5 transition-colors duration-500"
    >
      <h2
        id="forecast-title"
        className="text-lg font-bold text-gray-900 dark:text-slate-100 mb-3 transition-colors duration-500"
      >
        Прогноз на ближайшие дни
      </h2>

      <ul className="space-y-1.5 list-none m-0 p-0">
        {forecast.map((day) => (
          <li key={day.dateRaw}>
            <ForecastCard
              day={day}
              unit={unit}
              isExpanded={expandedDayKey === day.dateRaw}
              onToggle={() => handleToggleDay(day.dateRaw)}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
