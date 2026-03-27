import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <>
      {/* Header is fixed across all pages */}
      <Header />

      {/* Push content below header */}
      <main className="pt-20 bg-slate-950 text-white">{children}</main>

      {/* Footer is fixed across all pages */}
      <Footer />
    </>
  );
}