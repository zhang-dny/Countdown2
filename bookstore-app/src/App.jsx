import { useState } from "react";
import './App.css'


const bookData = {
  "fiction": [
    {"title": "The Great Gatsby", "author": "F. Scott Fitzgerald", "price": 10.00},
    {"title": "1984", "author": "George Orwell", "price": 8.50},
    {"title": "The Catcher in the Rye", "author": "J.D. Salinger", "price": 9.80}
  ],
  "non-fiction": [
    {"title": "Sapiens: A Brief History of Humankind", "author": "Yuval Noah Harari", "price": 15.00},
    {"title": "In Cold Blood", "author": "Truman Capote", "price": 12.00},
    {"title": "The Diary of a Young Girl", "author": "Anne Frank", "price": 7.00}
  ],
  "children": [
    {"title": "Charlotte's Web", "author": "E.B. White", "price": 5.00},
    {"title": "The Gruffalo", "author": "Julia Donaldson", "price": 6.00},
    {"title": "Where the Wild Things Are", "author": "Maurice Sendak", "price": 8.00}
  ]
};


function App() {
  const [selectedGenre, setSelectedGenre] = useState("fiction");
  const booksToDisplay = bookData[selectedGenre];

  return (
    <div> 
      <h1>Bookstore1</h1>
      <h2>Select a Genre</h2>

      <button onClick={() => setSelectedGenre("fiction")}>Fiction</button>
      <button onClick={() => setSelectedGenre("non-fiction")}>Non-Fiction</button>
      <button onClick={() => setSelectedGenre("children")}>Children</button>

      <p>Currently viewing: {selectedGenre}</p>
      <h2>Books</h2>
      {booksToDisplay.map((book, index) => (
        <div key={index}>
          <h3>{book.title}</h3>
          <p>Author: {book.title}</p>
          <p>Price: ${book.price.toFixed(2)}</p>
        </div>
      ))}
    </div>
  );
}

export default App
