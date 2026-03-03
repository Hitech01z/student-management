import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useStudents } from "../context/StudentContext";
import Sidebar from "../components/layout/Sidebar";
import StatsCards from "../components/layout/StatsCards";
import StudentTable from "../components/students/StudentTable";
import Pagination from "../components/students/Pagination";
import useSearch from "../hooks/useSearch";
import usePagination from "../hooks/usePagination";
import Footer from "../components/layout/Footer";

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const { deleteStudent: deleteStudentCtx } = useStudents();

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const students = users.filter((u) => u.role === "student");

  const [search, setSearch] = useState("");

  const searchedStudents = useSearch(students, search);

  const { currentPage, totalPages, paginatedData, nextPage, prevPage } =
    usePagination(searchedStudents, 5);

  const deleteStudent = (id) => {
    const updated = users.filter((u) => u.id !== id);
    localStorage.setItem("users", JSON.stringify(updated));
    // remove from student context as well
    deleteStudentCtx(id);
    window.location.reload();
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-slate-950">
      {/* Mobile Menu Button */}
      <div className="lg:hidden bg-white dark:bg-slate-900 p-4 shadow">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="px-4 py-2 bg-indigo-600 text-white cursor-pointer font-semibold rounded-lg hover:bg-indigo-700 transition text-sm sm:text-base"
        >
          {sidebarOpen ? "✕ Close" : "☰ Menu"}
        </button>
      </div>

      <div className="flex flex-1 relative">
        {/* Overlay for closing sidebar */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/20 z-30 lg:hidden"
          />
        )}

        {/* Sidebar drawer always mounted */}
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main
          onClick={() => sidebarOpen && setSidebarOpen(false)}
          className="flex-1 p-4 sm:p-6 lg:p-10 w-full"
        >
          <h1 className="text-2xl sm:text-3xl font-bold mb-6">
            Welcome, {user.name}
          </h1>

          <StatsCards students={students} />

          <input
            placeholder="Search students..."
            className="border p-2 sm:p-3 rounded mb-6 w-full text-sm sm:text-base dark:bg-slate-800 dark:border-slate-700 dark:text-white"
            onChange={(e) => setSearch(e.target.value)}
          />

          <StudentTable
            students={paginatedData}
            deleteStudent={deleteStudent}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            nextPage={nextPage}
            prevPage={prevPage}
          />
        </main>
      </div>
      <Footer />
    </div>
  );
}
