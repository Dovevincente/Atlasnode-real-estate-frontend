import { Routes, Route } from "react-router-dom";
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

export default function App() {
  return (
    <Routes>
      {/* Home */}
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />

      {/* Buy */}
      <Route
        path="/buy"
        element={
          <Layout>
            <Buy />
          </Layout>
        }
      />

      {/* Sell */}
      <Route
        path="/sell"
        element={
          <Layout>
            <Sell />
          </Layout>
        }
      />

      {/* Find Agents */}
      <Route
        path="/agents"
        element={
          <Layout>
            <Agents />
          </Layout>
        }
      />

      {/* Listings */}
      <Route
        path="/listings"
        element={
          <Layout>
            <FeaturedListings />
          </Layout>
        }
      />

      {/* Listing Details */}
      <Route
        path="/listings/:id"
        element={
          <Layout>
            <ListingDetails />
          </Layout>
        }
      />

      {/* About */}
      <Route
        path="/about"
        element={
          <Layout>
            <About />
          </Layout>
        }
      />

      {/* Account (user profile, login, etc.) */}
      <Route
        path="/account"
        element={
          <Layout>
            <Account />
          </Layout>
        }
      />

      {/* Mortgage Calculator / Tools */}
      <Route
        path="/mortgage"
        element={
          <Layout>
            <Mortgage />
          </Layout>
        }
      />

      <Route
        path="/preapproved"
        element={
          <Layout>
            <PreApproved />
          </Layout>
        }
      />

      <Route
        path="/login"
        element={
          <Layout>
            <Login />
          </Layout>
        }
      />

      <Route path="/schedule-tour" element={<Layout><ScheduleTour /></Layout>} /> 

      <Route
  path="/agent/:id"
  element={
    <Layout>
      <AgentProfile />
    </Layout>
  }
/>

    <Route
  path="/contact"
  element={
    <Layout>
      <Contact />
    </Layout>
  }
/>

      {/* Optional: 404 fallback (add later if needed) */}
      {/* <Route path="*" element={<NotFound />} /> */}
    </Routes>
  );
}