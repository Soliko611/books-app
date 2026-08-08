import { bookService } from "../services/book.service.js"

// import { StarRating } from "./StarRating.jsx"
import { RateByStars } from "./RateByStars.jsx"
import { RateByNums } from "./RateByNums.jsx"
import { RateBySelect } from "./RateBySelect.jsx"

const { useState } = React

export function AddReview({ onAddReview }) {
	const [reviewToEdit, setReviewToEdit] = useState(bookService.getEmptyReview())
  const [cmpType, setCmpType] = useState("RateByStars") //'stars' or 'select' or 	'nums'

  function onSetRating(rating) {
    setReviewToEdit((prevReview) => ({ ...prevReview, rating }))
  }
function handleChange({ target }) {
    const field = target.name
    let value = target.value

    if (target.type === "number" || target.type === "range") {
      value = +value || ""
    } else if (target.type === "checkbox") {
      value = target.checked
    }

    setReviewToEdit((prevReview) => ({ ...prevReview, [field]: value }))
  }
  function onSaveReview(ev) {
    ev.preventDefault()
    onAddReview(reviewToEdit)
  }
  

  const { fullname, readAt } = reviewToEdit
  return (
    <form className="add-review" onSubmit={onSaveReview}>
      <label htmlFor="fullname">Full Name:</label>
      <input
        onChange={handleChange}
        value={fullname}
        type="text"
        name="fullname"
        id="fullname"
        required
      />

      <label htmlFor="readAt">Read At:</label>
      <input
        onChange={handleChange}
        value={readAt}
        type="date"
        name="readAt"
        id="readAt"
        required
      />
    <label>Rating Type:</label>
      <select value={cmpType} onChange={(ev) => setCmpType(ev.target.value)}>
        <option value="RateByStars">Stars</option>
        <option value="RateBySelect">Select Box</option>
        <option value="RateByNums">Numbers</option>
      </select>
	  <DynamicRateCmp
        cmpType={cmpType}
        val={rating}
        onSelect={onSetRating}
      />

     <button>Save Review</button>
    </form>
  )
}
export function DynamicRateCmp(props) {
  const cmpMap = {
    RateByStars: <RateByStars {...props} />,
    RateBySelect: <RateBySelect {...props} />,
    RateByNums: <RateByNums {...props} />,
  }

  return cmpMap[props.cmpType] || <RateByStars {...props} />
}