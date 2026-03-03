/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";
import { generateId } from "../utils/generateId";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });

  // maintain users list in state so we can reference/modify easily
  const [users, setUsers] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("users")) || [];
      if (stored.length === 0) {
        const admin = {
          id: generateId(),
          name: "Admin",
          email: "admin@site",
          password: "admin",
          role: "admin",
        };
        localStorage.setItem("users", JSON.stringify([admin]));
        return [admin];
      }
      return stored;
    } catch {
      return [];
    }
  });

  const login = (email, password) => {
    const foundUser = users.find(
      (u) => u.email === email && u.password === password,
    );

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("user", JSON.stringify(foundUser));
      return { success: true, user: foundUser };
    }

    return { success: false, message: "Invalid credentials" };
  };

  const register = (data) => {
    const newUser = {
      id: generateId(),
      role: "student",
      ...data,
    };

    const updated = [...users, newUser];
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
