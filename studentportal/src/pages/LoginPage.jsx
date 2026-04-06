import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ← Insert handleLogin here
  const handleLogin = async () => {
    // Admin check
    if (email === "admin@gmail.com" && password === "admin") {
      navigate("/admin");
      return;
    }

    try {
      const res = await API.post("/auth/login", { email, password });
      if (res.data.includes("LOGIN_SUCCESS")) {
        navigate("/application"); // Go directly to application form
      } else {
        alert("Invalid credentials");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h2>Login</h2>

        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />

        <button onClick={handleLogin}>Login</button>

        <p onClick={() => navigate("/signup")}>Go to Signup</p>
      </div>
    </div>
  );
}

export default LoginPage;