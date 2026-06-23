import Hero from "./components/Hero";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Location from "./components/Location";

export default function Home() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "#eeeeee" }}>
      {/* Hero */}
      <Hero />

      {/* Services + Prices */}
      <Services />

      {/* Gallery */}
      <Gallery />

      {/* Location + Hours */}
      <Location />
    </main>
  );
}
