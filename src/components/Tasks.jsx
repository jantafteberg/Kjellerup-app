import { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, addDoc, onSnapshot } from "firebase/firestore";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    return onSnapshot(collection(db, "tasks"), (snap) => {
      setTasks(snap.docs.map((doc) => doc.data()));
    });
  }, []);

  const create = async () => {
    if (!title) return;

    await addDoc(collection(db, "tasks"), {
      title,
      status: "todo"
    });

    setTitle("");
  };

  return (
    <div className="card">
      <h3>Opgaver</h3>

      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={create}>Opret</button>

      {tasks.map((t, i) => (
        <div key={i}>{t.title}</div>
      ))}
    </div>
  );
}