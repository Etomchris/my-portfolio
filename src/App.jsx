import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Title from './Components/Title/Title'
import About from './Components/About/About'
import Skills from './Components/Skills/Skills'
import Portfolio from './Components/Portfolio/Portfolio'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import TrackVisibility from 'react-on-screen';

const App = () => {
  return (
    <>
      <Navbar />
      <div className='container'>
          <Hero />
        
        <Title title='About Me' subTitle=''/>

        
          <About />

        <Title title='My Skills' subTitle='The different languages in my arsenal'/>

        
          <Skills />

        <Title title='My Projects' subTitle='Here is a quick look at what I have done'/>

        
          <Portfolio />

        <Title title='Contact Me' subTitle="Let's Build Something Great Together"/>

        <Contact />

        <Footer />
      </div>
    </>
  )
}

export default App
