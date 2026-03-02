function Header({ totalTickets }) {
  return (
    <div className="header">
      <h1>BookMyTickets</h1>
      <h3>Total Tickets: {totalTickets}</h3>
    </div>
  );
}

export default Header;