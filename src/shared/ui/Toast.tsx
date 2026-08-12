'use client';

import { useEffect, useRef } from 'react';
import { AlertCircle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  onClose: () => void;
  duration?: number;
}

export function Toast({ message, onClose, duration = 4000 }: ToastProps) {
  const onCloseRef = useRef(onClose);
  
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const timer = setTimeout(() => {
      onCloseRef.current();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  return (
    <div 
      role="alert"       
      aria-live="assertive" 
      className="fixed bottom-5 left-1/2 -translate-x-1/2 md:left-auto md:right-5 md:translate-x-0 z-[100] w-[calc(100%-2rem)] max-w-sm bg-red-600 text-white rounded-2xl shadow-2xl p-4 flex items-start space-x-3 animate-in fade-in slide-in-from-bottom-4 duration-300 border border-red-500/20"
    >
      <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
      <div className="flex-1 text-sm font-medium leading-tight">{message}</div>
      <button 
        onClick={onClose} 
        aria-label="Закрыть уведомление" 
        className="text-red-200 hover:text-white transition-colors p-0.5 rounded-lg hover:bg-white/10"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
