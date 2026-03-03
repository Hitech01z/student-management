export function validateStudent(data) {
  if (
    !data.name ||
    !data.email ||
    !data.course ||
    !data.level
  ) {
    return "All fields are required";
  }

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(data.email)) {
    return "Invalid email format";
  }

  return null;
}