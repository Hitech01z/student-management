export default function DarkModeToggle() {
  const toggle = () => {
    const html = document.documentElement;
    html.classList.toggle("dark");

    const theme = html.classList.contains("dark") ? "dark" : "light";

    localStorage.setItem("theme", theme);
  };

  return (
    <button
      onClick={toggle}
      className="px-3 sm:px-4 py-2 bg-gray-200 dark:bg-slate-700 rounded-xl cursor-pointer hover:bg-gray-300 dark:hover:bg-slate-600 transition text-sm sm:text-base"
    >
      Toggle Dark Mode
    </button>
  );
}
