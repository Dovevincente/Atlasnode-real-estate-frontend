// src/pages/Valuation.jsx
import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Valuation() {
  const [formData, setFormData] = useState({
    address: "",
    propertyType: "House",
    bedrooms: "",
    bathrooms: "",
    sqft: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Our team will analyze your property and send you a detailed valuation within 24 hours.");
    // TODO: Connect to backend later
  };

  return (
    <>
      <Header />

      <main className="bg-slate-950 text-white min-h-screen">

        {/* HERO WITH YOUR OWN VIDEO BACKGROUND */}
        <section className="relative min-h-[70vh] flex items-center justify-center text-center overflow-hidden">
          {/* Your Video Background */}
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920"
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/videos/hero-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/75 to-slate-950 z-10"></div>

          {/* Content */}
          <div className="relative z-20 px-6 max-w-4xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-6">
              Get Your Free Property Valuation
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
              Receive an accurate market value estimate from our expert team in under 24 hours.
            </p>
          </div>
        </section>

        {/* Valuation Form */}
        <section className="py-20 max-w-3xl mx-auto px-6">
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-10 md:p-16">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Property Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition"
                  placeholder="123 Main Street, New York, NY"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Property Type</label>
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white focus:outline-none focus:border-amber-400 transition"
                  >
                    <option>House</option>
                    <option>Condo</option>
                    <option>Townhouse</option>
                    <option>Apartment</option>
                    <option>Villa / Estate</option>
                    <option>Land / Lot</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Bedrooms</label>
                  <input
                    type="number"
                    name="bedrooms"
                    value={formData.bedrooms}
                    onChange={handleChange}
                    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition"
                    placeholder="3"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Bathrooms</label>
                  <input
                    type="number"
                    name="bathrooms"
                    value={formData.bathrooms}
                    onChange={handleChange}
                    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition"
                    placeholder="2.5"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Square Footage</label>
                  <input
                    type="number"
                    name="sqft"
                    value={formData.sqft}
                    onChange={handleChange}
                    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition"
                    placeholder="2500"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition"
                    placeholder="you@example.com"
                  />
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
              </div>

              <button
                type="submit"
                className="w-full bg-amber-400 hover:bg-amber-300 text-black font-bold py-6 rounded-2xl text-xl transition shadow-xl mt-8"
              >
                Get My Free Valuation Now
              </button>
            </form>

            <p className="text-center text-gray-400 text-sm mt-10">
              Our expert team will review your property details and provide a comprehensive market valuation within 24 hours.
            </p>
          </div>
        </section>

      </main>
          </>
  );
}