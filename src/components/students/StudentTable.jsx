import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import Button from "../ui/Button";

export default function StudentTable({ students, deleteStudent, onEdit }) {
  const [confirmId, setConfirmId] = useState(null);

  // ✅ Empty State
  if (!students || students.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow p-10 text-center border dark:border-slate-700">
        <p className="text-slate-500 dark:text-slate-400">No students found.</p>
      </div>
    );
  }

  return (
    <>
      {/* Mobile Cards View */}
      <div className="lg:hidden space-y-4 p-4 sm:p-6">
        {students.map((student) => (
          <motion.div
            key={student.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-white dark:bg-slate-800 p-4 sm:p-6 rounded-xl border dark:border-slate-700 shadow"
          >
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Name
                </p>
                <p className="font-semibold text-sm sm:text-base text-slate-800 dark:text-slate-200">
                  {student.name}
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Level
                </p>
                <p className="font-semibold text-sm sm:text-base text-slate-800 dark:text-slate-200">
                  {student.level}
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Email
                </p>
                <p className="font-semibold text-xs sm:text-sm text-slate-600 dark:text-slate-400 truncate">
                  {student.email}
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Course
                </p>
                <p className="font-semibold text-sm sm:text-base text-slate-800 dark:text-slate-200">
                  {student.course}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => onEdit(student)}>
                Edit
              </Button>
              <Button variant="danger" onClick={() => setConfirmId(student.id)}>
                Delete
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block bg-white dark:bg-slate-800 rounded-2xl shadow p-6 border dark:border-slate-700">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm">
              <th className="py-3">Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Level</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <motion.tr
                key={student.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="border-b dark:border-slate-700 text-sm"
              >
                <td className="py-3 font-medium text-slate-800 dark:text-slate-200">
                  {student.name}
                </td>
                <td className="text-slate-600 dark:text-slate-400">
                  {student.email}
                </td>
                <td>{student.course}</td>
                <td>{student.level}</td>
                <td className="text-right space-x-2">
                  <Button variant="secondary" onClick={() => onEdit(student)}>
                    Edit
                  </Button>

                  <Button
                    variant="danger"
                    onClick={() => setConfirmId(student.id)}
                  >
                    Delete
                  </Button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ✅ Confirmation Modal */}
      {confirmId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-xl w-96 border dark:border-slate-700"
          >
            <h3 className="text-lg font-semibold mb-3">Confirm Deletion</h3>

            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
              Are you sure you want to delete this student?
            </p>

            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setConfirmId(null)}>
                Cancel
              </Button>

              <Button
                variant="danger"
                onClick={() => {
                  deleteStudent(confirmId);
                  setConfirmId(null);
                }}
              >
                Delete
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
