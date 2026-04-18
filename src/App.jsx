import React from 'react'
import Nav from './components/Nav'
import Home from './components/Home'
import About from './components/About'
import OurValue from './components/OurValue'
import WhyUs from './components/WhyUs'
import Team from './components/Team'
import Faq from './components/Faq'
import Footer from './components/Footer'
import Hero from './components/Hero'


const App = () => {
  return (
    <>
      <Nav />
      <Home />
      <Hero/>
      <About />
      <OurValue/>
      <WhyUs/>
      <Team/>
      <Faq/>
      <Footer/>
      
    </>
  )
}

export default App