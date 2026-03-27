import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Account() {
  const navigate = useNavigate(); // ✅ ADD THIS

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Basic validation
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log(form);

    // ✅ Simulate successful signup
    alert("Account created successfully! Please log in.");

    // 🔥 REDIRECT TO LOGIN PAGE
    navigate("/login");
  };

  return (
    <main className="min-h-screen grid md:grid-cols-2">

      {/* LEFT SIDE */}
      <div className="flex items-center justify-center px-6 py-12 bg-white">
        <div className="w-full max-w-md">

          <h1 className="text-3xl font-bold mb-2">
            Create Your Account
          </h1>
          <p className="text-gray-500 mb-8">
            Join AtlasNode and unlock premium real estate access.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                onChange={handleChange}
                className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                onChange={handleChange}
                className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                required
              />
            </div>

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number (optional)"
              onChange={handleChange}
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              required
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              required
            />

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
            >
              Create Account
            </button>
          </form>

          {/* ✅ SIGN IN LINK (ALREADY CORRECT) */}
          <p className="text-sm text-gray-500 mt-6 text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-black font-semibold">
              Sign in
            </Link>
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="hidden md:flex flex-col justify-center px-12 bg-gray-100">
        <div className="max-w-md">

          <h2 className="text-4xl font-bold mb-6">
            Welcome to AtlasNode
          </h2>

          <p className="text-gray-600 mb-10">
            Your personalized real estate experience starts here.
          </p>

          <div className="space-y-6">

            <div>
              <h3 className="font-semibold text-lg">
                Discover Premium Listings
              </h3>
              <p className="text-gray-500">
                Get access to exclusive homes and investment opportunities.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Stay Ahead of the Market
              </h3>
              <p className="text-gray-500">
                Receive alerts for new listings, price changes, and trends.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Save & Track Properties
              </h3>
              <p className="text-gray-500">
                Build your portfolio and manage your favorites in one place.
              </p>
            </div>

          </div>

        </div>
      </div>

    </main>
  );
}