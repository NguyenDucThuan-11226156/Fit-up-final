import { useEffect, useState } from "react";
import axios from "axios";
import { redirect, useNavigate } from "react-router-dom";
function StudentList() {
  const API_URL = "http://localhost:3002/students";
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  // 95% goi API
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [isEdited, setIsEdited] = useState(false)
  const [idEdited, setIdEdited] = useState(null)

  const fetchAPI = async()=>{
    const response = await axios.get(API_URL);
    setStudents(response.data)
  }

  useEffect(()=>{
    const token = localStorage.getItem("token-fit");
    if(token === "abc@A123"){
      fetchAPI();
    }
    else{
      navigate("/")
    }
  }, [])
  // Chạy cuối cùng sau khi render toàn bộ trang web
  // [] : arrow Function sẽ được gọi duy nhất 1 lần

  const handleAddMember = async()=>{
    if(!fullName || !email ) return alert("Bạn đã nhập thiếu thông tin");
    // Khi nhập đầy đủ thông tin
    const response = await axios.post(API_URL,{
      name: fullName,
      email: email
    })
    fetchAPI();
  }
  const handleDeleteMember = async(id)=>{
    const response = await axios.delete(`${API_URL}/${id}`)
    fetchAPI();
  }
   const handleRedirect = ()=>{
    navigate("/tablelist");
  }

  // Cập nhật trạng thái chỉnh sửa
  const handleEditMember = (student)=>{
    console.log(student);
    // Trạng thái được sửa
    setIsEdited(true)

    // Thông tin sinh viên
    setIdEdited(student.id)
    setFullName(student.name);
    setEmail(student.email);
  }

  //Gọi API update
  const handleEditStudent = async()=>{
    //gọi API
    const response = await axios.put(`${API_URL}/${idEdited}`, {
      name: fullName,
      email: email
    })
    fetchAPI(); // Get lại toàn bộ dữ liệu mới
    //
    setIsEdited(false); // Trả lại text thêm sinh viên
    setFullName(""); // Trả lại ô name là rỗng
    setEmail(""); // Trả lại email là rỗng
  }
  return (
    <div style={{padding: 20}}>
      <div style={{display:"flex", justifyContent:"space-between"}}>
        <h1>Danh sách sinh viên của Fit-up</h1>
        <button onClick={handleRedirect}>Xem bằng bảng</button>
      </div>
      <div style={{marginBottom: 20, display:"flex", gap:5}}>
        <input type="text" placeholder="Hãy nhập tên sinh viên" onChange={(e)=>setFullName(e.target.value)} value ={fullName} />
        <input type="email" placeholder="Hãy nhập email " onChange={(e)=>setEmail(e.target.value)} value ={email}/>
        {
          isEdited  ? <button onClick={handleEditStudent} >Xác nhận</button> :  <button onClick={handleAddMember}>Thêm sinh viên</button>
        }
      </div>
      <ul>
        {
          students.map((student)=>{
              return (
                <li style={{display:"flex",gap: 10, alignItems: 'center', marginBottom: 5}}>
                  <div>{student.id} - <strong>{student.name}</strong> - {student.email}</div>
                  <button onClick={()=>handleDeleteMember(student.id)}>Xóa</button>
                  {/* <button onClick={()=>handleEditMember(student.id)}>Sửa</button> */}
                  <button onClick={()=>handleEditMember(student)}>Sửa</button>
                </li>
              )
          })
        }
      </ul>
    </div>
  )
}


export default StudentList;