import { useState, useEffect } from 'react'
import React from 'react'
import './Hero.css'
import heroBg from '../../assets/hero-bg.png'
import resumePdf from '../../assets/IT-Resume.pdf'
import { Link } from 'react-scroll'

const Hero = () => {
  const [loopNum, setLoopNum] = useState(0);
  const [text, setText] = useState('');
  const words = ['Web Designer ', 'Web Developer ', 'UI/UX Designer '];
  const wait = 1000;
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(300 - Math.random() * 100);

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, typingSpeed)

    return () => {clearInterval(ticker)};
  }, [text])

  const tick = () => {
    let i = loopNum % words.length;
    let fullText = words[i];
    let updateText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);

    setText(updateText);

    if (isDeleting) {
      setTypingSpeed(prevTypingSpeed => prevTypingSpeed / 2);
    }
    if (!isDeleting && updateText === fullText) {
      setTypingSpeed(wait);
      setIsDeleting(true);
    } else if (isDeleting && updateText === '') {
      setIsDeleting(false);
      setLoopNum(prevLoopNum => prevLoopNum + 1);
      setTypingSpeed(500);
    }
  }

  
  return (
    <div className='hero'>
        <div className= "hero-description">
            <p>Hello,</p>
            <h1>I'm <span>Christopher</span></h1>
            <p className='hero-subtitle'>{text}</p>
            <p className='hero-text'>I am a skilled website designer and developer with a passion for creating visually appealing websites</p>
            <button className='btn'>
              <a href={resumePdf} download='Christopher_Resume.pdf' className='btn'>Download Resume</a>
            </button>
            <div className='hero-links'>
              <a href='https://www.linkedin.com/in/etomchukwu-ike-okonkwo-b5ab11239' target='_blank' rel='noreferrer'><i class="fa-brands fa-linkedin"></i></a>
              <a href='https://github.com/Etomchris' target='_blank' rel='noreferrer'><i class="fa-brands fa-github"></i></a>
            </div>
        </div>
        <img src={heroBg} alt='hero' className= 'hero-img'/>
    </div>
  )
}

export default Hero
