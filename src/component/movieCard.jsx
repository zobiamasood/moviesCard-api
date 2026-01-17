import React from "react";
import "../App.css";

const MovieCard = ({ movies }) => {
  return (
    <>
      {movies.map(movie => (
        <div className="card" key={movie.id}>
          <img
            src={movie.image?.medium}
            alt={movie.name}
            className="movie-img"
          />
          <h2>{movie.name}</h2>
          <p><strong>Rating:</strong> {movie.rating?.average || "N/A"}</p>
          <p><strong>Genre:</strong> {movie.genres.join(", ")}</p>
        </div>
      ))}
    </>
  );
};

export default MovieCard;