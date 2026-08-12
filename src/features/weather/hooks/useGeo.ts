import { useState } from 'react';
import { useStoreActions } from '@/store/selectors';
import { getCityByCoords } from '@/shared/api/client';

export function useGeolocation() {
  const [isLocating, setIsLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  const { selectLocation } = useStoreActions();

  const handleLocationRequest = () => {
    setGeoError(null);

    if (typeof window === 'undefined' || !navigator.geolocation) {
      setGeoError(
        'Ваш браузер или устройство не поддерживает геолокацию.'
      );
      return;
    }

    setIsLocating(true);

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const { latitude, longitude } = coords;

        try {
          const locations = await getCityByCoords(latitude, longitude);

          if (locations.length > 0) {
            selectLocation(locations[0]);
            return;
          }

          selectLocation({
            id: `${latitude}_${longitude}`,
            name: `Координаты: ${latitude.toFixed(2)}, ${longitude.toFixed(2)}`,
            country: 'GPS',
            lat: latitude,
            lon: longitude,
          });
        } catch (error: unknown) {
          console.error('[Geolocation] Reverse geocoding failed:', error);
          setGeoError(
            'Местоположение определено, но не удалось узнать название города.'
          );
        } finally {
          setIsLocating(false);
        }
      },
      (error) => {
        setIsLocating(false);

        switch (error.code) {
          case error.PERMISSION_DENIED:
            setGeoError(
              'Доступ к геолокации отклонён. Вы можете ввести город вручную.'
            );
            break;

          case error.TIMEOUT:
            setGeoError(
              'Превышено время ожидания определения местоположения.'
            );
            break;

          default:
            setGeoError(
              'Не удалось определить ваше местоположение.'
            );
        }
      },
      {
         timeout: 15000,
         enableHighAccuracy: false,
         maximumAge: 300000,
      }
    );
  };

  return {
    handleLocationRequest,
    isLocating,
    geoError,
    clearGeoError: () => setGeoError(null),
  };
}
