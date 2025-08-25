import React, { useState } from "react";
import './App.css'

const MOCK_BOOKS = [
  {
    title: "Lore",
    author: "Alexandra Bracken",
    branch: "Deichman Stovner",
    floor: 1/1,
    section: "Ung & Fantasi",
    year: "2021"
  },
  {
    title: "Palestina",
    author: "Odd Karsten Tveit",
    branch: "Deichman Stovner",
    floor: 1/1,
    section: "FAG 930",
    year: "2023"
  },
  {
    title: "BARNAS STORE RIM-OG REGLEBOK",
    author: "Tinken Laurantzon",
    branch: "Deichman Stovner",
    floor: 1/1,
    section: "#LÆRNOENYTT",
    year: "2010"
  },

  {
    title: "Kjenner du kjempen?",
    author: "Maranke Rick",
    branch: "Deichman Stovner",
    floor: 1/1,
    section: "LÆR NORSK",
    year: "2009"
  }
];

const App = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selectsection, setSelectedSection] = useState([]);

  const sections = [...new Set(MOCK_BOOKS.map(b => b.section))]

  const searchBooks = (event) => {
    const filtered = MOCK_BOOKS.filter(
      (b) =>
        b.title.toLowerCase().includes(query.toLowerCase()) ||
        b.author.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  };

  const handleEnter = (event) => {
    if (event.key === 'Enter') {
      searchBooks()
    }

  const handlefilters = (section) => {
    setSelectedSection(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section) 
      : [...prev, section]
    );
    
  };
  }

  return (
    <div className="container">
      <h1 className="title">📍 Deichman Book Location Finder</h1>
      <div className="searchBox">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={query}
          onKeyDown={handleEnter}
          onChange={(e) => setQuery(e.target.value)}
          className="input"
        />
        <button onClick={searchBooks} className="button">
          Search
        </button>
      </div>

      <div className="filters">
        <h3>Filter by Section:</h3>
        {sections.map(section => (
          <label key={section}>
            <input
              type="checkbox"
              checked={selectsection.includes(section)}
              onChange={() => handlefilters(sections)}
            /> {section}
          </label>
        ))}
      </div>

      <div className="results">
        {results.map((book, i) => (
          <div key={i} className="card">
            <h2>{book.title}</h2>
            <p>👤 {book.author}</p>
            <p>📍 Branch: {book.branch}</p>
            <p> Floor: {book.floor}</p>
            <p>📚 Section: {book.section}</p>
            <span>År: {book.year}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

