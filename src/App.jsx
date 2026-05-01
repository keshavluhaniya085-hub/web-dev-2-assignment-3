import { useState } from "react";
import Header from "./Component/Header";
import StatsBar from "./Component/StatsBar";
import StudentTable from "./Component/StudentTable";
import AddStudentForm from "./Component/AddStudentForm";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Priya", score: 100 },
    { id: 2, name: "Raj", score: 85 },
    { id: 3, name: "Keshav", score: 60 },
    { id: 4, name: "Rahul", score: 80 },
  ]);

  function updateScore(id, newScore) {
    setStudents(
      students.map((student) =>
        student.id === id ? { ...student, score: Number(newScore) } : student
      )
    );
  }

  function addStudent(name, score) {
    const newStudent = {
      id: students.length + 1,
      name: name,
      score: Number(score),
    };
    setStudents([...students, newStudent]);
  }

  return (
    <div className="app">
      <Header />
      <StatsBar students={students} />
      <div className="container">
        <StudentTable students={students} updateScore={updateScore} />
        <AddStudentForm addStudent={addStudent} />
      </div>
    </div>
  );
}

export default App;