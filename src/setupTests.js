// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';



import { useEffect, useState, useRef } from "react";

function StudentList() {
  const API_URL = "http://localhost:3002/students";
  
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);

  // Ref cho input name
  const nameInputRef = useRef(null);

  // Fetch data
  const fetchStudents = async () => {
    try {
      const res = await fetch(API_URL);

      if (!res.ok) {
        throw new Error("Lỗi khi gọi API");
      }
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add student
  const handleAdd = async () => {
    if (!name || !email) return alert("Vui lòng nhập đủ thông tin!");

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });

    setName("");
    setEmail("");
    fetchStudents();

    // Focus lại vào input tên
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  };

  // Delete student
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa?")) return;

    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchStudents();
  };

  // Edit student (load data lên form)
  const handleEdit = (student) => {
    setEditId(student.id);
    setName(student.name);
    setEmail(student.email);

    // Focus luôn khi sửa
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  };

  // Update student
  const handleUpdate = async () => {
    await fetch(`${API_URL}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });

    setName("");
    setEmail("");
    setEditId(null);
    fetchStudents();

    // Focus lại vào input tên
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  };

  if (loading) return <p>Đang tải dữ liệu...</p>;
  if (error) return <p style={{ color: "red" }}>Lỗi: {error}</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Danh sách sinh viên</h2>

      {/* Form thêm/sửa */}
      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Tên sinh viên"
          value={name}
          ref={nameInputRef} 
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email sinh viên"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {editId ? (
          <button onClick={handleUpdate}>Cập nhật</button>
        ) : (
          <button onClick={handleAdd}>Thêm</button>
        )}
        {editId && (
          <button
            onClick={() => {
              setEditId(null);
              setName("");
              setEmail("");
              if (nameInputRef.current) {
                nameInputRef.current.focus();
              }
            }}
          >
            Hủy
          </button>
        )}
      </div>

      {/* Danh sách sinh viên */}
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            <strong>{student.name}</strong> - {student.email}{" "}
            <button onClick={() => handleEdit(student)}>Sửa</button>
            <button onClick={() => handleDelete(student.id)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
