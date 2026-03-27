// src/components/FeaturedListings.jsx
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Expanded sample listings
const listings = [
  {
    id: 1,
    title: "Modern Luxury Villa",
    price: 850000,
    beds: 5,
    baths: 4,
    sqft: 4500,
    area: "Downtown",
    images: ["/images/house1.jpg", "/images/house1-2.jpg", "/images/house1-3.jpg"],
    description:
      "This breathtaking modern villa redefines luxury living with its open-concept design, floor-to-ceiling windows, chef-inspired kitchen, private infinity pool, and smart home technology.",
  },
  {
    id: 2,
    title: "Cozy Suburban Family Home",
    price: 420000,
    beds: 4,
    baths: 3,
    sqft: 2300,
    area: "Suburbs",
    images: ["/images/house2.jpg", "/images/house2-2.jpg", "/images/house2-3.jpg"],
    description:
      "A warm and inviting family retreat nestled in a peaceful neighborhood. Enjoy a spacious backyard, modern kitchen, cozy fireplace, and four generous bedrooms.",
  },
  {
    id: 3,
    title: "Beachfront Paradise Estate",
    price: 1200000,
    beds: 6,
    baths: 5,
    sqft: 5000,
    area: "Waterfront",
    images: ["/images/house3.jpg", "/images/house3-2.jpg", "/images/house3-3.jpg"],
    description:
      "Wake up to ocean waves in this spectacular beachfront estate with private beach access, panoramic views, infinity-edge pool, and luxurious master suites.",
  },
  {
    id: 4,
    title: "Urban Penthouse Skyline Retreat",
    price: 980000,
    beds: 3,
    baths: 3,
    sqft: 3000,
    area: "City Center",
    images: ["/images/house4.jpg", "/images/house4-2.jpg", "/images/house4-3.jpg"],
    description:
      "Exclusive penthouse with breathtaking skyline views, open floor plan, high-end finishes, and private rooftop terrace.",
  },
  {
    id: 5,
    title: "Mountain Retreat Chalet",
    price: 750000,
    beds: 4,
    baths: 3.5,
    sqft: 3800,
    area: "Hillside",
    images: ["/images/house5.jpg", "/images/house5-2.jpg", "/images/house5-3.jpg"],
    description:
      "Escape to serenity in this stunning mountain chalet surrounded by nature, with vaulted ceilings, stone fireplace, and panoramic views.",
  },
  {
    id: 6,
    title: "Elegant Historic Manor",
    price: 1100000,
    beds: 5,
    baths: 4.5,
    sqft: 5200,
    area: "Historic District",
    images: ["/images/house6.jpg", "/images/house6-2.jpg", "/images/house6-3.jpg"],
    description:
      "Timeless elegance meets modern luxury in this beautifully restored historic manor with grand entryway and private gardens.",
  },
];

export default function FeaturedListings() {
  return (
    <section className="relative py-16 sm:py-24 bg-slate-950 text-white overflow-hidden">

      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920')",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/90 to-slate-950"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-center mb-4 sm:mb-6 text-white drop-shadow-lg">
          Featured Homes
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-gray-200 text-center mb-10 sm:mb-12 max-w-3xl mx-auto">
          Discover our handpicked collection of extraordinary properties. Click any listing to explore full details and connect with our expert agents.
        </p>

        {/* Listings Grid */}
        <div className="grid gap-8 sm:gap-10 md:gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((listing) => (
            <div
              key={listing.id}
              className="group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:border-amber-400/50 transition-all duration-500"
            >
              {/* Image Carousel */}
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                loop
                className="h-64 sm:h-80 w-full rounded-t-2xl sm:rounded-t-3xl"
              >
                {listing.images.map((img, idx) => (
                  <SwiperSlide key={idx}>
                    <img
                      src={img}
                      alt={`${listing.title} view ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Details */}
              <div className="p-5 sm:p-6 md:p-8">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold group-hover:text-amber-400 transition">
                    {listing.title}
                  </h3>
                  <span className="text-xl sm:text-2xl font-black text-amber-400">
                    ${listing.price.toLocaleString()}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-gray-400 mb-3">
                  {listing.beds} beds • {listing.baths} baths • {listing.sqft.toLocaleString()} sqft
                </p>
                <p className="text-sm sm:text-base text-gray-300 mb-4">{listing.area}</p>

                <p className="text-sm sm:text-base text-gray-400 line-clamp-3 mb-6">
                  {listing.description}
                </p>

                {/* Main View Details Button */}
                <Link
                  to={`/listings/${listing.id}`}
                  className="block w-full bg-amber-400 hover:bg-amber-300 text-black py-3 sm:py-4 rounded-xl font-bold text-center transition shadow-md hover:shadow-lg mb-3"
                >
                  View Full Details
                </Link>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/agents"
                    className="bg-white/10 hover:bg-white/20 border border-white/20 text-white py-3 rounded-xl font-medium text-center transition text-sm"
                  >
                    Contact Agent
                  </Link>
                  <Link
                    to="/schedule-tour"
                    className="bg-white/10 hover:bg-white/20 border border-white/20 text-white py-3 rounded-xl font-medium text-center transition text-sm"
                  >
                    Schedule Tour
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 sm:mt-24 text-center">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
            Ready to Find Your Perfect Home?
          </h3>
          <p className="text-base sm:text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Our featured homes are just the beginning. Explore thousands more listings and connect with an AtlasNode agent today.
          </p>
          <Link
            to="/listings"
            className="inline-block bg-amber-400 hover:bg-amber-300 text-black px-10 sm:px-14 py-4 sm:py-5 rounded-full font-bold text-lg sm:text-xl shadow-2xl transition-all hover:scale-105"
          >
            Browse All Homes
          </Link>
        </div>
      </div>
    </section>
  );
}