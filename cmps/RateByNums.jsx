export function RateByNums({ val = 1, onSelect }) {
  const nums = [1, 2, 3, 4, 5]

  return (
    <div className="rate-by-nums">
      {nums.map((num) => (
        <button
          type="button" // חשוב: מונע Submit אקראי לטופס!
          key={num}
          style={{
            fontWeight: num === val ? 'bold' : 'normal',
            backgroundColor: num === val ? '#e0e0e0' : 'transparent',
            margin: '0 2px',
            padding: '5px 10px',
            cursor: 'pointer'
          }}
          onClick={() => onSelect(num)}
        >
          {num}
        </button>
      ))}
    </div>
  )
}