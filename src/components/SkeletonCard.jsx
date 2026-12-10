export default function SkeletonCard() {
  return (
    <div className="space-y-3 animate-pulse">
      <div className="w-full aspect-[16/10] bg-gray-200 dark:bg-slate-800 rounded-xl" />
      <div className="h-4 bg-gray-200 dark:bg-slate-800 rounded w-11/12" />
      <div className="h-4 bg-gray-200 dark:bg-slate-800 rounded w-3/4" />
      <div className="flex items-center gap-2 pt-1">
        <div className="h-3 w-16 bg-gray-200 dark:bg-slate-800 rounded" />
        <div className="h-3 w-20 bg-gray-200 dark:bg-slate-800 rounded" />
      </div>
    </div>
  );
}