function BookList({ books, addToBasket }) {
    return (
        <div> 
            <h2>Books</h2>
            {books.map((book, index) => (
                <div key={index}>
                <h3>{book.title}</h3>
                <p>Author: {book.author}</p>
                <p>Price: ${book.price.toFixed(2)}</p>
                <button onClick={() => addToBasket(book)}>Add to Basket</button>
        </div>
      ))}
    </div>
    )
}

export default BookList;