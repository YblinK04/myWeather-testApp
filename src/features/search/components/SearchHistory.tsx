'use client';

import { X, Clock } from 'lucide-react';
import {
  useSearchHistory,
  useStoreHasHydrated,
  useStoreActions,
} from '@/store/selectors';

interface SearchHistoryProps {
  isOpen: boolean;
}

export function SearchHistory({ isOpen }: SearchHistoryProps) {
  const history = useSearchHistory();
  const hasHydrated = useStoreHasHydrated();
  const { selectLocation, removeFromHistory } = useStoreActions();

  if (!isOpen || !hasHydrated || history.length === 0) {
    return null;
  }

  return (
    <div className="absolute left-0 right-0 top-full z-40 mt-2 rounded-2xl border border-gray-100 bg-white p-3 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
      <div className="mb-2 flex items-center gap-2 px-1 text-xs font-bold uppercase tracking-wider text-gray-400">
        <Clock className="h-4 w-4" aria-hidden="true" />
        Недавние поиски
      </div>

      <ul className="m-0 flex list-none flex-wrap gap-2 p-0" role="listbox" aria-label="История недавних поисков">
        {history.map((loc) => (
          <li
            key={loc.id}
            role="option"
            className="inline-flex items-center rounded-xl border border-gray-100 bg-white shadow-sm transition hover:border-gray-300"
          >
            <button
              type="button"
              onClick={() => selectLocation(loc)}
              className="px-3 py-2 text-sm font-semibold text-gray-700 transition-colors hover:text-gray-900"
            >
              {loc.name}
            </button>

            <button
              type="button"
              onClick={() => removeFromHistory(loc.id)}
              aria-label={`Удалить ${loc.name} из истории поиска`}
              className="mr-1 rounded-md p-1.5 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
