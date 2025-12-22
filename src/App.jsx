import "./App.css";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Features from "./components/Features/Features";
import Download from "./components/Download/Download";
import FAQ from "./components/FAQ/FAQ";
import CallToAction from "./components/CallToAction/CallToAction";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Download />
      <FAQ />
      <CallToAction />
    </>
  );
}

export default App;
