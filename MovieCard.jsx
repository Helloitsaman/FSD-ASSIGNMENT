function MovieCard({ movie, addBooking }) {
  return (
    <div className="card">
      <h3>{movie.title}</h3>
      <p>Price: ₹{movie.price}</p>
      <button onClick={() => addBooking(movie)}>
        Book Now
      </button>
    </div>
  );
}

export default MovieCard;