import React from 'react'

const genres = ['All', 'Action', 'Drama', 'Comedy', 'Horror', 'Romance']

export default function Filters({ query, onQuery, genre, onGenre }) {
  return (
    <div className="filters">
      <input
        className="search"
        placeholder="Search movies..."
        value={query}
        onChange={e => onQuery(e.target.value)}
      />

      <select value={genre} onChange={e => onGenre(e.target.value)}>
        {genres.map(g => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>
    </div>
  )
}