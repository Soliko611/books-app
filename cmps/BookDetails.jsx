const { useState, useEffect ,useRef} = React
const { Link } = ReactRouterDOM
const { useParams, useNavigate } = ReactRouter

import { bookService } from '../services/book.service.js'
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service.js'

import{addReview} from '../cmps/addReview.jsx'
import { ReviewList } from '../cmps/ReviewList.jsx'

import { LongTxt } from '../cmps/LongTxt.jsx'

import { Loader } from '../cmps/Loader.jsx'

export function BookDetails() {
  const [book, setBook] = useState(null)
  
  const [ isLoading, setIsLoading ] = useState(true)

  const {id: bookId} = useParams()
  const navigate = useNavigate()
  
  const dialogRef = useRef(null)

  useEffect(() => {
    setIsLoading(true)

    bookService.get(bookId)
    .then(book => setBook(book))
    .catch(err => console.log(err))
            .finally(() => setIsLoading(false))
  },[bookId])

  useEffect(() => {
    if (book && dialogRef.current) {
      dialogRef.current.showModal()
    }
  }, [book])

  function onCloseDetails() {
    if (dialogRef.current) {
      dialogRef.current.close()
    }
    navigate('/book')
  }

    if (!book || isLoading) return <Loader />

  function difficulty() {
    if (book.pageCount < 100) return "Light Reading"
    else if (book.pageCount >= 500) return "Serious Reading"
    else return "Descent Reading"
  }
  function currency() {
    switch (book.listPrice.currencyCode) {
      case "USD":
        return "$"
      case "ILS":
        return "₪"
      case "EUR":
        return "€"
      default:
        return ""
    }
  }
  function priceClass() {
    const classList = ["price"]
    const { amount } = book.listPrice

    if (amount > 150) classList.push("red")
    if (amount > 20) classList.push("green")

    return classList.join(" ")
  }
  
	function onAddReview(reviewToAdd) {
		console.log('review to add', reviewToAdd)
		bookService.addReview(bookId, reviewToAdd)
			.then(updatedBook => {
				setBook(updatedBook)
				showSuccessMsg('Review saved successfully')
			})
			.catch(err => {
				console.log('err:', err)
				showErrorMsg('Error saving review')
			})
	}

	function onRemoveReview(reviewId) {
		bookService.removeReview(bookId, reviewId)
			.then(updatedBook => {
				setBook(updatedBook)
				showSuccessMsg('Review deleted successfully')
			})
			.catch(err => {
				console.log('err:', err)
				showErrorMsg('Error deleting review')
				navigate('/book')
			})
	}

  return (
    <dialog ref={dialogRef} onClose={onCloseDetails}>

        <div className="book-details-dialog">
          <section className="book-details-image-container">
            <img src={book.thumbnail} alt={book.title} />
          </section>

          <section className="book-details-container">
            <section className="book-main-info-container">
              <h2>{ book.title}</h2>
              <h3>{book.subtitle}</h3>
              <span className="author">{book.authors.join()}</span>

              <section className="book-details-info">
                <span className="book-release-date">
                  <span className="release-date">
                    {book.publishedDate}
                  </span>
                </span>
                <span className="book-page-count">
                  <span className="page-count">
                    {book.pageCount} ({difficulty()})
                  </span>
                </span>
                <span className="book-main-category">
                  <span className="tag main-category">
                    {book.categories[0]}
                  </span>
                </span>
              </section>
            </section>

            <section className="book-description-container">
              <h3>Description</h3>
              <p className="book-description">{book.description}</p>
            </section>

            <section className="book-metadata-container">
              <span className="book-categories">
                <h3>Categories</h3>
                { book.categories.map((categorie, idx) => {
                    return (
                      <span className="tag book-lang-tag" key={categorie + idx}>
                        {categorie}
                      </span>
                    )
                  })}
              </span>
              <span className="book-language">
                <h3>Languge</h3>
                <span className="tag book-lang-tag">
                  {book.language}
                </span>
              </span>
              <div className="book-price">
                <span className={priceClass()}>
                  <span className="book-price-currency">{currency()}</span>
                  {book.listPrice.amount}
                </span>
                {book.listPrice.isOnSale && (
                  <span
                    className={`tag book-on-sale-tag ${book.listPrice.isOnSale && "sale"}`}
                  >
                    On Sale
                  </span>
                )}
              </div>
            </section>
          </section>

          {book.ageStatus === "Vintage" ? (
            <span className="splash">Vintage</span>
          ) : book.ageStatus === "New" ? (
            <span className="splash">New</span>
          ) : (
            ""
          )}
          <span className="close-button" onClick={onCloseDetails}>
            Close
          </span>
          
          <span className="actions">
        <Link to={`/book/${book.prevBookId}`} ><button>Prev</button></Link>

        <Link to={`/book/${book.nextBookId}`} ><button>Next</button></Link>
        <span> | </span>
        <Link to="/book"><button>Back</button></Link>
          </span>
        </div>

			<section className="reviews">
				<h4>Reviews:</h4>
				 
                <ReviewList 
                    reviews={book.reviews} 
                    onAddReview={onAddReview} 
                    onRemoveReview={onRemoveReview} />
			</section> 
    </dialog>
  )
}
