
import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./App.css";

const API = "https://jwt-student-app-1-ifxy.onrender.com";

function App() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showDuplicatePopup, setShowDuplicatePopup] = useState(false);

    const [token, setToken] = useState(
        localStorage.getItem("token") || ""
    );

    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [course, setCourse] = useState("");
    const [message, setMessage] = useState("");

    // Login
    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                `${API}/api/login`,
                {
                    username,
                    password
                }
            );

            const receivedToken = response.data.token;

            localStorage.setItem("token", receivedToken);
            setToken(receivedToken);
            setMessage("Login successful!");

            await fetchStudents(receivedToken);

        } catch (error) {
            console.error("Login error:", error);

            setMessage(
                error.response?.data?.message ||
                "Login failed. Please check your connection."
            );
        }
    };

    // Fetch students
    const fetchStudents = async (jwtToken = token) => {
        try {
            const response = await axios.get(
                `${API}/api/students`,
                {
                    headers: {
                        Authorization: `Bearer ${jwtToken}`
                    }
                }
            );

            setStudents(response.data.students);

        } catch (error) {
            console.error("Fetch students error:", error);

            setMessage(
                error.response?.data?.message ||
                "Unable to fetch students"
            );
        }
    };

    // Add student
   
// Add student with duplicate checking
const addStudent = async (e) => {
    e.preventDefault();

    // Check for duplicate name and course
   // Check duplicate student
const duplicate = students.some(student =>
    student.name.trim().toLowerCase() === name.trim().toLowerCase() &&
    student.course.trim().toLowerCase() === course.trim().toLowerCase()
);

if (duplicate) {
    Swal.fire({
        icon: "warning",
        title: "Duplicate Student!",
        text: "A student with this name and course already exists.",
        confirmButtonText: "OK",
        confirmButtonColor: "#e65c00",
        background: "#ffffff",
        color: "#333333"
    });

    return;
}

    try {
        await axios.post(
            `${API}/api/students`,
            {
                name: name.trim(),
                course: course.trim()
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setName("");
        setCourse("");
        Swal.fire({
    icon: "success",
    title: "Student Added!",
    text: "Student details saved successfully.",
    confirmButtonColor: "#198754"
});

        await fetchStudents();

    } catch (error) {
        console.error("Add student error:", error);

        setMessage(
            error.response?.data?.message ||
            "Unable to add student"
        );
    }
};


    // Delete student
    const deleteStudent = async (id) => {
        try {
            await axios.delete(
                `${API}/api/students/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage("Student deleted successfully!");

            await fetchStudents();

        } catch (error) {
            console.error("Delete student error:", error);

            setMessage(
                error.response?.data?.message ||
                "Delete failed"
            );
        }
    };

    // Logout
    const logout = () => {
        localStorage.removeItem("token");

        setToken("");
        setStudents([]);
        setUsername("");
        setPassword("");
        setMessage("Logged out successfully");
    };

    return (
        <div className="container">

            <h1>Secure Student Management</h1>

            <p className="message">{message}</p>

            {!token ? (

                <form onSubmit={handleLogin} className="login">

                    <h2>User Login</h2>

                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={e =>
                            setUsername(e.target.value)
                        }
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={e =>
                            setPassword(e.target.value)
                        }
                        required
                    />

                    <div className="form-buttons">

    <button type="submit">
        Add Student
    </button>

    <button
        type="button"
        onClick={() => {
            setName("");
            setCourse("");
        }}
    >
        Clear
    </button>

</div>

                </form>

            ) : (

                <div>

                    <h2>Student Dashboard</h2>

                    <p>JWT Authentication Successful!</p>

                    <button onClick={logout}>
                        Logout
                    </button>

                    <button onClick={() => fetchStudents()}>
                        Get Students
                    </button>

                    <form
                        onSubmit={addStudent}
                        className="add-form"
                    >

                        <h3>Add New Student</h3>

                        <input
                            placeholder="Student Name"
                            value={name}
                            onChange={e =>
                                setName(e.target.value)
                            }
                            required
                        />

                        <input
                            placeholder="Course"
                            value={course}
                            onChange={e =>
                                setCourse(e.target.value)
                            }
                            required
                        />

                        <button type="submit">
                            Add Student
                        </button>

                    </form>

                    <h3>Student List</h3>

                    <table>

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Course</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {students.map(student => (

                                <tr key={student.id}>

                                    <td>{student.id}</td>

                                    <td>{student.name}</td>

                                    <td>{student.course}</td>

                                    <td>
                                        <button
                                            onClick={() =>
                                                deleteStudent(student.id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </div>
    );
}

export default App;
