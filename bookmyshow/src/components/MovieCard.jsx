import React from "react";
import { useNavigate } from "react-router-dom";

export default function MovieCard({ movie, onBook }) {
  return (
    <article className="card">
      <div
        className="poster"
        style={{ backgroundImage: `url(${movie.image})` }}
      />
      <div className="card-body">
        <h3 className="title">{movie.title}</h3>
        <p className="meta">
          {movie.genre} • {movie.duration} mins
        </p>
        <div className="card-actions">
          {/* <button className="btn" 
          onClick={onBook}
          >Book</button> */}
          <button className="btn" onClick={() => onBook(movie)}>
            Seat Builder
          </button>

          <button className="btn ghost">Details</button>
        </div>
      </div>
    </article>
  );
}
