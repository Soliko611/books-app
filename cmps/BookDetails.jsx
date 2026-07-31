const { useEffect, useRef } = React

export function BookDetails({ selectedBook, onCloseDetails }) {
  const dialogRef = useRef()

  useEffect(() => {
    if (selectedBook) dialogRef.current.showModal()
    else dialogRef.current.close()
  }, [selectedBook])

  function difficulty() {
    if (selectedBook.pageCount < 100) return "Light Reading"
    else if (selectedBook.pageCount >= 500) return "Serious Reading"
    else return "Descent Reading"
  }
  function currency() {
    switch (selectedBook.listPrice.currencyCode) {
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
    const { amount } = selectedBook.listPrice

    if (amount > 150) classList.push("red")
    if (amount > 20) classList.push("green")

    return classList.join(" ")
  }

  return (
    <dialog onClose={onCloseDetails} ref={dialogRef} closedby="any">
      {selectedBook && (
        <div className="book-details-dialog">
          <section className="book-details-image-container">
            <img src={selectedBook.thumbnail} alt={selectedBook.title} />
          </section>

          <section className="book-details-container">
            <section className="book-main-info-container">
              <h2>{selectedBook && selectedBook.title}</h2>
              <h3>{selectedBook && selectedBook.subtitle}</h3>
              <span className="author">{selectedBook.authors.join()}</span>

              <section className="book-details-info">
                <span className="book-release-date">
                  <span className="release-date">
                    {selectedBook.publishedDate}
                  </span>
                </span>
                <span className="book-page-count">
                  <span className="page-count">
                    {selectedBook.pageCount} ({difficulty()})
                  </span>
                </span>
                <span className="book-main-category">
                  <span className="tag main-category">
                    {selectedBook.categories[0]}
                  </span>
                </span>
              </section>
            </section>

            <section className="book-description-container">
              <h3>Description</h3>
              <p className="book-description">{selectedBook.description}</p>
            </section>

            <section className="book-metadata-container">
              <span className="book-categories">
                <h3>Categories</h3>
                {selectedBook &&
                  selectedBook.categories.map((categorie, idx) => {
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
                  {selectedBook.language}
                </span>
              </span>
              <div className="book-price">
                <span className={priceClass()}>
                  <span className="book-price-currency">{currency()}</span>
                  {selectedBook.listPrice.amount}
                </span>
                {selectedBook.listPrice.isOnSale && (
                  <span
                    className={`tag book-on-sale-tag ${selectedBook.listPrice.isOnSale && "sale"}`}
                  >
                    On Sale
                  </span>
                )}
              </div>
            </section>
          </section>

          {selectedBook.ageStatus === "Vintage" ? (
            <span className="splash">Vintage</span>
          ) : selectedBook.ageStatus === "New" ? (
            <span className="splash">New</span>
          ) : (
            ""
          )}
          <span className="close-button" onClick={onCloseDetails}>
            Close
          </span>
        </div>
      )}
    </dialog>
  )
}
