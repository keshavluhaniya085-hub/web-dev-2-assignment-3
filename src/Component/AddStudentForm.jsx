import { useState } from "react";

function AddStudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (name === "" || score === "") {
      alert("Please fill in both fields!");
      return;
    }

    addStudent(name, score);

    // Clear form
    setName("");
    setScore("");
  }

  return (
    <div className="form-wrapper glass-panel">
      <h2>Add New Student</h2>
      <form onSubmit={handleSubmit} className="add-form">
        <div className="form-group">
          <label>Student Name</label>
          <input
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Score</label>
          <input
            type="number"
            placeholder="Enter score (0-100)"
            value={score}
            onChange={(e) => setScore(e.target.value)}
          />
        </div>
        <button type="submit" className="add-btn">
          + Add Student
        </button>
      </form>
    </div>
  );
}

export default AddStudentForm;