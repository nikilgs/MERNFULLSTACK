import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Loginpage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/auth/login", {
        email,
        password,
      });
      console.log("Token from backend:", res.data.token);

      
      localStorage.setItem("token", res.data.token);

      setMsg("Login successful! Token saved...");
    } catch (err) {
      console.error(err);
      setMsg(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        /><br /><br />
        <button type="submit">Login</button>
      </form>
      <p>{msg}</p>
      <p>
        <Link to="/register">Don’t have an account? Register</Link>
      </p>
    </div>
  );
}

export default Loginpage;
