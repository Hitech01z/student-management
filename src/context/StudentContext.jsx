/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { generateId } from "../utils/generateId";
import { seedStudents } from "../utils/seedData";
import { useAuth } from "./AuthContext";

const StudentContext = createContext();

export function StudentProvider({ children }) {
  const { user } = useAuth();

  const [students, setStudents] = useLocalStorage("students", seedStudents);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 5;

  // 🔍 Search Filter
  const filteredStudents = useMemo(() => {
    return students.filter((student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [students, searchTerm]);

  // 📄 Pagination Logic
  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * studentsPerPage;
    return filteredStudents.slice(start, start + studentsPerPage);
  }, [filteredStudents, currentPage]);

  // ➕ Add Student
  const addStudent = (data) => {
    if (user?.role !== "admin") return;

    const newStudent = {
      id: generateId(),
      ...data,
    };

    setStudents([...students, newStudent]);
  };

  // ✏ Edit Student
  const editStudent = (id, updatedData) => {
    if (user?.role !== "admin") return;

    const updated = students.map((student) =>
      student.id === id ? { ...student, ...updatedData } : student,
    );

    setStudents(updated);
  };

  // ❌ Delete Student
  const deleteStudent = (id) => {
    if (user?.role !== "admin") return;

    const filtered = students.filter((student) => student.id !== id);

    setStudents(filtered);
  };

  return (
    <StudentContext.Provider
      value={{
        students: paginatedStudents,
        rawStudents: students,
        searchTerm,
        setSearchTerm,
        addStudent,
        editStudent,
        deleteStudent,
        currentPage,
        setCurrentPage,
        totalPages,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  return useContext(StudentContext);
}
