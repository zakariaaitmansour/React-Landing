import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Program from "./components/Program";
import Project from "./components/Project";
import CTA from "./components/CTA.jsx";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar/>
      <main>
        <Hero />
        <Program />
        <Project />
        <CTA
          title="Construisez votre première page React."
          text="Un brief, cinq jours, un projet livré."
          email="contact@najm-digital.ma"
        />
      </main>
      <Footer />
    </>
  );
}