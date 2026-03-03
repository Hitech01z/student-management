import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useStudents } from "../context/StudentContext";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { addStudent } = useStudents();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    course: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = register(form);

    if (!result.success) {
      setError(result.message);
    } else {
      // add to student list as well
      addStudent({
        name: form.name,
        email: form.email,
        course: form.course,
        level: "100",
      });
      alert("Registration successful.");
      navigate("/login");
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
          Student Register
        </h2>

        {error && (
          <p className="text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded">
            {error}
          </p>
        )}

        <input
          className="w-full border dark:border-slate-700 dark:bg-slate-700 dark:text-white p-2 sm:p-3 rounded text-sm sm:text-base"
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="w-full border dark:border-slate-700 dark:bg-slate-700 dark:text-white p-2 sm:p-3 rounded text-sm sm:text-base"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          className="w-full border dark:border-slate-700 dark:bg-slate-700 dark:text-white p-2 sm:p-3 rounded text-sm sm:text-base"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <input
          className="w-full border dark:border-slate-700 dark:bg-slate-700 dark:text-white p-2 sm:p-3 rounded text-sm sm:text-base"
          placeholder="Course"
          onChange={(e) => setForm({ ...form, course: e.target.value })}
        />

        <button className="bg-blue-600 text-white w-full py-2 sm:py-3 rounded-lg cursor-pointer hover:bg-blue-700 transition font-medium">
          Register
        </button>

        <p className="text-center text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
          >
            Login
          </Link>
        </p>
      </form>
    </motion.div>
  );
}
