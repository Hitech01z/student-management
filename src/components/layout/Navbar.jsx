import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "./Button";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-slate-900 text-white px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center shadow-md">
      <h1 className="text-base sm:text-xl font-bold tracking-wide">
        🎓 Student Management System
      </h1>

      {user && (
        <div className="flex items-center gap-3 sm:gap-4">
          <span className="text-sm opacity-80">{user.role.toUpperCase()}</span>

          <Button variant="secondary" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      )}
    </nav>
  );
}
