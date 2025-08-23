// src/components/ReservationItem.jsx
export default function ReservationItem({
  reservation,
  onApprove,
  onDeny,
  onHold,
}) {
  return (
    <li className={reservation.status}>
      Name: {reservation.name} | Guests: {reservation.guests} | Payment:{" "}
      {reservation.payment} | Status: {reservation.status}
      <div>
        <button className="aprove" onClick={() => onApprove(reservation.id)}>
          ✓
        </button>
        <button className="active" onClick={() => onHold(reservation.id)}>
          ⏱︎
        </button>
        <button className="deny" onClick={() => onDeny(reservation.id)}>
          X
        </button>
      </div>
    </li>
  );
}
