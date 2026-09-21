

import React from "react";

function Education() {
  const sectionStyle = {
    backgroundColor: "#f9f9f9",
    color: "#333",
    padding: "20px",
    fontFamily: "'Playfair Display', serif",
  };

  

  const containerStyle = {
    maxWidth: "1000px",
    margin: "0 auto",
  };

  const headingStyle = {
    fontSize: "1.8rem",
    fontWeight: "bold",
    marginBottom: "20px",
    borderBottom: "2px solid #007bff", // Blue underline
    display: "inline-block",
    paddingBottom: "5px",
  };

  const eduItem = {
    marginBottom: "30px",
    borderLeft: "3px solid #007bff",
    paddingLeft: "15px",
  };

  const degreeStyle = {
    fontSize: "1.2rem",
    fontWeight: "600",
  };

  const collegeStyle = {
    fontStyle: "italic",
    color: "#101010ff",
    margin: "5px 0",
  };

  const dateStyle = {
    fontSize: "0.9rem",
    color: "#242323ff",
    marginBottom: "10px",
  };

  const descStyle = {
    fontSize: "1rem",
    lineHeight: "1.6",
  };
  // Skills styles
  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "30px",
    marginTop: "20px",
  };

  const categoryStyle = {
    fontWeight: "600",
    fontSize: "1.2rem",
    marginBottom: "15px",
    textAlign: "center",
  };

  const skillItem = {
    marginBottom: "15px",
  };

  const skillLabel = {
    fontSize: "1rem",
    marginBottom: "5px",
  };

  const progressBar = {
    width: "100%",
    height: "12px",
    backgroundColor: "#e0e0e0",
    borderRadius: "6px",
    overflow: "hidden",
  };

  const progressFill = (percent) => ({
    width: `${percent}%`,
    height: "100%",
    backgroundColor: "#007bff", // blue bar
    borderRadius: "6px",
  });

  return (
    <>
      {/* Education Section */}
      <div style={sectionStyle} id="education">
        <div style={containerStyle}>
          <h2 style={headingStyle}>Education</h2>

          <div style={eduItem}>
            <h3 style={degreeStyle}>B.TECH Information Technology</h3>
            <p style={collegeStyle}>Excel Engineering College • 2021 - 2025</p>
            <p style={dateStyle}>Percentage: 85%</p>
            <p style={descStyle}>
              Learned core Information Technology subjects including Data Structures,
              Database Management, Software Engineering, Networking, and Web Technologies.
              Worked on academic projects involving modern web development and programming
              practices, gaining strong problem-solving and technical skills.
            </p>
          </div>

          <div style={eduItem}>
            <h3 style={degreeStyle}>Higher Secondary Education</h3>
            <p style={collegeStyle}>Shanthi Matriculation Higher Secondary School • 2020 - 2021</p>
            <p style={dateStyle}>Percentage: 80%</p>
            <p style={descStyle}>
              Completed Higher Secondary Education with Bio-Maths specialization.
              Studied subjects including Biology, Mathematics, Physics, and Chemistry,
              which strengthened analytical, logical reasoning, and scientific skills,
              providing a strong foundation for higher studies in Computer Science.
            </p>
          </div>

          <div style={eduItem}>
            <h3 style={degreeStyle}>Secondary School Leaving Certificate</h3>
            <p style={collegeStyle}>Shanthi Matriculation Higher Secondary School • 2018 - 2019</p>
            <p style={dateStyle}>Percentage: 70%</p>
            <p style={descStyle}>
              Completed Secondary School education with focus on core subjects such as
              Mathematics, Science, and English. Built a strong academic foundation,
              discipline, and problem-solving skills that supported higher studies.
            </p>
          </div>
        </div>
      </div>
      <hr style={{ border: "1px solid #ddd", maxWidth: "1000px" }} />

      {/* Work / Internship Section */}
      <div style={sectionStyle} id="work">
        <div style={containerStyle}>
          <h2 style={headingStyle}> Internship</h2>

          <div style={eduItem}>
            <h3 style={degreeStyle}>Web Development - Frontend</h3>
            <p style={collegeStyle}>Techvolt Software PVT LTD • Dec 2022 - Jan 2023</p>
            <p style={descStyle}>
              Built responsive web applications using React.js and REST APIs.
              Collaborated with senior developers and gained hands-on project
              experience in frontend development and team collaboration.
            </p>
          </div>
        </div>
      </div>


      <hr style={{ border: "1px solid #ddd", maxWidth: "1000px" }} />

      {/* Skills Section */}
      <div style={sectionStyle} id="skills">
        <div style={containerStyle}>
          <h2 style={headingStyle}>Skills</h2>
          <p>Here you can show a snapshot of your skills to impress employers.</p>

          <div style={gridStyle}>
            {/* Frontend */}
            <div>
              <h3 style={categoryStyle}>Frontend Development</h3>
              <div style={skillItem}>
                <p style={skillLabel}>React.js</p>
                <div style={progressBar}>
                  <div style={progressFill(85)}></div>
                </div>
              </div>
              <div style={skillItem}>
                <p style={skillLabel}>HTML / CSS / JavaScript</p>
                <div style={progressBar}>
                  <div style={progressFill(90)}></div>
                </div>
              </div>
              <div style={skillItem}>
                <p style={skillLabel}>Bootstrap / Tailwind</p>
                <div style={progressBar}>
                  <div style={progressFill(80)}></div>
                </div>
              </div>
            </div>

            {/* Backend */}
            <div>
              <h3 style={categoryStyle}>Backend Development</h3>
              <div style={skillItem}>
                <p style={skillLabel}>Java</p>
                <div style={progressBar}>
                  <div style={progressFill(75)}></div>
                </div>
              </div>
              <div style={skillItem}>
                <p style={skillLabel}>SpringBoot</p>
                <div style={progressBar}>
                  <div style={progressFill(70)}></div>
                </div>
              </div>
              <div style={skillItem}>
                <p style={skillLabel}>MySQL / MongoDB</p>
                <div style={progressBar}>
                  <div style={progressFill(80)}></div>
                </div>
              </div>
            </div>

            {/* Spoken Languages */}
            <div>
              <h3 style={categoryStyle}>Spoken Languages</h3>
              <div style={skillItem}>
                <p style={skillLabel}>English</p>
                <div style={progressBar}>
                  <div style={progressFill(95)}></div>
                </div>
              </div>
              <div style={skillItem}>
                <p style={skillLabel}>Tamil</p>
                <div style={progressBar}>
                  <div style={progressFill(90)}></div>
                </div>
              </div>
              {/* <div style={skillItem}>
                <p style={skillLabel}>Hindi</p>
                <div style={progressBar}>
                  <div style={progressFill(70)}></div>
                </div>
              </div> */}
            </div>

            {/* Other Skills */}
            <div>
              <h3 style={categoryStyle}>Other Skills</h3>
              <div style={skillItem}>
                <p style={skillLabel}>Git & GitHub</p>
                <div style={progressBar}>
                  <div style={progressFill(85)}></div>
                </div>
              </div>
              {/* <div style={skillItem}>
                <p style={skillLabel}>Problem Solving</p>
                <div style={progressBar}>
                  <div style={progressFill(90)}></div>
                </div>
              </div> */}
              <div style={skillItem}>
                <p style={skillLabel}>Communication</p>
                <div style={progressBar}>
                  <div style={progressFill(85)}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Education;
