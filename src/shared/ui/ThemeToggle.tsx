'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-9 w-9" aria-hidden="true" />;
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Включить светлую тему' : 'Включить темную тему'}
      className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-300 active:scale-95 ${
        isDark
          ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800 hover:text-amber-300 shadow-sm'
          : 'bg-white border-slate-200/50 text-slate-700 hover:bg-slate-50 hover:text-slate-900 shadow-sm'
      }`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 animate-in spin-in-90 duration-300" />
      ) : (
        <Moon className="h-4 w-4 animate-in spin-in-90 duration-300" />
      )}
    </button>
  );
}
