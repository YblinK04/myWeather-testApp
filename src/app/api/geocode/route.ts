import { NextRequest, NextResponse } from 'next/server';
import {
   fetchCoordinatesByQuery,
  fetchCityByCoordinates
} from '@/shared/services/geocode.service';
import {
  AppLocation,
  OWMGeocodeRawList,
} from '@/shared/schemas/geocode.schema';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const query = searchParams.get('query');
  const latParam = searchParams.get('lat');
  const lonParam = searchParams.get('lon');

  const signal = request.signal;

  try {
    let rawLocations: OWMGeocodeRawList = [];

    if (query !== null) {
      const trimmedQuery = query.trim();

      if (trimmedQuery.length < 2) {
        return NextResponse.json([]);
      }

      rawLocations = await fetchCoordinatesByQuery(trimmedQuery, signal);
    }

    else if (latParam !== null && lonParam !== null) {
      const lat = Number(latParam);
      const lon = Number(lonParam);

      if (
        !Number.isFinite(lat) ||
        !Number.isFinite(lon) ||
        lat < -90 ||
        lat > 90 ||
        lon < -180 ||
        lon > 180
      ) {
        return NextResponse.json(
          { message: 'Некорректный формат координат.' },
          { status: 400 }
        );
      }

      rawLocations = await fetchCityByCoordinates(lat, lon, signal);
    }

    else {
      return NextResponse.json(
        { message: 'Неверные параметры поискового запроса.' },
        { status: 400 }
      );
    }

    if (!Array.isArray(rawLocations)) {
      return NextResponse.json([]);
    }

    const appLocations: AppLocation[] = rawLocations.map((item) => ({
      id: `${item.lat}_${item.lon}`,
      name: item.local_names?.ru ?? item.name,
      country: item.country,
      state: item.state,
      lat: item.lat,
      lon: item.lon,
    }));

    return NextResponse.json(appLocations);
  } catch (error: unknown) { 
    
    if (error instanceof DOMException && error.name === 'AbortError') {
      console.log('[BFF Geocode] Request was aborted by the client.');
      return new Response(null, { status: 499 }); 
    }

    const errorMessage = error instanceof Error ? error.message : String(error);

    console.error('[BFF Geocode Error]:', errorMessage);

    return NextResponse.json(
      { message: 'Не удалось выполнить поиск локации. Проверьте соединение.' },
      { status: 500 }
    );
  }
}
