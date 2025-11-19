import { useState } from "react";
import { registerUser } from "../utils/auth";

export default function Signup() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const res = await registerUser(name, email, password);

    if (res.message === "Signup successful") {
      alert("Signup successful!");
      window.location.href = "/login";
    } else {
      alert(res.message);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Navbar */}
      <header className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">

          <a href="/" className="flex items-center">
            <img src="/Logo3.jpg" alt="Logo" className="h-12" />
          </a>

          <nav className="hidden md:flex items-center space-x-6 font-medium text-gray-700">
            <a href="/" className="hover:text-blue-600">Home</a>
            <a href="/dashboard" className="hover:text-blue-600">Dashboard</a>
            <a href="#features" className="hover:text-blue-600">Features</a>
            <a href="#pricing" className="hover:text-blue-600">Pricing</a>
            <a
              href="/login"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Login
            </a>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-700"
          >
            ☰
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white px-6 py-4 space-y-4 shadow-lg">
            <a href="/" className="block hover:text-blue-600">Home</a>
            <a href="/dashboard" className="block hover:text-blue-600">Dashboard</a>
            <a href="/login" className="block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Login
            </a>
          </div>
        )}
      </header>

      {/* Signup Form */}
      <main className="flex justify-center items-center min-h-screen px-4 pt-24">
        <div className="bg-white shadow-lg rounded-2xl flex overflow-hidden w-full max-w-4xl">

          {/* Left Section */}
          <div className="hidden md:block w-1/2 p-10 bg-blue-600 text-center">
            <img src="/Logo3.jpg" className="w-2/3 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Welcome to BillDock</h2>
            <p className="text-blue-100">Start tracking your bills today.</p>
          </div>

          {/* Form Section */}
          <div className="w-full md:w-1/2 p-8 sm:p-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
              Create Account
            </h2>

            <form onSubmit={handleSignup} className="space-y-4">
              {/* Name */}
              <div className="relative">
                <img src="/user.png" className="absolute left-3 top-2.5 h-5" />
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  required
                  className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-blue-500 focus:ring-2"
                />
              </div>

              {/* Email */}
              <div className="relative">
                <img src="/email.png" className="absolute left-3 top-2.5 h-5" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  required
                  className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-blue-500 focus:ring-2"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <img src="/lock.png" className="absolute left-3 top-2.5 h-5" />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  required
                  className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-blue-500 focus:ring-2"
                />
                <img src="/hide.png" className="absolute right-3 top-2.5 h-5" />
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <img src="/lock.png" className="absolute left-3 top-2.5 h-5" />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  required
                  className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-blue-500 focus:ring-2"
                />
                <img src="/hide.png" className="absolute right-3 top-2.5 h-5" />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
              >
                Sign Up
              </button>

            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
