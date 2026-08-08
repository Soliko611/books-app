export function RateByStars({ val = 1, onSelect }) {
  const stars = [1, 2, 3, 4, 5]

  return (
    <div className="rate-by-stars">
      {stars.map((star) => (
        <span
          key={star}
          style={{
            cursor: 'pointer',
            color: star <= val ? 'gold' : 'gray',
            fontSize: '1.5rem',
          }}
          onClick={() => onSelect(star)}
        >
          ★
        </span>
      ))}
    </div>
  )
}