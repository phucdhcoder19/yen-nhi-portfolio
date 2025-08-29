import React from "react";
import "./About.css";
import theme_pattern from "../../assets/theme_pattern.svg";
import yn from "../../assets/yn.svg";
const About = () => {
  return (
    <div id="about" className="about">
      <div className="about-title">
        <h1>About Me</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="about-sections">
        <div className="about-left">
          <img src={yn} alt="" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <span className="highlight">Hi, I’m Yen Nhi!</span>
            <p>
              With 1–2 years of experience in marketing and communications, I
              bring creativity, adaptability, and a strong eagerness to learn. I
              support projects that not only look and sound engaging but also
              contribute to achieving business objectives.
            </p>
            <span className="highlight">Core Service</span>
            <p>
              {" "}
              <span className="highlight-service">Copywriting:</span> I craft
              clear, customer-focused content that builds brand awareness and
              drives engagement. (Ideal for websites, blogs, social media, email
              campaigns, flyers.)
            </p>
            <p>
              {" "}
              <span className="highlight-service">Social Media Support:</span> I
              assist in managing digital platforms and campaigns, applying best
              practices to improve visibility and interaction. (Ideal for SMEs
              needing support with day-to-day online presence.)
            </p>{" "}
            <p>
              {" "}
              <span className="highlight-service">Team Collaboration:</span> I
              contribute to marketing and communication plans, ensuring tasks
              are completed efficiently while continuously learning from
              real-world projects. (Ideal for businesses seeking enthusiastic
              marketing support.)
            </p>
          </div>
          {/* <div className="about-skills">
            <div className="about-skill">
              <p>HTML & CSS</p>
              <hr style={{ width: "50%" }} />
            </div>
            <div className="about-skill">
              <p>React JS</p>
              <hr style={{ width: "70%" }} />
            </div>
            <div className="about-skill">
              <p>Javascript</p>
              <hr style={{ width: "60%" }} />
            </div>
            <div className="about-skill">
              <p>Node JS</p>
              <hr style={{ width: "90%" }} />
            </div>
          </div> */}
        </div>
      </div>
      {/* <div className="about-achievements">
        <div className="about-achievement">
          <h1>1+</h1>
          <p>YEARS OF EXPERIENCE</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>2+</h1>
          <p>PROJECTS COMPLETED</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>15+</h1>
          <p>HAPPY CLIENTS</p>
        </div>
      </div> */}
    </div>
  );
};

export default About;
