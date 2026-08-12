'use client';

import { AppWeather } from '@/shared/schemas/weather.schema';
import { formatTemp } from '@/shared/utils/temp';
import { Wind, Droplets } from 'lucide-react';

interface CurrentWeatherProps {
  weather: AppWeather;
  unit: 'C' | 'F';
}

export function CurrentWeather({
  weather,
  unit,
}: CurrentWeatherProps) {
  return (
    <section
      aria-label={`Текущая погода в городе ${weather.city}`}
      className="relative overflow-hidden rounded-3xl border border-slate-700/50 bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white shadow-lg animate-in fade-in duration-300"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="truncate text-xl font-bold">
            {weather.city}
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            {weather.description}
          </p>

          <p className="mt-4 text-5xl font-black tracking-tight">
            {formatTemp(weather.temperature, unit)}
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Ощущается как{' '}
            <span className="font-semibold text-slate-200">
              {formatTemp(weather.feelsLike, unit)}
            </span>
          </p>
        </div>

        <img
          src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
          alt={weather.description}
          className="h-20 w-20 shrink-0 select-none object-contain drop-shadow-lg"
          loading="eager"
          draggable={false}
        />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-700/60 pt-4 text-sm">
        <div className="flex items-center gap-3 text-slate-100">
          <Wind
            className="h-5 w-5 shrink-0 text-slate-400"
            aria-hidden="true"
          />

          <div className="space-y-0.5 leading-none">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Ветер
            </p>

            <p className="text-sm font-bold">
              {weather.windSpeed} м/с
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-slate-100">
          <Droplets
            className="h-5 w-5 shrink-0 text-slate-400"
            aria-hidden="true"
          />

          <div className="space-y-0.5 leading-none">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Влажность
            </p>

            <p className="text-sm font-bold">
              {weather.humidity}%
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}