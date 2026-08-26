import { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [department, setDepartment] = useState("");

  const [student, setStudent] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();

    setStudent({
      name,
      rollNo,
      department,
    });

    setName("");
    setRollNo("");
    setDepartment("");
  };

  return (
    <div className="container">
      <div className="dir">
        <h2>Student Registration Form</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <br />
          <br />

          <input
            type="text"
            placeholder="Enter Roll Number"
            value={rollNo}
            onChange={(e) => setRollNo(e.target.value)}
          />

          <br />
          <br />

          <input
            type="text"
            placeholder="Enter Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />

          <br />
          <br />

          <button type="submit">Register</button>
        </form>

        {student && (
          <div className="output">
            <h3>Student Registered Successfully!</h3>

            <p>
              <strong>Name:</strong> {student.name}
            </p>

            <p>
              <strong>Roll No:</strong> {student.rollNo}
            </p>

            <p>
              <strong>Department:</strong> {student.department}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Form;