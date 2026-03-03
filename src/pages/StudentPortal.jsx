import Sidebar from "../components/layout/Sidebar";
import ProfileCard from "../components/portal/ProfileCard";
import Announcement from "../components/portal/Announcement"; // file is singular
import Footer from "../components/layout/Footer";
import { useState } from "react";

import DarkModeToggle from "../components/ui/DarkModeToggle";

export default function StudentPortal() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
        {/* Overlay that closes sidebar when you tap outside */}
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
          className="flex-1 p-4 sm:p-6 lg:p-10 space-y-6 sm:space-y-8 w-full"
        >
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <h1 className="text-2xl sm:text-3xl font-bold">Student Portal</h1>
            <DarkModeToggle />
          </div>

          <ProfileCard />
          <Announcement />
        </main>
      </div>
      <Footer />
    </div>
  );
}
