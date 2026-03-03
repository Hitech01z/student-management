import { useState, useEffect } from "react";

export default function useStudents() {
  const [students, setStudents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("students")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  const updateStudent = (id, data) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, ...data } : s
      )
    );
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return {
    students,
    addStudent,
    updateStudent,
    deleteStudent,
  };
}