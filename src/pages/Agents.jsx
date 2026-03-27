// src/pages/Agents.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Agents() {
  const [searchTerm, setSearchTerm] = useState("");
  const [specialtyFilter, setSpecialtyFilter] = useState("All");

  const agents = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Senior Broker & Luxury Specialist",
      location: "New York, NY",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600",
      specialties: ["Luxury Homes", "Waterfront", "Relocation"],
      phone: "(917) 555-0123",
      email: "sarah.chen@atlasnode.com",
      bio: "With over 15 years of experience in high-end real estate, Sarah has helped hundreds of clients find their dream luxury homes in Manhattan and surrounding areas.",
      rating: 4.9,
    },
    {
      id: 2,
      name: "Michael Rivera",
      role: "Relocation & Family Homes Expert",
      location: "Austin, TX",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
      specialties: ["Relocation", "Family Homes", "Suburban"],
      phone: "(512) 555-0987",
      email: "michael.rivera@atlasnode.com",
      bio: "Michael is known for making relocation seamless for families and executives moving to Austin. He knows every neighborhood and school district inside out.",
      rating: 4.8,
    },
    {
      id: 3,
      name: "Emily Thompson",
      role: "Investment Property Advisor",
      location: "Miami, FL",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600",
      specialties: ["Investment", "Commercial", "Luxury"],
      phone: "(305) 555-3344",
      email: "emily.thompson@atlasnode.com",
      bio: "Emily helps investors find high-return properties with strong cash flow and appreciation potential across South Florida.",
      rating: 4.9,
    },
    {
      id: 4,
      name: "David Patel",
      role: "Downtown Condo Specialist",
      location: "Chicago, IL",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600",
      specialties: ["Condos", "Urban Living", "First-Time Buyers"],
      phone: "(312) 555-7766",
      email: "david.patel@atlasnode.com",
      bio: "David has helped over 300 first-time buyers and young professionals find their perfect condo in downtown Chicago.",
      rating: 4.7,
    },
    {
      id: 5,
      name: "Aisha Khan",
      role: "Luxury Waterfront Expert",
      location: "Los Angeles, CA",
      img: "https://images.unsplash.com/photo-1580489944761-09be1ec59862?w=600",
      specialties: ["Luxury", "Waterfront", "Estates"],
      phone: "(310) 555-2211",
      email: "aisha.khan@atlasnode.com",
      bio: "Aisha specializes in exclusive waterfront estates and luxury homes across Southern California.",
      rating: 5.0,
    },
    {
      id: 6,
      name: "James Okoro",
      role: "Commercial Real Estate Broker",
      location: "Atlanta, GA",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
      specialties: ["Commercial", "Office Space", "Retail"],
      phone: "(404) 555-9988",
      email: "james.okoro@atlasnode.com",
      bio: "James helps businesses and investors find the perfect commercial spaces in Atlanta and surrounding metro areas.",
      rating: 4.8,
    },
    {
      id: 7,
      name: "Sophia Morales",
      role: "First-Time Buyer Specialist",
      location: "Phoenix, AZ",
      img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600",
      specialties: ["First-Time Buyers", "Suburban Homes", "Condos"],
      phone: "(602) 555-4455",
      email: "sophia.morales@atlasnode.com",
      bio: "Sophia is passionate about helping young families and first-time buyers navigate the home buying process with confidence.",
      rating: 4.9,
    },
    {
      id: 8,
      name: "Liam Dubois",
      role: "Historic Homes & Renovation Expert",
      location: "Boston, MA",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600",
      specialties: ["Historic Homes", "Renovations", "Investment"],
      phone: "(617) 555-1122",
      email: "liam.dubois@atlasnode.com",
      bio: "Liam specializes in restoring and selling historic properties in the Greater Boston area.",
      rating: 4.8,
    },
  ];

  const filteredAgents = agents.filter((agent) => {
    const matchesSearch =
      agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.bio.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSpecialty =
      specialtyFilter === "All" || agent.specialties.some((s) => s === specialtyFilter);

    return matchesSearch && matchesSpecialty;
  });

  return (
    <main className="bg-slate-950 text-white min-h-screen">

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1556155092-490a1ba16284?w=1920')",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-slate-950"></div>

        <div className="relative z-10 px-6 max-w-5xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-6">
            Find Your Perfect Agent
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Connect with experienced, local AtlasNode agents who know your market and care about your goals.
          </p>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="py-12 bg-slate-900 sticky top-0 z-40 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Search by name, city, or keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400"
            />

            <select
              value={specialtyFilter}
              onChange={(e) => setSpecialtyFilter(e.target.value)}
              className="px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-amber-400"
            >
              <option value="All">All Specialties</option>
              <option value="Luxury Homes">Luxury Homes</option>
              <option value="Relocation">Relocation</option>
              <option value="Investment">Investment</option>
              <option value="Commercial">Commercial</option>
              <option value="First-Time Buyers">First-Time Buyers</option>
            </select>
          </div>
        </div>
      </section>

      {/* Agents Grid */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAgents.map((agent) => (
            <div
              key={agent.id}
              className="group bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden hover:border-amber-400/60 transition-all duration-300"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={agent.img}
                  alt={agent.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-black/70 px-3 py-1 rounded-full text-sm">
                  ★ {agent.rating}
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-1">{agent.name}</h3>
                <p className="text-amber-400 font-medium mb-4">{agent.role}</p>
                <p className="text-gray-400 mb-6">{agent.location}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {agent.specialties.map((spec, i) => (
                    <span
                      key={i}
                      className="text-xs bg-white/10 px-3 py-1 rounded-full text-gray-300"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Link
                    to={`/agent/${agent.id}`}
                    className="flex-1 bg-amber-400 hover:bg-amber-300 text-black font-semibold py-3 rounded-2xl text-center transition"
                  >
                    View Profile
                  </Link>
                  <a
                    href={`mailto:${agent.email}`}
                    className="flex-1 border border-white/30 hover:bg-white/10 py-3 rounded-2xl text-center transition"
                  >
                    Email
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredAgents.length === 0 && (
          <p className="text-center text-gray-400 text-xl py-20">
            No agents found matching your search.
          </p>
        )}
      </section>

      {/* Final CTA */}
      <section className="py-20 text-center bg-slate-900">
        <h2 className="text-4xl font-bold mb-6">Can't Find the Right Agent?</h2>
        <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
          Our team will personally match you with the best agent for your needs and location.
        </p>
        <Link
          to="/contact"
          className="inline-block bg-amber-400 hover:bg-amber-300 text-black px-12 py-5 rounded-full font-bold text-xl shadow-2xl transition-all hover:scale-105"
        >
          Get Matched With an Agent
        </Link>
      </section>

    </main>
  );
}