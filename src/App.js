import "./App.css";
import { Routes, Route } from "react-router-dom";
import Login from "./components/login";
import Signup from "./components/Signup";
import StudentCard from "./components/StudentCard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/students" element={
        <>
          <StudentCard name="Ravi" course="React" />
          <StudentCard name="Priya" course="Node" />
          <StudentCard name="Arjun" course="Python" />
        </>
      } />
    </Routes>
  );
}

export default App;