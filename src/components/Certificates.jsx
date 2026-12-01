import { Award } from "lucide-react";

function Certificates() {
  const certificates = [
    { id: 1, title: "Web Development", issuer: "Let's Upgrade", detail: "Completed a Web Development course, gaining practical knowledge of HTML and CSS to create and style responsive web pages." },
    { id: 2, title: "Python Tutorials", issuer: "Cybernaut", detail: "Completed Python tutorials and developed an understanding of Python fundamentals, programming concepts, and problem-solving." },
  ];
  return (
    <section id="certificates" className="section">
      <div className="section-heading">
        <p>MY LEARNING JOURNEY</p>
        <h2>Certificates & <span>Achievements</span></h2>
      </div>
      <div className="certificates-grid">
        {certificates.map((certificate) => (
          <article className="certificate-card" key={certificate.id}>
            <div className="certificate-icon">
              <Award size={28} />
            </div>
            <div className="certificate-content">
              <h3>{certificate.title}</h3>
              <h4>{certificate.issuer}</h4>
              <p>{certificate.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Certificates;
