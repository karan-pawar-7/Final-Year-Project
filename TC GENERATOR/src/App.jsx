
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import NewAdmission from "./pages/NewAddmission.jsx";
import GenerateTC from "./pages/GenerateTC.jsx";
import StudentAdmissions from "./pages/StudentAdmission.jsx";
import TCApprovalRequests from "./pages/TCApprovalRequests.jsx";
import TCRequest from "./pages/TCRequest.jsx";
import NirgamRegisterTemplate from "./pages/NirgamRegisterTemplate.jsx";
import GenerateBonafide from "./pages/GenerateBonafide.jsx";
import StudentsRecord from "./pages/EditStudent.jsx";
import Login from "./components/login.jsx";
import TCHistory from "./pages/TCHistory.jsx";
import BonafideHistory from "./pages/BonafideHistory.jsx";
import YearWiseStudents from "./pages/YearWiseStudents.jsx";
import ExcelImport from "./pages/ExcelImport.jsx";


const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const TOKEN_KEY = "tc_admin_token";

// Every time website opens or refreshes, show Login
function getSavedToken() {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  return null;
}

// Protected Route
function ProtectedRoute({ token, children }) {
  const location = useLocation();

  if (!token) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
}

function AppContent() {
  const [token, setToken] = useState(getSavedToken);

  // Admin Login API
  const handleLogin = async ({ username, password, rememberMe }) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
      }),
    });

    const result = await response.json();

    if (!response.ok || !result.success || !result.token) {
      throw new Error(result.message || "Invalid username or password.");
    }

    // Keep token only until website is refreshed or closed
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);

    setToken(result.token);
  };

  return (
    <Routes>
      {/* Public Login Page */}
      <Route
        path="/login"
        element={
          token ? (
            <Navigate to="/" replace />
          ) : (
            <Login onLogin={handleLogin} />
          )
        }
      />

      {/* Protected Pages */}
      <Route
        path="/"
        element={
          <ProtectedRoute token={token}>
            <Home />
          </ProtectedRoute>
        }
      />

      <Route
        path="/about"
        element={
          <ProtectedRoute token={token}>
            <About />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admissions"
        element={
          <ProtectedRoute token={token}>
            <NewAdmission />
          </ProtectedRoute>
        }
      />

      <Route
        path="/tc"
        element={
          <ProtectedRoute token={token}>
            <GenerateTC />
          </ProtectedRoute>
        }
      />

      <Route
        path="/tc-request"
        element={
          <ProtectedRoute token={token}>
            <TCRequest />
          </ProtectedRoute>
        }
      />

      <Route
        path="/nirgam-register"
        element={
          <ProtectedRoute token={token}>
            <NirgamRegisterTemplate />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/tc-approval-requests"
        element={
          <ProtectedRoute token={token}>
            <TCApprovalRequests />
          </ProtectedRoute>
        }
      />

      <Route
        path="/students"
        element={
          <ProtectedRoute token={token}>
            <StudentAdmissions />
          </ProtectedRoute>
        }
      />

      <Route
        path="/student-admissions"
        element={
          <ProtectedRoute token={token}>
            <StudentAdmissions />
          </ProtectedRoute>
        }
      />

      <Route
        path="/studentsrecord"
        element={
          <ProtectedRoute token={token}>
            <StudentsRecord />
          </ProtectedRoute>
        }
      />

        <Route
  path="/year-wise-students"
  element={
    <ProtectedRoute token={token}>
      <YearWiseStudents />
    </ProtectedRoute>
  }
/>

      <Route
        path="/GenerateBonafide"
        element={
          <ProtectedRoute token={token}>
            <GenerateBonafide />
          </ProtectedRoute>
        }
      />

      <Route
        path="/certificates"
        element={
          <ProtectedRoute token={token}>
            <TCHistory />
          </ProtectedRoute>
        }
      />

      <Route
        path="/bonafide-history"
        element={
          <ProtectedRoute token={token}>
            <BonafideHistory />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/excel-import"
        element={
          <ProtectedRoute token={token}>
            <ExcelImport token={token} />
          </ProtectedRoute>
        }
      />

      {/* Unknown URL */}
      <Route
        path="*"
        element={<Navigate to={token ? "/" : "/login"} replace />}
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
