
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import NewAdmission from "./pages/NewAddmission.jsx";
import GenerateTC from "./pages/GenerateTC.jsx";
import StudentAdmissions from "./pages/StudentAdmission.jsx";
import TCApprovalRequests from "./pages/TCApprovalRequests.jsx";
import TCRequest from "./pages/TCRequest.jsx";
import NirgamRegisterTemplate from "./pages/NirgamRegisterTemplate.jsx";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/admissions" element={<NewAdmission />} />

        <Route path="/tc" element={<GenerateTC />} />

        <Route path="/tc-request" element={<TCRequest />} />

        <Route
          path="/nirgam-register"
          element={<NirgamRegisterTemplate />}
        />

        <Route
          path="/admin/tc-approval-requests"
          element={<TCApprovalRequests />}
        />

        <Route path="/students" element={<StudentAdmissions />} />

        <Route
          path="/student-admissions"
          element={<StudentAdmissions />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
