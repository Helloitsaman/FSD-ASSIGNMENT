function BookingCart({ bookings, removeBooking, buyTickets }) {
  const totalAmount = bookings.reduce(
    (sum, movie) => sum + movie.price,
    0
  );

  return (
    <div className="section">
      <h2>Your Bookings</h2>

      {bookings.length === 0 && <p>No tickets booked</p>}

      {bookings.map((movie, index) => (
        <div key={index} className="card">
          <p>{movie.title} - ₹{movie.price}</p>
          <button onClick={() => removeBooking(index)}>
            Remove
          </button>
        </div>
      ))}

      {bookings.length > 0 && (
        <>
          <h3>Total Amount: ₹{totalAmount}</h3>
          <button onClick={buyTickets}>
            Buy All Tickets
          </button>
        </>
      )}
    </div>
  );
}

export default BookingCart;