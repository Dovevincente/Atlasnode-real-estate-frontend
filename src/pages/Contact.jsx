// src/pages/Contact.jsx
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    interestedIn: "Buying a home",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent. We'll connect you with the right agent shortly.");
    // In a real app, you would send this to your backend or email service here
  };

  return (
    <main className="bg-slate-950 text-white min-h-screen">

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1556155092-490a1ba16284?w=1920')",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-slate-950"></div>

        <div className="relative z-10 px-6 max-w-4xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-6">
            Get Matched With An Agent
          </h1>
          <p className="text-xl md:text-2xl text-gray-200">
            Tell us a little about what you're looking for and we'll connect you with the perfect AtlasNode agent.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 max-w-3xl mx-auto px-6">
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition"
                  placeholder="you@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition"
                placeholder="(555) 123-4567"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">What are you interested in?</label>
              <select
                name="interestedIn"
                value={formData.interestedIn}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white focus:outline-none focus:border-amber-400 transition"
              >
                <option>Buying a home</option>
                <option>Selling my home</option>
                <option>Relocating</option>
                <option>Investment properties</option>
                <option>Luxury homes</option>
                <option>Just browsing</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Tell us more about what you're looking for</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition resize-y"
                placeholder="I'm looking for a 3-bedroom home in a good school district under $600k..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-amber-400 hover:bg-amber-300 text-black font-bold py-5 rounded-2xl text-xl transition shadow-xl hover:shadow-2xl"
            >
              Submit Request – We'll Match You With the Right Agent
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-8">
            We typically respond within 1 business day. All information is kept confidential.
          </p>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 bg-slate-900 text-center">
        <p className="text-gray-400">
          Trusted by thousands of home buyers and sellers • Your information is secure
        </p>
      </section>

    </main>
  );
}