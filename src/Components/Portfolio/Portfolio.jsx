import React from 'react'
import './Portfolio.css'
import project1 from '../../assets/netflix-clone.png'
import project2 from '../../assets/todo-app.png'
import project3 from '../../assets/musicapp.png'
import project4 from '../../assets/weatherapp.png'

const Portfolio = () => {
  return (
    <div className='portfolio'>
        <div className= "project">
            <img src={project1} alt="" />
            <div className="project-details">
                <h3><span className='project1'>Netflix </span>Clone</h3>
                <p>Full stack web application with sign in and login functionalities</p>
                <a href='https://etomchris.github.io/Netflix-clone-v2/' target='_blank' rel='noreferrer'><i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            </div>
        </div>
        <div className= "project">
        <img src={project2} alt="" />
            <div className="project-details">
                <h3><span className='project2'>Todo</span>App</h3>
                <p>A Functioning Todo application built with Dart</p>
                <a href='https://github.com/Etomchris/todo-app' target='_blank' rel='noreferrer'><i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            </div>
        </div>
        <div className= "project">
        <img src={project3} alt="" />
            <div className="project-details">
                <h3><span className='project3'>Music </span>App</h3>
                <p>Music application design using figma</p>
                <a href='https://www.figma.com/proto/7r94Kql8cmksmbB6vJ65XJ/Music-app?node-id=1-2&t=uw09qictYWQ0qQDc-1' target='_blank' rel='noreferrer'><i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            </div>
        </div>
        <div className="project">
        <img src={project4} alt="" />
            <div className="project-details">
                <h3><span className='project4'>Weather </span>App</h3>
                <p>Weather app built using javascript</p>
                <a href='https://etomchris.github.io/Weather_App/' target='_blank' rel='noreferrer'><i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            </div>
        </div>
    </div>
  )
}

export default Portfolio
