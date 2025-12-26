import { useState } from "react";

function StudentForm() {
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [department, setDepartment] = useState("");
  const [students, setStudents] = useState([]);

  const addStudent = () => {
    if (name === "" || roll === "" || department === "") {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      name: name,
      roll: roll,
      department: department
    };

    setStudents([...students, newStudent]);

    setName("");
    setRoll("");
    setDepartment("");
  };

  return (
    <div>
      <h3>Add Student</h3>

      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Roll Number"
        value={roll}
        onChange={(e) => setRoll(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />
      <br /><br />

      <button onClick={addStudent}>Add Student</button>

      <hr />

      <h3>Student List</h3>

      {students.map((student, index) => (
  <div key={index}>
    <p>
      {student.name} | {student.roll} | {student.department}
      <button
        style={{ marginLeft: "10px" }}
        onClick={() => {
          const updatedStudents = students.filter(
            (_, i) => i !== index
          );
          setStudents(updatedStudents);
        }}
      >
        Delete
      </button>
    </p>
  </div>
))}

    </div>
  );
}

export default StudentForm;
