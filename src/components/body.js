import LoginPage from "../containers/login";
import StudentList from "./StudentList";
import { Route, Routes } from "react-router-dom";
import InfoPage from "./info";
import TableList from "./TableList";
function Body(){
   return (
    <main>
        <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/info" element={<InfoPage />} />
            <Route path="/studentlist" element={<StudentList />} />
            <Route path="/tablelist" element={<TableList />} />
        </Routes>
    </main>
   )
}

export default Body;
