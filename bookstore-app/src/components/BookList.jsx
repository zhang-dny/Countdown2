function BookList({ books }) {
    return (
        <div> 
            <h2>Books</h2>
            {books.map((book, index) => (
                <div key={index}>
                <h3>{book.title}</h3>
                <p>Author: {book.author}</p>
                <p>Price: ${book.price.toFixed(2)}</p>
        </div>
      ))}
    </div>
    )
}

export default BookList;