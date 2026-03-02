import MovieCard from "./MovieCard";

function MovieList({ movies, addBooking }) {
  return (
    <div className="section">
      <h2>Now Showing</h2>
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          addBooking={addBooking}
        />
      ))}
    </div>
  );
}

export default MovieList;