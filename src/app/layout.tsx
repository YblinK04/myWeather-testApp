import { Providers } from './providers';
import '@/app/globals.css';

export const metadata = {
  title: 'myWeather — Прогноз погоды',
  description: 'Удобное приложение для отслеживания актуальной погоды и прогноза на ближайшие дни',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>
        <Providers>
        {children}
        </Providers>
      </body>
    </html>
  );
}