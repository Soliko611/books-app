const { Link } = ReactRouterDOM
import { BookPreview } from "./BookPreview.jsx"

export function BookList({ books, onRemoveBook }) {
  return (
    <section>
      <ul className="book-list">
        {books.map((book) => (
          <li key={book.id} className="book-item">
            <BookPreview book={book} />

            <div className="actions">
              <Link to={`/book/${book.id}`}>
                <button className="btn-details">Details</button>
              </Link>
              <Link to={`/book/edit/${book.id}`}>
                <button className="btn-details">Edit</button>
              </Link>
              <button
                onClick={() => onRemoveBook(book.id)}
                className="btn-remove"
              >
                x
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
