import "./App.css";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Features from "./components/Features/Features";
import Download from "./components/Download/Download";
import FAQ from "./components/FAQ/FAQ";
import CallToAction from "./components/CallToAction/CallToAction";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Download />
        <FAQ />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}

export default App;
