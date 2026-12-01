import { Routes, Route } from "react-router-dom";
import Navbar from "./navbar";
import Footer from "./footer";
import Home from "./home";
import About from "./about";
import Skills from "./skills";
import Projects from "./projects";
import Contact from "./contact";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;