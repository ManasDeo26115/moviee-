function SkeletonGrid({ count = 8 }) {
  return (
    <div className="movie-grid">
      {Array.from({ length: count }, (_, index) => (
        <div className="skeleton-card" key={index}>
          <div className="skeleton-poster" />
          <div className="skeleton-line skeleton-title" />
          <div className="skeleton-line" />
        </div>
      ))}
    </div>
  )
}

export default SkeletonGrid
