// src/pages/AgentProfile.jsx
import { useParams, Link } from "react-router-dom";

const agents = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Senior Broker & Luxury Specialist",
    location: "New York, NY",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800",
    specialties: ["Luxury Homes", "Waterfront Properties", "Relocation"],
    phone: "(917) 555-0123",
    email: "sarah.chen@atlasnode.com",
    bio: "With over 15 years of experience in high-end real estate, Sarah has helped hundreds of clients find their dream luxury homes in Manhattan and surrounding areas. Known for her white-glove service, deep market knowledge, and exceptional negotiation skills. Sarah is passionate about matching clients with properties that truly reflect their lifestyle and aspirations.",
    experience: "15+ years",
    languages: ["English", "Mandarin"],
    rating: 4.9,
    listingsSold: "187",
  },
  {
    id: 2,
    name: "Michael Rivera",
    role: "Relocation & Family Homes Expert",
    location: "Austin, TX",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
    specialties: ["Relocation", "Family Homes", "Suburban Properties"],
    phone: "(512) 555-0987",
    email: "michael.rivera@atlasnode.com",
    bio: "Michael specializes in making relocation seamless for families and corporate executives. He knows every neighborhood and school district in the Austin metro area and is passionate about helping families find their perfect home. His clients appreciate his patience, attention to detail, and local expertise.",
    experience: "12 years",
    languages: ["English", "Spanish"],
    rating: 4.8,
    listingsSold: "142",
  },
  {
    id: 3,
    name: "Emily Thompson",
    role: "Investment Property Advisor",
    location: "Miami, FL",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800",
    specialties: ["Investment Properties", "Commercial", "Luxury"],
    phone: "(305) 555-3344",
    email: "emily.thompson@atlasnode.com",
    bio: "Emily helps investors find high-return properties with strong cash flow and appreciation potential across South Florida. Her data-driven approach and deep understanding of market trends have helped clients build successful real estate portfolios.",
    experience: "10 years",
    languages: ["English"],
    rating: 4.9,
    listingsSold: "98",
  },
  {
    id: 4,
    name: "David Patel",
    role: "Downtown Condo Specialist",
    location: "Chicago, IL",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800",
    specialties: ["Condos", "Urban Living", "First-Time Buyers"],
    phone: "(312) 555-7766",
    email: "david.patel@atlasnode.com",
    bio: "David has successfully helped over 300 first-time buyers and young professionals find their perfect condo in downtown Chicago. He is known for his patience and ability to simplify the buying process for new homeowners.",
    experience: "8 years",
    languages: ["English", "Hindi"],
    rating: 4.7,
    listingsSold: "156",
  },
  {
    id: 5,
    name: "Aisha Khan",
    role: "Luxury Waterfront Expert",
    location: "Los Angeles, CA",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600",
    specialties: ["Luxury", "Waterfront", "Estates"],
    phone: "(310) 555-2211",
    email: "aisha.khan@atlasnode.com",
    bio: "Aisha specializes in exclusive waterfront estates and luxury homes across Southern California. Her clients value her discretion, market insight, and ability to find hidden gem properties.",
    experience: "14 years",
    languages: ["English", "Urdu"],
    rating: 5.0,
    listingsSold: "112",
  },
  {
    id: 6,
    name: "James Okoro",
    role: "Commercial Real Estate Broker",
    location: "Atlanta, GA",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800",
    specialties: ["Commercial", "Office Space", "Retail"],
    phone: "(404) 555-9988",
    email: "james.okoro@atlasnode.com",
    bio: "James helps businesses and investors find the perfect commercial spaces in Atlanta and surrounding metro areas. His strong negotiation skills and market analysis have led to many successful deals.",
    experience: "11 years",
    languages: ["English"],
    rating: 4.8,
    listingsSold: "89",
  },
  {
    id: 7,
    name: "Sophia Morales",
    role: "First-Time Buyer Specialist",
    location: "Phoenix, AZ",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800",
    specialties: ["First-Time Buyers", "Suburban Homes", "Condos"],
    phone: "(602) 555-4455",
    email: "sophia.morales@atlasnode.com",
    bio: "Sophia is passionate about helping young families and first-time buyers navigate the home buying process with confidence and clarity. She believes everyone deserves a smooth and empowering home buying experience.",
    experience: "9 years",
    languages: ["English", "Spanish"],
    rating: 4.9,
    listingsSold: "134",
  },
  {
    id: 8,
    name: "Liam Dubois",
    role: "Historic Homes & Renovation Expert",
    location: "Boston, MA",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800",
    specialties: ["Historic Homes", "Renovations", "Investment"],
    phone: "(617) 555-1122",
    email: "liam.dubois@atlasnode.com",
    bio: "Liam specializes in restoring and selling historic properties in the Greater Boston area. With a deep appreciation for architectural heritage and modern functionality, he helps clients preserve the past while creating beautiful homes for the future.",
    experience: "13 years",
    languages: ["English", "French"],
    rating: 4.8,
    listingsSold: "76",
  },
];

export default function AgentProfile() {
  const { id } = useParams();
  const agent = agents.find((a) => a.id === parseInt(id));

  if (!agent) {
    return (
      <div className="text-center py-24 text-white text-2xl">
        Agent not found.
      </div>
    );
  }

  return (
    <main className="bg-slate-950 text-white min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-12">

        {/* Back Button */}
        <Link
          to="/agents"
          className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 mb-10 font-medium"
        >
          ← Back to All Agents
        </Link>

        <div className="grid md:grid-cols-5 gap-12">
          {/* Left Column - Photo */}
          <div className="md:col-span-2">
            <div className="sticky top-24">
              <img
                src={agent.img}
                alt={agent.name}
                className="w-full rounded-3xl shadow-2xl mb-8"
              />

              {/* Contact Section */}
              <div className="space-y-4">
                <a
                  href={`tel:${agent.phone}`}
                  className="block w-full bg-white/10 hover:bg-white/20 border border-white/30 py-4 rounded-2xl text-center font-semibold transition"
                >
                  📞 Call {agent.phone}
                </a>
                <a
                  href={`mailto:${agent.email}`}
                  className="block w-full bg-amber-400 hover:bg-amber-300 text-black py-4 rounded-2xl text-center font-semibold transition"
                >
                  ✉️ Email {agent.name.split(" ")[0]}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Profile Details */}
          <div className="md:col-span-3">
            <h1 className="text-5xl font-black mb-2">{agent.name}</h1>
            <p className="text-3xl text-amber-400 mb-2">{agent.role}</p>
            <p className="text-gray-400 text-xl mb-8">{agent.location}</p>

            <div className="flex items-center gap-3 mb-10">
              <span className="text-4xl">★</span>
              <span className="text-5xl font-bold text-amber-400">{agent.rating}</span>
              <span className="text-gray-400 text-lg">• Highly Rated Agent</span>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-semibold mb-5">About {agent.name.split(" ")[0]}</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                {agent.bio}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-10 mb-12">
              <div>
                <p className="text-gray-400 text-sm tracking-widest">EXPERIENCE</p>
                <p className="text-4xl font-bold mt-1">{agent.experience}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm tracking-widest">LANGUAGES</p>
                <p className="text-2xl font-medium mt-1">{agent.languages.join(" • ")}</p>
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-semibold mb-4">Specialties</h3>
              <div className="flex flex-wrap gap-3">
                {agent.specialties.map((spec, i) => (
                  <span
                    key={i}
                    className="bg-white/10 px-5 py-2 rounded-full text-sm font-medium"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}