import { useState } from "react";

function App() {
  const students = [
    { id: 1, name: "Suraj", course: "React" },
    { id: 2, name: "Rahul", course: "JavaScript" },
    { id: 3, name: "Nyra", course: "MERN Stack" },
    { id: 4, name: "Aman", course: "React" },
    { id: 5, name: "Pawan", course: "JavaScript" },
    { id: 6, name: "Jayant", course: "MERN Stack" },
    { id: 7, name: "Rohit", course: "React" },
    { id: 8, name: "Manish", course: "JavaScript" },
    { id: 9, name: "Ankit", course: "MERN Stack" },
    { id: 10, name: "Mohit", course: "React" }
  ];
  const [page, setPage] = useState(1);
  const studentsPerPage = 5;
  const start = (page - 1) * studentsPerPage;
  const end = start + studentsPerPage;
  const currentStudents = students.slice(start, end);
  const totalPages = Math.ceil(
    students.length / studentsPerPage
  );

  return (
    <div>
      <h2>Student Pagination</h2>
      {currentStudents.map((student) => (
        <div key={student.id}>
          <br />{student.id} - {student.name} - {student.course}
        </div>
      ))}
      <br />
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Previous
      </button>
      <span> Page {page} of {totalPages} </span>
      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default App;
