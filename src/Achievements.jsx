import React, { useState } from "react";
import lap from "./assets/lap.jpg";
import goal from "./assets/techweb.jpg";
import campus from "./assets/fullstack.jpg";
import techtrek from "./assets/expo.jpg";
import login360 from "./assets/login.jpg";

function Achievements() {
  const sectionStyle = {
    backgroundImage: `url(${lap})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    padding: "80px 20px",
    color: "white",
    textAlign: "center",
    fontFamily: "'Playfair Display', serif",
    fontStyle: "italic",
  };

  const cardStyle = {
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    borderRadius: "12px",
    padding: "4vw 4vw", // responsive padding
    maxWidth: "700px",
    margin: "0 auto",
    boxShadow: "0 6px 12px rgba(0,0,0,0.6)",
    transition: "opacity 0.5s ease",
    minheight: "200px",
    
  };

  const imgStyle = {
  width: "50vw",
  height: "50vw",          // ✅ ties height with width
  maxWidth: "100px",       // tab
  maxHeight: "100px",
  minWidth: "50px",
  minHeight: "50px",
  borderRadius: "50%",
  objectFit: "cover",
  border: "3px solid #fff",
  // margin: "20px",
  flexShrink: 0,
};


  const quoteStyle = {
    fontSize: "clamp(0.9rem, 2.5vw, 1.2rem)", // responsive text
    fontStyle: "italic",
    lineHeight: "1.6",
    marginBottom: "20px",
  };

  const authorStyle = {
    fontWeight: "600",
    marginTop: "10px",
    fontSize: "clamp(0.8rem, 2vw, 1rem)", // responsive
  };

  const btnStyle = {
    backgroundColor: "rgba(255,255,255,0.2)",
    border: "none",
    color: "#fff",
    padding: "10px 18px",
    margin: "20px 10px 0",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "clamp(0.8rem, 2vw, 1rem)", // responsive
    transition: "background 0.3s ease",
  };

  const btnHover = {
    backgroundColor: "rgba(255,255,255,0.4)",
  };

  const dotsContainer = {
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  };

  const dotStyle = (active) => ({
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    backgroundColor: active ? "#fff" : "rgba(255,255,255,0.5)",
    cursor: "pointer",
  });

  // const achievements = [
  //   {
  //     img: goal,
  //     quote: "Completed training in Web Development at Techvolt, Coimbatore.",
  //     author: "Techvolt Software Pvt Ltd",
  //   },
  //   {
  //     img: goal,
  //     quote: "Successfully completed Campus to Careers Training Program in Full Stack Development.",
  //     author: "Full Stack Development",
  //   },
  //   {
  //     img: goal,
  //     quote: "Participated in Project Expo & Technical Quiz at Mahendra Engineering College.",
  //     author: "Tech Trek 2024",
  //   },
  // ];


  const achievements = [
  {
    img: goal,
    quote: "Completed training in Web Development at Techvolt, Coimbatore.",
    author: "Techvolt Software Pvt Ltd",
  },
  {
    img: campus,
    quote: "Successfully completed Campus to Careers Training Program in Full Stack Development.",
    author: "Full Stack Development",
  },
  {
    img: techtrek,
    quote: "Participated in Project Expo & Technical Quiz at Mahendra Engineering College.",
    author: "Tech Trek 2024",
  },
  {
    img: login360,
    quote: "Successfully completed the Java Full Stack course with LOGIN360 and cleared all stages of mock interviews.",
    author: "LOGIN360 – Java Full Stack",
  },
];

  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) =>
      prev === 0 ? achievements.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setActiveIndex((prev) =>
      prev === achievements.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section style={sectionStyle} id="achievements">
      <h2 style={{ marginBottom: "40px", fontSize: "clamp(1.5rem, 4vw, 2rem)", color:"#000405" }}>
        Achievements & Certifications
      </h2>
      <div style={cardStyle}>
        <img
          src={achievements[activeIndex].img}
          alt="certificate"
          style={imgStyle}
        />
        <p style={quoteStyle}>{achievements[activeIndex].quote}</p>
        <p style={authorStyle}>-- {achievements[activeIndex].author}</p>

        {/* Navigation buttons */}
        <div>
          <button
            style={btnStyle}
            onMouseOver={(e) =>
              (e.currentTarget.style.background = btnHover.backgroundColor)
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.2)")
            }
            onClick={prevSlide}
          >
            Prev
          </button>
          <button
            style={btnStyle}
            onMouseOver={(e) =>
              (e.currentTarget.style.background = btnHover.backgroundColor)
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.2)")
            }
            onClick={nextSlide}
          >
            Next
          </button>
        </div>
      </div>

      {/* Dots Navigation */}
      <div style={dotsContainer}>
        {achievements.map((_, index) => (
          <span
            key={index}
            style={dotStyle(index === activeIndex)}
            onClick={() => setActiveIndex(index)}
          ></span>
        ))}
      </div>
    </section>
  );
}

export default Achievements;
