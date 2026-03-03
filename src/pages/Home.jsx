import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useStudents } from "../context/StudentContext";
import StatsCards from "../components/layout/StatsCards";
import Footer from "../components/layout/Footer";

export default function Home() {
  const { user } = useAuth();
  const { rawStudents } = useStudents();

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section
        className="relative h-64 sm:h-80 lg:h-96 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1950&q=80 ')",
        }}
      >
        <div className="absolute inset-0 bg-indigo-900/60"></div>
        <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-4">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-2 sm:mb-4">
            Student Management System
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-indigo-200 max-w-2xl">
            Organize, analyze, and empower education with a modern intuitive
            platform built for schools and universities.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-grow py-8 sm:py-12 px-4 sm:px-6 lg:px-20">
        {/* Stats */}
        {rawStudents && rawStudents.length > 0 && (
          <div className="mb-16">
            <StatsCards students={rawStudents} />
          </div>
        )}

        {/* CTA */}
        <div className="text-center mb-16">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link
              to="/login"
              className="inline-block bg-indigo-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-medium shadow hover:bg-indigo-700 transition cursor-pointer text-sm sm:text-base"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="inline-block bg-white text-indigo-600 border border-indigo-600 px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-medium shadow hover:bg-indigo-50 transition cursor-pointer text-sm sm:text-base"
            >
              Register
            </Link>
          </div>
        </div>

        {/* Features */}
        <section className="grid gap-6 sm:gap-8 lg:gap-12 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col items-center text-center">
            <img
              src="https://kimi-web-img.moonshot.cn/img/dashboardbuilder.net/6214ecb954f0ac81e84f2280214d4dc24a44abdb.png"
              alt="Analytics"
              className="w-full h-40 object-cover rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold mb-2 text-indigo-700 dark:text-indigo-300">
              Powerful Analytics
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Get insights into student performance and enrollment trends with
              robust reporting tools.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <img
              src="https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/e86bfa9e657f4a79fee62c064a36b54e8270719c.jpg"
              alt="Security"
              className="w-full h-40 object-cover rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold mb-2 text-indigo-700 dark:text-indigo-300">
              Secure &amp; Reliable
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Access controls and data encryption ensure student information is
              safe and compliant.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <img
              src="https://kimi-web-img.moonshot.cn/img/www.inmotionhosting.com/02f282921b357cc114a1f1b9b2ba8acbb9449ed6.png"
              alt="Responsive"
              className="w-full h-40 object-cover rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold mb-2 text-indigo-700 dark:text-indigo-300">
              Responsive Design
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Use the system on any device, from desktops to tablets and mobile
              phones.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
