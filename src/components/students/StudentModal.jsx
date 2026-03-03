import { useState } from "react";
import Button from "../ui/Button";
import { useStudents } from "../../context/StudentContext";

export default function StudentForm({ editingStudent, onClose }) {
  const { addStudent, editStudent } = useStudents();

  const [formData, setFormData] = useState(() =>
    editingStudent
      ? {
          name: editingStudent.name || "",
          email: editingStudent.email || "",
          course: editingStudent.course || "",
          level: editingStudent.level || "",
        }
      : {
          name: "",
          email: "",
          course: "",
          level: "",
        },
  );

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const validate = () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.course ||
      !formData.level
    ) {
      return "All fields are required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      return "Invalid email format";
    }

    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    if (editingStudent) {
      editStudent(editingStudent.id, formData);
    } else {
      addStudent(formData);
    }

    onClose();
  };

  const isFormValid =
    formData.name && formData.email && formData.course && formData.level;

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 bg-white dark:bg-slate-800 p-4 sm:p-6 rounded-xl shadow-lg border dark:border-slate-700"
    >
      <h2 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-200">
        {editingStudent ? "Edit Student" : "Add Student"}
      </h2>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        className="w-full border p-2 sm:p-3 rounded-lg dark:bg-slate-700 dark:border-slate-600 text-sm sm:text-base"
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange}
        className="w-full border p-2 sm:p-3 rounded-lg dark:bg-slate-700 dark:border-slate-600 text-sm sm:text-base"
      />

      <select
        name="course"
        value={formData.course}
        onChange={handleChange}
        className="w-full border p-2 sm:p-3 rounded-lg dark:bg-slate-700 dark:border-slate-600 text-sm sm:text-base"
      >
        <option value="">Select Course</option>
        <option value="Computer Science">Computer Science</option>
        <option value="Information Systems">Information Systems</option>
        <option value="Software Engineering">Software Engineering</option>
      </select>

      <select
        name="level"
        value={formData.level}
        onChange={handleChange}
        className="w-full border p-2 sm:p-3 rounded-lg dark:bg-slate-700 dark:border-slate-600 text-sm sm:text-base"
      >
        <option value="">Select Level</option>
        <option value="100">100</option>
        <option value="200">200</option>
        <option value="300">300</option>
        <option value="400">400</option>
      </select>

      <div className="flex justify-end gap-3 pt-2">
        <Button variant="secondary" type="button" onClick={onClose}>
          Cancel
        </Button>

        <Button type="submit" disabled={!isFormValid}>
          {editingStudent ? "Update" : "Add Student"}
        </Button>
      </div>
    </form>
  );
}
