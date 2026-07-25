const { useEffect, useRef } = React

export function BookDetails({ selectedBook, onCloseDetails }) {
  const dialogRef = useRef()

  useEffect(() => {
    if (selectedBook) dialogRef.current.showModal()
    else dialogRef.current.close()
  }, [selectedBook])

  return (
    <dialog
      onClose={onCloseDetails}
      ref={dialogRef}
      closedby="any"
      className="book-details"
    >
      {selectedBook && (
        <img src={selectedBook.thumbnail} alt={selectedBook.title} />
      )}
      <h2>{selectedBook && selectedBook.title}</h2>
      <p>{selectedBook && selectedBook.subtitle}</p>

      <p>
        {" "}
        <strong>Authors:</strong> {selectedBook && selectedBook.authors}
      </p>
      <p>
        <strong>Categories:</strong> {selectedBook && selectedBook.categories}
      </p>
      <p>
        <strong>Language:</strong> {selectedBook && selectedBook.language}
      </p>

      <button onClick={onCloseDetails}>x</button>
    </dialog>
  )
}
