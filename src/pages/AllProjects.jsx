
import {
  ExternalLink,
  StickyNote,
  CloudSun,
  Hotel,
  ReceiptText,
  Gamepad2,
  Users,
  Monitor,
} from "lucide-react";

import { Link } from "react-router-dom";

import notes from "../images/notes.png";
import weather from "../images/weather.png";
import hotel from "../images/hotel.png";
import billing from "../images/billing.png";
import clickmania from "../images/clickmania.png";
import crowdsync from "../images/crowdsync.png";
import portfolio from "../images/portfolio.png";

function AllProjects() {
  const projects = [
    {
      number: "04",
      title: "Notes Application",
      image: notes,
      category: "JAVASCRIPT PROJECT",
      description:
        "A notes application to create, edit and delete personal notes.",
      tech: ["HTML", "CSS", "JavaScript", "DOM"],
      icon: <StickyNote />,
      github: "https://github.com/skarthikamoni-123/Notes-App",
    },
    {
      number: "05",
      title: "Weather Application",
      image: weather,
      category: "JAVASCRIPT PROJECT",
      description:
        "A weather application that displays weather information using a weather API.",
      tech: ["HTML", "CSS", "JavaScript", "Weather API"],
      icon: <CloudSun />,
      github: "https://github.com/skarthikamoni-123/Weather-Project",
    },
    {
      number: "06",
      title: "Hotel Management System",
      image: hotel,
      category: "PYTHON PROJECT",
      description:
        "A desktop application to manage guest details, room bookings and customer records.",
      tech: ["Python", "Tkinter", "SQLite"],
      icon: <Hotel />,
      github: "https://github.com/skarthikamoni-123/Hotel-Management",
    },
    {
      number: "07",
      title: "Billing Management System",
      image: billing,
      category: "PYTHON PROJECT",
      description:
        "A billing application with product selection, GST calculation and receipt generation.",
      tech: ["Python", "Tkinter"],
      icon: <ReceiptText />,
      github: "https://github.com/skarthikamoni-123/Billing-Project",
    },
    {
      number: "08",
      title: "Click Mania",
      image: clickmania,
      category: "PYTHON PROJECT",
      description:
        "An interactive color tile game developed using Python Tkinter.",
      tech: ["Python", "Tkinter"],
      icon: <Gamepad2 />,
      github: "https://github.com/skarthikamoni-123/ClickMania-",
    },
    {
      number: "09",
      title: "CrowdSync",
      image: crowdsync,
      category: "IOT PROJECT",
      description:
        "An intelligent crowd monitoring system that tracks occupancy across two entrances.",
      tech: ["ESP32", "IoT", "Raspberry Pi", "Python"],
      icon: <Users />,
    },
    {
      number: "10",
      title: "Personal Portfolio Website",
      image: portfolio,
      category: "REACT DEVELOPMENT",
      description:
        "A responsive personal portfolio website to showcase my skills and projects.",
      tech: ["React", "JavaScript", "CSS", "Vite"],
      icon: <Monitor />,
      github: "#",
    },
  ];

  return (
    <section className="section all-projects-section" id="all-projects">

      <div className="section-heading">
        <p>MY WORK & CONTRIBUTIONS</p>
        <h2>
          All <span>Projects</span>
        </h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>

            <div className="project-image-wrapper">
              <img
                src={project.image}
                alt={project.title}
                className="project-image"
              />
            </div>

            <div className="project-top">
              <span className="project-number">
                {project.number}
              </span>

              <div className="project-icon">
                {project.icon}
              </div>
            </div>

            <p className="project-category">
              {project.category}
            </p>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <p className="tools-label">Tools Used:</p>

            <div className="skill-tags project-tags">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <a
              href={project.github}
              className="project-link"
              target="_blank"
              rel="noreferrer"
            >
              View Project <ExternalLink size={16} />
            </a>

          </div>
        ))}
      </div>

      <div className="view-more">
        <Link to="/#projects">
          ← Back to Home
        </Link>
      </div>

    </section>
  );
}

export default AllProjects;
