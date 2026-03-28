import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop"; // ✅ added

import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Buy from "./pages/Buy";
import Sell from "./pages/Sell";
import Agents from "./pages/Agents";
import FeaturedListings from "./components/FeaturedListings";
import ListingDetails from "./pages/ListingDetails";
import Account from "./pages/Account";
import Mortgage from "./pages/Mortgage";
import PreApproved from "./pages/PreApproved";
import Login from "./pages/Login";
import ScheduleTour from "./pages/ScheduleTour";
import AgentProfile from "./pages/AgentProfile";
import Contact from "./pages/Contact";
import Valuation from "./pages/Valuation";
export default function App() {
  return (
    <>
      {/* ✅ Handles scroll reset on every route change */}
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/buy" element={<Layout><Buy /></Layout>} />
        <Route path="/sell" element={<Layout><Sell /></Layout>} />
        <Route path="/agents" element={<Layout><Agents /></Layout>} />
        <Route path="/listings" element={<Layout><FeaturedListings /></Layout>} />
        <Route path="/listings/:id" element={<Layout><ListingDetails /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/account" element={<Layout><Account /></Layout>} />
        <Route path="/mortgage" element={<Layout><Mortgage /></Layout>} />
        <Route path="/preapproved" element={<Layout><PreApproved /></Layout>} />
        <Route path="/login" element={<Layout><Login /></Layout>} />
        <Route path="/schedule-tour" element={<Layout><ScheduleTour /></Layout>} />
        <Route path="/agent/:id" element={<Layout><AgentProfile /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        <Route path="/valuation" element={<Layout><Valuation /></Layout>}/>
        {/* Optional 404 page */}
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </>
  );
}