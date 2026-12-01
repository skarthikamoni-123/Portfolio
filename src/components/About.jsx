import { Code2, GraduationCap, Lightbulb, Target } from "lucide-react";
function About() {
  const highlights = [
    { icon: <Code2 />, title: "Development", description: "Building responsive and user-friendly web applications using modern technologies." },
    { icon: <GraduationCap />, title: "Education", description: "B.E. graduate from Vivekanandha College of Engineering for Women." },
    { icon: <Lightbulb />, title: "Continuous Learning", description: "Exploring new technologies and improving my programming skills." },
    { icon: <Target />, title: "Career Goal", description: "Aspiring to grow as a software developer and contribute to real-world projects." },
  ];
  return (
    <section id="about" className="section about-section">
      <div className="section-heading">
        <p>GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>Passionate about technology, <span>focused on creating solutions.</span></h3>
          <p>I am an enthusiastic engineering graduate with a strong interest in software development and modern web technologies. I enjoy transforming ideas into practical applications through coding and creativity.</p>
          <p>I have hands-on experience developing projects using React, JavaScript, Python, HTML, CSS and SQL. Through these projects, I have gained practical knowledge of application development, database operations and problem-solving.</p>
          <p>I am eager to begin my professional journey in the software industry, take on new challenges and continuously grow as a developer.</p>
        </div>
        <div className="about-highlights">
          {highlights.map((item) => (
            <div className="about-card" key={item.title}>
              <div className="about-card-icon">{item.icon}</div>
              <div className="about-card-content">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
