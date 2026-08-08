import { utilService } from "./util.service.js"
import { storageService } from "./async-storage.service.js"
import { googleBooks } from '../data/google-books.js'

const BOOK_KEY = "bookDB"
_createBooks()

export const bookService = {
  query,
  get,
  remove,
  save,
  getEmptyBook,
  getDefaultFilter,
  getEmptyReview,
	addReview,
	removeReview,
  getGoogleBooks,
    addGoogleBook,
    getFilterFromSearchParams,
  // getPriceStats,
  // getCategoryStats,
}
// For Debug (easy access from console):
window.bs = bookService

function query(filterBy = {}) {
  return storageService.query(BOOK_KEY).then((books) => {
    if (filterBy.title) {
      const regExp = new RegExp(filterBy.title, "i")
      books = books.filter((book) => regExp.test(book.title))
    }
    const minPrice = typeof filterBy.listPrice === 'object' 
      ? filterBy.listPrice.amount 
      : filterBy.listPrice

    if (minPrice) {
      books = books.filter(
        (book) => book.listPrice && book.listPrice.amount >= minPrice
      )}

    if (filterBy.author) {
      const regExp = new RegExp(filterBy.author, "i")
      books = books.filter(
        (book) => book.authors && book.authors[0] && regExp.test(book.authors[0])
      )
    }
    if (filterBy.publishDate) {
      books = books.filter((book) => book.publishedDate >= filterBy.publishDate)
    }

    if (filterBy.pageCount) {
      books = books.filter((book) => book.pageCount <= filterBy.pageCount)
    }

    if (filterBy.language) {
      books = books.filter((book) => book.language === filterBy.language)
    }

    if (filterBy.category) {
      books = books.filter((book) => book.categories && book.categories[0] === filterBy.category)
    }

    return books
  })
}

function get(bookId) {
  return storageService.get(BOOK_KEY, bookId).then((book) => {
    book = _setNextPrevBookId(book)
    return book
  })
}

function remove(bookId) {
  return storageService.remove(BOOK_KEY, bookId)
}

function save(book) {
  if (book.id) {
    return storageService.put(BOOK_KEY, book)
  } else {
    return storageService.post(BOOK_KEY, book)
  }
}
function getEmptyBook(title = "", amount = 0, author = "") {
  return {
    title,
    authors: author ? [author] : [],
    listPrice: {
      amount,
      currencyCode: "EUR",
      isOnSale: false,
    },
  }
}

function getDefaultFilter() {
  return {
    title: "",
    listPrice: {
      amount: 0,
    },
    author: "",
    publishDate: 0,
    pageCount: 0,
    language: "",
    category: "",
  }
}

function getFilterFromSearchParams(searchParams) {
    const defaultFilter = getDefaultFilter()
    const filterBy = {}

    for (const field in defaultFilter) {
        filterBy[field] = searchParams.get(field) || ''
    }
    return filterBy
}

// function getPriceStats() {
//   return storageService.query(BOOK_KEY).then((books) => {
//     const bookCountByPriceMap = _getBookCountByPriceMap(books)
//     const data = Object.keys(bookCountByPriceMap).map((priceName) => ({
//       title: priceName,
//       value: bookCountByPriceMap[priceName],
//     }))
//     return data
//   })
// }

// function getCategoryStats() {
//   return storageService.query(BOOK_KEY).then((books) => {
//     const bookCountByCategoryMap = _getBookCountByCategoryMap(books)
//     const data = Object.keys(bookCountByCategoryMap).map((category) => ({
//       title: category,
//       value: Math.round(
//         (bookCountByCategoryMap[category] / books.length) * 100,
//       ),
//     }))
//     return data
//   })
// }
function _createBooks() {
  let books = utilService.loadFromStorage(BOOK_KEY)

  const ctgs = ["Love", "Fiction", "Poetry", "Computers", "Religion"]
  if (!books || !books.length) {
    books = []
    for (let i = 0; i < 20; i++) {
      const book = {
        id: utilService.makeId(),
        title: utilService.makeLorem(2),
        subtitle: utilService.makeLorem(4),
        authors: [utilService.makeLorem(1)],
        publishedDate: utilService.getRandomIntInclusive(1950, 2024),
        description: utilService.makeLorem(20),
        pageCount: utilService.getRandomIntInclusive(20, 600),
        categories: [
          ctgs[utilService.getRandomIntInclusive(0, ctgs.length - 1)],
        ],
        thumbnail: `http://coding-academy.org/books-photos/${i + 1}.jpg`,
        language: "en",
        listPrice: {
          amount: utilService.getRandomIntInclusive(80, 500),
          currencyCode: "EUR",
          isOnSale: Math.random() > 0.7,
        },
      }
      books.push(book)
    }
    utilService.saveToStorage(BOOK_KEY, books)
  }
}
function _createBook(title, amount = 250, author) {
  const book = getEmptyBook(title, amount, author)
  book.id = utilService.makeId()
  return book
}

function getGoogleBooks(searchTxt) {
    const regex = new RegExp(searchTxt, 'i')
    const books = 
        googleBooks.items.filter(book => 
            regex.test(book.volumeInfo.title))

    return Promise.resolve(books)
}

function addGoogleBook(googleBook) {
    const { title, description, authors, publishedDate, categories, pageCount, language, imageLinks } = googleBook.volumeInfo
    const { thumbnail } = imageLinks

    const book = {
        title,
        subtitle: utilService.makeLorem(5),
        authors,
        publishedDate: publishedDate.slice(0, 4),
        description,
        pageCount,
        categories,
        thumbnail,
        language,
        listPrice: {
            amount: utilService.getRandomIntInclusive(30, 260),
            currencyCode: 'USD',
            isOnSale: Math.random() > 0.5 ? true : false,
        }
    }
    return save(book)
}

function _setNextPrevBookId(book) {
  return storageService.query(BOOK_KEY).then((books) => {
    const bookIdx = books.findIndex((currBook) => currBook.id === book.id)
    const nextBook = books[bookIdx + 1] ? books[bookIdx + 1] : books[0]
    const prevBook = books[bookIdx - 1]
      ? books[bookIdx - 1]
      : books[books.length - 1]
    book.nextBookId = nextBook.id
    book.prevBookId = prevBook.id
    return book
  })
}
function getEmptyReview() {
	return {
		fullname: '',
		rating: '',
		readAt: '',
	}
}

function addReview(bookId, review) {
	review.id = utilService.makeId()
	return get(bookId)
		.then(book => {
			if (book.reviews) book.reviews.push(review)
			else book.reviews = [review]
			return book
		})
		.then(book => storageService.put(BOOKS_KEY, book))
}

function removeReview(bookId, reviewId) {
	return get(bookId).then(book => {
		book.reviews = book.reviews.filter(review => review.id !== reviewId)
		return storageService.put(BOOKS_KEY, book)
	})
}

// function _getBookCountByPriceMap(books) {
//   const bookCountByPriceMap = books.reduce(
//     (map, book) => {
//       if (book.listPrice.amount < 80) map.cheap++
//       else if (book.listPrice.amount < 150) map.normal++
//       else map.expensive++
//       return map
//     },
//     { cheap: 0, normal: 0, expensive: 0 },
//   )
//   return bookCountByPriceMap
// }

// function _getBookCountByCategoryMap(books) {
//   const bookCountByCategoryMap = books.reduce((map, book) => {
//     if (!map[book.title]) map[book.title] = 0
//     map[book.title]++
//     return map
//   }, {})
//   return bookCountByCategoryMap
// }
