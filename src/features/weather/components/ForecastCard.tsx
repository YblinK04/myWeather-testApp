'use client';

import { AppForecastDay } from '@/shared/schemas/weather.schema';
import { formatTemp } from '@/shared/utils/temp';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface ForecastCardProps {
  day: AppForecastDay;
  unit: 'C' | 'F';
  isExpanded: boolean;
  onToggle: () => void;
}

export function ForecastCard({
  day,
  unit,
  isExpanded,
  onToggle,
}: ForecastCardProps) {
  const contentId = `forecast-${day.dateRaw}`;

  return (
    <div className="border-b border-gray-50 dark:border-slate-800/50 last:border-0 pb-2 last:pb-0 transition-colors duration-500">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={contentId}
        className="w-full flex items-center justify-between p-2 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 rounded-xl transition-colors text-left group"
      >
        <div className="flex items-center gap-3 min-w-0">
          <img
               src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
            alt={day.description}
            className="h-10 w-10 object-contain select-none shrink-0 group-hover:scale-105 transition-transform"
            draggable={false}
          />

          <div className="min-w-0">
            <p className="font-semibold text-gray-900 dark:text-slate-200 text-sm truncate transition-colors duration-500">
              {day.date}
            </p>

            <p className="text-xs text-gray-400 dark:text-slate-400 capitalize truncate transition-colors duration-500">
              {day.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 ml-3">
          <div className="flex items-center gap-1 text-sm font-semibold">
            <span className="text-gray-900 dark:text-slate-100 transition-colors duration-500">
              {formatTemp(day.tempMax, unit)}
            </span>

            <span className="text-gray-400 dark:text-slate-500 text-xs font-normal transition-colors duration-500">
              / {formatTemp(day.tempMin, unit)}
            </span>
          </div>

          {isExpanded ? (
            <ChevronUp
              className="h-4 w-4 text-gray-400 dark:text-slate-500 transition-colors"
              aria-hidden="true"
            />
          ) : (
            <ChevronDown
              className="h-4 w-4 text-gray-400 dark:text-slate-500 transition-colors"
              aria-hidden="true"
            />
          )}
        </div>
      </button>

      {isExpanded && (
        <div
          id={contentId}
          className="px-2 pt-2 pb-2 overflow-x-auto flex gap-4 bg-slate-50/50 dark:bg-slate-950/40 rounded-xl mt-1.5 border border-slate-100/50 dark:border-slate-800/60 animate-in fade-in slide-in-from-top-1 duration-200 transition-colors [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-200 dark:[&::-webkit-scrollbar-thumb]:bg-slate-800 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-300 dark:hover:[&::-webkit-scrollbar-thumb]:bg-slate-700"
        >
          {day.hourly.map((hour) => (
            <div
              key={hour.time}
              className="flex flex-col items-center shrink-0 text-center py-1 px-2 select-none"
            >
              <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 tracking-wider uppercase">
                {hour.time}
              </span>

              <img
                src={`https://openweathermap.org/img/wn/${hour.icon}@2x.png`}
                alt={hour.description}
                className="h-8 w-8 object-contain my-0.5"
                draggable={false}
              />

              <span className="text-xs font-black text-gray-700 dark:text-slate-300">
                {formatTemp(hour.temp, unit)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
