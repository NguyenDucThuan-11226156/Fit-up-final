import { useState } from "react";
import LoginPage from "../containers/login";
import StudentList from "./StudentList";
import { Route,Routes } from "react-router-dom";
function Body(){
    // useState
    // useEffect 
    // const [firstNumber, setFirstNumber] = useState("");
    // const [secondNumber, setSecondNumber] = useState("");

    // const total = (Number(firstNumber) || 0) + (Number(secondNumber) || 0);
    const fullName = 'PhamNgan'
    let age = 20
    let className = 'Mis'
    let school = 'NEU'
    const logined = true;
//   && 

    return (
    <main>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/studentlist" element={<StudentList />} />
      </Routes>
      </main>
    )
            
}

export default Body;
