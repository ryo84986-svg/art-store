import React, { useState } from "react";
import Footer from "../components/Footer";
import '../styles/login.css';

 function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      alert("Login success");
      window.location.href = "/";
    } else {
      alert("fill inputs");
    }
  };

  return (
    <div>
    <div className="login-page">
      <div className="login-box">
        <h1>Welcome</h1>
        <h3>Login</h3>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}/>
          <input
            type="password"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}/>
          <button className="btn-login" type="submit">Login</button>
        </form>
      </div>
    </div>
    <Footer/>
    </div>
  );
}
export default Login;