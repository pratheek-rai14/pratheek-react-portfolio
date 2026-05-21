import React from 'react'
import NavBar from './Components/NavBar/NavBar'
import Hero from './Components/Hero/Hero'
import About from './Components/About/About'
import Projects from './Components/About/Projects/Projects'
import Educations from './Components/Educations/Educations'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'

const App = () => {
  return (
    <> 
      <NavBar/>
      <Hero/>
      <About/>
      <Projects/>
      <Educations/>
      <Contact/>
      <Footer/>
    </>
  )
}

export default App