import { useState } from "react";

function StudentRow({ student, updateScore }) {
  const [inputScore, setInputScore] = useState(student.score);

  const isPassed = student.score >= 40;

  function handleUpdate() {
    updateScore(student.id, inputScore);
  }

  return (
    <tr>
      <td>{student.id}</td>
      <td>{student.name}</td>
      <td>{student.score}</td>
      <td className={isPassed ? "pass" : "fail"}>
        {isPassed ? "Pass ✅" : "Fail ❌"}
      </td>
      <td>
        <input
          type="number"
          value={inputScore}
          onChange={(e) => setInputScore(e.target.value)}
          className="score-input"
        />
        <button onClick={handleUpdate} className="update-btn">
          Update
        </button>
      </td>
    </tr>
  );
}

export default StudentRow;