import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function TableList() {
  const API_URL = "http://localhost:3002/students";
const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const fetchAPI = async () => {
    const response = await axios.get(API_URL);
    setStudents(response.data);
  };

  useEffect(() => {
    fetchAPI();
  }, []);

  const handleAddMember = async () => {
    if (!fullName || !email) return alert("Bạn đã nhập thiếu thông tin");
    await axios.post(API_URL, {
      name: fullName,
      email: email,
    });
    fetchAPI();
  };

  const handleDeleteMember = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchAPI();
  };
  const handleRedirect = ()=>{
    navigate("/studentlist");
  }
  return (
    <div style={{ padding: 20 }}>
      <div style={{display:"flex", justifyContent:"space-between"}}>
        <h1>Danh sách sinh viên của Fit-up</h1>
        <button onClick={handleRedirect}>Xem bằng danh sách</button>
      </div>
      <div style={{ marginBottom: 20, display: "flex", gap: 5 }}>
        <input
          type="text"
          placeholder="Hãy nhập tên sinh viên"
          onChange={(e) => setFullName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Hãy nhập email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={handleAddMember}>Thêm sinh viên</button>
      </div>

      <table
        border="1"
        cellPadding="8"
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên</th>
            <th>Email</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>
                <button onClick={() => handleDeleteMember(student.id)}>
                  Xóa
                </button>
                <button>Sửa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TableList;
