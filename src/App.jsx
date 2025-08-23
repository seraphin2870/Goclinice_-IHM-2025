import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home.jsx";
import Login from "./Composant/Login/Login.jsx";
import Register from "./Composant/Login/Register.jsx";
import './App.css'
import Dashboard from "./Composant/Dashboard/Dashboard.jsx";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/formCreer" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
