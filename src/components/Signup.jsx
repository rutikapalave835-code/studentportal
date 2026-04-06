import { useState } from "react";

function Signup() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleSubmit = (e)=>{
    e.preventDefault();
    alert("Signup Successful");
  }

  return(
    <div className="container">
      <h2>Signup Page</h2>

      <form onSubmit={handleSubmit}>

        <input
        type="text"
        placeholder="Enter Name"
        onChange={(e)=>setName(e.target.value)}
        />

        <br/><br/>

        <input
        type="email"
        placeholder="Enter Email"
        onChange={(e)=>setEmail(e.target.value)}
        />

        <br/><br/>

        <input
        type="password"
        placeholder="Enter Password"
        onChange={(e)=>setPassword(e.target.value)}
        />

        <br/><br/>

        <button type="submit">Signup</button>

      </form>
    </div>
  )
}

export default Signup;