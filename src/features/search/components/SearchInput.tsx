'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import {
  Search,
  MapPin,
  Loader2,
  X,
  Globe,
} from 'lucide-react';

import { useSearchAutocomplete } from '../hooks/useSearchAutocomp';
import { useGeolocation } from '@/features/weather/hooks/useGeo';
import { useStoreActions } from '@/store/selectors';
import { Toast } from '@/shared/ui/Toast';
import { SearchHistory } from './SearchHistory';

export function SearchInput() {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const {
    results,
    isSearching,
    searchError,
    setSearchError,
  } = useSearchAutocomplete(query);

  const {
    handleLocationRequest,
    isLocating,
    geoError,
    clearGeoError,
  } = useGeolocation();

  const { selectLocation } = useStoreActions();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCloseSearchError = useCallback(() => {
    setSearchError(null);
  }, [setSearchError]);

  const trimmedQuery = query.trim();
  const hasResults = results.length > 0;

  const showDropdown =
    trimmedQuery.length >= 2 &&
    (hasResults || isSearching);

  const showHistory =
    isFocused &&
    trimmedQuery.length === 0;

  const dropdownId = 'search-autocomplete-dropdown';

  const handleSelectLocation = (location: Parameters<typeof selectLocation>[0]) => {
    selectLocation(location);
    setQuery('');
    setIsFocused(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <Search
          className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
          aria-hidden="true"
        />

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder="Поиск города или населенного пункта..."
          aria-expanded={showDropdown || showHistory}
          aria-controls={showDropdown ? dropdownId : undefined}
          aria-autocomplete="list"
          className="w-full rounded-2xl border border-gray-100 bg-white py-3.5 pl-12 pr-24 text-base text-gray-900 shadow-sm transition-all placeholder:text-gray-400 focus:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-100"
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setIsFocused(false);
            }}
            aria-label="Очистить поле поиска"
            className="absolute right-16 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-gray-400 transition-colors hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        )}

        <button
          type="button"
          onClick={handleLocationRequest}
          disabled={isLocating}
          aria-label="Использовать моё местоположение"
          className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLocating ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <MapPin className="h-5 w-5" />
          )}
        </button>
      </div>

      <SearchHistory isOpen={showHistory} />

      {geoError && <Toast message={geoError} onClose={clearGeoError} />}
      {searchError && <Toast message={searchError} onClose={handleCloseSearchError} />}

      {showDropdown && (
        <ul
          id={dropdownId}
          role="listbox"
          className="absolute left-0 top-full z-40 mt-2 max-h-64 w-full overflow-y-auto rounded-2xl border border-gray-100 bg-white p-0 shadow-xl"
        >
          {isSearching ? (
            <li className="flex items-center justify-center py-6 text-sm font-medium text-gray-400">
              <Loader2 className="mr-2 h-4 w-4 animate-spin text-slate-800" />
              Ищем города...
            </li>
          ) : (
            results.slice(0, 5).map((loc) => (
              <li key={loc.id} role="option" className="m-0 p-0">
                <button
                  type="button"
                  onClick={() => handleSelectLocation(loc)}
                  className="flex w-full items-center space-x-3 border-b border-gray-50 px-4 py-3 text-left transition-colors last:border-0 hover:bg-slate-50"
                >
                  <Globe className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-gray-900">{loc.name}</p>
                    <p className="truncate text-xs text-gray-400">
                      {[loc.state, loc.country].filter(Boolean).join(', ')}
                    </p>
                  </div>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
