/*

import React, { useState, useEffect } from "react";

function App() {
  const [book, setBook] = useState([]);
  const [form, setForm] = useState({
    name: "",
    author: "",
    genre: "",
    year: "",
  });

  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchBooks = async (q = "") => {
    const res = await fetch(`http://localhost:5000/books?q=${q}`);
    const data = await res.json();
    setBook(data);
  };

  useEffect(() => {
    fetchBooks();
  },[]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await fetch(`http://localhost:5000/books/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch(`http://localhost:5000/books`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setForm({ name: "", author: "", genre: "", year: "" });
    setEditingId(null);
    fetchBooks();
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/books/${id}`, {
      method: "DELETE"
    });
    fetchBooks();
  }


  const handleEdit = (book) => {
    setForm(book);
    setEditingId(book._id);
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    fetchBooks(e.target.value);
  }


  return (
    <div>
      <h1>!!..Library Management..!!</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name ="name"
          placeholder="Enter title of the book"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="author"
          placeholder="Enter author name"
          value={form.author}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="genre"
          placeholder="Enter Genre"
          value={form.genre}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="year"
          placeholder="Enter year"
          value={form.year}
          onChange={handleChange}
          required
        />

        <button type="submit">{editingId ? "Upate Book" : "Add Book"}</button>
      </form>
      <br/>

      <input
        type="text"
        placeholder="enter book to search"
        value={search}
        onChange={handleSearch}
      />

      <table cellPadding="5">
        <tbody>
          {book.length === 0 ? (
            <tr>
              <td colSpan="5">No books found</td>
            </tr>
          ) : (
            book.map((book) => (
              <tr key={book._id}>
                <td>{book.name}</td>
                <td>{book.author}</td>
                <td>{book.genre}</td>
                <td>{book.year}</td>
                <td>
                  <button onClick={() => handleEdit(book)}>Edit</button>
                  <button onClick={() => handleDelete(book._id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );

};

export default App;
*/


import React, { useState, useEffect } from "react";

const [book, setBook] = useState([]);
const [form, setForm] = useState({ title: "", author: "" });
const [editingId, setEditingId] = useState(null);
const [search, setSearch] = useState("");

const fetchBook = async (q = " ") => {
  const res = await fetch(`http://localhost:5000/books/?q=${q}`);
  const data = res.json();
  setForm(data)
}

useEffect(() => {
  fetchBook();
}, []);

const handleSubmit = async (e) => {
  e.preventDefault();

  if (editingId) {
    await fetch(`http://localhost:5000/books/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
  } else {
    await fetch(`http://localhost:5000/books`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    }
    setEditingId(null);
    setForm({ title: "", author: "" });
    fetchBook();
    
  }
}

const handleChange = (e) => {
  setBook({...form,[e.target.name] : e.target.value})
}


const handleDelete = async (id) => {
  await fetch(`http://localhost:5000/books/${id}`, {
    method: "DELETE"
  });
}

const handleEdit = async (book) => {
  await fetch(`http://localhost:5000/books/${id}`);
  setform(book);
  setEditingId(book._id);
} 


const handleSearch = (e) => {
  setSearch(e.target.value);
  fetchBook(e.target.value);
}


