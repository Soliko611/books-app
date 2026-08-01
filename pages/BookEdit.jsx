const { useState, useEffect } = React

const { Link, useParams, useNavigate } = ReactRouterDOM


import { bookService } from '../services/book.service.js'
import { showSuccessMsg } from '../services/event-bus.service.js'


export function BookEdit() {
	const [book, setBook] = useState(bookService.getEmptyBook())

    const navigate = useNavigate()
    const { id: bookId } = useParams()


    useEffect(() => {
        if (!bookId) return

        bookService.get(bookId)
            .then(setBook)
            
            // .then(book => setbook(book))
    }, [bookId])

//     function handleChange({ target }) {
//         const { value, type, name } = target
//         const val = type === 'number' ? +value : value

//         if (name.include('.')) {
//             const = []
//         setBook(prev => ({
//             ...prev,
//             listPrice: { ...prev.listPrice, amount: val }
//         }))
//     } else {
//         setBook(prev => ({ ...prev, [name]: val }))
//     }
// }
function handleChange({ target }) {
    const { value, name, type } = target
    const val = type === 'number' ? +value : value
    if (name.includes('.')) {
        const [outerKey, innerKey] = name.split('.')
        setBook(prev => ({
            ...prev,
            [outerKey]: { ...prev[outerKey], [innerKey]: val }
        }))
    } else {
        setBook(prev => ({ ...prev, [name]: val }))
    }
}

    
    function onSaveBook(ev) {
        ev.preventDefault()

        bookService.save(book)
            .then(book => {
                showSuccessMsg('book saved')
                navigate('/book')
            })
        }
         return <form onSubmit={onSaveBook} className="book-edit">
        <label htmlFor="title">Title</label>
        <input 
            value={book.title || ''}
            onChange={handleChange}
            id="title"
            name="title"
            type="text" 
            placeholder="Title"/>
            
        <label htmlFor="amount">price</label>
        <input 
            value={book.listPrice.amount || ''}
            onChange={handleChange}
            id="amount"
            name="listPrice.amount"
            type="number" 
            placeholder="Price"/>

        <div>
            <button>Save</button>
            <Link to="/book"><button type="button" >Cancel</button></Link>
        </div>

    </form>

    }
