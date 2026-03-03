import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export default function ProfileCard() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState(user);

  const handleUpdate = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const updated = users.map((u) => (u.id === user.id ? form : u));

    localStorage.setItem("users", JSON.stringify(updated));
    localStorage.setItem("session", JSON.stringify(form));

    showToast("Profile updated successfully");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-2xl shadow space-y-4 w-full"
    >
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 dark:text-white">
        My Profile
      </h2>

      <input
        className="w-full border dark:border-slate-700 dark:bg-slate-700 dark:text-white p-2 sm:p-3 rounded text-sm sm:text-base"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        className="w-full border dark:border-slate-700 dark:bg-slate-700 dark:text-white p-2 sm:p-3 rounded text-sm sm:text-base"
        value={form.course}
        onChange={(e) => setForm({ ...form, course: e.target.value })}
      />

      <button
        onClick={handleUpdate}
        className="bg-blue-600 text-white px-6 py-2 sm:py-3 rounded-xl cursor-pointer hover:bg-blue-700 transition font-medium w-full sm:w-auto"
      >
        Update Profile
      </button>
    </motion.div>
  );
}
