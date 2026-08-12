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

    setIsSearching(true);
    setSearchError(null);

    const delayDebounce = setTimeout(async () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;

      try {
        const data = await searchLocations(trimmedQuery, controller.signal);
        
        if (abortControllerRef.current === controller) {
          if (data.length > 0) {
            setResults(data);
            setSearchError(null);
          } else {
            
            if (results.length === 0) {
              setSearchError('Город не найден. Проверьте правильность написания.');
              setResults([]);
            }
          }
        }
      } catch (error: unknown) {
        if (error instanceof DOMException && error.name === 'AbortError') return;

        if (abortControllerRef.current === controller) {
          setSearchError('Ошибка сети при поиске.');
          setResults([]);
        }
      } finally {
        if (abortControllerRef.current === controller) {
          setIsSearching(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(delayDebounce);
    };
  }, [query, results.length]); 

  return { results, isSearching, searchError, setSearchError };
}
