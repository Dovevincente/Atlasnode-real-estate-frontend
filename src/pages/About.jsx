// src/pages/About.jsx
import Header from "../components/Header";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      <Header />

      <main className="bg-slate-950 text-white">

        {/* ==================== HERO - Big & Cinematic ==================== */}
        <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920"
            alt="AtlasNode Vision"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-slate-950"></div>

          <div className="relative z-10 px-6 max-w-5xl">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
              Welcome to the <span className="text-amber-400">Future</span> of Real Estate
            </h1>
            <p className="text-2xl md:text-3xl text-gray-200 max-w-4xl mx-auto">
              AtlasNode was built for agents and clients who refuse to settle for ordinary.
            </p>
            <p className="mt-8 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              We combine cutting-edge technology with real human connection to deliver extraordinary results.
            </p>
          </div>
        </section>

        {/* ==================== OUR STORY - Visual & Emotional ==================== */}
        <section className="py-24 max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800"
                alt="Our Journey"
                className="rounded-3xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Our Story</h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                AtlasNode was founded because we saw how broken traditional real estate had become — slow processes, hidden fees, and lack of trust.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                So we built something different. A modern brokerage that puts agents first, clients first, and results first. 
                Today we’re one of the fastest-growing companies in the industry because we deliver what others only promise.
              </p>
            </div>
          </div>
        </section>

        {/* ==================== IMPACT STATS WITH IMAGES ==================== */}
        <section className="py-20 bg-slate-900">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Our Impact Speaks for Itself</h2>
            
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600" alt="Properties" className="w-full h-64 object-cover rounded-2xl mb-6" />
                <div className="text-5xl font-black text-amber-400">3,200+</div>
                <p className="text-gray-400 mt-3">Properties Listed & Sold</p>
              </div>
              <div className="text-center">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600" alt="Clients" className="w-full h-64 object-cover rounded-2xl mb-6" />
                <div className="text-5xl font-black text-amber-400">120K+</div>
                <p className="text-gray-400 mt-3">Happy Clients & Families</p>
              </div>
              <div className="text-center">
                <img src="https://images.unsplash.com/photo-1613977257363-707ba934822f?w=600" alt="Cities" className="w-full h-64 object-cover rounded-2xl mb-6" />
                <div className="text-5xl font-black text-amber-400">28</div>
                <p className="text-gray-400 mt-3">Cities & States Served</p>
              </div>
              <div className="text-center">
                <img src="https://images.unsplash.com/photo-1556155092-490a1ba16284?w=600" alt="Support" className="w-full h-64 object-cover rounded-2xl mb-6" />
                <div className="text-5xl font-black text-amber-400">24/7</div>
                <p className="text-gray-400 mt-3">Agent & Client Support</p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== MEET OUR TEAM (Real Photos) ==================== */}
        <section className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Meet the People Behind AtlasNode</h2>
          
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { name: "Sarah Chen", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600" },
              { name: "Michael Rivera", role: "Head of Luxury Sales", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600" },
              { name: "Emily Thompson", role: "Director of Client Experience", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600" },
            ].map((member) => (
              <div key={member.name} className="group">
                <div className="relative overflow-hidden rounded-3xl">
                  <img src={member.img} alt={member.name} className="w-full aspect-square object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                </div>
                <div className="mt-6 text-center">
                  <h3 className="text-2xl font-bold">{member.name}</h3>
                  <p className="text-amber-400 text-lg">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== OUR CULTURE & COMMUNITY ==================== */}
        <section className="py-24 bg-slate-900">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">A Community That Lifts You Up</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-16">
              At AtlasNode, you’re not just an agent — you’re part of a movement. We celebrate wins together, share knowledge, and grow as one.
            </p>

            <div className="grid md:grid-cols-2 gap-10">
              <div className="relative rounded-3xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1556155092-490a1ba16284?w=800" alt="Team Event" className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 p-8">
                  <p className="text-amber-400 text-lg font-semibold">Annual Summit • 2025</p>
                </div>
              </div>
              <div className="relative rounded-3xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800" alt="Community" className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 p-8">
                  <p className="text-amber-400 text-lg font-semibold">Helping Local Families</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== FINAL CTA ==================== */}
        <section className="py-24 text-center">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-5xl md:text-6xl font-black mb-8">
              Ready to Be Part of Something Bigger?
            </h2>
            <p className="text-2xl text-gray-300 mb-12">
              Join the brokerage that’s changing the game — and changing lives.
            </p>
            <Link
              to="/join"
              className="inline-block bg-amber-400 hover:bg-amber-300 text-black px-14 py-6 rounded-full font-bold text-2xl shadow-2xl transition-all hover:scale-105"
            >
              Join AtlasNode Today
            </Link>
          </div>
        </section>

      </main>
    </>
  );
}