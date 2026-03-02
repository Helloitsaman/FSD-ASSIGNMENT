import { useState } from "react";
import Header from "./components/Header";
import MovieList from "./components/MovieList";
import BookingCart from "./components/BookingCart";
import "./App.css";

function App() {

  const movies = [
    { id: 1, title: "Dhurandar", price: 300 },
    { id: 2, title: "Batman", price: 250 },
    { id: 3, title: "O Romeo", price: 200 },
    { id: 4, title: "The Penguin", price: 280 }
  ];

  const [bookings, setBookings] = useState([]);

  function addBooking(movie) {
    setBookings([...bookings, movie]);
  }

  function removeBooking(index) {
    const updated = bookings.filter((_, i) => i !== index);
    setBookings(updated);
  }

  function buyTickets() {
    alert("Tickets Purchased Successfully!");
    setBookings([]);
  }

  return (
    <div className="app-container">
      <Header totalTickets={bookings.length} />
      <MovieList movies={movies} addBooking={addBooking} />
      <BookingCart
        bookings={bookings}
        removeBooking={removeBooking}
        buyTickets={buyTickets}
      />
    </div>
  );
}

export default App;