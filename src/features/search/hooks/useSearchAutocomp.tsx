import { useState, useEffect, useRef } from 'react';
import { searchLocations } from '@/shared/api/client';
import { AppLocation } from '@/shared/schemas/geocode.schema';

export function useSearchAutocomplete(query: string) {
  const [results, setResults] = useState<AppLocation[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const trimmedQuery = query.trim();

    if (trimmedQuery.length < 2) {
      setResults([]);
      setSearchError(null);
      setIsSearching(false);
      
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
      return;
    }

    const delayDebounce = setTimeout(async () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsSearching(true);
      setSearchError(null);

      try {
        const data = await searchLocations(trimmedQuery, controller.signal);
        
        if (abortControllerRef.current === controller) {
          if (data && data.length > 0) {
            setResults(data);
          } else {
            setResults([]);
            setSearchError('Город не найден. Проверьте правильность написания.');
          }
        }
      } catch (error: unknown) {
        if (error instanceof DOMException && error.name === 'AbortError') return;

        if (abortControllerRef.current === controller) {
          setResults([]);
          setSearchError('Ошибка сети при поиске.');
        }
      } finally {
        if (abortControllerRef.current === controller) {
          setIsSearching(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(delayDebounce);
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [query]); 

  return { results, isSearching, searchError, setSearchError };
}
