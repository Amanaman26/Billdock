import { useState } from "react";
import { loginUser } from "../utils/auth";

export default function Login() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    const res = await loginUser(email, password);

    if (res.token) {
      localStorage.setItem("token", res.token);
      alert("Login successful!");
      window.location.href = "/dashboard";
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
            <img src="/Logo3.jpg" className="h-12" />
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
            <a href="/login" className="block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Login</a>
          </div>
        )}
      </header>

      {/* Login Form */}
      <main className="flex justify-center items-center min-h-screen px-4 pt-24">
        <div className="bg-white shadow-lg rounded-2xl flex overflow-hidden w-full max-w-4xl">

          {/* Left UI */}
          <div className="hidden md:block w-1/2 p-10 bg-blue-600 text-center">
            <img src="/Logo3.jpg" className="w-2/3 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Welcome Back!</h2>
            <p className="text-blue-100">Log in to manage your bills.</p>
          </div>

          {/* Right UI + FORM */}
          <div className="w-full md:w-1/2 p-8 sm:p-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Log In</h2>

            <form onSubmit={handleLogin} className="space-y-4">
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

              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
              >
                Log In
              </button>

            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
