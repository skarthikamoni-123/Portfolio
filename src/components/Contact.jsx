import { useState } from "react";
import { Mail, MapPin, Send, Code2 } from "lucide-react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }
  function handleSubmit(event) {
    event.preventDefault();
    const recipient = "YOUR_EMAIL@example.com";
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="section">
      <div className="section-heading">
        <p>LET'S CONNECT</p>
        <h2>Contact <span>Me</span></h2>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <h3>Have an opportunity or a project in mind?</h3>
          <p>I'm interested in entry-level software development opportunities and learning from real-world projects. Feel free to get in touch.</p>

          <div className="contact-item">
            <Mail />
            <div>
              <span>Email</span>
              <p>skarthikamoni@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <MapPin />
            <div>
              <span>Location</span>
              <p>Tiruppur, Tamil Nadu, India</p>
            </div>
          </div>
          <div className="social-links">
            <a href="https://github.com/skarthikamoni-123" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
              <Code2 size={22} />
            </a>
            <a href="https://www.linkedin.com/in/karthika-s-b91187286/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
              <span className="linkedin-icon">in</span>
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Your Name</label>
          <input id="name" name="name" type="text" placeholder="Enter your name" value={form.name} onChange={handleChange} required />
          <label htmlFor="email">Your Email</label>
          <input id="email" name="email" type="email" placeholder="Enter your email" value={form.email} onChange={handleChange} required />
          <label htmlFor="message">Your Message</label>
          <textarea id="message" name="message" rows="5" placeholder="Write your message..." value={form.message} onChange={handleChange} required />
          <button type="submit" className="primary-button">Send Message <Send size={16} /></button>
        </form>
      </div>
    </section>
  );
}
export default Contact;
