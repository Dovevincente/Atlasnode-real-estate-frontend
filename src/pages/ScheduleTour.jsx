// src/pages/ScheduleTour.jsx
import { Link } from "react-router-dom";

export default function ScheduleTour() {
  return (
    <main className="bg-slate-950 text-white min-h-screen">

      {/* Hero Section */}
      <section className="relative min-h-[65vh] flex items-center justify-center text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920')",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/85 to-slate-950"></div>

        <div className="relative z-10 px-6 max-w-4xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-6">
            Schedule Your Private Tour
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8">
            Experience the home of your dreams in person — or virtually.
          </p>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Our dedicated agents are ready to give you a personalized tour, answer all your questions, and help you envision your future in this property.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Why Schedule a Tour */}
          <div>
            <h2 className="text-4xl font-bold mb-8">Why Schedule a Tour with AtlasNode?</h2>
            
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-amber-400/10 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">🏠</div>
                <div>
                  <h3 className="text-2xl font-semibold mb-2">See Beyond the Photos</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Photos and videos are great, but nothing compares to walking through the space, feeling the natural light, and imagining your life in the home. Our private tours give you the full experience.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-amber-400/10 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">👥</div>
                <div>
                  <h3 className="text-2xl font-semibold mb-2">Expert Guidance On-Site</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Your AtlasNode agent will be with you every step, pointing out important details, answering questions about the neighborhood, schools, market trends, and helping you make an informed decision.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-amber-400/10 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">📍</div>
                <div>
                  <h3 className="text-2xl font-semibold mb-2">Personalized Experience</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Whether you're a first-time buyer, investor, or looking for your forever home, we tailor every tour to your specific needs, lifestyle, and budget.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Form */}
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-8 text-center">Book Your Tour</h2>

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                <input
                  type="text"
                  className="w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
                  placeholder="Your full name"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                  <input
                    type="email"
                    className="w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
                    placeholder="you@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Preferred Date & Time</label>
                <input
                  type="datetime-local"
                  className="w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Property You're Interested In</label>
                <select className="w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-amber-400">
                  <option value="">Select a property</option>
                  <option>Modern Luxury Villa - Downtown</option>
                  <option>Cozy Suburban Home</option>
                  <option>Beachfront Paradise Estate</option>
                  <option>Urban Penthouse Skyline Retreat</option>
                  <option>Other (please specify in message)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Additional Notes or Questions</label>
                <textarea
                  rows="4"
                  className="w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 resize-y"
                  placeholder="Any special requests or questions for the agent?"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-amber-400 hover:bg-amber-300 text-black font-bold py-4 rounded-2xl text-lg transition shadow-lg hover:shadow-xl mt-4"
              >
                Schedule My Tour
              </button>
            </form>

            <p className="text-center text-gray-400 text-sm mt-6">
              Our team will confirm your tour within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-6">Still Have Questions?</h2>
          <p className="text-gray-300 text-lg mb-10">
            Our friendly team is here to help you every step of the way — from virtual tours to in-person showings.
          </p>
          <Link
            to="/agents"
            className="inline-block bg-white/10 hover:bg-white/20 border border-white/30 px-10 py-4 rounded-full font-semibold transition"
          >
            Talk to an Agent Now
          </Link>
        </div>
      </section>

    </main>
  );
}