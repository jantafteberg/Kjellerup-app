import { useState, useEffect } from "react";
import { sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink } from "firebase/auth";
import { auth } from "../firebase";

export default function Login() {
  const [email, setEmail] = useState("");

  // 🔥 Håndter login når man klikker link i mail
  useEffect(() => {
    if (isSignInWithEmailLink(auth, window.location.href)) {
      let storedEmail = window.localStorage.getItem("emailForSignIn");

      if (!storedEmail) {
        storedEmail = window.prompt("Indtast din email igen");
      }

      signInWithEmailLink(auth, storedEmail, window.location.href)
        .then(() => {
          window.localStorage.removeItem("emailForSignIn");
          window.location.href = "/"; // reload app
        })
        .catch((error) => {
          console.error(error);
        });
    }
  }, []);

  const login = async () => {
    await sendSignInLinkToEmail(auth, email, {
      url: window.location.origin,
      handleCodeInApp: true
    });

    // 🔑 gem email lokalt (vigtigt!)
    window.localStorage.setItem("emailForSignIn", email);

    alert("Tjek din email 👍");
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Kjellerup Lokalråd</h2>
      <input
        placeholder="Din email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={login}>Send login link</button>
    </div>
  );
}