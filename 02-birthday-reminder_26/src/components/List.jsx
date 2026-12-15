import Person from "./Person";

export default function List({ rows, onDelete }) {
  if (rows.length === 0) return <p>No birthdays yet.</p>;
  return (
    <div>
      {rows.map((p) => (
        <Person key={p.id} person={p} onDelete={onDelete} />
      ))}
    </div>
  );
}