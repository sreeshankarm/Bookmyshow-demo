import React from "react";
import MovieCard from "./MovieCard";

export default function MovieList({ movies, onBook }) {
  if (!movies.length)
    return <p className="empty">No movies match your search.</p>;
  return (
    <section className="movie-grid">
      {movies.map((m) => (
        <MovieCard key={m.id} movie={m} onBook={() => onBook(m)} />
      ))}
    </section>
  );
}
