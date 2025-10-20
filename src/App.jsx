import { Routes, Route } from "react-router-dom";
import LoginForm from "./pages/login.jsx";
// import Menu from "./Menu";
import AdminDash from "./pages/admindash.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginForm />} />
      <Route path="/adminDashboard" element={<AdminDash />} />
      <Route path="/menu" element={<h1>Canteen Menu</h1>} />
    </Routes>
  );
}

export default App;
