import { useState } from "react";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");

  const add = () => {
    if (!text) return;

    setPosts([...posts, text]);
    setText("");
  };

  return (
    <div className="card">
      <h3>Opslag</h3>

      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={add}>Post</button>

      {posts.map((p, i) => (
        <div key={i}>{p}</div>
      ))}
    </div>
  );
}