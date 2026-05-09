import { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot
} from "firebase/firestore";

import EmojiPicker from "emoji-picker-react";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);

  useEffect(() => {
    return onSnapshot(collection(db, "messages"), (snap) => {
      setMessages(snap.docs.map((doc) => doc.data()));
    });
  }, []);

  const send = async () => {
    if (!text) return;

    await addDoc(collection(db, "messages"), {
      text,
      user: auth.currentUser?.email?.split("@")[0] || "Bruger"
      createdAt: new Date()
    });

    setText("");
  };

  return (
    <div className="card">
      <h3>Chat</h3>

      {messages.map((m, i) => (
        <div
          key={i}
          style={{
            marginBottom: 15,
            padding: 10,
            background: "#f1f5f9",
            borderRadius: 12
          }}
        >
          <b>{m.user}</b>

          <div style={{ marginTop: 5 }}>
            {m.text}
          </div>
        </div>
      ))}

      <div
        style={{
          display: "flex",
          gap: 10,
          marginTop: 10
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Skriv besked..."
          style={{
            flex: 1,
            padding: 12,
            borderRadius: 10,
            border: "1px solid #ccc"
          }}
        />

        <button onClick={() => setShowEmoji(!showEmoji)}>
          😀
        </button>

        <button onClick={send}>
          Send
        </button>
      </div>

      {showEmoji && (
        <div style={{ marginTop: 10 }}>
          <EmojiPicker
            onEmojiClick={(emojiData) => {
              setText((prev) => prev + emojiData.emoji);
            }}
          />
        </div>
      )}
    </div>
  );
}