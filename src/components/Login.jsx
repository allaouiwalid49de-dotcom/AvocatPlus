import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css"

function Login({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const users = [
    { email: "walid@gmail.com", password: "123456" },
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
    <div className="ld">
      <form onSubmit={handleLogin} >
        <h2 >Login</h2>
        
        <div>
          <label>Email</label>
          <input
            type="email"
            placeholder="walid@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            placeholder="123456"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
