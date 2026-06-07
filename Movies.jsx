import { useState } from "react";
import "./Movies.css";

function Movies() {

  const [search, setSearch] = useState("");

  const movies = [
    { title: "Avengers Endgame", year: "2019", genre: "Action" },
    { title: "Spider-Man", year: "2021", genre: "Adventure" },
    { title: "Batman", year: "2022", genre: "Action" },
    { title: "Joker", year: "2019", genre: "Drama" },
    { title: "Avatar", year: "2009", genre: "Sci-Fi" },
    { title: "Titanic", year: "1997", genre: "Romance" },
    { title: "Interstellar", year: "2014", genre: "Sci-Fi" },
    { title: "Inception", year: "2010", genre: "Thriller" },
    { title: "Black Panther", year: "2018", genre: "Action" },
    { title: "Iron Man", year: "2008", genre: "Action" }
  ];

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1>🎬 Movie Search App</h1>

      <input
        className="search-box"
        type="text"
        placeholder="Search Movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="movie-grid">

        {filteredMovies.map((movie, index) => (
          <div className="movie-card" key={index}>

            <h2>{movie.title}</h2>

            <p><strong>Year:</strong> {movie.year}</p>

            <p><strong>Genre:</strong> {movie.genre}</p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Movies;