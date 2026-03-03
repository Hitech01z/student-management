// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function Announcements() {
  const announcements = [
    "Mid-semester exams begin next month.",
    "New courses added to Computer Science.",
    "Orientation for new students on Friday.",
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-2xl shadow w-full"
    >
      <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 dark:text-white">
        Announcements
      </h2>

      <ul className="space-y-3 sm:space-y-4">
        {announcements.map((a, i) => (
          <li
            key={i}
            className="p-3 sm:p-4 bg-gray-100 dark:bg-slate-700 rounded-lg text-sm sm:text-base dark:text-gray-100"
          >
            {a}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
