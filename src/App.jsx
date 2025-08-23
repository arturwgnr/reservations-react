import { useState, useEffect } from "react";
import ReservationForm from "./components/ReservationForm";
import ReservationList from "./components/ReservationList";
import "./index.css";

export default function App() {
  const [reservations, setReservations] = useState(() => {
    const stored = localStorage.getItem("reservations");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("reservations", JSON.stringify(reservations));
  }, [reservations]);

  const [filter, setFilter] = useState("all");

  const filteredReservations = reservations.filter((r) => {
    if (filter === "all") return true;
    return r.status === filter;
  });

  function handleAddReservation(newReservation) {
    setReservations([...reservations, newReservation]);
  }

  function handleApprove(id) {
    setReservations(
      reservations.map((r) => (r.id === id ? { ...r, status: "confirmed" } : r))
    );
  }

  function handleDeny(id) {
    setReservations(
      reservations.map((r) => (r.id === id ? { ...r, status: "cancelled" } : r))
    );
  }

  function handleHold(id) {
    setReservations(
      reservations.map((r) => (r.id === id ? { ...r, status: "pending" } : r))
    );
  }

  return (
    <div className="app">
      <header>
        <h1>🍽️ Restaurant Reservations</h1>
      </header>

      <main>
        <ReservationForm onAddReservation={handleAddReservation} />
        <ReservationList
          reservations={filteredReservations}
          onApprove={handleApprove}
          onDeny={handleDeny}
          onHold={handleHold}
          onFilterChange={setFilter}
        />
      </main>
    </div>
  );
}
