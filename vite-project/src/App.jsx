import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Register from "./components/Register";
import Loginpage from "./components/Loginpage";
import './App.css' 

const App = () => {
  return (
    <div>
      <nav className="a">
        <Link to="/register">Register</Link>
        <Link to="/loginpage">Login</Link>
      </nav>

      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/loginpage" element={<Loginpage />} />
      </Routes>
    </div>
  );
};

export default App;
