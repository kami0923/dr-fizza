import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Expertise from "./components/Expertise";
import Journey from "./components/Journey";
import Testimonials from "./components/Testimonials";
import Booking from "./components/Booking";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-sand-100">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Journey />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}
