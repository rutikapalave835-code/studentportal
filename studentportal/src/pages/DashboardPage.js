import { useEffect, useState } from "react";
import API from "../api";
import "./DashboardPage.css";

function DashboardPage() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load all applications from backend
  const loadApplications = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await API.get("/applications");
      console.log("API response:", res.data); // Debug: check what backend returns
      setApps(res.data || []); // fallback to empty array
    } catch (err) {
      console.log("API error:", err);
      setError("Failed to load applications!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  // Approve or Reject
  const updateStatus = async (id, status) => {
    try {
      await API.patch(`/applications/${id}?status=${status}`);
      loadApplications(); // reload list
    } catch (err) {
      console.log("Update status error:", err);
      alert("Failed to update status!");
    }
  };

  // Delete application
  const deleteApp = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) return;
    try {
      await API.delete(`/applications/${id}`);
      loadApplications(); // reload list
    } catch (err) {
      console.log("Delete error:", err);
      alert("Failed to delete application!");
    }
  };

  return (
    <div className="dashboard-container">
      <h2>Admin Dashboard</h2>

      {loading && <p>Loading applications...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && apps.length === 0 && <p>No applications found.</p>}

      {!loading && !error && apps.length > 0 &&
        apps.map((a) => (
          <div key={a.id} className="application-card">
            <h3>{a.fullName}</h3>
            <p><strong>Student ID:</strong> {a.studentId}</p>
            <p><strong>Course:</strong> {a.course}</p>
            <p><strong>DOB:</strong> {a.dob}</p>
            <p><strong>Phone:</strong> {a.phone}</p>
            <p><strong>Reason:</strong> {a.reason}</p>
            <p><strong>Status:</strong> {a.status}</p>

            <div className="buttons">
              <button className="approve" onClick={() => updateStatus(a.id, "APPROVED")}>Approve</button>
              <button className="reject" onClick={() => updateStatus(a.id, "REJECTED")}>Reject</button>
              <button className="delete" onClick={() => deleteApp(a.id)}>Delete</button>
            </div>
          </div>
        ))
      }
    </div>
  );
}

export default DashboardPage;