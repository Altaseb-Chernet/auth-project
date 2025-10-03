import Register from "./components/Register";
import Login from "./components/Login";
import Profile from "./components/Profile";

function App() {
  return (
    <div style={{ display: "flex", gap: "2rem", justifyContent: "center", padding: "2rem" }}>
      <Register />
      <Login />
      <Profile />
    </div>
  );
}

export default App;
