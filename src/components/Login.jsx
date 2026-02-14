import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const users = [
    { email: "walid@gmail.com", password: "123456" },
    { email: "hamza@gmail.com", password: "123456" },
    { email: "khaoula@gmail.com", password: "123456" },
  ];

  const handleLogin = (e) => {
    e.preventDefault();

    const found = users.find(
      (u) => u.email === email && u.password === password
    );

    if (found) {
      onLogin(); 
      navigate("/home");
    } else {
      alert("Désolé, email ou mot de passe incorrect !");
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", justifyContent: "center", alignItems: "center", background: "#f0f0f0" }}>
      <form onSubmit={handleLogin} style={{ background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Login</h2>
        
        <div style={{ marginBottom: "10px" }}>
          <label>Email</label>
          <input
            type="email"
            placeholder="walid@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Password</label>
          <input
            type="password"
            placeholder="123456"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>

        <button type="submit" style={{ width: "100%", padding: "10px", background: "#007bff", color: "white", border: "none", borderRadius: "5px" }}>
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
