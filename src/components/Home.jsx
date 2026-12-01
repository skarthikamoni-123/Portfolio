import { Code2, ArrowDown, Download, Eye } from "lucide-react";

function Home() {
  return (
    <section id="home" className="home section">
      <div className="home-content">
        <p className="intro-label">HELLO, I'M</p>
        <h1>Karthika <span>S</span></h1>
        <h2>Fresher | Aspiring Software Developer</h2>
        <p className="home-description">An enthusiastic engineering graduate passionate about web development, programming, and building practical software solutions. I enjoy learning new technologies and turning ideas into useful applications.</p>

        <div className="home-buttons">
          <a href="#projects" className="primary-button">Explore My Work <ArrowDown size={17} /></a>
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="secondary-button"><Eye size={17} /> View Resume</a>
          <a href="/resume.pdf" download="Karthika_Resume.pdf" className="secondary-button"><Download size={17} /> Download Resume</a>
        </div>

        <div className="social-links">
          <a href="https://github.com/skarthikamoni-123" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Code2 size={22} /></a>
          <a href="https://www.linkedin.com/in/karthika-s-b91187286/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><span className="linkedin-icon">in</span></a>
        </div>
      </div>

      <div className="home-card">
        <div className="code-icon">{"</>"}</div>
        <p className="card-label">MY FOCUS</p>
        <h3>Learn. Build. Improve.</h3>
        <p>Exploring web technologies and creating clean, responsive, user-friendly applications.</p>
        <div className="focus-tags">
          <span>React</span>
          <span>JavaScript</span>
          <span>Python</span>
        </div>
      </div>
    </section>
  );
}
export default Home;
