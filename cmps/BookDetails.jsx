const { useEffect, useRef } = React

export function BookDetails({ selectedBook, onCloseDetails }) {
    const dialogRef = useRef()

    useEffect(() => {
        if (selectedBook) dialogRef.current.showModal()
        else dialogRef.current.close()
    }, [selectedBook])

    return <dialog onClose={onCloseDetails} ref={dialogRef} closedby="any" className="book-details">
        <h2>{ selectedBook && selectedBook.vendor}</h2>
        <p>{ selectedBook && selectedBook.id}</p>
        <p>{ selectedBook && selectedBook.maxSpeed}</p>

        <button onClick={onCloseDetails}>x</button>
    </dialog>
}