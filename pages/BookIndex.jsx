const { useState, useEffect } = React

import { bookList } from '../services/BookList.jsx'

import { bookService } from '../services/book.service.js'

export function BookIndex(){
    const [book, setBooks ] = useState([])//why we do []
    const [filterBy, setFilterBy] = useState(bookService.getDefaultFilter)
    const [selectedBook, setSelectedBook] = useState(null)//why null?

    useEffect(()=>{
        loadBooks()
    },[filterBy])//[filterBy] every change will render the book

    function loadBooks(){
        return bookService.query(filterBy)
                .then(books => setBooks(books))
    }

    function onRemoveBook(bookId){
        //we remove from storage and after from state(dom?)
        bookService.remove(bookId)
        .then(()=> setBooks(prev =>
            prev.filter(book => book.id !== bookId))) 
    }



    if (!books) return <div>Loading...</div>

    return <section className="book-index">
            <h2>Book Collection</h2>
            
        
    </section>
} 