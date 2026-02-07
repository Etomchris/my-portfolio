import React from 'react'
import './About.css'

const About = () => {
  return (
    <div className='about'>
        <p className='about-description'>
            Hello! I am a dedicated and passionate web designer and developer. My journey in the tech world has equipped me with a high level of 
            experience and proficiency in various web development languages, allowing me to create <span className='underline'>functional, responsive, and visually appealing websites. </span> 
            My skill set includes a deep understanding of <span className='underline'>HTML, CSS, JavaScript, React Js and other modern web technologies. </span>  Additionally, I am continuously 
            expanding my knowledge base, currently delving into data structures and analysis to enhance my problem-solving capabilities and broaden my 
            technical expertise. 
        </p>
        <div className='about-container'>
            <div className='about-content'>
                <h3>Education</h3>
                <p>Memorial University of Newfoundland and Labrador</p>
                <p>2021 - 2025</p>
            </div>
            <div className='about-content'>
                <h3>Experience</h3>
                <p>Front end Developer</p>
                <p>UI/UX Designer</p>
            </div>
        </div>
    </div>
  )
}

export default About
