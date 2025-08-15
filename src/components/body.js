import { useState } from "react";
import LoginPage from "../containers/login";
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
    const logined = false;
//   && 

    return (
        logined ? 
            ( <div>
                <h1>Ho va ten: {fullName}</h1>
            <h1> Tuoi: {age}</h1>
            <h1>Lop chuyen nganh: {className}</h1>
            <h1>Truong: {school}</h1>
            </div>)
            :
            (<LoginPage></LoginPage>)
    )
            
}

export default Body;
