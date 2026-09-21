
import React from "react";
import { motion } from "framer-motion"; // 👈 install: npm install framer-motion
import agri from "./assets/agri.jpg";
import museum from "./assets/museum.jpg";
import skin from "./assets/skincare.jpg";
import website from "./assets/website.jpg";

function Projects() {
  const sectionStyle = {
    backgroundColor: "#1e1e1e",
    color: "white",
    padding: "40px 10px",
    fontFamily: "'Playfair Display', serif",
    textAlign: "center",
  };

  const containerStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
  };

  const headingStyle = {
    fontSize: "2rem",
    fontWeight: "bold",
    marginBottom: "20px",
    borderBottom: "2px solid #007bff",
    display: "inline-block",
    paddingBottom: "5px",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  };

  const cardStyle = {
    position: "relative",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 4px 8px rgba(0,0,0,0.5)",
    cursor: "pointer",
  };

  const imgStyle = {
    width: "100%",
    height: "250px",
    objectFit: "cover",
    display: "block",
    transition: "transform 0.5s ease",
  };

  const overlayStyle = {
    position: "absolute",
    top: "0",
    left: "0",
    width: "100%",
    height: "100%",
    background: "rgba(0, 0, 0, 0.7)",
    color: "white",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    opacity: "0",
    transform: "scale(0.9)",
    transition: "opacity 0.4s ease, transform 0.4s ease",
    padding: "10px",
    textAlign: "center",
  };

  const projectTitle = {
    fontSize: "1.2rem",
    fontWeight: "600",
    marginBottom: "8px",
  };

  const projectDesc = {
    fontSize: "1rem",
    color: "#fbf0f0ff",
  };

  const projects = [
    {
      title: "Interactive Farming Guidance Platform",
      description:
        "Developed a responsive web app for farmers with crop insights and real-time weather-based recommendations.",
      image: agri,
      link: "https://yuva333.github.io/agriculture-process/",
    },
    {
      title: "Explore the Treasures of Time",
      description:
        "World 5 Museum Explore is a responsive website to digitally experience five iconic museums in one place",
      image: museum,
      link: "https://yuva333.github.io/Museum-View/",
    },
    {
      title: "Responsive Web Design with Bootstrap",
      description:
        "Built a responsive multi-page website with Bootstrap 5, featuring a modern design, interactive sections, and seamless navigation across devices.",
      image: website,
      link: "https://yuva333.github.io/boot-strap/",
    },
    {
      title: "Responsive Skincare Website",
      description:
        "Built a fully responsive skincare website with HTML and CSS, optimized for all devices.",
      image: skin,
      link: "https://yuva333.github.io/skincare/",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section style={sectionStyle} id="projects">
      <style>
        {`
          @media (max-width: 768px) {
            h2 {
              font-size: 1.6rem !important;
            }
            p {
              font-size: 0.95rem !important;
            }
            img {
              height: 200px !important;
            }
          }

          @media (max-width: 480px) {
            h2 {
              font-size: 1.4rem !important;
            }
            p {
              font-size: 0.9rem !important;
            }
            img {
              height: 150px !important;
            }
          }

          /* Overlay hover effect remains the same */
          .overlay:hover {
            opacity: 1 !important;
            transform: scale(1) !important;
          }
        `}
      </style>
      <div style={containerStyle}>
        <motion.h2
          style={headingStyle}
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
        >
          📂 Projects
        </motion.h2>
        <motion.p
          style={{ marginBottom: "40px", color: "#f2eaeaff" }}
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
        >
          Check out some of the projects I have worked on.
        </motion.p>

        <div style={gridStyle}>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              style={cardStyle}
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              onClick={() => window.open(project.link, "_blank")}
              onMouseEnter={(e) => {
                e.currentTarget.querySelector("img").style.transform = "scale(1.1)";
                const overlay = e.currentTarget.querySelector(".overlay");
                overlay.style.opacity = "1";
                overlay.style.transform = "scale(1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.querySelector("img").style.transform = "scale(1)";
                const overlay = e.currentTarget.querySelector(".overlay");
                overlay.style.opacity = "0";
                overlay.style.transform = "scale(0.9)";
              }}
            >
              <img src={project.image} alt={project.title} style={imgStyle} />
              <div className="overlay" style={overlayStyle}>
                <h3 style={projectTitle}>{project.title}</h3>
                <p style={projectDesc}>{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;


