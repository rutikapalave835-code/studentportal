import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ← Put the handleSignup function here
  const handleSignup = async () => {
    try {
      await API.post("/auth/signup", { name, email, password });
      alert("Signup Successful");
      navigate("/application"); // Directly go to application form
    } catch (err) {
      console.log(err);
      alert("Signup failed. Try again!");
    }
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h2>Signup</h2>

        <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />

        <button onClick={handleSignup}>Signup</button>

        <p onClick={() => navigate("/login")}>Already have an account? Login</p>
      </div>
    </div>
  );
}

export default SignupPage;