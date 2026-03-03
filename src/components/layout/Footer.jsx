export default function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300 py-6">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">
          © 2026 Student Management System. All rights reserved.
        </p>
        <div className="flex space-x-4 mt-2 md:mt-0">
          <a
            href="https://example.com/contact"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer hover:text-white"
          >
            Contact
          </a>
          <a
            href="https://example.com/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer hover:text-white"
          >
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
