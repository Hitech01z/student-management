import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Login from "./auth/Login";
import Register from "./auth/Register";
import ProtectedRoute from "./auth/ProtectedRoute";
import AdminDashboard from "./pages/AdminDashboard";
import StudentPortal from "./pages/StudentPortal";
import Home from "./pages/Home";
import { ToastProvider } from "./context/ToastContext";
import { StudentProvider } from "./context/StudentContext";

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <StudentProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/admin"
              element={
                <ProtectedRoute role="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/portal"
              element={
                <ProtectedRoute role="student">
                  <StudentPortal />
                </ProtectedRoute>
              }
            />
          </Routes>
        </StudentProvider>
      </ToastProvider>
    </AuthProvider>
  );
}
