import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import InfoSection from "./components/InfoSection";
import PopularSearches from "./components/PopularSearches";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import Stats from "./components/Stats";
import MenuSection from "./components/MenuSection";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import ReviewSummary from "./components/ReviewSummary";
import Highlights from "./components/Highlights";
import OpeningHours from "./components/OpeningHours";
import MapSection from "./components/MapSection";
import Contact from "./components/Contact";
import Reservation from "./components/Reservation";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <InfoSection />
      <PopularSearches />
      <About />
      <WhyChooseUs />
      <Stats />
      <MenuSection />
      <Gallery />
      <Reviews />
      <ReviewSummary />
      <Highlights />
      <OpeningHours />
      <MapSection />
      <Reservation />
      <Contact />
      <FAQ />
      <Footer />
    </main>
  );
}
