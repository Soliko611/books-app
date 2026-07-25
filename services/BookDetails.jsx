import { useEffect, useState } from 'react'
import { bookService } from '../services/book.service.js'

export function BookDetails({bookId, onBack}){
    useEffect(( bookId => {
        bookService.get(bookId)
        .then(setBook)
    },[bookId]))

    return(
        <section className='book-details'>
            <h2>{book.title}</h2>
            <h3>Author: {book.author}</h3>
            <p>Price: ${book.price}</p>
            <p>Book ID: {book.id}</p>

            <button onClick={onBack}>Back to list</button>
        </section>
    )
}