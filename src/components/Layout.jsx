import Header from "./Header";
import Footer from "./Footer";
import ScrollToTopButton from "./ScrollToTopButton"; // 

export default function Layout({ children }) {
  return (
    <>
      {/* Header is fixed across all pages */}
      <Header />

      {/* Main Content */}
      <main className="pt-20 bg-slate-950 text-white min-h-screen">
        {children}
      </main>

      {/* Footer */}
      <Footer />

      {/* ✅ Floating Scroll To Top Button (GLOBAL) */}
      <ScrollToTopButton />
    </>
  );
}