// src/pages/Sell.jsx
import { Link } from "react-router-dom";

export default function Sell() {
  return (
    <main className="bg-white text-gray-900">

      {/* ==================== HERO ==================== */}
      <section className="relative h-[90vh] flex items-center justify-center text-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920')",
          }}
        ></div>

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-4xl px-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Sell Your Property with Confidence
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8">
            AtlasNode delivers expert strategy, global exposure, and unmatched results.
          </p>

          <Link
            to="/get-valuation"
            className="bg-white text-black px-10 py-4 rounded-full font-semibold hover:bg-gray-200 transition"
          >
            Get a Free Valuation
          </Link>
        </div>
      </section>

      {/* ==================== INTRO SPLIT ==================== */}
      <section className="py-20 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <img
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200"
          className="rounded-2xl shadow-xl"
        />

        <div>
          <h2 className="text-4xl font-bold mb-6">
            A Smarter Way to Sell Real Estate
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            At AtlasNode, we combine market intelligence, modern marketing, and
            expert negotiation to position your home for maximum value.
          </p>
          <p className="text-lg text-gray-600">
            From pricing strategy to closing, every step is carefully managed to
            ensure a seamless and profitable experience.
          </p>
        </div>
      </section>

      {/* ==================== STATS ==================== */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 text-center gap-10">
          <div>
            <h3 className="text-4xl font-bold">98%</h3>
            <p className="text-gray-600 mt-2">List-to-sale price ratio</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold">30 Days</h3>
            <p className="text-gray-600 mt-2">Average time on market</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold">$500M+</h3>
            <p className="text-gray-600 mt-2">Properties sold</p>
          </div>
        </div>
      </section>

      {/* ==================== PROCESS ==================== */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          Our Selling Process
        </h2>

        <div className="space-y-12">
          {[
            {
              title: "1. Property Evaluation",
              desc: "We analyze your home and the market to determine the best pricing strategy.",
            },
            {
              title: "2. Marketing & Exposure",
              desc: "Professional photography, digital campaigns, and global exposure.",
            },
            {
              title: "3. Showings & Offers",
              desc: "We manage showings and negotiate the strongest possible offers.",
            },
            {
              title: "4. Closing",
              desc: "Smooth transaction management from contract to closing day.",
            },
          ].map((step, i) => (
            <div key={i} className="flex gap-6 items-start">
              <div className="text-2xl font-bold">{step.title.split(".")[0]}</div>
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  {step.title.split(". ")[1]}
                </h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== IMAGE + TEXT ==================== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">
              Global Reach. Local Expertise.
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Your property is showcased across premium platforms, reaching
              qualified buyers worldwide while maintaining a strong local strategy.
            </p>
            <p className="text-lg text-gray-600">
              Our agents understand your market deeply and use that insight to
              negotiate the best outcomes.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"
            className="rounded-2xl shadow-xl"
          />
        </div>
      </section>

      {/* ==================== TESTIMONIAL ==================== */}
      <section className="py-24 text-center max-w-4xl mx-auto px-6">
        <p className="text-2xl italic text-gray-700 mb-6">
          “AtlasNode exceeded our expectations. The entire process was seamless,
          and we sold above asking price within days.”
        </p>
        <h4 className="font-semibold">— Verified Seller</h4>
      </section>

      {/* ==================== FINAL CTA ==================== */}
      <section className="bg-black text-white py-24 text-center">
        <h2 className="text-5xl font-bold mb-6">
          Ready to Sell?
        </h2>
        <p className="text-xl text-gray-300 mb-10">
          Discover your home’s true value today.
        </p>

        <Link
          to="/get-valuation"
          className="bg-white text-black px-10 py-4 rounded-full font-semibold hover:bg-gray-200 transition"
        >
          Start Your Sale
        </Link>
      </section>

    </main>
  );
}