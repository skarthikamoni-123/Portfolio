import { useState } from "react";
import { Menu, X, Download } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [["Home", "home"], ["About", "about"], ["Skills", "skills"], ["Projects", "projects"], ["Certificates", "certificates"], ["Contact", "contact"]];

  return (
    <nav className="navbar">
      <a href="#home" className="logo">Karthika</a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a href="/resume.pdf" className="resume-button" target="_blank" rel="noreferrer"><Download size={16} /> Resume</a>
      </div>
    </nav>
  );
}

export default Navbar;
