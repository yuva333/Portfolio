
import profilePic from "./assets/Yuvashre_Photo.jpg"; 
import React from "react";
import { FaMapMarkerAlt, FaFlag, FaSchool, FaBirthdayCake, FaStar, FaBuilding } from "react-icons/fa";

function About() {
    const sectionStyle = {
        backgroundColor: "#1e1e1e",
        color: "white",
        padding: "60px 20px",
        fontFamily: "'Playfair Display', serif",
        fontStyle: "italic",
    };

    const containerStyle = {
        maxWidth: "1000px",
        margin: "0 auto",
        display: "flex",
        alignItems: "flex-start",
        gap: "40px",
        flexWrap: "wrap",
    };

    const imageStyle = {
        width: "200px",
        height: "200px",
        borderRadius: "30px",
        objectFit: "cover",
        boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
        border: "3px solid #007bff",
        opacity: 0,
        animation: "slideInLeft 1.5s ease forwards",
    };

    const textContainer = {
        flex: 1,
        minWidth: "250px",
        opacity: 0,
        animation: "slideInRight 1.5s ease forwards",
        animationDelay: "0.5s",
    };

    const headingStyle = {
        fontSize: "1.8rem",
        fontWeight: "bold",
        marginBottom: "15px",
    };

    const bioStyle = {
        fontSize: "1rem",
        lineHeight: "1.6",
        marginBottom: "25px",
    };

    const infoGrid = {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "15px 40px",
        opacity: 0,
        animation: "fadeUp 1.5s ease forwards",
        animationDelay: "1s",
    };

    const infoItem = {
        display: "flex",
        alignItems: "center",
        fontSize: "1rem",
    };

    const iconStyle = {
        marginRight: "10px",
        color: "#007bff",
        transition: "transform 0.3s",
    };

    const subHeading = {
        fontSize: "1.3rem",
        fontWeight: "600",
        margin: "20px 0 5px",
        borderBottom: "2px solid #007bff",
        display: "inline-block",
        paddingBottom: "5px",
    };

    const boldText = { fontWeight: "bold", marginRight: "5px" };

    return (
        <section style={sectionStyle} id="about">
            <style>
                {`
                @keyframes fadeIn {
                  from { opacity: 0; }
                  to { opacity: 1; }
                }
                @keyframes slideInLeft {
                  from { opacity: 0; transform: translateX(-50px); }
                  to { opacity: 1; transform: translateX(0); }
                }
                @keyframes slideInRight {
                  from { opacity: 0; transform: translateX(50px); }
                  to { opacity: 1; transform: translateX(0); }
                }
                @keyframes fadeUp {
                  from { opacity: 0; transform: translateY(30px); }
                  to { opacity: 1; transform: translateY(0); }
                }
                .info-icon:hover {
                  transform: scale(1.3);
                }

                /* Responsive adjustments */
                @media (max-width: 768px) {
                  div[style*="display: flex"][style*="gap: 40px"] {
                    flex-direction: column;
                    align-items: flex-start; /* keep text left-aligned */
                  }

                  img {
                    margin: 0 auto 20px auto; /* center image */
                  }

                  div[style*="grid-template-columns: 1fr 1fr"] {
                    grid-template-columns: 1fr;
                    gap: 15px 20px;
                  }

                  h2 {
                    font-size: 1.5rem;
                  }

                  h3 {
                    font-size: 1.2rem;
                  }

                  p {
                    font-size: 0.95rem;
                  }
                }

                @media (max-width: 480px) {
                  section {
                    padding: 40px 15px;
                  }

                  img {
                    width: 150px;
                    height: 150px;
                  }

                  h2 {
                    font-size: 1.3rem;
                  }

                  h3 {
                    font-size: 1.1rem;
                  }

                  p {
                    font-size: 0.9rem;
                  }
                }
                `}
            </style>

            <div style={containerStyle}>
                <img src={profilePic} alt="Profile" style={imageStyle} />
                <div style={textContainer}>
                    <h2 style={headingStyle}>🧑‍💻 About me</h2>
                    <p style={bioStyle}>
                        I’m <b>Yuvashree</b>, a fresher passionate about full stack development.
                        I enjoy learning new technologies, building web apps, and continuously improving my skills.
                    </p>

                    <h3 style={subHeading}>Career Objective</h3>
                    <p style={bioStyle}>
                        My objective is to begin my career as a <b>Full Stack Developer</b> in a
                        growth-oriented company where I can apply my knowledge,
                        learn continuously, and contribute to innovative solutions.
                    </p>

                    <div style={infoGrid}>
                        <div style={infoItem}>
                            <FaMapMarkerAlt style={{ ...iconStyle }} className="info-icon" />
                            <span><span style={boldText}>Location:</span> Trichy, India</span>
                        </div>
                        <div style={infoItem}>
                            <FaBirthdayCake style={{ ...iconStyle }} className="info-icon" />
                            <span><span style={boldText}>Age:</span> 21</span>
                        </div>
                        <div style={infoItem}>
                            <FaFlag style={{ ...iconStyle }} className="info-icon" />
                            <span><span style={boldText}>Nationality:</span> Indian</span>
                        </div>
                        <div style={infoItem}>
                            <FaStar style={{ ...iconStyle }} className="info-icon" />
                            <span><span style={boldText}>Interests:</span> Coding, Music, Learning</span>
                        </div>
                        <div style={infoItem}>
                            <FaSchool style={{ ...iconStyle }} className="info-icon" />
                            <span><span style={boldText}>Study:</span> Excel Engineering College</span>
                        </div>
                        <div style={infoItem}>
                            <FaBuilding style={{ ...iconStyle }} className="info-icon" />
                            <span><span style={boldText}>Employment:</span> Fresher</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;

