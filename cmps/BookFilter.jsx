import { bookService } from "../services/book.service"

const { useState, useEffect } = React

export function BookFilter({ filterBy, setFilterBy }) {
  const [filterByToEdit, setFilterByToEdit] = useState(filterBy)

  useEffect(() => {
    setFilterBy(filterByToEdit)
  }, [filterByToEdit])

  function handleChange({ target }) {
    const { type, value, name } = target
    setFilterByToEdit((prev) => ({
      ...prev,
      [name]: type === "number" ? +value : value,
    }))
  }
  
    function clearFilter() {
        setFilterByToEdit(bookService.getDefaultFilter())
    }


  return (
    <section>
      <form className="book-filter">
        <fieldset>
          <legend>Filter Options</legend>
          <input
            type="text"
            name="title"
            placeholder="title"
            onChange={handleChange}
            value={filterByToEdit.title}
            placeholder="Title"
            className="title-filter"
          />
          <input
            type="number"
            name="listPrice"
            placeholder="price"
            onChange={handleChange}
            value={filterByToEdit.listPrice || ""}
            className="price-filter"
          />

          <input
            type="text"
            name="author"
            onChange={handleChange}
            value={filterByToEdit.author || ""}
            placeholder="Author"
            className="author-filter"
          />
          <input
            type="number"
            name="publishDate"
            onChange={handleChange}
            value={filterByToEdit.publishDate || ""}
            placeholder="Publish Date"
            className="publish-date-filter"
          />
          <input
            type="number"
            name="pageCount"
            onChange={handleChange}
            value={filterByToEdit.pageCount || ""}
            placeholder="Page Count"
            className="page-count-filter"
          />
          <select
            name="language"
            onChange={handleChange}
            value={filterByToEdit.language}
          >
            <option value="">All Languages</option>
            <option value="en">English</option>
            <option value="he">Hebrew</option>
            <option value="fr">French</option>
          </select>
          <select
            name="category"
            onChange={handleChange}
            value={filterByToEdit.category}
          >
            <option value="">All Catergories</option>
            <option value="Love">Love</option>
            <option value="Fiction">Fiction</option>
            <option value="Poetry">Poetry</option>
            <option value="Computers">Computers</option>
            <option value="Religion">Religion</option>
          </select>
        </fieldset>
      </form>
    </section>
  )
}
