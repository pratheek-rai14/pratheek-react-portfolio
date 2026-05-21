import React from 'react'
import './About.css'
import profile_img from '../../assets/about_profile.jpg'


const About = () => {
  return (
    <div id='about' className='about'>
        <div className="about-title">
            <h1>About me</h1>
        </div>
        <div className="about-sections">
            <div className="about-left">
                <img src={profile_img} alt="about profile" />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>I’m an enthusiastic Full Stack Developer with a passion for building responsive and user-friendly web applications.</p>
                    <p>Having recently completed my MCA, I’m eager to contribute to real-world projects and grow continuously in the tech industry.</p>
                </div>
                <div className="about-skills">
                    <div className="about-skill"><p>HTML & CSS</p><hr style={{width: "80%"}}/></div>
                     <div className="about-skill"><p>JavaScript</p><hr style={{width: "70%"}}/></div>
                      <div className="about-skill"><p>React Js</p><hr style={{width: "68%"}}/></div>
                       <div className="about-skill"><p>AWS</p><hr style={{width: "60%"}}/></div>
                        <div className="about-skill"><p> Git, GitHub</p><hr style={{width: "60%"}}/></div>
                       <div className="about-skill"><p>SQL</p><hr style={{width: "75%"}}/></div>
                </div>
            </div>
        </div>
        <div className="about-achievements">
            <div className="about-achievement">
                <h1>06</h1>
                <p>Months of Internship Experience</p>
            </div>
            <hr class="achievement-divider" />
            <div className="about-achievement">
                <h1>02</h1>
                <p>Projects Completed</p>
            </div>
        </div>
    </div>
  )
}

export default About