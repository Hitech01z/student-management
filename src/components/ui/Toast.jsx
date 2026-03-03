// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function Toast({ message, type }) {
  const colors = {
    success: "bg-green-600",
    error: "bg-red-600",
  };

  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`fixed top-4 sm:top-6 right-4 sm:right-6 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl shadow-lg text-sm sm:text-base ${colors[type]}`}
    >
      {message}
    </motion.div>
  );
}
