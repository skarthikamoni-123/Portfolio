import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import AllProjects from "./pages/AllProjects";
import "./App.css";

function Portfolio() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      <footer className="footer">
        <p>© 2026 Karthika S Built with React.</p>
      </footer>
    </>
  );
}

function ProjectsPage() {
  return (
    <>
      <Navbar />
      <AllProjects />
      <footer className="footer">
        <p>© 2026 Karthika S Built with React.</p>
      </footer>
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/projects" element={<ProjectsPage />} />
    </Routes>
  );
}

export default App;
