import { useState } from "react";

export default function PreApproved() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    income: "",
    employment: "",
    propertyType: "",
    budget: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    setSubmitted(true);
  };

  return (
    <section className="min-h-screen bg-slate-950 text-white py-24 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Get Pre-Approved
          </h1>
          <p className="text-gray-400">
            Fill out this quick form to get pre-approved for your mortgage.
            Our team will review your details and contact you shortly.
          </p>
        </div>

        {/* Success Message */}
        {submitted ? (
          <div className="bg-green-500/10 border border-green-500/30 p-8 rounded-2xl text-center">
            <h2 className="text-2xl font-bold text-green-400 mb-2">
              Application Submitted!
            </h2>
            <p className="text-gray-300">
              Our mortgage team will contact you shortly.
            </p>
          </div>
        ) : (
          /* Form */
          <form
            onSubmit={handleSubmit}
            className="bg-white/5 backdrop-blur border border-white/10 rounded-3xl p-8 grid md:grid-cols-2 gap-6"
          >
            {/* Full Name */}
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              required
              onChange={handleChange}
              className="p-4 rounded-lg bg-slate-900 border border-white/10 focus:outline-none"
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              onChange={handleChange}
              className="p-4 rounded-lg bg-slate-900 border border-white/10 focus:outline-none"
            />

            {/* Phone */}
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              required
              onChange={handleChange}
              className="p-4 rounded-lg bg-slate-900 border border-white/10 focus:outline-none"
            />

            {/* Income */}
            <input
              type="number"
              name="income"
              placeholder="Annual Income ($)"
              required
              onChange={handleChange}
              className="p-4 rounded-lg bg-slate-900 border border-white/10 focus:outline-none"
            />

            {/* Employment */}
            <select
              name="employment"
              required
              onChange={handleChange}
              className="p-4 rounded-lg bg-slate-900 border border-white/10"
            >
              <option value="">Employment Status</option>
              <option>Employed</option>
              <option>Self-Employed</option>
              <option>Unemployed</option>
            </select>

            {/* Property Type */}
            <select
              name="propertyType"
              required
              onChange={handleChange}
              className="p-4 rounded-lg bg-slate-900 border border-white/10"
            >
              <option value="">Property Type</option>
              <option>House</option>
              <option>Apartment</option>
              <option>Commercial</option>
            </select>

            {/* Budget */}
            <input
              type="number"
              name="budget"
              placeholder="Estimated Budget ($)"
              required
              onChange={handleChange}
              className="p-4 rounded-lg bg-slate-900 border border-white/10 md:col-span-2"
            />

            {/* Submit */}
            <button
              type="submit"
              className="md:col-span-2 bg-amber-400 text-black py-4 rounded-xl font-bold hover:bg-amber-300 transition"
            >
              Submit Application
            </button>
          </form>
        )}
      </div>
    </section>
  );
}