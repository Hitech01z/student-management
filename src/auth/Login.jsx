import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(email, password);

    if (!result.success) {
      setError(result.message);
    } else {
      // go to appropriate page
      if (result.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/portal");
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex justify-center items-center bg-gray-100 p-4"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-2xl shadow w-full sm:w-96 space-y-4"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 dark:text-white">
          Login
        </h2>

        {error && (
          <p className="text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded">
            {error}
          </p>
        )}

        <input
          className="w-full border dark:border-slate-700 dark:bg-slate-700 dark:text-white p-2 sm:p-3 rounded text-sm sm:text-base"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="w-full border dark:border-slate-700 dark:bg-slate-700 dark:text-white p-2 sm:p-3 rounded text-sm sm:text-base"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bg-blue-600 text-white w-full py-2 sm:py-3 rounded-lg cursor-pointer hover:bg-blue-700 transition font-medium">
          Login
        </button>

        <p className="text-center text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
          >
            Register
          </Link>
        </p>
      </form>
    </motion.div>
  );
}
