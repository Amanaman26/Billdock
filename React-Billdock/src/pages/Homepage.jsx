import { useState, useEffect } from "react";

export default function Homepage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  // ✅ Hero slider animation
  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % 4);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-50 text-gray-800">

      {/* ✅ Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">

          {/* Logo */}
          <a href="/" className="flex items-center">
            <img src="Logoab.png" alt="BillDock Logo" className="h-14 w-45" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex justify-center items-center space-x-6 font-medium">
            <a href="#home" className="hover:text-blue-600">Home</a>
            <a href="/dashboard" className="hover:text-blue-600">Dashboard</a>
            <a href="#Feature" className="hover:text-blue-600">Features</a>
            <a
              href="/signup"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Login
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-700 focus:outline-none"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4">
            <a href="#home" className="block hover:text-blue-600">Home</a>
            <a href="#features" className="block hover:text-blue-600">Features</a>
            <a
              href="/login"
              className="block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Login
            </a>
          </div>
        )}
      </header>

      {/* ✅ Hero Section */}
      <section className="hero-section relative w-full h-[500px] overflow-hidden">

        <div
          className="slides-container relative h-full w-full flex transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${slideIndex * 100}%)` }}
        >
          {/* Slide 1 */}
          <div className="slide hero-bg-1 flex-shrink-0 w-full h-full flex items-center justify-center">
            <div className="absolute inset-0 bg-black opacity-30"></div>
            <div className="container mx-auto px-6 relative z-10 text-center text-white">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Manage <span className="text-accent">All Your Bills</span> in One Place
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
                Skip the chaos of multiple apps. BillDock centralizes all your bills and subscriptions in one simple view.
              </p>
              <button className="bg-accent hover:bg-pink-700 text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg">
                View Dashboard
              </button>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="slide hero-bg-2 flex-shrink-0 w-full h-full flex items-center justify-center">
            <div className="absolute inset-0 bg-black opacity-30"></div>
            <div className="container mx-auto px-6 relative z-10 text-center text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                ⏰ Smart <span className="text-yellow-300">Subscription Tracking</span>
              </h2>
              <p className="text-xl mb-8">
                Get reminders before due dates, cancel unused services, and avoid paying for what you don’t need.
              </p>
              <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-full text-lg shadow-lg">
                Manage Subscriptions
              </button>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="slide hero-bg-3 flex-shrink-0 w-full h-full flex items-center justify-center">
            <div className="absolute inset-0 bg-black opacity-30"></div>
            <div className="container mx-auto px-6 relative z-10 text-center text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                🔒 Never Miss a <span className="text-green-300">Due Date</span>
              </h2>
              <p className="text-xl mb-10 max-w-2xl mx-auto">
                BillDock sends timely reminders so you're always ahead — no late fees, no surprises.
              </p>
              <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg">
                Set Reminders
              </button>
            </div>
          </div>

          {/* Slide 4 */}
          <div className="slide hero-bg-4 flex-shrink-0 w-full h-full flex items-center justify-center">
            <div className="absolute inset-0 bg-black opacity-30"></div>
            <div className="container mx-auto px-6 relative z-10 text-center text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                📊 Smarter <span className="text-white">Smarter Spending Insights</span>
              </h2>
              <p className="text-xl mb-8">
                Visualize your expenses with detailed charts & reports. Plan your finances smarter with BillDock.
              </p>
              <button className="bg-white hover:bg-gray-100 text-orange-600 font-bold py-3 px-8 rounded-full text-lg shadow-lg">
                View Analytics
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Feature Section 1 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-6">
          <div className="rounded-2xl overflow-hidden shadow-lg order-1 md:order-none transform hover:scale-105 transition">
            <img src="/Dashboard.png" alt="Dashboard" className="w-full h-auto" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">All Your Bills in One Dashboard</h2>
            <p className="text-lg text-gray-600 mb-6">
              Track all your subscriptions and bills from one place. BillDock gives you a clean, unified view of your recurring payments.
            </p>
            <a className="px-5 py-3 border border-gray-800 rounded-lg font-medium hover:bg-gray-800 hover:text-white transition">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* ✅ Feature Section 2 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-6">
          <div>
            <h2 className="text-3xl font-bold mb-4" id="Feature">
              View Bills on Calendar
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Get a marked view of bills, subscriptions and other payments on calendar.
            </p>
            <a className="px-5 py-3 border border-gray-800 rounded-lg font-medium hover:bg-gray-800 hover:text-white transition">
              View Calendar
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition">
            <img src="/Calender.png" alt="Calendar Reminders" className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* ✅ Feature Section 3 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-6">
          <div className="rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition">
            <img src="/Report.png" alt="Analytics" className="w-full h-auto" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Detailed Spending Analytics
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Visualize your expenses with charts and reports. Understand where your money goes each month and plan smarter.
            </p>
            <a className="px-5 py-3 border border-gray-800 rounded-lg font-medium hover:bg-gray-800 hover:text-white transition">
              View Analytics
            </a>
          </div>
        </div>
      </section>

      {/* ✅ Feature Section 4 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-6">
          <div>
            <h2 className="text-3xl font-bold mb-4">Change Settings</h2>
            <p className="text-lg text-gray-600 mb-6">
              BillDock allows you to change settings as per personal preferences.
            </p>
            <a className="px-5 py-3 border border-gray-800 rounded-lg font-medium hover:bg-gray-800 hover:text-white transition">
              Learn About Settings
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg order-1 md:order-none transform hover:scale-105 transition">
            <img src="/Settings.png" alt="Settings" className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* ✅ Footer */}
      <footer className="bg-gray-900 text-gray-300 py-10 mt-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white">BillDock</h3>
            <p className="mt-3 text-sm text-gray-400">
              Simplify your billing & subscription management with one unified platform.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-blue-400">Home</a></li>
              <li><a href="/dashboard" className="hover:text-blue-400">Dashboard</a></li>
              <li><a href="#features" className="hover:text-blue-400">Features</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-3">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400">Docs</a></li>
              <li><a href="#" className="hover:text-blue-400">Help Center</a></li>
              <li><a href="#" className="hover:text-blue-400">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-400">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-500">
          © 2025 BillDock. All rights reserved.
        </div>
      </footer>

    </div>
  );
}
