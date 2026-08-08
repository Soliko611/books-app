export function RateBySelect({ val = 1, onSelect }) {
  return (
    <select 
      value={val} 
      onChange={(ev) => onSelect(+ev.target.value)}
      className="rate-by-select"
    >
      <option value="1">1 - Poor</option>
      <option value="2">2 - OK</option>
      <option value="3">3 - Good</option>
      <option value="4">4 - Very Good</option>
      <option value="5">5 - Excellent</option>
    </select>
  )
}