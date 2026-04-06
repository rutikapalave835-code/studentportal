import { useState } from "react";

function StudentForm() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [phone,setPhone] = useState("");
  const [course,setCourse] = useState("");
  const [gender,setGender] = useState("");
  const [address,setAddress] = useState("");

  const handleSubmit = (e) =>{
    e.preventDefault();

    alert("Student Registered Successfully");

    console.log(name,email,phone,course,gender,address);
  }

  return(

    <div className="container">

      <h2>Student Portal Form</h2>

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
        type="tel"
        placeholder="Enter Contact Number"
        onChange={(e)=>setPhone(e.target.value)}
        />

        <br/><br/>

        <input
        type="text"
        placeholder="Enter Course"
        onChange={(e)=>setCourse(e.target.value)}
        />

        <br/><br/>

        <label>Gender:</label>

        <input
        type="radio"
        name="gender"
        value="Male"
        onChange={(e)=>setGender(e.target.value)}
        /> Male

        <input
        type="radio"
        name="gender"
        value="Female"
        onChange={(e)=>setGender(e.target.value)}
        /> Female

        <br/><br/>

        <textarea
        placeholder="Enter Address"
        onChange={(e)=>setAddress(e.target.value)}
        />

        <br/><br/>

        <button type="submit">Submit</button>

      </form>

    </div>

  )
}

export default StudentForm;