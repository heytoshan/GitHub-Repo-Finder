import { motion } from 'framer-motion';

export function SkeletonProfile() {
  return (
    <div className="w-full bg-white dark:bg-gray-800 rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row gap-8 items-center sm:items-start animate-pulse">
      <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gray-200 dark:bg-gray-700 flex-shrink-0" />
      <div className="flex-1 w-full space-y-4 pt-2">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded-lg w-3/4 mx-auto sm:mx-0" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-lg w-1/4 mx-auto sm:mx-0" />
        
        <div className="space-y-2 pt-4">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-lg w-full" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-lg w-5/6" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-6">
          <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded-2xl w-full" />
          <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded-2xl w-full" />
          <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded-2xl w-full" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonRepo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12 w-full max-w-4xl mx-auto">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 h-40 animate-pulse flex flex-col">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-lg w-1/2 mb-4" />
          <div className="space-y-2 mb-6">
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-lg w-full" />
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-lg w-4/5" />
          </div>
          <div className="flex gap-4 mt-auto">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-lg w-16" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-lg w-16" />
          </div>
        </div>
      ))}
    </div>
  );
}
