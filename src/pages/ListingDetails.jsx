// src/pages/ListingDetails.jsx
import { useParams, Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Full rich data (same as FeaturedListings)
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
    description: "A stunning villa with modern design, spacious living areas, private pool, and luxury finishes.",
  },
  {
    id: 2,
    title: "Cozy Suburban Home",
    price: 420000,
    beds: 4,
    baths: 3,
    sqft: 2300,
    area: "Suburbs",
    images: ["/images/house2.jpg", "/images/house2-2.jpg", "/images/house2-3.jpg"],
    description: "A charming family home with a large backyard, modern kitchen, and quiet neighborhood.",
  },
  {
    id: 3,
    title: "Beachfront Paradise",
    price: 1200000,
    beds: 6,
    baths: 5,
    sqft: 5000,
    area: "Waterfront",
    images: ["/images/house3.jpg", "/images/house3-2.jpg", "/images/house3-3.jpg"],
    description: "A beautiful beachfront property with panoramic ocean views, private access to the beach, and luxurious amenities.",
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
    description: "An exclusive penthouse with breathtaking skyline views, open floor plan, and rooftop terrace.",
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
    description: "Escape to serenity in this stunning mountain chalet surrounded by nature.",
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
    description: "Timeless elegance meets modern luxury in this beautifully restored historic manor.",
  },
];

export default function ListingDetails() {
  const { id } = useParams();
  const listing = listings.find((l) => l.id === parseInt(id));

  if (!listing) {
    return <p className="text-center py-24 text-white text-xl">Listing not found.</p>;
  }

  return (
    <section className="bg-slate-950 text-white min-h-screen py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Back Button */}
        <Link
          to="/listings"
          className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 mb-8 font-medium"
        >
          ← Back to All Listings
        </Link>

        {/* Image Gallery */}
        <div className="rounded-3xl overflow-hidden shadow-2xl mb-10">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000 }}
            loop
            className="aspect-video md:aspect-[16/9]"
          >
            {listing.images.map((img, idx) => (
              <SwiperSlide key={idx}>
                <img
                  src={img}
                  alt={`${listing.title} - view ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Property Info */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-10">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-amber-400 mb-2">{listing.title}</h1>
            <p className="text-2xl text-gray-300">
              ${listing.price.toLocaleString()} • {listing.beds} beds • {listing.baths} baths • {listing.sqft.toLocaleString()} sqft
            </p>
            <p className="text-gray-400 text-lg mt-1">{listing.area} Area</p>
          </div>
        </div>

        <p className="text-gray-300 text-lg leading-relaxed mb-12 max-w-3xl">
          {listing.description}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/agents"
            className="flex-1 bg-amber-400 hover:bg-amber-300 text-black py-4 rounded-2xl font-bold text-center text-lg transition shadow-lg hover:shadow-xl"
          >
            Contact Agent
          </Link>

          <Link
            to="/schedule-tour"
            className="flex-1 border border-white/30 hover:bg-white/10 py-4 rounded-2xl font-bold text-center text-lg transition"
          >
            Schedule a Tour
          </Link>
        </div>

      </div>
    </section>
  );
}