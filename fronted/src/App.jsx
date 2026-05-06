import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [students, setStudents] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");

    const [studentId, setStudentId] = useState("");
    const [studentName, setStudentName] = useState("");
    const [subject, setSubject] = useState("");
    const [grade, setGrade] = useState("");
    const [status, setStatus] = useState("");

    const loadStudents = () => {
        fetch("http://localhost:8081/students")
            .then((res) => res.json())
            .then((data) => setStudents(data));
    };

    useEffect(() => {
        loadStudents();
    }, []);

    const clearForm = () => {
        setStudentId("");
        setStudentName("");
        setSubject("");
        setGrade("");
        setStatus("");
        setEditingId(null);
    };

    const saveStudent = () => {
        if (!studentId || !studentName || !subject || !grade || !status) {
            alert("Please fill all fields");
            return;
        }

        const student = {
            studentId: Number(studentId),
            studentName,
            subject,
            grade,
            status,
        };

        const url = editingId
            ? `http://localhost:8081/students/${editingId}`
            : "http://localhost:8081/students";

        const method = editingId ? "PUT" : "POST";

        fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student),
        }).then(() => {
            loadStudents();
            clearForm();
        });
    };

    const editStudent = (student) => {
        setEditingId(student.studentId);
        setStudentId(student.studentId);
        setStudentName(student.studentName);
        setSubject(student.subject);
        setGrade(student.grade);
        setStatus(student.status);
    };

    const deleteStudent = (id) => {
        fetch(`http://localhost:8081/students/${id}`, {
            method: "DELETE",
        }).then(() => loadStudents());
    };

    const filteredStudents = students.filter((student) =>
        student.studentName.toLowerCase().includes(search.toLowerCase()) ||
        student.subject.toLowerCase().includes(search.toLowerCase()) ||
        student.status.toLowerCase().includes(search.toLowerCase())
    );

    const completedCount = students.filter((s) => s.status === "Completed").length;
    const inProgressCount = students.filter((s) => s.status !== "Completed").length;

    return (
        <div className="page">
            <div className="container">
                <div className="header">
                    <div>
                        <h1>University Academic Performance Dashboard</h1>
                        <p>Computer Science Department · 2026</p>
                    </div>
                    <button onClick={loadStudents}>Refresh</button>
                </div>

                <div className="cards">
                    <div className="card">
                        <span>Total Students</span>
                        <strong>{students.length}</strong>
                    </div>
                    <div className="card">
                        <span>Completed</span>
                        <strong>{completedCount}</strong>
                    </div>
                    <div className="card">
                        <span>In Progress</span>
                        <strong>{inProgressCount}</strong>
                    </div>
                </div>

                <div className="form-box">
                    <input
                        placeholder="Student ID"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        disabled={editingId !== null}
                    />

                    <input
                        placeholder="Student Name"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                    />

                    <select value={subject} onChange={(e) => setSubject(e.target.value)}>
                        <option value="">Select Subject</option>
                        <option value="Math">Math</option>
                        <option value="English">English</option>
                        <option value="Physics">Physics</option>
                        <option value="Java">Java</option>
                        <option value="Database">Database</option>
                    </select>

                    <select value={grade} onChange={(e) => setGrade(e.target.value)}>
                        <option value="">Select Grade</option>
                        <option value="A+">A+</option>
                        <option value="A">A</option>
                        <option value="B">B</option>
                        <option value="C">C</option>
                        <option value="D">D</option>
                    </select>

                    <select value={status} onChange={(e) => setStatus(e.target.value)}>
                        <option value="">Select Status</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>

                    <button onClick={saveStudent}>
                        {editingId ? "Update Student" : "Add Student"}
                    </button>

                    {editingId && (
                        <button className="secondary-btn" onClick={clearForm}>
                            Cancel Edit
                        </button>
                    )}
                </div>

                <div className="table-toolbar">
                    <input
                        className="search"
                        placeholder="Search by name, subject, or status..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <table>
                    <thead>
                    <tr>
                        <th>Student ID</th>
                        <th>Name</th>
                        <th>Subject</th>
                        <th>Grade</th>
                        <th>Status</th>
                        <th>Completed Date</th>
                        <th>Action</th>
                    </tr>
                    </thead>

                    <tbody>
                    {filteredStudents.map((student) => (
                        <tr key={student.studentId}>
                            <td>{student.studentId}</td>
                            <td>{student.studentName}</td>
                            <td>{student.subject}</td>
                            <td>{student.grade}</td>
                            <td>
                  <span className={student.status === "Completed" ? "badge completed" : "badge progress"}>
                    {student.status}
                  </span>
                            </td>
                            <td>
                                {student.completedDate
                                    ? new Date(student.completedDate).toLocaleDateString()
                                    : "Not completed"}
                            </td>
                            <td>
                                <button className="edit-btn" onClick={() => editStudent(student)}>
                                    Edit
                                </button>
                                <button className="delete-btn" onClick={() => deleteStudent(student.studentId)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default App;