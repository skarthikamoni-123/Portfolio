import { Code2, Monitor, Database, Wrench, Server, BookOpen } from "lucide-react";

function Skills() {
  const skillGroups = [
    { title: "Programming Languages", icon: <Code2 />, skills: ["JavaScript", "Python"] },
    { title: "Frontend Development", icon: <Monitor />, skills: ["HTML", "CSS", "React.js", "Responsive Design"] },
    { title: "Backend Development", icon: <Server />, skills: ["Python", "Django", "REST APIs"] },
    { title: "Database Management", icon: <Database />, skills: ["SQL", "SQLite", "CRUD Operations"] },
    { title: "Tools & Technologies", icon: <Wrench />, skills: ["Git", "GitHub", "VS Code", "Vite"] },
    { title: "Core Concepts", icon: <BookOpen />, skills: ["OOP Concepts", "React Hooks", "DOM Manipulation", "Problem Solving"] }
  ];
  return (
    <section id="skills" className="section">
      <div className="section-heading">
        <p>WHAT I WORK WITH</p>
        <h2>My <span>Skills</span></h2>
      </div>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>
            <div className="skill-icon">{group.icon}</div>
            <h3>{group.title}</h3>
            <div className="skill-tags">
              {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
