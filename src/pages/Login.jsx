import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // 🔥 Replace with your backend API later
      if (form.email === "test@test.com" && form.password === "123456") {
        navigate("/account");
      } else {
        throw new Error("Invalid credentials");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-slate-950 px-6">
      <div className="w-full max-w-md bg-white/5 backdrop-blur border border-white/10 rounded-3xl p-8 shadow-xl">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-center text-white mb-2">
          Welcome Back
        </h1>
        <p className="text-gray-400 text-center mb-6">
          Login to your AtlasNode account
        </p>

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg mb-4 text-center">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            onChange={handleChange}
            className="p-4 rounded-lg bg-slate-900 border border-white/10 focus:outline-none text-white"
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            onChange={handleChange}
            className="p-4 rounded-lg bg-slate-900 border border-white/10 focus:outline-none text-white"
          />

          {/* Forgot */}
          <div className="text-right">
            <Link to="/forgot-password" className="text-sm text-amber-400 hover:underline">
              Forgot Password?
            </Link>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="bg-amber-400 text-black py-3 rounded-lg font-bold hover:bg-amber-300 transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Register */}
        <p className="text-gray-400 text-center mt-6">
          Don’t have an account?{" "}
          <Link to="/register" className="text-amber-400 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </section>
  );
}