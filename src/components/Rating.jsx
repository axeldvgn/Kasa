function Rating({ rating }) {
  const stars = [1, 2, 3, 4, 5]

  return (
    <div className="rating" role="img" aria-label={`Note : ${rating} sur 5`}>
      {stars.map((star) => (
        <svg
          key={star}
          className={star <= Number(rating) ? 'rating_star rating_star_active' : 'rating_star'}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 1.5l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.6 5.6 21.1 7 14l-5.3-5 7.2-.9L12 1.5z" />
        </svg>
      ))}
    </div>
  )
}

export default Rating
