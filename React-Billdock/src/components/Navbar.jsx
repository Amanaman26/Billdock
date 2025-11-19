import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const location = useLocation();
  const [dark, setDark] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check Login Status
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  // Dark Mode
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  const toggleTheme = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  };

  // Logout Handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully!");
    window.location.href = "/login";
  };

  // Active Link
  const isActive = (path) =>
    location.pathname === path
      ? "border-blue-500 text-white"
      : "border-transparent text-gray-500 dark:text-gray-300 hover:text-gray-300";

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0d1326] dark:bg-gray-800 shadow-lg border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-7">
        <div className="flex justify-between h-16">

          {/* Left — Logo + Nav */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <img
                src="/Logo3.jpg"
                alt="BillDock Light Logo"
                className="h-14 w-46 block dark:hidden"
              />
              <img
                src="/logoabcd.png"
                alt="BillDock Dark Logo"
                className="h-14 w-46 hidden dark:block"
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">

              {isLoggedIn && (
                <>
                  <Link
                    to="/dashboard"
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${isActive("/dashboard")}`}
                  >
                    Dashboard
                  </Link>

                  <Link
                    to="/add-bill"
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${isActive("/add-bill")}`}
                  >
                    Add Bill
                  </Link>

                  <Link
                    to="/calendar"
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${isActive("/calendar")}`}
                  >
                    Calendar
                  </Link>

                  <Link
                    to="/reports"
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${isActive("/reports")}`}
                  >
                    Reports
                  </Link>

                  <Link
                    to="/settings"
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${isActive("/settings")}`}
                  >
                    Settings
                  </Link>
                </>
              )}

              {/* If not logged in → show Login + Signup */}
              {!isLoggedIn && (
                <>
                  <Link
                    to="/login"
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${isActive("/login")}`}
                  >
                    Login
                  </Link>

                  <Link
                    to="/signup"
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${isActive("/signup")}`}
                  >
                    Signup
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Right — Theme toggle + Logout */}
          <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-6">
            
            <button
              onClick={toggleTheme}
              className="p-1 rounded-full text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 focus:outline-none"
            >
              {dark ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
                </svg>
              )}
            </button>

            {isLoggedIn && (
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Logout
              </button>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}
