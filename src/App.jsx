import Sidebar from "./components/Sidebar";
import Chat from "./components/Chat";
import Tasks from "./components/Tasks";
import Meetings from "./components/Meetings";
import Posts from "./components/Posts";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <div className="grid">
          <Chat />
          <Tasks />
          <Meetings />
          <Posts />
        </div>
      </div>
    </div>
  );
}