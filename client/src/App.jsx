import React ,{ useEffect, useState } from "react";
import {
  Github, Linkedin, Mail, MapPin, Phone, ArrowUpRight, Code2,
  Menu, X, Download, ExternalLink, Send, GraduationCap, Award,
  BriefcaseBusiness, Terminal, Database, Cloud, Cpu
} from "lucide-react";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");

const skills = [
  { group: "Programming languages", icon: Code2, items: ["Python", "C", "C++", "JavaScript", "SQL"] },
  { group: "Frontend", icon: Terminal, items: ["HTML5", "CSS3", "React.js", "Vite", "Responsive Design"] },
  { group: "Backend", icon: Cpu, items: ["Node.js", "Express.js", "REST APIs", "JWT", "Mongoose"] },
  { group: "Database", icon: Database, items: ["MongoDB", "MongoDB Atlas"] },
  { group: "AI development", icon: Code2, items: ["Streamlit", "Groq API"] },
  { group: "Cloud & tools", icon: Cloud, items: ["AWS EC2", "Application Load Balancer", "Git", "GitHub", "VS Code", "Excel"] }
];

const projects = [
  {
    name: "ServiceHub — Home Services Booking Platform",
    type: "Full Stack Web Application",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "JWT", "AWS"],
    description: "A full-stack platform where users can explore home services, add services to a cart and place bookings.",
    details: ["Implemented registration and login with bcrypt password hashing and JWT-protected bookings.", "Built REST APIs with Express.js and Mongoose for users, services, bookings and contact messages.", "Deployed the application on AWS EC2 with an Application Load Balancer and MongoDB Atlas."],
    github: "https://github.com/shivani958/Service-hub",
    live: "https://ServiceHub-ALB-180870333.ap-south-1.elb.amazonaws.com"
  },
  {
    name: "Nova AI Chatbot",
    type: "AI Application",
    tech: ["Python", "Streamlit", "Groq API"],
    description: "An interactive AI chatbot for coding, mathematics and general questions.",
    details: ["Integrated the Groq API to generate AI responses.", "Added chat history, model selection and a clear-chat option.", "Designed a dark-themed interface using Streamlit."],
    github: "https://github.com/shivani958/Nova-AI"
  },
  {
    name: "Amazon E-commerce UI Clone",
    type: "Frontend Project · June 2026",
    tech: ["HTML5", "CSS3", "Flexbox", "Grid", "JavaScript"],
    description: "A responsive frontend inspired by the core layout and shopping experience of an e-commerce website.",
    details: ["Created a product navigation bar and image sliders.", "Built a responsive footer and reusable layouts.", "Used sample data to test page interactions."],
    github: "https://github.com/shivani958/amazon-clone"
  },
  {
    name: "Laser-Based Security Alarm System",
    type: "Academic Hardware Project · March 2026",
    tech: ["LDR", "Transistors", "9V Power Supply"],
    description: "A hardware security prototype developed for a Computer Organization and Architecture presentation.",
    details: ["Designed the circuit layout using an LDR and transistors.", "Built and demonstrated the working prototype."],
    github: ""
  }
];

const navItems = ["Home", "About", "Skills", "Projects", "Education", "Contact"];

function SectionTitle({ eyebrow, title, text }) {
  return <div className="section-title"><span>{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          document.querySelectorAll(".nav-link").forEach((link) =>
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`)
          );
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const updateForm = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  async function submitContact(event) {
    event.preventDefault();
    setStatus({ type: "", text: "" });
    setSending(true);
    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to send your message.");
      setStatus({ type: "success", text: "Thanks! Your message has been saved. I'll get back to you soon." });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus({ type: "error", text: `${error.message} Check that the backend is running and VITE_API_URL is correct.` });
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">SC</span><span>Shivani<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "topnav open" : "topnav"}>
          {navItems.map((item) => <a key={item} className="nav-link" href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let's talk <ArrowUpRight size={16} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span /> OPEN TO INTERNSHIP OPPORTUNITIES</div>
            <p className="kicker">HELLO, I'M</p>
            <h1>Shivani<br /><span>Chaudhary.</span></h1>
            <h2>Junior Full Stack Developer</h2>
            <p className="hero-text">I build responsive web applications and practical AI-powered tools. I enjoy turning ideas into useful digital experiences with clean interfaces and reliable backend systems.</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button secondary" href="#contact">Contact me <Mail size={17} /></a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/shivani958" target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
              <a href="https://linkedin.com/comm/mynetwork/discovery-see-all?usecase=PEOPLE_FOLLOWS&followMember=shivani-chaudhary-142091353" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
              <span><MapPin size={17} /> Lucknow, India</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="hero-card">
              <div className="code-top"><span></span><span></span><span></span><small>developer.js</small></div>
              <div className="code-lines">
                <p><i>01</i> <b>const</b> developer = {"{"}</p>
                <p><i>02</i> &nbsp; name: <em>"Shivani"</em>,</p>
                <p><i>03</i> &nbsp; role: <em>"Full Stack Dev"</em>,</p>
                <p><i>04</i> &nbsp; skills: [</p>
                <p><i>05</i> &nbsp;&nbsp; <em>"React"</em>, <em>"Node.js"</em>,</p>
                <p><i>06</i> &nbsp;&nbsp; <em>"MongoDB"</em>, <em>"Python"</em></p>
                <p><i>07</i> &nbsp; ],</p>
                <p><i>08</i> &nbsp; learning: <em>"Every day"</em></p>
                <p><i>09</i> {"}"};</p>
                <p className="code-comment"><i>10</i> // building ideas into reality ✨</p>
              </div>
              <div className="code-footer"><span><span className="live-dot"></span> Available to collaborate</span><span>UTF-8</span></div>
            </div>
            <div className="float-tag tag-react">⚛ React.js</div>
            <div className="float-tag tag-node">⬡ Node.js</div>
            <div className="float-tag tag-db">◈ MongoDB</div>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section id="about" className="section-wrap section-block">
          <SectionTitle eyebrow="A LITTLE ABOUT ME" title="Curious mind. Practical builder." text="A quick introduction to the person behind the code." />
          <div className="about-grid">
            <div className="about-highlight"><span className="highlight-number">7.82</span><span className="highlight-label">B.Tech CGPA</span><div className="highlight-line"></div><p>Computer Science & Engineering</p></div>
            <div className="about-copy">
              <h3>Building, learning and solving real problems.</h3>
              <p>I'm a B.Tech Computer Science student with hands-on experience building full-stack web applications using React, Node.js, Express and MongoDB, along with AI applications using Python.</p>
              <p>I enjoy learning by building projects, understanding how frontend and backend systems work together, and improving my problem-solving skills. I'm currently seeking an internship where I can contribute, learn from a team and solve real-world problems.</p>
              <div className="about-facts"><span><GraduationCap /> B.Tech Student</span><span><MapPin /> Lucknow, India</span><span><BriefcaseBusiness /> Internship focused</span></div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-wrap section-block tinted">
          <SectionTitle eyebrow="MY TOOLKIT" title="Skills & technologies" text="Technologies and tools I've worked with through coursework and hands-on projects." />
          <div className="skills-grid">
            {skills.map(({ group, icon: Icon, items }) => <article className="skill-card" key={group}><div className="skill-icon"><Icon size={21} /></div><h3>{group}</h3><div className="skill-tags">{items.map((item) => <span key={item}>{item}</span>)}</div></article>)}
          </div>
          <p className="skills-note">Also building my foundations in OOPs, Operating Systems, DBMS, DSA, communication, teamwork and problem solving.</p>
        </section>

        <section id="projects" className="section-wrap section-block">
          <SectionTitle eyebrow="SELECTED WORK" title="Projects I've built" text="A selection of academic and personal projects that reflect my learning and development experience." />
          <div className="projects-grid">
            {projects.map((project, index) => <article className="project-card" key={project.name}>
              <div className="project-card-top"><span className="project-index">0{index + 1}</span><span className="project-type">{project.type}</span></div>
              <h3>{project.name}</h3><p className="project-description">{project.description}</p>
              <ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              <div className="project-tags">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <div className="project-links">{project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> Source code <ExternalLink size={14} /></a>}{project.live && <a href={project.live} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live website</a>}</div>
            </article>)}
          </div>
        </section>

        <section id="education" className="section-wrap section-block tinted">
          <SectionTitle eyebrow="MY JOURNEY" title="Education & milestones" text="The learning journey and milestones that have shaped my development." />
          <div className="timeline">
            <article><span className="timeline-dot"></span><p className="timeline-date">CURRENT</p><h3>Bachelor of Technology — Computer Science & Engineering</h3><p>CGPA: 7.82</p></article>
            <article><span className="timeline-dot"></span><p className="timeline-date">JAN 2023 — MAR 2024</p><h3>Secondary Education</h3><p>Lucknow Public School</p></article>
          </div>
          <div className="milestones-grid">
            <article><Award /><div><h3>Certifications</h3><p>Full Stack Development Certificate — Tutedude</p><p>NCC 'B' Certificate</p></div></article>
            <article><Code2 /><div><h3>Hackathon</h3><p>Participation in Internal Smart India Hackathon (SIH), college round.</p></div></article>
          </div>
        </section>

        <section id="contact" className="section-wrap section-block contact-section">
          <SectionTitle eyebrow="GET IN TOUCH" title="Let's build something useful." text="Have an internship opportunity, collaboration idea or just want to connect? Send me a message." />
          <div className="contact-grid">
            <div className="contact-details">
              <a href="mailto:shivanichaudhary95065@gmail.com"><span><Mail /></span><div><small>EMAIL</small><strong>shivanichaudhary95065@gmail.com</strong></div></a>
              <a href="tel:+919506566312"><span><Phone /></span><div><small>PHONE</small><strong>+91 9506566312</strong></div></a>
              <div><span><MapPin /></span><div><small>LOCATION</small><strong>Lucknow, India</strong></div></div>
              <div className="contact-social"><a href="https://github.com/shivani958" target="_blank" rel="noreferrer"><Github /></a><a href="https://linkedin.com/comm/mynetwork/discovery-see-all?usecase=PEOPLE_FOLLOWS&followMember=shivani-chaudhary-142091353" target="_blank" rel="noreferrer"><Linkedin /></a></div>
            </div>
            <form className="contact-form" onSubmit={submitContact}>
              <div className="form-row"><label>Your name<input name="name" value={form.name} onChange={updateForm} placeholder="Enter your name" required minLength="2" maxLength="80" /></label><label>Email address<input type="email" name="email" value={form.email} onChange={updateForm} placeholder="you@example.com" required maxLength="120" /></label></div>
              <label>Your message<textarea name="message" value={form.message} onChange={updateForm} placeholder="Tell me a little about your idea..." rows="5" required minLength="5" maxLength="2000"></textarea></label>
              <button className="button primary send-button" disabled={sending}>{sending ? "Sending..." : "Send message"} <Send size={16} /></button>
              {status.text && <p className={`form-status ${status.type}`} role="status">{status.text}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">SC</span><span>Shivani<span className="brand-dot">.</span></span></a><p>Designed & built with curiosity and code.</p><span>© {new Date().getFullYear()} Shivani Chaudhary</span></footer>
    </>
  );
}