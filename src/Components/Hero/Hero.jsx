import React from "react";
import "./Hero.css";
import profile_img from "../../assets/profile_img.jpg";
import AnchorLink from "react-anchor-link-smooth-scroll";

const Hero = () => {
  return (
    <div id="home" className="hero">
      <img src={profile_img} alt="My Profile Picture" />
      <h1><span>I'm Pratheek Rai</span>, passionate about Full Stack Development.</h1>
      <p>
        I recently completed my MCA and I'm actively seeking opportunities to
        contribute and grow as a Full Stack Developer.
      </p>
      <div className="hero-action">
        <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with me</AnchorLink></div>
        <div className="hero-resume">My Resume</div>
      </div>
    </div>
  );
};

export default Hero;
