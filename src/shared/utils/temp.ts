
export function formatTemp(celsius: number, unit: 'C' | 'F'): string {
  if (unit === 'F') {
    const fahrenheit = Math.round((celsius * 9) / 5 + 32);
    const safeFahrenheit = fahrenheit === 0 ? 0 : fahrenheit;
    return `${safeFahrenheit > 0 ? '+' : ''}${safeFahrenheit}°F`;
  }

  const safeCelsius = celsius === 0 ? 0 : celsius;
  const sign = safeCelsius > 0 ? '+' : '';

  return `${sign}${safeCelsius}°C`;
}
