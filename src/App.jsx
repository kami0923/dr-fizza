import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Expertise from "./components/Expertise";
import Services from "./components/Services";
import Journey from "./components/Journey";
import Testimonials from "./components/Testimonials";
import Booking from "./components/Booking";
import Footer from "./components/Footer";
import FloatingCta from "./components/FloatingCta";

export default function App() {
  return (
    <div className="min-h-screen bg-sand-100 antialiased">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-teal-800 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-sand-50"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Services />
        <Journey />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
      <FloatingCta />
    </div>
  );
}
