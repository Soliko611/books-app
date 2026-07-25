
export function BookPreview({book}){
    console.log('book is:', book)
    return <article className="book-preview">
        <h2>title: {book.title}</h2>
        <p>price: {book.price}</p>
        <img src={`assets/BooksImages/${book.thumbnail}`} alt={book.title} />
        </article>
}