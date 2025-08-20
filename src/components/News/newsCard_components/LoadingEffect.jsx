const LoadingEffect = () => {
    return(
  Array.from({ length: 7 }).map((_, index) => (
    <div key={index} className="flex items-center gap-3 animate-pulse">
      <div className="w-14 h-14 bg-gray-200 rounded-lg" />
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-1/3" />
      </div>
      <div className="w-6 h-6 bg-gray-200 rounded-full" />
    </div>
  ))

    )
}

export default LoadingEffect