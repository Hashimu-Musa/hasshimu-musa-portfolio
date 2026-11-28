
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Mail,
  Code2,
  Download,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import "./App.css";

const skills = [
  "React.js",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "Prisma",
  "Power Apps",
  "Power Automate",
  "SharePoint",
  "Power BI",
  "Git & GitHub",
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          HM<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <ArrowRight size={16} />
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="status-dot"></span>
            Open to Developer Opportunities
          </motion.div>

          <motion.p
            className="hero-intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            HELLO, I'M HASHIMU MUSA
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            I Build Digital
            <br />
            Experiences That
            <br />
            <span className="gradient-text">Solve Problems.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            I'm a Full-Stack Developer and Microsoft Power Platform
            Developer passionate about building modern web applications,
            business systems and workflow automation solutions.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <a href="#projects" className="primary-button">
              Explore My Work <ArrowRight size={18} />
            </a>

                     <a href="#contact" className="secondary-button">
            Contact Me <Mail size={18} />
          </a>

          <a
            href="/Hashimu-Musa-CV.pdf"
            download="Hashimu-Musa-CV.pdf"
            className="secondary-button"
          >
            Download My CV <Download size={18} />
          </a>
          </motion.div>

          <motion.div
            className="social-links"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <a href="https://github.com/Hashimu-Musa"
              target="_blank" rel="noreferrer" aria-label="GitHub">
              Github 
            </a>
            <a href="https://www.linkedin.com/in/musa-hashimu-2155bb30a/"
              target="_blank" rel="noreferrer" aria-label="LinkedIn">
              Linkedin 
            </a>
            <a href="mailto:musahashim20003@gmail.com"
              aria-label="Email">
              <Mail />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-image-area"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="image-glow"></div>

          <div className="profile-frame">
            <img
              src="/profile.png.jpeg"
              alt="Hashimu Musa - Software Developer"
              className="profile-image"
            />
          </div>

          <div className="floating-card code-card">
            <Code2 size={20} />
            <div>
              <strong>Developer</strong>
              <span>Building solutions</span>
            </div>
          </div>

          <div className="floating-card tech-card">
            <span className="tech-icon">{"</>"}</span>
            <div>
              <strong>Full-Stack</strong>
              <span>Web Development</span>
            </div>
          </div>
        </motion.div>

        <a href="#about" className="scroll-indicator">
          <ArrowDown size={17} /> Scroll to explore
        </a>
      </section>

      <section className="skills-preview" id="skills">
        <p>TECHNOLOGIES I WORK WITH</p>
        <div className="skills-list">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>Turning ideas into <span className="gradient-text">solutions.</span></h2>
        
<p>
  I'm Hashimu Musa, a Full-Stack Developer and Microsoft Power
  Platform Developer passionate about building technology
  solutions that solve real business problems.

  I build modern web applications using React, JavaScript,
  TypeScript, Node.js and PostgreSQL. I also develop business
  applications and workflow automation solutions using
  Microsoft Power Apps, Power Automate, SharePoint and Power BI.

  During my internship as an Application Developer at
  Velvot Nigeria Limited, I gained practical experience
  developing business applications, inventory management
  systems and employee request workflows.

  My goal is to create reliable, user-friendly applications
  that help organizations improve productivity and efficiency.
</p>

      </section>

      <section className="projects-section" id="projects">
        <p className="section-label">MY SELECTED WORK</p>
        <h2>Projects that demonstrate my skills.</h2>
        <p>
          Explore my work in CRM development, school management,
          inventory management and business automation.
        </p>
       <div className="project-grid">

  <div className="project-card">
    <span className="project-type">FULL-STACK DEVELOPMENT</span>
    <h3>CRM Management System</h3>
    <p>
      A customer relationship management system for managing
      companies, contacts, customer information and business activities.
    </p>
    <div className="project-tags">
      <span>React</span>
      <span>Node.js</span>
      <span>PostgreSQL</span>
      <span>Prisma</span>
    </div>

<div className="project-links">
  <a
    href="https://crm-frontend-j6kc.onrender.com"
    target="_blank"
    rel="noreferrer"
  >
    Live Demo <ArrowRight size={15} />
  </a>

  <a
    href="https://github.com/Hashimu-Musa/hashimu-crm"
    target="_blank"
    rel="noreferrer"
  >
    GitHub <Code2 size={15} />
  </a>
</div>

  </div>

  <div className="project-card">
    <span className="project-type">WEB DEVELOPMENT</span>
    <h3>GSSSS Biu School Management System</h3>
    <p>
      A school management application designed to manage students,
      teachers, attendance, examinations, results and school fees.
    </p>
    <div className="project-tags">
      <span>HTML</span>
      <span>CSS</span>
      <span>JavaScript</span>
      <span>Node.js</span>
      <span>PostgreSQL</span>
    </div>

<div className="project-links">
  <a
    href="https://gssss-biu-school.onrender.com"
    target="_blank"
    rel="noreferrer"
  >
    Live Demo <ArrowRight size={15} />
  </a>

  <a
    href="https://github.com/Hashimu-Musa/GSSSS-BIU-SCHOOL-MANAGEMENT-SYSTEM"
    target="_blank"
    rel="noreferrer"
  >
    GitHub <Code2 size={15} />
  </a>
</div>

  </div>

  <div className="project-card">
    <span className="project-type">MICROSOFT POWER PLATFORM</span>
    <h3>Inventory Management System</h3>
    <p>
      A business inventory solution for managing stock,
      suppliers, purchase requests and purchase orders.
    </p>
    <div className="project-tags">
      <span>Power Apps</span>
      <span>SharePoint</span>
      <span>Power Automate</span>
    </div>

<div className="project-links">
  <span className="private-project">
    <Code2 size={15} />
    Private Business Project
  </span>
</div>

  </div>

  <div className="project-card">
    <span className="project-type">BUSINESS AUTOMATION</span>
    <h3>Employee Request Management System</h3>
    <p>
      An employee request application with manager approvals,
      HR review, request tracking and automated notifications.
    </p>
    <div className="project-tags">
      <span>Power Apps</span>
      <span>SharePoint</span>
      <span>Power Automate</span>
    </div>

<div className="project-links">
  <span className="private-project">
    <Code2 size={15} />
    Private Business Project
  </span>
</div>

  </div>

</div>
      </section>

      
<section className="contact-section" id="contact">
  <p className="section-label">LET'S CONNECT</p>
  <h2>Have a project or opportunity?</h2>
  <p>
    I'm open to full-time developer opportunities,
    freelance projects and collaborations.
    Let's build something meaningful together.
  </p>

  <a
    href="mailto:musahashim20003@gmail.com"
    className="primary-button"
  >
    Send Me an Email <ArrowRight size={18} />
  </a>
   <a
    href="https://wa.me/2349048187674?text=Hello%20Hashimu%2C%20I%20visited%20your%20portfolio."
    className="whatsapp-button"
    target="_blank"
    rel="noreferrer"
  >
    Chat with Me on WhatsApp
  </a>

  <div className="contact-socials">
    <a href="https://github.com/Hashimu-Musa"
      target="_blank" rel="noreferrer">
      GitHub
    </a>

    <a
      href="https://www.linkedin.com/in/musa-hashimu-2155bb30a/"
      target="_blank" rel="noreferrer">
      LinkedIn
    </a>
  </div>
</section>


      <footer>
        <a href="#home" className="logo">HM<span>.</span></a>
        <p>© {new Date().getFullYear()} Hashimu Musa. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}

export default App;
