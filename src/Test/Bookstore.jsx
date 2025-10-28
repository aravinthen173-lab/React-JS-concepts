import React, { useState } from "react";

const initialBooks = [
  { id: 1, title: "1984", author: "George Orwell", genre: "Dystopian", year: 1949 },
  { id: 2, title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", year: 1937 },
  { id: 3, title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Classic", year: 1960 },
];

const genres = ["All", "Dystopian", "Fantasy", "Classic", "Science Fiction", "Non-Fiction"];

export default function BookStore() {
  const [books, setBooks] = useState(initialBooks);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterGenre, setFilterGenre] = useState("All");
  const [filterYear, setFilterYear] = useState("All");
  const [editingBook, setEditingBook] = useState(null);
  const [form, setForm] = useState({ title: "", author: "", genre: "Dystopian", year: "" });

  const uniqueYears = ["All", ...Array.from(new Set(books.map((b) => b.year))).sort((a, b) => b - a)];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.author || !form.genre || !form.year) {
      alert("Please fill all fields");
      return;
    }
    if (editingBook) {
      setBooks((books) =>
        books.map((b) => (b.id === editingBook.id ? { ...editingBook, ...form, year: Number(form.year) } : b))
      );
      setEditingBook(null);
    } else {
      const newBook = {
        id: Date.now(),
        title: form.title,
        author: form.author,
        genre: form.genre,
        year: Number(form.year),
      };
      setBooks((books) => [...books, newBook]);
    }
    setForm({ title: "", author: "", genre: "Dystopian", year: "" });
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setForm({ title: book.title, author: book.author, genre: book.genre, year: book.year.toString() });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      setBooks((books) => books.filter((b) => b.id !== id));
    }
  };

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = filterGenre === "All" || book.genre === filterGenre;
    const matchesYear = filterYear === "All" || book.year === Number(filterYear);
    return matchesSearch && matchesGenre && matchesYear;
  });

  return (
    <div className="container py-4">
      <h1 className="mb-4 text-center">📚 Library / Book Store Management</h1>

      {/* Search and Filters */}
      <div className="row mb-4">
        <div className="col-md-5 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search by title or author"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-md-4 mb-2">
          <select className="form-select" value={filterGenre} onChange={(e) => setFilterGenre(e.target.value)}>
            {genres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <select className="form-select" value={filterYear} onChange={(e) => setFilterYear(e.target.value)}>
            {uniqueYears.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Book Form */}
      <form onSubmit={handleSubmit} className="card p-3 mb-4 shadow-sm">
        <h5 className="mb-3">{editingBook ? "Edit Book" : "Add New Book"}</h5>
        <div className="row">
          <div className="col-md-6 mb-3">
            <input
              type="text"
              name="title"
              className="form-control"
              placeholder="Title"
              value={form.title}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6 mb-3">
            <input
              type="text"
              name="author"
              className="form-control"
              placeholder="Author"
              value={form.author}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6 mb-3">
            <select name="genre" className="form-select" value={form.genre} onChange={handleChange}>
              {genres.filter((g) => g !== "All").map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-6 mb-3">
            <input
              type="number"
              name="year"
              className="form-control"
              placeholder="Year"
              value={form.year}
              onChange={handleChange}
              min="0"
            />
          </div>
        </div>
        <div>
          <button type="submit" className="btn btn-primary me-2">
            {editingBook ? "Update Book" : "Add Book"}
          </button>
          {editingBook && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setEditingBook(null);
                setForm({ title: "", author: "", genre: "Dystopian", year: "" });
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Book List */}
      <h5 className="mb-3">Books List ({filteredBooks.length})</h5>
      {filteredBooks.length === 0 ? (
        <p className="text-muted">No books found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Genre</th>
                <th>Year</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBooks.map((book) => (
                <tr key={book.id}>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.genre}</td>
                  <td>{book.year}</td>
                  <td>
                    <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(book)}>
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(book.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
