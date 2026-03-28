// src/pages/Home.jsx
import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroSearch from "../components/HeroSearch";
import FeaturedListings from "../components/FeaturedListings";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";

const testimonials = [
  "AtlasNode transformed my home buying experience completely.",
  "Professional, fast, and incredibly smooth.",
  "I found my dream home in less than a week!",
];

export default function Home() {
  return (
    <>
      <Header />

      <main className="bg-slate-950 text-white overflow-hidden">

        {/* HERO */}
        <section className="relative min-h-screen flex items-center justify-center">
          <video
            autoPlay
            muted
            loop
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/videos/hero-video.mp4" />
          </video>

          <div className="absolute inset-0 bg-black/70" />

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 text-center max-w-5xl px-6"
          >
            <h1 className="text-6xl md:text-8xl font-black mb-6">
              Experience <span className="text-amber-400">Luxury Living</span>
            </h1>

            <p className="text-xl text-gray-300 mb-10">
              Discover homes that redefine comfort, elegance, and lifestyle.
              AtlasNode delivers unmatched real estate experiences tailored to your ambitions.
            </p>

            <HeroSearch />

            <div className="flex gap-6 justify-center mt-10 flex-wrap">
              <Link
                to="/listings"
                className="bg-amber-400 text-black px-10 py-4 rounded-full font-bold hover:scale-105 transition"
              >
                Explore Properties
              </Link>

              <Link
                to="/sell"
                className="border border-amber-400 px-10 py-4 rounded-full hover:bg-amber-400 hover:text-black transition"
              >
                Sell Your Home
              </Link>
            </div>
          </motion.div>
        </section>

        {/* ✅ FEATURED LISTINGS (FIXED) */}
        <FeaturedListings />

        {/* VALUE SECTION */}
        <section className="py-24 bg-slate-900">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

            <motion.img
              src="https://images.unsplash.com/photo-1501183638710-841dd1904471?w=1200"
              className="rounded-3xl"
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            />

            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                A Smarter Way To Buy And  Sell
              </h2>

              <p className="text-gray-400 mb-6 leading-relaxed">
                Our platform seamlessly blends advanced search technology with genuine human expertise to deliver a smarter way to navigate real estate. From intuitive property discovery tools to personalized guidance from experienced professionals, every step is designed with clarity and efficiency in mind. Whether you're purchasing your first home or expanding your portfolio with premium investments, we ensure a transparent, streamlined, and powerful experience tailored to your goals.
              </p>

              <p className="text-gray-400">
                From curated listings to expert negotiation, we handle every detail so you can focus on what matters most.
              </p>
            </motion.div>

          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="py-24">
          <h2 className="text-4xl text-center mb-16">Why Choose AtlasNode</h2>

          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 px-6">
            {[
              "Advanced Search Technology",
              "Verified Agents & Listings",
              "Seamless Buying Experience",
            ].map((text, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10, scale: 1.03 }}
                className="bg-slate-900 p-10 rounded-2xl"
              >
                <h3 className="text-xl font-bold mb-4 text-amber-400">
                  {text}
                </h3>
                <p className="text-gray-400">
                  Experience next-level real estate with tools designed to simplify your journey.
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-24 bg-slate-900 text-center">
          <h2 className="text-4xl mb-12">What Clients Say</h2>

          <Swiper autoplay={{ delay: 4000 }} modules={[Autoplay]}>
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <p className="text-2xl italic text-gray-300 max-w-3xl mx-auto">
                  “{t}”
                </p>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        {/* CTA */}
        <section className="py-28 text-center">
          <h2 className="text-5xl font-bold mb-6">
            Start Your Real Estate Journey Today
          </h2>

          <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
            Whether you're buying, selling, or investing, AtlasNode gives you the tools, insights, and support to succeed.
          </p>

          <Link
            to="/listings"
            className="bg-amber-400 text-black px-14 py-6 rounded-full font-bold text-xl hover:scale-105 transition"
          >
            Get Started
          </Link>
        </section>

      </main>

    </>
  );
}