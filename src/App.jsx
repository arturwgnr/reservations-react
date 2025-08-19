import { useState, useEffect } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("");
  const [payment, setPayment] = useState("card");

  const [reservations, setReservations] = useState(() => {
    const stored = localStorage.getItem("reservations");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("reservations", JSON.stringify(reservations));
  }, [reservations]);

  function handleAddReservation() {
    if (!name || !guests) return;

    const newReservation = {
      id: Date.now(),
      name,
      guests,
      payment,
      status: "pending",
    };

    setReservations([...reservations, newReservation]);
    console.log(reservations);

    setName("");
    setGuests("");
    setPayment("card");
  }

  function handleApprove(id) {
    const reservationUpdate = reservations.map((r) =>
      r.id === id ? { ...r, status: "confirmed" } : r
    );

    setReservations(reservationUpdate);
  }

  function handleDeny(id) {
    const reservationUpdate = reservations.map((r) =>
      r.id === id ? { ...r, status: "cancelled" } : r
    );

    setReservations(reservationUpdate);
  }

  function handleHold(id) {
    const reservationsUpdate = reservations.map((r) =>
      r.id === id ? { ...r, status: "pending" } : r
    );

    setReservations(reservationsUpdate);
  }

  return (
    <div className="app">
      <header>
        <h1>🍽️ Restaurant Reservations</h1>
      </header>

      <main>
        <section className="form-section">
          <h2>New Reservation</h2>
          <input
            type="text"
            placeholder="Customer Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Number of people"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          />
          <select
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
            id="payment"
          >
            <option value="card">Card</option>
            <option value="cash">Cash</option>
            <option value="voucher">Voucher</option>
          </select>
          <button onClick={handleAddReservation}>Add Reservation</button>
        </section>

        <section className="list-section">
          <h2>Reservations</h2>
          <ul>
            {reservations.map((r) => (
              <div className="test">
                <li className={r.status} key={r.id}>
                  Name: {r.name} | Guests: {r.guests} | Payment: {r.payment} |
                  Status: {r.status}{" "}
                  <div>
                    <button
                      onClick={() => handleApprove(r.id)}
                      className="aprove"
                    >
                      ✓
                    </button>{" "}
                    <button onClick={() => handleHold(r.id)}>⏱︎</button>
                    <button onClick={() => handleDeny(r.id)} className="deny">
                      X
                    </button>
                  </div>
                </li>
              </div>
            ))}
          </ul>
        </section>
      </main>

      <footer>
        <p>Built with ❤️ in React</p>
      </footer>
    </div>
  );
}
