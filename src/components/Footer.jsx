import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">

        {/* Brand & Description */}
        <div>
          <h2 className="text-2xl font-bold text-amber-400 mb-4">AtlasNode</h2>
          <p className="mb-4">
            Modern. Transparent. Local. Helping you find the perfect home with confidence.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="#" className="hover:text-amber-400 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-amber-400 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-amber-400 transition"><FaInstagram /></a>
            <a href="#" className="hover:text-amber-400 transition"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/" className="hover:text-amber-400 transition">Home</Link></li>
            <li><Link to="/listings" className="hover:text-amber-400 transition">Listings</Link></li>
            <li><Link to="/buy" className="hover:text-amber-400 transition">Buy</Link></li>
            <li><Link to="/sell" className="hover:text-amber-400 transition">Sell</Link></li>
            <li><Link to="/about" className="hover:text-amber-400 transition">About Us</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact Us</h3>
          <p className="text-gray-400 mb-2">123 Main Street, Downtown</p>
          <p className="text-gray-400 mb-2">City, Country</p>
          <p className="text-gray-400 mb-2">Phone: +1 234 567 890</p>
          <p className="text-gray-400">Email: info@atlasnode.com</p>
        </div>

      </div>

      {/* Bottom Line */}
      <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} AtlasNode. All rights reserved.
      </div>
    </footer>
  );
}