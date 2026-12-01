
import { ExternalLink, ShoppingBag, GraduationCap, ClipboardList } from "lucide-react";
import { Link } from "react-router-dom";
import ecommerce from "../images/ecommerce.png";
import student from "../images/student.png";
import todo from "../images/todo.png";

function Projects() {
  const projects = [
    { number: "01", title: "E-Commerce Website", image: ecommerce, category: "REACT DEVELOPMENT", description: "An online shopping website with product listings, categories, product details, cart, wishlist and checkout features.", tech: ["React", "JavaScript", "CSS", "Redux"], icon: <ShoppingBag />, github: "https://github.com/skarthikamoni-123/React-project" },

    { number: "02", title: "Student Management System", image: student, category: "JAVASCRIPT DEVELOPMENT", description: "A student management application to add, update, delete and manage student records.", tech: ["JavaScript", "CSS", "DOM"], icon: <GraduationCap />, github: "https://github.com/skarthikamoni-123/Student-Management-System" },
    
    { number: "03", title: "To-Do List Application", image: todo, category: "JAVASCRIPT PROJECT", description: "A task management application to add, organize and manage daily tasks.", tech: ["HTML", "CSS", "JavaScript", "DOM"], icon: <ClipboardList />, github: "https://github.com/skarthikamoni-123/To-Do-List-" }
  ];

  return (
    <section id="projects" className="section">
      <div className="section-heading">
        <p>MY RECENT WORK</p>
        <h2>My <span>Projects</span></h2>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <div className="project-image-wrapper">
              <img src={project.image} alt={project.title} className="project-image" />
            </div>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <div className="project-icon">{project.icon}</div>
            </div>
            <p className="project-category">{project.category}</p>
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <p className="tools-label">Tools Used:</p>
            <div className="skill-tags project-tags">
              {project.tech.map((item) => <span key={item}>{item}</span>)}
            </div>
            <a href={project.github} className="project-link" target="_blank" rel="noreferrer">View Project <ExternalLink size={16} /></a>
          </div>
        ))}
      </div>
      <div className="view-more">
        <Link to="/projects">View More Projects →</Link>
      </div>
    </section>
  );
}

export default Projects;
