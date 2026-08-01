const { useState, useEffect } = React
const { Link } = ReactRouterDOM

import { BookDetails } from "../cmps/BookDetails.jsx"
import { BookList } from "../cmps/BookList.jsx"
import { BookFilter } from "../cmps/BookFilter.jsx"

import { bookService } from "../services/book.service.js"
import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service.js'

export function BookIndex() {
  const [books, setBooks] = useState([])
  const [filterBy, setFilterBy] = useState(bookService.getDefaultFilter)

  useEffect(() => {
    loadBooks()
  }, [filterBy]) //[filterBy] every change will render the book

  function loadBooks() {
    return bookService.query(filterBy)
    .then(setBooks)
  }

  function onRemoveBook(bookId) {
    //we remove from storage and after from state(dom?)
    bookService.remove(bookId)
      .then(() => {
        setBooks((prev) => prev.filter((book) => book.id !== bookId))
        onClearFilter()
        showSuccessMsg(`Book ${bookId} deleted`)
      })
      .catch(err => {
        showSuccessMsg(`Couldn't delete Book ${bookId} deleted`)
      })

      }

  function onSetSelectedBook(book) {
    setSelectedBook(book)
  }
  
	function onClearFilter() {
		setFilterBy(bookService.getDefaultFilter())
	}


  if (!books)
    return (
      <div className="loader">
        <img src="./assets/img/loader.svg" alt="A loader." />
      </div>
    )

  return (
    <section className="book-index">
      <h2>Book Collection</h2>

      <BookFilter
       filterBy={filterBy}
        setFilterBy={setFilterBy}
         />

      <BookList
        books={books}
        onRemoveBook={onRemoveBook}
        onSetSelectedBook={onSetSelectedBook}
      />

 <Link to="/book/edit"><button>+</button></Link>
    </section>
  )
}
