import logo from "../assets/logo.png";

export default function Sidebar() {
  return (
    <div className="sidebar">

      <div className="logoBox">
        <img src={logo} alt="Kjellerup Lokalråd" className="logo" />
      </div>

      <h2>App for byrødder</h2>

      <p>Velkommen i Lokalråds Appen</p>

      <hr />

      <ul>
  <li>💬 Chat</li>
  <li>📅 Møder</li>
  <li>✅ Opgaver</li>
  <li>📰 Opslag</li>
  <li>👥 Medlemmer</li>
</ul>

    </div>
  );
}