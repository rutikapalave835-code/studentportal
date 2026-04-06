import './App.css';
import StudentCard from './components/StudentCard';


export default function App() {
  return (
    <div>
      <StudentCard name="Ravi"  course="React"  />
      <StudentCard name="Priya" course="Node"   />
      <StudentCard name="Arjun" course="Python" />
    </div>
  );
}


