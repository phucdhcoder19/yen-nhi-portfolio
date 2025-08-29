import React from "react";
import "./Hero.css";
import profile_img from "../../assets/profile_img.svg";
import AnchorLink from "react-anchor-link-smooth-scroll";
const Hero = () => {
  return (
    <div id="home" className="hero">
      <img src={profile_img} alt="" />
      <h1>
        <span>Strategic Marketing and Copywriting Help For SMEs</span>
      </h1>
      <div className="hero-action">
        <div className="hero-connect">
          <AnchorLink className="anchor-link" offset={20} href="#contact">
            Book a free consult
          </AnchorLink>
        </div>
      </div>
    </div>
  );
};

export default Hero;
