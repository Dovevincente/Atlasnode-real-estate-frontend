import { Link } from "react-router-dom";

export default function Mortgage() {
  return (
    <main className="bg-white text-gray-900">

      {/* ================= HERO ================= */}
      <section className="relative h-[85vh] flex items-center justify-center text-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920')",
          }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-4xl px-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Find the Right Mortgage for You
          </h1>
          <p className="text-xl text-gray-200 mb-8">
            Get pre-approved, understand your budget, and finance your dream home with confidence.
          </p>

          <Link
            to="/preapproved"
            className="bg-white text-black px-10 py-4 rounded-full font-semibold hover:bg-gray-200 transition"
          >
            Get Pre-Approved
          </Link>
        </div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="py-20 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-6">
            Mortgage Made Simple
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            At AtlasNode, we simplify the mortgage process by helping you understand your purchasing power and guiding you through every step.
          </p>
          <p className="text-lg text-gray-600">
            From pre-approval to closing, our experts ensure a smooth and stress-free experience.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"
          className="rounded-2xl shadow-xl"
        />
      </section>

      {/* ================= BENEFITS ================= */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">
          <div>
            <h3 className="text-xl font-semibold mb-2">Pre-Approval Confidence</h3>
            <p className="text-gray-600">
              Know exactly how much you can afford before you start house hunting.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Tailored Loan Options</h3>
            <p className="text-gray-600">
              Choose from multiple mortgage plans designed to fit your needs.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Expert Guidance</h3>
            <p className="text-gray-600">
              Work with professionals who guide you from application to closing.
            </p>
          </div>
        </div>
      </section>

      {/* ================= LOAN TYPES ================= */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          Loan Options Available
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            "Fixed-Rate Mortgages",
            "Adjustable-Rate Mortgages",
            "FHA Loans",
            "VA Loans",
            "Low Down Payment Options",
            "Refinancing Programs",
          ].map((loan, i) => (
            <div key={i} className="border p-6 rounded-xl hover:shadow-lg transition">
              <h3 className="font-semibold text-lg">{loan}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            How It Works
          </h2>

          <div className="space-y-10">
            {[
              {
                title: "1. Get Pre-Approved",
                desc: "Submit your financial details and receive your loan estimate.",
              },
              {
                title: "2. Understand Your Budget",
                desc: "We help you calculate what you can comfortably afford.",
              },
              {
                title: "3. Choose Your Loan",
                desc: "Select from flexible mortgage options tailored to you.",
              },
              {
                title: "4. Close with Confidence",
                desc: "Finalize your loan and move into your new home.",
              },
            ].map((step, i) => (
              <div key={i}>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CALCULATORS ================= */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          Mortgage Tools & Calculators
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            "Mortgage Payment Calculator",
            "Affordability Calculator",
            "Rent vs Buy Calculator",
            "Amortization Schedule",
          ].map((tool, i) => (
            <div key={i} className="border p-6 rounded-xl hover:shadow-lg transition">
              <h3 className="font-semibold text-lg mb-2">{tool}</h3>
              <p className="text-gray-600">
                Estimate and plan your home financing with ease.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="bg-black text-white py-24 text-center">
        <h2 className="text-5xl font-bold mb-6">
          Start Your Mortgage Journey Today
        </h2>
        <p className="text-xl text-gray-300 mb-10">
          Get pre-approved and take the first step toward owning your dream home.
        </p>

        <Link
          to="/preapproved"
          className="bg-white text-black px-10 py-4 rounded-full font-semibold hover:bg-gray-200 transition"
        >
          Apply Now
        </Link>
      </section>

    </main>
  );
}