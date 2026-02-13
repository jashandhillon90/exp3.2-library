import React, { useState } from "react";

function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
  ]);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [search, setSearch] = useState("");

  // Add Book
  const addBook = () => {
    if (!title || !author) return;

    const newBook = {
      id: Date.now(),
      title,
      author,
    };

    setBooks([...books, newBook]);
    setTitle("");
    setAuthor("");
  };

  // Remove Book
  const removeBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  // Search Filter
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
      <h1 className="text-4xl font-bold mb-6">
        Library Management System
      </h1>

      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-xl">
        
        {/* Search */}
        <input
          type="text"
          placeholder="Search books..."
          className="w-full border p-2 rounded mb-4"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Add Form */}
        <div className="flex gap-3 mb-4">
          <input
            type="text"
            placeholder="Book Title"
            className="border p-2 rounded w-full"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Author"
            className="border p-2 rounded w-full"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />

          <button
            onClick={addBook}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Add Book
          </button>
        </div>

        {/* Book List */}
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="flex justify-between items-center bg-gray-50 p-3 rounded mb-3"
          >
            <div>
              <h2 className="font-semibold">{book.title}</h2>
              <p className="text-gray-600">by {book.author}</p>
            </div>

            <button
              onClick={() => removeBook(book.id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
