'use client';

import { MapPin } from 'lucide-react';
import { useStoreActions } from '@/store/selectors';

const popularCities = [
  {
    id: 'moscow',
    name: 'Москва',
    country: 'Россия',
    lat: 55.7558,
    lon: 37.6173,
  },
  {
    id: 'spb',
    name: 'Санкт-Петербург',
    country: 'Россия',
    lat: 59.9386, 
    lon: 30.3141,
  },
  {
    id: 'sochi',
    name: 'Сочи',
    country: 'Россия',
    lat: 43.5855,
    lon: 39.7231,
  },
  {
    id: 'krasnodar',
    name: 'Краснодар',
    country: 'Россия',
    lat: 45.0355,
    lon: 38.9753,
  },
];

export function WelcomeWeather() {
  const { selectLocation } = useStoreActions();

  return (
    <section className="w-full max-w-md mx-auto mt-6">
      <div className="rounded-3xl border-2 border-dashed border-gray-200 p-8 text-center bg-white shadow-sm">
        
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
          <MapPin className="h-7 w-7 text-slate-700" aria-hidden="true" />
        </div>

        <h2 className="text-xl font-bold text-gray-900">
          Узнайте погоду
        </h2>

        <p className="mt-2 text-sm text-gray-400 leading-relaxed">
          Выберите город из популярных или воспользуйтесь поиском
        </p>

        <ul className="mt-6 flex flex-wrap list-none justify-center gap-2 m-0 p-0">
          {popularCities.map((city) => (
            <li key={city.id} className="m-0 p-0">
              <button
                type="button"
                onClick={() => selectLocation(city)}
                className="rounded-xl bg-white border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-slate-50 transition-all active:scale-95"
              >
                {city.name}
              </button>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
