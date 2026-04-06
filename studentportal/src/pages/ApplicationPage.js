import { useState } from "react";
import API from "../api";

function ApplicationPage() {
  const [form, setForm] = useState({
    fullName: "",
    studentId: "",
    course: "",
    dob: "",
    phone: "",
    reason: "",
  });

  const handleSubmit = async () => {
    try {
      const res = await API.post("/applications", form);
      alert("Application Submitted");
      console.log("Submitted data:", res.data);
    } catch (err) {
      console.log(err);
      alert("Submission failed");
    }
  };

  return (
    <div
      className="page-container"
      style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}
    >
      <div className="form-card" style={{ width: "400px" }}>
        <h2>Application Form</h2>

        <input
          placeholder="Full Name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        />
        <input
          placeholder="Student ID"
          value={form.studentId}
          onChange={(e) => setForm({ ...form, studentId: e.target.value })}
        />

        <select
          value={form.course}
          onChange={(e) => setForm({ ...form, course: e.target.value })}
        >
          <option value="">Select Course</option>
          <option value="Engineering">Engineering</option>
          <option value="MBA">MBA</option>
          <option value="Science">Science</option>
        </select>

        <input
          type="date"
          value={form.dob}
          onChange={(e) => setForm({ ...form, dob: e.target.value })}
        />
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <textarea
          placeholder="Reason"
          value={form.reason}
          onChange={(e) => setForm({ ...form, reason: e.target.value })}
        />

        <button onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  );
}

export default ApplicationPage;