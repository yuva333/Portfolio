import React from "react";

function Contact() {
    const sectionStyle = {
        backgroundColor: "#121212",
        color: "#fff",
        padding: "60px 20px",
        textAlign: "center",
        fontFamily: "'Playfair Display', serif",
        fontStyle: "italic",
        animation: "fadeIn 1.5s ease-in-out",
    };

    const containerStyle = {
        maxWidth: "900px",
        margin: "0 auto",
        animation: "slideUp 1.5s ease",
    };

    const formStyle = {
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        marginTop: "30px",
    };

    const inputStyle = {
        padding: "12px 15px",
        border: "none",
        borderRadius: "8px",
        fontSize: "16px",
        fontFamily: "'Playfair Display', serif",
        fontStyle: "italic",
        transition: "all 0.3s ease",
    };

    const buttonStyle = {
        backgroundColor: "#007bff",
        border: "none",
        padding: "14px 20px",
        borderRadius: "8px",
        color: "#fff",
        fontSize: "18px",
        cursor: "pointer",
        fontWeight: "bold",
        transition: "all 0.3s ease",
        fontFamily: "'Playfair Display', serif",
        fontStyle: "italic",
        animation: "pulse 2s infinite",
    };

    return (
        <>
            <style>
                {`
                /* Fade In */
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                /* Slide Up */
                @keyframes slideUp {
                    from { transform: translateY(30px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }

                /* Bounce for heading */
                @keyframes bounceIn {
                    0% { transform: scale(0.5); opacity: 0; }
                    60% { transform: scale(1.2); opacity: 1; }
                    100% { transform: scale(1); }
                }

                /* Pulse button */
                @keyframes pulse {
                    0% { box-shadow: 0 0 0 0 rgba(0, 123, 255, 0.7); }
                    70% { box-shadow: 0 0 0 15px rgba(0, 123, 255, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(0, 123, 255, 0); }
                }

                /* Staggered fade-in for contact info */
                .info p {
                    opacity: 0;
                    transform: translateY(20px);
                    animation: fadeIn 1s ease forwards;
                }
                .info p:nth-child(1) { animation-delay: 0.2s; }
                .info p:nth-child(2) { animation-delay: 0.4s; }
                .info p:nth-child(3) { animation-delay: 0.6s; }
                .info p:nth-child(4) { animation-delay: 0.8s; }
                .info p:nth-child(5) { animation-delay: 1s; }

                /* Hover effects */
                input:hover, textarea:hover {
                    transform: scale(1.02);
                    box-shadow: 0px 4px 12px rgba(0, 123, 255, 0.4);
                }
                input:focus, textarea:focus {
                    outline: none;
                    box-shadow: 0px 0px 12px rgba(0, 123, 255, 0.7);
                }
                button:hover {
                    background-color: #0056b3;
                    transform: scale(1.05);
                }
                button:active {
                    transform: scale(0.95);
                }
                `}
            </style>

            <section style={sectionStyle} id="contact">
                <div style={containerStyle}>
                    <h2 style={{
                        fontSize: "32px",
                        marginBottom: "20px",
                        color: "#007bff",
                        animation: "bounceIn 1s ease"
                    }}>
                        📩 Contact Me
                    </h2>

                    <p style={{ fontSize: "18px", color: "#ccc", animation: "fadeIn 2s ease" }}>
                        I’m a fresher passionate about <b>Web Development</b>, <b>React.js</b>, and
                        <b> Full Stack Development</b>.<br />
                        I’d be happy to hear from you. You can reach me through the form or connect with me on social platforms.
                    </p>

                    {/* Contact Info */}
                    <div className="info" style={{ marginTop: "30px", fontSize: "18px", lineHeight: "1.8" }}>
                        <p>📍 Location: Musiri, India</p>
                        <p>📧 Email: <a href="mailto:yuvashreeramanathan44@gmail.com" style={{ color: "#007bff", textDecoration: "none" }}>yuvashreeramanathan44@gmail.com</a></p>
                        {/* <p>📱 Phone: +91 63690 10593</p> */}
                        <p>
                            🌐 LinkedIn: <a href="https://www.linkedin.com/in/yuvashree93" target="_blank" rel="noreferrer" style={{ color: "#007bff", textDecoration: "none" }}>https://www.linkedin.com/in/yuvashree93</a>
                        </p>
                        <p>
                            💻 GitHub: <a href="https://github.com/yuva333" target="_blank" rel="noreferrer" style={{ color: "#007bff", textDecoration: "none" }}>https://github.com/yuva333</a>
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Contact;



// import React, { useState } from "react";

// function Contact() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <section
//       id="contact"
//       className="contact-section"
//       style={{
//         backgroundImage: "url('/Portfolio/ll.jpg')",
//       }}
//     >
//       {/* Background overlay */}
//       <div className="contact-overlay"></div>

//       <div className="contact-container">

//         {/* =====================================
//             LEFT SIDE
//         ===================================== */}
//         <div className="contact-left">

//           <p className="contact-label">
//             LET'S CONNECT
//           </p>

//           <h1>
//             I'd love to
//             <br />
//             hear from you <span>♡</span>
//           </h1>

//           <p className="contact-description">
//             Have a project, opportunity, or just
//             want to say hello?
//             <br />
//             Send me a little message.
//           </p>

//         </div>


//         {/* =====================================
//             RIGHT SIDE - SAME CARD
//         ===================================== */}
//         <div className="contact-right">

//           <div
//             className={`message-card ${isOpen ? "card-open" : ""}`}
//           >

//             {!isOpen ? (

//               /* =================================
//                  CLOSED CARD
//               ================================= */
//               <div className="card-closed">

//                 <div className="decor flower-left">
//                   ✿
//                 </div>

//                 <div className="decor flower-right">
//                   ❀
//                 </div>


//                 {/* Envelope */}
//                 <div className="envelope">

//                   <div className="envelope-flap"></div>

//                   <div className="envelope-body">
//                     <span>♥</span>
//                   </div>

//                 </div>


//                 <p className="card-small-title">
//                   YOU HAVE A MESSAGE
//                 </p>

//                 <h2>
//                   Open Me
//                 </h2>

//                 <p className="card-subtitle">
//                   A little note just for you
//                 </p>


//                 <button
//                   className="open-button"
//                   onClick={() => setIsOpen(true)}
//                 >
//                   Open Message
//                   <span>→</span>
//                 </button>

//               </div>

//             ) : (

//               /* =================================
//                  OPEN CARD
//               ================================= */
//               <div className="card-open-content">

//                 <button
//                   className="back-button"
//                   onClick={() => setIsOpen(false)}
//                   aria-label="Close message"
//                 >
//                   ←
//                 </button>


//                 <div className="open-decoration">
//                   💌
//                 </div>


//                 <p className="open-small-title">
//                   DEAR VISITOR,
//                 </p>


//                 <h2>
//                   Let's Connect!
//                 </h2>


//                 <p className="open-message">
//                   Thank you for visiting my portfolio.
//                   I'm always happy to connect, discuss
//                   opportunities, collaborate on projects,
//                   or simply say hello.
//                 </p>


//                 {/* =================================
//                     CONTACT LINKS
//                 ================================= */}

//                 <div className="contact-links">

//                   {/* EMAIL */}
//                   <a
//                     href="mailto:yuvashreeramanathan44@gmail.com"
//                     className="contact-link"
//                   >
//                     <div className="link-icon">
//                       📧
//                     </div>

//                     <div className="link-text">
//                       <span>Email</span>

//                       <strong>
//                         yuvashreeramanathan44@gmail.com
//                       </strong>
//                     </div>

//                     <span className="link-arrow">
//                       →
//                     </span>
//                   </a>


//                   {/* LINKEDIN */}
//                   <a
//                     href="https://www.linkedin.com/in/yuvashree93"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="contact-link"
//                   >
//                     <div className="link-icon">
//                       💼
//                     </div>

//                     <div className="link-text">
//                       <span>LinkedIn</span>

//                       <strong>
//                         linkedin.com/in/yuvashree93
//                       </strong>
//                     </div>

//                     <span className="link-arrow">
//                       ↗
//                     </span>
//                   </a>


//                   {/* GITHUB */}
//                   <a
//                     href="https://github.com/yuva333"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="contact-link"
//                   >
//                     <div className="link-icon">
//                       💻
//                     </div>

//                     <div className="link-text">
//                       <span>GitHub</span>

//                       <strong>
//                         github.com/yuva333
//                       </strong>
//                     </div>

//                     <span className="link-arrow">
//                       ↗
//                     </span>
//                   </a>


//                   {/* LOCATION */}
//                   <a
//                     href="https://www.google.com/maps/search/?api=1&query=Trichy%2C%20Tamil%20Nadu%2C%20India"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="contact-link"
//                   >
//                     <div className="link-icon">
//                       📍
//                     </div>

//                     <div className="link-text">
//                       <span>Location</span>

//                       <strong>
//                         Trichy, Tamil Nadu
//                       </strong>
//                     </div>

//                     <span className="link-arrow">
//                       ↗
//                     </span>
//                   </a>

//                 </div>


//                 <p className="open-footer">
//                   Looking forward to hearing from you ♡
//                 </p>

//               </div>

//             )}

//           </div>

//         </div>

//       </div>


//       {/* =====================================
//           CSS
//       ===================================== */}

//       <style>{`

//         * {
//           box-sizing: border-box;
//         }


//         /* =====================================
//            MAIN SECTION
//         ===================================== */

//         .contact-section {

//           position: relative;

//           width: 100%;

//           min-height: 100vh;

//           background-size: cover;

//           background-position: center;

//           background-repeat: no-repeat;

//           display: flex;

//           align-items: center;

//           justify-content: center;

//           padding: 80px 30px;

//           overflow: hidden;
//         }


//         /* Background overlay */

//         .contact-overlay {

//           position: absolute;

//           inset: 0;

//           background:
//             linear-gradient(
//               90deg,
//               rgba(255, 250, 252, 0.18),
//               rgba(255, 245, 250, 0.30)
//             );

//           backdrop-filter: blur(1px);

//           -webkit-backdrop-filter: blur(1px);
//         }


//         /* =====================================
//            CONTAINER
//         ===================================== */

//         .contact-container {

//           position: relative;

//           z-index: 2;

//           width: 100%;

//           max-width: 1100px;

//           display: flex;

//           align-items: center;

//           justify-content: space-between;

//           gap: 70px;

//           margin: 0 auto;
//         }


//         /* =====================================
//            LEFT SIDE
//         ===================================== */

//         .contact-left {

//           flex: 1;

//           max-width: 520px;

//           padding-left: 20px;
//         }


//         .contact-label {

//           margin: 0 0 15px;

//           font-size: 12px;

//           letter-spacing: 4px;

//           font-weight: 600;

//           color: #79586b;
//         }


//         .contact-left h1 {

//           margin: 0;

//           font-family:
//             Georgia,
//             "Times New Roman",
//             serif;

//           font-size:
//             clamp(
//               42px,
//               5vw,
//               72px
//             );

//           line-height: 1.08;

//           font-weight: 400;

//           color: #fbfffe;
//         }


//         .contact-left h1 span {

//           color: #daa5ba;

//           font-size: 0.7em;
//         }


//         .contact-description {

//           margin-top: 25px;

//           font-size: 16px;

//           line-height: 1.8;

//           color: #6e5665;
//         }


//         /* =====================================
//            RIGHT SIDE
//         ===================================== */

//         .contact-right {

//           width: 430px;

//           flex-shrink: 0;

//           display: flex;

//           justify-content: center;
//         }


//         /* =====================================
//            MESSAGE CARD
//         ===================================== */

//         .message-card {

//           position: relative;

//           width: 100%;

//           min-height: 500px;

//           border-radius: 28px;

//           background:
//             rgba(
//               255,
//               250,
//               253,
//               0.94
//             );

//           border:
//             6px solid
//             rgba(
//               255,
//               255,
//               255,
//               0.85
//             );

//           box-shadow:
//             0 25px 60px
//             rgba(
//               75,
//               45,
//               65,
//               0.22
//             );

//           overflow: hidden;

//           transition:
//             min-height 0.45s ease,
//             box-shadow 0.3s ease;

//           animation:
//             cardAppear 0.7s ease;
//         }


//         @keyframes cardAppear {

//           from {

//             opacity: 0;

//             transform:
//               translateY(20px);

//           }

//           to {

//             opacity: 1;

//             transform:
//               translateY(0);

//           }

//         }


//         .message-card:hover {

//           box-shadow:
//             0 30px 70px
//             rgba(
//               75,
//               45,
//               65,
//               0.28
//             );
//         }


//         /* =====================================
//            CLOSED CARD
//         ===================================== */

//         .card-closed {

//           position: relative;

//           width: 100%;

//           min-height: 488px;

//           display: flex;

//           flex-direction: column;

//           align-items: center;

//           justify-content: center;

//           text-align: center;

//           padding: 45px 30px;
//         }


//         /* Decorations */

//         .decor {

//           position: absolute;

//           color: #d79ab5;

//           opacity: 0.65;

//           font-size: 38px;
//         }


//         .flower-left {

//           top: 20px;

//           left: 25px;

//           transform:
//             rotate(-15deg);
//         }


//         .flower-right {

//           bottom: 20px;

//           right: 25px;

//           transform:
//             rotate(20deg);
//         }


//         /* =====================================
//            ENVELOPE
//         ===================================== */

//         .envelope {

//           position: relative;

//           width: 200px;

//           height: 140px;

//           margin-bottom: 28px;
//         }


//         .envelope-body {

//           position: absolute;

//           inset: 0;

//           background:
//             linear-gradient(
//               135deg,
//               #f8dce8,
//               #f1c6d9
//             );

//           border-radius: 10px;

//           box-shadow:
//             0 12px 25px
//             rgba(
//               110,
//               65,
//               90,
//               0.13
//             );

//           overflow: hidden;
//         }


//         /* Envelope diagonal folds */

//         .envelope-body::before {

//           content: "";

//           position: absolute;

//           bottom: 0;

//           left: 0;

//           width: 0;

//           height: 0;

//           border-top:
//             70px solid transparent;

//           border-left:
//             100px solid #fbe7ef;
//         }


//         .envelope-body::after {

//           content: "";

//           position: absolute;

//           bottom: 0;

//           right: 0;

//           width: 0;

//           height: 0;

//           border-top:
//             70px solid transparent;

//           border-right:
//             100px solid #f7d5e3;
//         }


//         /* Envelope flap */

//         .envelope-flap {

//           position: absolute;

//           z-index: 3;

//           top: 0;

//           left: 0;

//           width: 0;

//           height: 0;

//           border-left:
//             100px solid transparent;

//           border-right:
//             100px solid transparent;

//           border-top:
//             75px solid #eab4cd;
//         }


//         /* Heart */

//         .envelope-body span {

//           position: absolute;

//           z-index: 5;

//           top: 52px;

//           left: 50%;

//           transform:
//             translateX(-50%);

//           color: #b85e83;

//           font-size: 29px;
//         }


//         /* =====================================
//            CLOSED CARD TEXT
//         ===================================== */

//         .card-small-title {

//           margin: 0 0 7px;

//           font-size: 10px;

//           letter-spacing: 3px;

//           color: #a07085;

//           font-weight: 600;
//         }


//         .card-closed h2 {

//           margin: 0;

//           font-family:
//             Georgia,
//             "Times New Roman",
//             serif;

//           font-size: 42px;

//           font-weight: 400;

//           color: #593e4e;
//         }


//         .card-subtitle {

//           margin: 8px 0 20px;

//           color: #927184;

//           font-size: 13px;
//         }


//         /* =====================================
//            OPEN BUTTON
//         ===================================== */

//         .open-button {

//           border: none;

//           padding:
//             12px 22px;

//           border-radius: 30px;

//           background:
//             #efd0df;

//           color: #613f51;

//           font-size: 13px;

//           font-weight: 600;

//           cursor: pointer;

//           transition:
//             transform 0.25s ease,
//             background 0.25s ease,
//             box-shadow 0.25s ease;
//         }


//         .open-button span {

//           margin-left: 8px;

//           font-size: 17px;

//           transition:
//             transform 0.25s ease;
//         }


//         .open-button:hover {

//           background:
//             #e8bfd2;

//           transform:
//             translateY(-3px);

//           box-shadow:
//             0 8px 20px
//             rgba(
//               120,
//               70,
//               95,
//               0.15
//             );
//         }


//         .open-button:hover span {

//           display: inline-block;

//           transform:
//             translateX(5px);
//         }


//         /* =====================================
//            OPEN CARD
//         ===================================== */

//         .card-open-content {

//           position: relative;

//           width: 100%;

//           min-height: 488px;

//           padding:
//             35px 32px 25px;

//           display: flex;

//           flex-direction: column;

//           align-items: center;

//           text-align: center;

//           animation:
//             contentFade 0.45s ease;
//         }


//         @keyframes contentFade {

//           from {

//             opacity: 0;

//             transform:
//               translateY(12px);
//           }

//           to {

//             opacity: 1;

//             transform:
//               translateY(0);
//           }

//         }


//         /* =====================================
//            BACK BUTTON
//         ===================================== */

//         .back-button {

//           position: absolute;

//           top: 15px;

//           left: 15px;

//           width: 36px;

//           height: 36px;

//           border: none;

//           border-radius: 50%;

//           background:
//             #f5dce7;

//           color: #684556;

//           font-size: 20px;

//           cursor: pointer;

//           transition:
//             transform 0.2s ease,
//             background 0.2s ease;
//         }


//         .back-button:hover {

//           transform:
//             translateX(-3px);

//           background:
//             #edc9d9;
//         }


//         /* =====================================
//            OPEN CARD HEADER
//         ===================================== */

//         .open-decoration {

//           width: 58px;

//           height: 58px;

//           display: flex;

//           align-items: center;

//           justify-content: center;

//           border-radius: 50%;

//           background:
//             #f8dce8;

//           font-size: 26px;

//           margin-bottom: 10px;
//         }


//         .open-small-title {

//           margin: 0 0 5px;

//           font-size: 9px;

//           letter-spacing: 3px;

//           color: #a17086;
//         }


//         .card-open-content h2 {

//           margin: 0;

//           font-family:
//             Georgia,
//             "Times New Roman",
//             serif;

//           font-size: 34px;

//           font-weight: 400;

//           color: #593d4d;
//         }


//         .open-message {

//           max-width: 350px;

//           margin:
//             12px auto 18px;

//           font-size: 13px;

//           line-height: 1.65;

//           color: #755d6b;
//         }


//         /* =====================================
//            CONTACT LINKS
//         ===================================== */

//         .contact-links {

//           width: 100%;

//           display: flex;

//           flex-direction: column;

//           gap: 8px;
//         }


//         .contact-link {

//           width: 100%;

//           display: flex;

//           align-items: center;

//           gap: 11px;

//           padding:
//             9px 11px;

//           border-radius: 13px;

//           text-decoration: none;

//           text-align: left;

//           background:
//             rgba(
//               255,
//               255,
//               255,
//               0.75
//             );

//           border:
//             1px solid
//             rgba(
//               215,
//               175,
//               195,
//               0.35
//             );

//           transition:
//             transform 0.25s ease,
//             background 0.25s ease,
//             box-shadow 0.25s ease;
//         }


//         .contact-link:hover {

//           transform:
//             translateX(5px);

//           background:
//             #ffffff;

//           box-shadow:
//             0 7px 18px
//             rgba(
//               90,
//               55,
//               75,
//               0.10
//             );
//         }


//         /* Icon */

//         .link-icon {

//           flex-shrink: 0;

//           width: 38px;

//           height: 38px;

//           display: flex;

//           align-items: center;

//           justify-content: center;

//           border-radius: 50%;

//           background:
//             #f8dce8;

//           font-size: 17px;
//         }


//         /* Text */

//         .link-text {

//           flex: 1;

//           min-width: 0;

//           display: flex;

//           flex-direction: column;
//         }


//         .link-text span {

//           margin-bottom: 2px;

//           font-size: 9px;

//           text-transform: uppercase;

//           letter-spacing: 1.4px;

//           color: #a17086;
//         }


//         .link-text strong {

//           font-size: 11px;

//           font-weight: 600;

//           color: #5c4050;

//           overflow-wrap: anywhere;
//         }


//         /* Arrow */

//         .link-arrow {

//           flex-shrink: 0;

//           font-size: 17px;

//           color: #b87895;

//           transition:
//             transform 0.2s ease;
//         }


//         .contact-link:hover .link-arrow {

//           transform:
//             translateX(4px);
//         }


//         /* =====================================
//            FOOTER
//         ===================================== */

//         .open-footer {

//           margin:
//             14px 0 0;

//           font-family:
//             Georgia,
//             "Times New Roman",
//             serif;

//           font-size: 12px;

//           font-style: italic;

//           color: #987385;
//         }


//         /* =====================================
//            TABLET
//         ===================================== */

//         @media (max-width: 900px) {

//           .contact-container {

//             gap: 40px;

//           }


//           .contact-left h1 {

//             font-size: 50px;

//           }


//           .contact-right {

//             width: 380px;

//           }


//           .message-card {

//             min-height: 470px;

//           }

//         }


//         /* =====================================
//            MOBILE
//         ===================================== */

//         @media (max-width: 700px) {

//           .contact-section {

//             min-height: 100svh;

//             padding:
//               65px 18px;

//           }


//           .contact-container {

//             flex-direction: column;

//             gap: 35px;

//             text-align: center;

//           }


//           .contact-left {

//             width: 100%;

//             max-width: 550px;

//             padding-left: 0;

//           }


//           .contact-label {

//             font-size: 10px;

//             letter-spacing: 3px;

//           }


//           .contact-left h1 {

//             font-size:
//               clamp(
//                 36px,
//                 10vw,
//                 52px
//               );

//           }


//           .contact-description {

//             margin-top: 15px;

//             font-size: 14px;

//           }


//           .contact-right {

//             width:
//               min(
//                 100%,
//                 390px
//               );

//           }


//           .message-card {

//             width: 100%;

//           }

//         }


//         /* =====================================
//            SMALL PHONE
//         ===================================== */

//         @media (max-width: 400px) {

//           .contact-section {

//             padding:
//               50px 12px;

//           }


//           .contact-container {

//             gap: 25px;

//           }


//           .contact-left h1 {

//             font-size: 34px;

//           }


//           .contact-description {

//             font-size: 13px;

//             line-height: 1.6;

//           }


//           .contact-right {

//             width: 100%;

//           }


//           .message-card {

//             border-width: 4px;

//             border-radius: 22px;

//           }


//           .card-closed {

//             min-height: 430px;

//             padding:
//               35px 20px;

//           }


//           .card-open-content {

//             min-height: 430px;

//             padding:
//               32px 17px 20px;

//           }


//           .envelope {

//             width: 170px;

//             height: 120px;

//           }


//           .envelope-flap {

//             border-left-width: 85px;

//             border-right-width: 85px;

//             border-top-width: 65px;

//           }


//           .envelope-body::before {

//             border-left-width: 85px;

//             border-top-width: 60px;

//           }


//           .envelope-body::after {

//             border-right-width: 85px;

//             border-top-width: 60px;

//           }


//           .card-closed h2 {

//             font-size: 36px;

//           }


//           .card-open-content h2 {

//             font-size: 29px;

//           }


//           .open-message {

//             font-size: 12px;

//             line-height: 1.55;

//           }


//           .contact-link {

//             padding:
//               8px 9px;

//           }


//           .link-icon {

//             width: 35px;

//             height: 35px;

//             font-size: 15px;

//           }


//           .link-text strong {

//             font-size: 10px;

//           }

//         }


//         /* =====================================
//            LANDSCAPE MOBILE
//         ===================================== */

//         @media (max-height: 600px)
//           and (orientation: landscape) {

//           .contact-section {

//             padding:
//               35px 20px;

//           }


//           .contact-container {

//             flex-direction: row;

//           }


//           .contact-left h1 {

//             font-size: 36px;

//           }


//           .contact-description {

//             font-size: 12px;

//           }


//           .message-card {

//             width: 350px;

//           }


//           .card-closed,
//           .card-open-content {

//             min-height: 430px;

//           }

//         }

//       `}</style>
//     </section>
//   );
// }

// export default Contact;