// src/pages/Buy.jsx
import { Link } from "react-router-dom";

export default function Buy() {
  return (
    <main className="bg-slate-950 text-white min-h-screen">

      {/* ==================== HERO - Video Background + Welcoming Message ==================== */}
<section className="relative min-h-[70vh] md:min-h-screen flex items-center justify-center text-center overflow-hidden">
  {/* Video Background - YOUR OWN VIDEO */}
  <video
    autoPlay
    muted
    loop
    playsInline
    preload="auto"
    poster="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920" // fallback static image
    className="absolute inset-0 w-full h-full object-cover"
  >
    <source src="/videos/hero-video2.mp4" type="video/mp4" />
    {/* Optional fallback remote video if your file doesn't load */}
    <source
      src="https://cdn.coverr.co/videos/coverr-aerial-view-of-luxury-villa-with-pool-2023-1080p.mp4"
      type="video/mp4"
    />
    Your browser does not support the video tag.
  </video>

  {/* Darker overlay for better text readability */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/75 to-slate-950 z-10"></div>

  {/* Content */}
  <div className="relative z-20 px-4 sm:px-6 max-w-5xl">
    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-4 md:mb-6">
      Buy With AtlasNode
    </h1>
    <p className="text-xl sm:text-2xl md:text-3xl text-gray-200 max-w-4xl mx-auto mb-6 md:mb-8">
      Find your perfect home with confidence
    </p>
    <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 md:mb-14">
      Whether you're a first-time buyer, moving up, or investing, our dedicated team and specialized services make every step seamless and stress-free.
    </p>

    <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
      <Link
        to="/listings"
        className="bg-amber-400 hover:bg-amber-300 text-black px-8 py-4 sm:px-12 sm:py-5 rounded-full font-bold text-lg sm:text-xl shadow-2xl transition-all hover:scale-105"
      >
        Start Your Search Today
      </Link>
      <Link
        to="/get-valuation"
        className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-black px-8 py-4 sm:px-12 sm:py-5 rounded-full font-bold text-lg sm:text-xl transition-all hover:scale-105"
      >
        Get a Free Valuation
      </Link>
    </div>
  </div>
</section>

      {/* ==================== VIRTUAL BUYING STEP-BY-STEP ==================== */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-10 md:mb-12">
          Virtual Home Buying, Step by Step
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          <StepCard
            number="1"
            title="Search & Discover"
            description="Use our advanced search tools to explore listings from anywhere — filter by price, location, features, and more."
            img="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800"
          />
          <StepCard
            number="2"
            title="Virtual Tours & 3D Walkthroughs"
            description="Step inside homes with immersive 3D tours, 360° views, and live video walkthroughs with your agent."
            img="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
          />
          <StepCard
            number="3"
            title="Ask Questions & Get Answers"
            description="Chat or video call with agents, request more details, and get real-time insights without leaving home."
            img="https://images.unsplash.com/photo-1556155092-490a1ba16284?w=800"
          />
          <StepCard
            number="4"
            title="Make an Offer Online"
            description="Submit offers digitally, review disclosures, and sign documents securely from your device."
            img="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800"
          />
          <StepCard
            number="5"
            title="Close Remotely"
            description="Complete inspections, appraisals, and closing electronically — fast, safe, and paperless."
            img="https://images.unsplash.com/photo-1613977257363-707ba934822f?w=800"
          />
          <StepCard
            number="6"
            title="Move In with Confidence"
            description="Receive your keys (physical or digital) and celebrate your new home — all coordinated seamlessly."
            img="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800"
          />
        </div>
      </section>

      {/* ==================== WHY GO VIRTUAL? ==================== */}
      <section className="py-16 md:py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10 md:mb-12">
            Why Go Virtual with AtlasNode?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            <BenefitCard
              title="Convenience"
              description="Tour homes anytime, anywhere — no scheduling conflicts or travel required."
              img="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600"
            />
            <BenefitCard
              title="Safety"
              description="Minimize in-person visits, especially important during health concerns or busy schedules."
              img="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600"
            />
            <BenefitCard
              title="Better Decisions"
              description="High-quality visuals and details help you evaluate properties more thoroughly before committing."
              img="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600"
            />
          </div>

          <div className="mt-12 md:mt-16">
            <Link
              to="/listings"
              className="inline-block bg-amber-400 hover:bg-amber-300 text-black px-10 sm:px-14 py-5 sm:py-6 rounded-full font-bold text-lg sm:text-2xl shadow-2xl transition-all hover:scale-105"
            >
              Start Virtual Touring Now
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== FINAL CTA ==================== */}
      <section className="py-20 md:py-32 text-center relative">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 md:mb-8">
            Ready to Buy Your Dream Home Virtually?
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-8 md:mb-12">
            Let AtlasNode's virtual tools and expert agents bring the perfect property to you — safely and efficiently.
          </p>
          <Link
            to="/listings"
            className="inline-block bg-amber-400 hover:bg-amber-300 text-black px-10 sm:px-14 py-5 sm:py-6 rounded-full font-bold text-lg sm:text-2xl shadow-2xl transition-all hover:scale-105"
          >
            Browse Virtual Listings
          </Link>
        </div>
      </section>

    </main>
  );
}

// Reusable Step Card
function StepCard({ number, title, description, img }) {
  return (
    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden hover:border-amber-400/50 transition">
      <img src={img} alt={title} className="w-full h-48 sm:h-64 object-cover" />
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-2xl md:text-3xl font-black text-amber-400">{number}</span>
          <h3 className="text-xl md:text-2xl font-bold">{title}</h3>
        </div>
        <p className="text-gray-300 text-base md:text-lg">{description}</p>
      </div>
    </div>
  );
}

// Reusable Benefit Card
function BenefitCard({ title, description, img }) {
  return (
    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden hover:border-amber-400/50 transition">
      <img src={img} alt={title} className="w-full h-48 sm:h-64 object-cover" />
      <div className="p-6 md:p-8">
        <h3 className="text-xl md:text-2xl font-bold text-amber-400 mb-4">{title}</h3>
        <p className="text-gray-300 text-base md:text-lg">{description}</p>
      </div>
    </div>
  );
}