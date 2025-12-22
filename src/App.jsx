import "./App.css";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Features from "./components/Features/Features";
import Download from "./components/Download/Download";
import FAQ from "./components/FAQ/FAQ";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Download />
      <FAQ />
    </>
  );
}

export default App;
