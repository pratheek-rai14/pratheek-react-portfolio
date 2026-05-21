import React, { useState, useRef } from 'react'
import './NavBar.css'
import logo from '../../assets/logo.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import menu_open from '../../assets/menu_open.png'
import menu_close from '../../assets/menu_close.png'

const NavBar = () => {

  const [menu,SetMenu] = useState("home");
  const menuRef = useRef();

  const openMenu = () => {
    menuRef.current.style.right="0";
  }
  const closeMenu =() => {
    menuRef.current.style.right="-350px";
  }

  return (
    <header className='header'>
    <div className='navbar'>
        <img src={logo} alt="logo" />
        <img src={menu_open} onClick={openMenu} alt="menu-open" className='nav-mob-open' />
        <ul ref={menuRef} className="nav-menu">
          <img src={menu_close} onClick={closeMenu} alt="menu-close" className='nav-mob-close'/>
            <li><AnchorLink className='anchor-link' href='#home'><p onClick={()=>SetMenu("home")}>Home</p></AnchorLink></li>
            <li><AnchorLink className='anchor-link' offset={50} href='#about'><p onClick={()=>SetMenu("about")}>About me</p></AnchorLink></li>
            <li><AnchorLink className='anchor-link' offset={50} href='#projects'><p onClick={()=>SetMenu("projects")}>Projects</p></AnchorLink></li>
            <li><AnchorLink className='anchor-link' offset={50} href='#educations'><p onClick={()=>SetMenu("educations")}>Education</p></AnchorLink></li>
            <li><AnchorLink className='anchor-link' offset={50} href='#contact'><p onClick={()=>SetMenu("contact")}>Contact</p></AnchorLink></li>
        </ul>
        <div className="nav-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with me</AnchorLink></div>
    </div>
    </header>
  )
}

export default NavBar