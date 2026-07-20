import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Stores from "./components/Stores";
import Dining from "./components/Dining";
import Corporate from "./components/Corporate";
import Amenities from "./components/Amenities";
import Reviews from "./components/Reviews";
import Gallery from "./components/Gallery";
import LocationMap from "./components/LocationMap";
import Contact from "./components/Contact";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-[#121417] min-h-screen text-zinc-100 font-sans selection:bg-[#C5A880]/30 selection:text-white" id="root-container">
      {/* 1. Sticky Header/Navigation */}
      <Header />

      {/* Main Single Page Sections Scroll Layout */}
      <main id="main-content-flow">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. About / Overview Section */}
        <About />

        {/* 4. Stores & Retail Section */}
        <Stores />

        {/* 5. Dining / Food Court Section */}
        <Dining />

        {/* 6. Offices / Corporate Tenants Section */}
        <Corporate />

        {/* 7. Amenities Section */}
        <Amenities />

        {/* 8. Reviews / Testimonials Section */}
        <Reviews />

        {/* 9. Gallery / Visual Showcase Section */}
        <Gallery />

        {/* 10. Location & Map Section */}
        <LocationMap />

        {/* 11. Contact / CTA Section */}
        <Contact />

        {/* 12. FAQ Section */}
        <Faq />
      </main>

      {/* 13. Footer */}
      <Footer />
    </div>
  );
}
