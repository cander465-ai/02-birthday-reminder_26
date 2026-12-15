import { formatCountdown } from "../birthdayUtils";

export default function Person({ person, onDelete }) {
  const { id, name, date, time, status } = person;
  return (
    <div className="person">
      <div className="avatar">{name.charAt(0).toUpperCase()}</div>
      <div>
        <h4>{name}</h4>
        <p>{date} at {time}</p>
        <p>{status.isToday ? "Happy birthday!" : formatCountdown(status.msLeft)}</p>
      </div>
      <button onClick={() => onDelete(id)}>Delete</button>
    </div>
  );
}