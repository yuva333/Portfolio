

import React from "react";
import Navbar from "./Navbar";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import it from "./assets/it.jpg";


function HomePage() {
  return (
    <div className="homepage-container">
      <style>{`
        .homepage-container {
          background-image: url(${it});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          height: 94vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: white;
          text-align: center;
          padding: 20px;
        }

        .overlay-box {
          background-color: rgba(0, 0, 0, 0.6);
          border-radius: 12px;
          padding: 40px;
          max-width: 800px;
          margin-top: 80px;
          animation: fadeIn 1.5s ease-out;
        }

        .heading {
          font-size: 3rem;
          font-weight: 600;
          margin-bottom: 20px;
          font-family: 'Playfair Display', serif;
          font-style: italic;
          text-align: center;
          opacity: 0;
          animation: fadeDown 1.5s ease forwards;
        }

        .text {
          font-size: 1.2rem;
          line-height: 1.6;
          margin-bottom: 20px;
          font-family: 'Playfair Display', serif;
          font-style: italic;
          opacity: 0;
          animation: fadeUp 1.5s ease forwards;
          animation-delay: 1.2s;
        }

        .button-container {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-top: 20px;
          opacity: 0;
          animation: fadeUp 1.5s ease forwards;
          animation-delay: 2s;
          flex-wrap: wrap;
        }

        .btn {
          padding: 12px 24px;
          border-radius: 25px;
          border: 2px solid white;
          background-color: transparent;
          color: white;
          font-size: 1rem;
          cursor: pointer;
          font-family: 'Playfair Display', serif;
          font-style: italic;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .resume-btn:hover,
        .contact-btn:hover {
          background-color: skyblue !important;
          color: black !important;
          border-color: skyblue !important;
          transform: scale(1.05);
        }

        .social-icons {
          display: flex;
          justify-content: center;
          gap: 25px;
          margin-top: 25px;
          font-size: 2rem;
          opacity: 0;
          animation: fadeUp 1.5s ease forwards;
          animation-delay: 1.6s;
        }

        .social-icons a svg {
          color: white;
          transition: 0.3s;
        }

        .linkedin:hover svg { color: #0a66c2 !important; transform: scale(1.2); }
        .github:hover svg { color: #9b59b6 !important; transform: scale(1.2); }
        .email:hover svg { color: #ea4335 !important; transform: scale(1.2); }

        /* Animations */
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Responsive */
        @media (max-width: 1024px) {
          h1 { font-size: 2.5rem !important; }
          p { font-size: 1.1rem !important; }
          .overlay-box { max-width: 90%; padding: 30px; }
        }
        @media (max-width: 768px) {
          h1 { font-size: 2rem !important; }
          p { font-size: 1rem !important; }
          .btn { width: 100%; max-width: 200px; font-size: 0.9rem; }
          .social-icons { font-size: 1.5rem; gap: 15px; }
          .homepage-container { height: 100vh !important; }
          .overlay-box { max-width: 95%; padding: 20px; margin-top: 60px; }
        }
        @media (max-width: 480px) {
          h1 { font-size: 1.6rem !important; }
          p { font-size: 0.9rem !important; }
          .btn { font-size: 0.85rem; padding: 8px 16px; }
          .overlay-box { width: 100%; padding: 15px; margin-top: 50px; }
          .homepage-container { height: 100vh !important; }
        }
      `}</style>

      <Navbar />

      <div className="overlay-box">
        <h1 className="heading">Hi, I'm Yuvashree 👋</h1>

        <p className="text">
          I'm an enthusiastic <b>Full Stack Developer</b> skilled in
          <b> React.js, Java, MySQL, and Spring Boot</b>. I enjoy building
          responsive web applications and learning new technologies.
        </p>

        <p className="text">
          As a fresher, I’m eager to apply my knowledge in real-world projects,
          grow with industry experience, and contribute to impactful solutions.
        </p>

        <div className="social-icons">
          <a href="https://www.linkedin.com/in/yuvashree93" target="_blank" rel="noopener noreferrer" className="linkedin">
            <FaLinkedin />
          </a>
          <a href="https://github.com/yuva333" target="_blank" rel="noopener noreferrer" className="github">
            <FaGithub />
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=yuvashreeramanathan44@gmail.com&su=Hello%20Yuvashree&body=Hi%20Yuvashree,"
            target="_blank"
            rel="noopener noreferrer"
            className="email"
          >
            <MdEmail />
          </a>
        </div>

        <div className="button-container">
          {/* <a href="/Yuvashree_Resume.pdf" download="Yuvashree_Resume.pdf" className="btn resume-btn">
            Resume ⬇
          </a> */}
          <a
            href={`${import.meta.env.BASE_URL}Yuvashree_Resume.pdf`}
            download="Yuvashree_Resume.pdf"
            className="btn resume-btn"
          >
            Resume ⬇
          </a>
          <a href="#contact" className="btn contact-btn">
            Contact
          </a>
        </div>
      </div>
    </div>
  );
}

export default HomePage;

