import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Sidebar({ open = false, onClose }) {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    if (onClose) onClose();
  };

  return (
    <aside
      className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-slate-900 shadow-lg p-6 flex flex-col justify-between transform transition-transform duration-300 z-40
        ${open ? "translate-x-0" : "-translate-x-full"} lg:static lg:translate-x-0`}
    >
      <div>
        <h2 className="text-2xl font-bold text-blue-600 mb-10">UniAdmin</h2>

        <nav className="space-y-4 text-gray-600 dark:text-gray-300">
          <Link
            to="/"
            onClick={onClose}
            className="block font-medium hover:text-blue-600 cursor-pointer"
          >
            Home
          </Link>
          {user && user.role === "admin" && (
            <Link
              to="/admin"
              onClick={onClose}
              className="block font-medium hover:text-blue-600 cursor-pointer"
            >
              Dashboard
            </Link>
          )}
        </nav>
      </div>

      <button
        onClick={handleLogout}
        className="bg-red-600 text-white py-2 rounded-xl cursor-pointer hover:bg-red-700 transition"
      >
        Logout
      </button>
    </aside>
  );
}
