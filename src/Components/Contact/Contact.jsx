import React from 'react'
import './Contact.css'
import mail_icon from '../../assets/email_logo.png'
import location_icon from '../../assets/location_logo.png'
import call_icon from '../../assets/call_logo.png'
import developer_icon from '../../assets/developer_img.png'
const Contact = () => {
  return (
    <div id='contact' className='contact'>
        <div className="contact-title">
            <h1>Contact Me</h1>
        </div>
        <div className="contact-section">
            <div className="contact-left">
                <h1>Let’s Connect</h1>
                <p>I'm a passionate and motivated fresher eager to kickstart my career in the tech industry. I'm actively looking for opportunities in Full Stack Development, Front-End roles, or any challenging position where I can learn and grow. If you're hiring or have any suggestions, feel free to reach out. I'd love to connect!</p>
                <div className="contact-details">
                    <div className="contact-detail">
                       <img src={mail_icon} alt="email" /> <p>pratheekrai14@gmail.com</p>
                    </div>
                    <div className="contact-detail">
                        <img src={location_icon} alt="location" /> <p>+91 9353017296</p>
                    </div>
                    <div className="contact-detail">
                        <img src={call_icon} alt="contact" /> <p>Puttur, Mangaluru</p>
                    </div>
                </div>
            </div>
            <div className="contact-right">
                <img src={developer_icon} alt="developer" />
            </div>
        </div>
    </div>
  )
}

export default Contact