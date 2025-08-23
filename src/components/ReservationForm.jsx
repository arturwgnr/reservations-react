// src/components/ReservationForm.jsx
import { useState } from "react";

export default function ReservationForm({ onAddReservation }) {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("");
  const [payment, setPayment] = useState("card");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !guests) return;

    const newReservation = {
      id: Date.now(),
      name,
      guests,
      payment,
      status: "pending",
    };

    onAddReservation(newReservation); // 👉 chama a função que veio via props
    setName("");
    setGuests("");
    setPayment("card");
  }

  return (
    <form onSubmit={handleSubmit}>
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
      <select value={payment} onChange={(e) => setPayment(e.target.value)}>
        <option value="card">Card</option>
        <option value="cash">Cash</option>
        <option value="voucher">Voucher</option>
      </select>
      <button className="primary" type="submit">
        Add Reservation
      </button>
    </form>
  );
}
