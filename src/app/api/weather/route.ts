import { NextRequest, NextResponse } from 'next/server';
import { fetchCurrentWeather, fetchForecast } from '@/shared/services/weather.service';
import { mapToAppWeather } from '@/shared/dto/weather.dto';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const latParam = searchParams.get('lat');
  const lonParam = searchParams.get('lon');

  const signal = request.signal;

  if (!latParam || !lonParam) {
    return NextResponse.json(
      { message: 'Координаты обязательны для получения прогноза погоды.' }, 
      { status: 400 }
    );
  }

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
      { message: 'Некорректный формат географических координат.' }, 
      { status: 400 }
    );
  }

  try {
    const [currentRawData, forecastRawData] = await Promise.all([
      fetchCurrentWeather(lat, lon, 'ru', signal),
      fetchForecast(lat, lon, 'ru', signal)
    ]);

    const appWeather = mapToAppWeather(currentRawData, forecastRawData);

    return NextResponse.json(appWeather);

  } catch (error: unknown) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      console.log('[BFF Weather] Request was aborted by the client.');
      return new Response(null, { status: 499 });
    }

    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('[BFF Weather Error]:', errorMessage);
    
    if (errorMessage.includes('404')) {
      return NextResponse.json(
        { message: 'Данные о погоде для указанной локации не найдены.' }, 
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: 'Не удалось загрузить данные о погоде. Пожалуйста, попробуйте позже.' }, 
      { status: 500 }
    );
  }
}
