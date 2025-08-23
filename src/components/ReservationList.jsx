// src/components/ReservationList.jsx

import ReservationItem from "./ReservationItem";

export default function ReservationList({
  reservations,
  filter,
  onFilterChange,
  onApprove,
  onDeny,
  onHold,
}) {
  return (
    <section className="section-form">
      <h2>Reservations</h2>
      <select value={filter} onChange={(e) => onFilterChange(e.target.value)}>
        <option value="all">All</option>
        <option value="pending">Pending</option>
        <option value="confirmed">Confirmed</option>
        <option value="cancelled">Cancelled</option>
      </select>
      <ul>
        {reservations.map((r) => (
          <ReservationItem
            key={r.id}
            reservation={r}
            onApprove={onApprove}
            onDeny={onDeny}
            onHold={onHold}
          />
        ))}
      </ul>
    </section>
  );
}
