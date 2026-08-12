export function WeatherSkeleton() {
  return (
    <div 
      aria-hidden="true" 
      className="w-full max-w-md mx-auto space-y-5 select-none" 
    >
      <div className="w-full border border-gray-100 rounded-3xl p-6 space-y-6 bg-white shadow-sm">
        <div className="flex justify-between items-start">
          <div className="space-y-3 flex-1">
            <div className="h-7 bg-gray-200 dark:bg-gray-700 rounded-lg w-2/3 animate-pulse" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-lg w-1/3 animate-pulse" />
            <div className="h-16 bg-gray-200 dark:bg-gray-700 rounded-xl w-1/2 mt-4 animate-pulse" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-lg w-1/4 animate-pulse" />
          </div>
          <div className="h-20 w-20 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
        </div>
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-50">
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse" />
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse" />
        </div>
      </div>

      <div className="bg-white border border-gray-100 shadow-sm rounded-3xl p-4 space-y-3">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-lg w-1/3 mx-2 animate-pulse mb-4" />
        {[1, 2, 3, 4, 5].map((idx) => (
          <div key={idx} className="h-14 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse" />
        ))}
      </div>
    </div>
  );
}
