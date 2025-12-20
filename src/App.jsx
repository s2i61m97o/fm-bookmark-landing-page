import "./App.css";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Features from "./components/Features/Features"
import Download from "./components/Download/Download";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Download />
    </>
  );
}

export default App;
