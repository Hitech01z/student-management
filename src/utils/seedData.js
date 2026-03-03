import { generateId } from "./generateId";

export const seedStudents = [
  {
    id: generateId(),
    name: "Adebayo Samuel",
    email: "samuel@uni.edu",
    course: "Computer Science",
    level: "400",
  },
  {
    id: generateId(),
    name: "Chidinma Okoro",
    email: "chidinma@uni.edu",
    course: "Information Systems",
    level: "300",
  },
  {
    id: generateId(),
    name: "Musa Ibrahim",
    email: "musa@uni.edu",
    course: "Software Engineering",
    level: "200",
  },
];