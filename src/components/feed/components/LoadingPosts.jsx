const LoadingPosts = () => {
    return(
  <div className="space-y-6">
    {[...Array(1)].map((_, idx) => (
      <div
        key={idx}
        className="animate-pulse bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700 p-4"
      >
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-700" />
          <div className="flex-1">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2 mb-1" />
            <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-1/3" />
          </div>
        </div>
        <div className="w-full h-40 bg-gray-300 dark:bg-gray-700 rounded-xl mb-4" />
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-2/3 mb-2" />
        <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-5/6" />
      </div>
    ))}
  </div>
    )

    
}

export default LoadingPosts