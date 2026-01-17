import React, { useEffect, useState } from "react";
import "./App.css";
import MovieCard from "./component/movieCard";
import api from "./config/axios-wrapper";

const App = () => {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await api.get("/shows");
        setMovies(response.data);
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };
    fetchMovies();
  }, []);

  const filteredMovies = movies.filter(movie =>
    movie.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="parent">
  <h1 className="main-heading">React Movie Explorer</h1>

      <input
        type="text"
        className="search-box"
        placeholder="Search movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="card-container">
        <MovieCard movies={filteredMovies} />
      </div>
    </div>
  );
};

export default App;