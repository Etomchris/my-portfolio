import React from 'react'
import './Skills.css'
import css from '../../assets/css.png'
import html from '../../assets/html.png'
import java from '../../assets/java.png'
import javascript from '../../assets/javascript.png'
import react from '../../assets/react.png'
import python from '../../assets/python.png'
import figma from '../../assets/figma.png'

const Skills = ({ isVisible }) => {
  return (
    <div className={isVisible ? 'skills animate__animated animate__backInUp' : 'skills'}>
      <ul className='skill-list'>
        <li><img src={html} alt="" title='Html'/><p>Html</p></li>
        <li><img src={css} alt="" title='CSS'/><p>CSS</p></li>
        <li><img src={java} alt="" title='Java'/><p>Java</p></li>
        <li><img src={javascript} alt="" title='Javascript'/><p>Javascript</p></li>
        <li><img src={react} alt="" title='Reactjs'/><p>Reactjs</p></li>
        <li><img src={python} alt="" title='Python'/><p>Python</p></li>
        <li><img src={figma} alt="" title='Figma'/><p>Figma</p></li>

        <li><img src={html} alt="" title='Html'/><p>Html</p></li>
        <li><img src={css} alt="" title='CSS'/><p>CSS</p></li>
        <li><img src={java} alt="" title='Java'/><p>Java</p></li>
        <li><img src={javascript} alt="" title='Javascript'/><p>Javascript</p></li>
      </ul>
    </div>
  )
}

export default Skills
