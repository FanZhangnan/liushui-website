import StarField from "./components/StarField";
import { useReveal } from "./lib/useReveal";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Nav from "./sections/Nav";
import Now from "./sections/Now";
import Principles from "./sections/Principles";
import Work from "./sections/Work";

export default function App() {
  useReveal();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ivory focus:px-4 focus:py-2 focus:text-night"
      >
        跳到正文
      </a>
      <StarField />
      <Nav />
      <main id="main" className="relative z-10">
        <Hero />
        <Now />
        <Work />
        <Principles />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
