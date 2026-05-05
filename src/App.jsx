import figmaImg from "./assets/figma.png";
import mobileImg from "./assets/mobile.png";
import eventlyImg from "./assets/evently.png";
import flowerImg from "./assets/flower.png";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import "./App.css";

const sparkles = Array.from({ length: 30 });

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
  },
};

const projects = [
  {
    title: "Evently Web App",
    description:
      "React ve Vite kullanılarak geliştirilmiş etkinlik yönetimi temalı CRUD uygulaması.",
    link: "https://github.com/hnurvezir",
  },
  {
    title: "NovaStore SQL",
    description:
      "SQL Server üzerinde oluşturulmuş e-ticaret veri tabanı tasarımı ve sorgulama projesi.",
    link: "https://github.com/hnurvezir",
  },
  {
    title: "Evently Mobile",
    description:
      "Flutter ile geliştirilen etkinlik listeleme ve keşif odaklı mobil uygulama çalışması.",
    link: "https://github.com/hnurvezir",
  },
];

function App() {
  const projectRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setMousePosition({
      x: e.clientX,
      y: e.clientY,
    });
  };

  const goToProjects = () => {
    projectRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="app" onMouseMove={handleMouseMove}>
      <div className="sparkle-bg">
        {sparkles.map((item, index) => (
          <span
            key={index}
            className="sparkle"
            style={{
              left: `${index * 4}%`,
              animationDelay: `${index * 0.3}s`,
            }}
          ></span>
        ))}
      </div>

      <div className="gradient-orb orb-1"></div>
      <div className="gradient-orb orb-2"></div>
      <div className="gradient-orb orb-3"></div>

      <div
        className="mouse-glow"
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
        }}
      ></div>

      <section className="hero">
        <div className="hero-glow hero-glow-1"></div>
        <div className="hero-glow hero-glow-2"></div>

        <motion.div
          className="hero-content"
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.8 }}
        >
          <p className="hero-tag">Frontend Developer</p>

          <h1 className="hero-title">Habibe Nur Vezir</h1>

          <p className="hero-subtitle">
            Modern, kullanıcı odaklı ve estetik dijital deneyimler geliştirmeyi
            seviyorum. React, JavaScript ve UI odaklı projeler üretiyorum.
          </p>

          <div className="hero-actions">
            <button className="primary-btn" onClick={goToProjects}>
              Projelerimi Gör
            </button>

            <a
              className="secondary-btn"
              href="https://www.linkedin.com/in/habibe-nur-vezir-35b81933b/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>
      </section>

      <section className="about section">
        <div className="section-heading">
          <p className="section-kicker">About</p>
          <h2>Hakkımda</h2>
        </div>

        <div className="about-wrapper">
          <motion.div
            className="about-card"
            initial="hidden"
            whileInView="show"
            variants={fadeUp}
            transition={{ duration: 0.8 }}
          >
            <p>
              Yönetim Bilişim Sistemleri mezunuyum. Frontend geliştirme alanında
              kendimi geliştiriyor, kullanıcı odaklı ve modern arayüzler
              tasarlamayı seviyorum. React, JavaScript ve temel UI/UX
              yaklaşımıyla projeler üretiyorum.
            </p>
          </motion.div>

          <motion.img
            src={figmaImg}
            alt="Figma çalışması"
            className="decor decor-1"
            initial="hidden"
            whileInView="show"
            variants={fadeUp}
            transition={{ duration: 0.8 }}
          />

          <motion.img
            src={mobileImg}
            alt="Mobil uygulama çalışması"
            className="decor decor-2"
            initial="hidden"
            whileInView="show"
            variants={fadeUp}
            transition={{ duration: 0.8 }}
          />

          <motion.img
            src={eventlyImg}
            alt="Evently projesi"
            className="decor decor-3"
            initial="hidden"
            whileInView="show"
            variants={fadeUp}
            transition={{ duration: 0.8 }}
          />

          <img src={flowerImg} alt="" className="flower flower-1" />
          <img src={flowerImg} alt="" className="flower flower-2" />
          <img src={flowerImg} alt="" className="flower flower-3" />
          <img src={flowerImg} alt="" className="flower flower-4" />
        </div>
      </section>

      <section ref={projectRef} className="projects section">
        <div className="section-heading">
          <p className="section-kicker">Projects</p>
          <h2>Projeler</h2>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <div className="project-card-top">
                <h3>{project.title}</h3>
              </div>

              <p>{project.description}</p>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="card-link"
              >
                GitHub&apos;a Git →
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="contact section contact-section">
        <div className="contact-content">
          <p className="section-kicker light">Contact</p>

          <h2>İletişim</h2>

          <p className="contact-text">
            Benimle iletişime geçmek veya çalışmalarımı incelemek için aşağıdaki
            bağlantıları kullanabilirsin.
          </p>

          <div className="contact-links">
            <a
              href="https://github.com/hnurvezir"
              target="_blank"
              rel="noreferrer"
              className="contact-btn"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/habibe-nur-vezir-35b81933b/"
              target="_blank"
              rel="noreferrer"
              className="contact-btn"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
