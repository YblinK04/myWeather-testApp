'use client';

import { RefreshCw, CloudOff } from 'lucide-react';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
  isRetrying?: boolean; 
}

export function ErrorState({ message, onRetry, isRetrying = false }: ErrorStateProps) {
  return (
    <div 
      role="alert" 
      className="w-full text-center p-6 md:p-8 bg-red-50/60 border border-red-100 rounded-3xl space-y-4 max-w-md mx-auto animate-in fade-in duration-300"
    >
      <div className="mx-auto w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center text-red-600">
        <CloudOff className="h-6 w-6" aria-hidden="true" />
      </div>
      <div className="space-y-1">
        <h3 className="font-bold text-red-900 text-base">Ошибка загрузки</h3>
        <p className="text-red-700 text-sm leading-relaxed max-w-xs mx-auto">{message}</p>
      </div>
      <button
        onClick={onRetry}
        disabled={isRetrying} 
        className="inline-flex items-center px-4 py-2.5 bg-white border border-red-200 text-red-700 font-semibold rounded-xl text-sm shadow-sm hover:bg-red-100 transition-all active:scale-95 disabled:opacity-60 disabled:scale-100 disabled:pointer-events-none"
      >
        <RefreshCw 
          aria-hidden="true" 
          className={`h-4 w-4 mr-2 ${isRetrying ? 'animate-spin' : ''}`} 
        /> 
        {isRetrying ? 'Загрузка...' : 'Повторить попытку'}
      </button>
    </div>
  );
}
