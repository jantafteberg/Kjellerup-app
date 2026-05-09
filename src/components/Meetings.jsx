import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

export default function Meetings() {
  return (
    <div className="card">
      <h3>Møder</h3>

      <Calendar />
    </div>
  );
}

export default function Meetings() {
  const [meetings, setMeetings] = useState([]);
  const [title, setTitle] = useState("");

  const create = () => {
    if (!title) return;

    setMeetings([...meetings, { title }]);
    setTitle("");
  };

  return (
    <div className="card">
      <h3>Møder</h3>

      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={create}>Opret</button>

      {meetings.map((m, i) => (
        <div key={i}>{m.title}</div>
      ))}
    </div>
  );
}