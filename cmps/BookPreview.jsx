
export function BookPreview({book}){
    return <article className="book-preview">
        <img src={`${book.thumbnail}`} alt={book.title} />
        <p className="item-title">{book.title}</p>
        <p className="item-price">price: {book.listPrice && book.listPrice.amount}</p>
        </article>
}