import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Layout from "./Layout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import SubjectsList from "./pages/subjects/SubjectsList.jsx";
import SubjectsCreate from "./pages/subjects/SubjectsCreate.jsx";
import ClassesList from "./pages/classes/ClassesList.jsx";
import ClassesCreate from "./pages/classes/ClassesCreate.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="subjects">
            <Route index element={<SubjectsList />} />
            <Route path="create" element={<SubjectsCreate />} />
          </Route>
          <Route path = "classes">
            <Route index element = {<ClassesList />}/>
            <Route  path="create" element={<ClassesCreate/>}/>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}