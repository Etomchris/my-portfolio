import {useEffect, useState} from 'react'
import './Navbar.css'
import { Link } from 'react-scroll'
import logo from '../../assets/logo.png'

const Navbar = () => {

  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => {
        window.scrollY > 50 ? setSticky(true) : setSticky(false);
    }
    window.addEventListener('scroll', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
    }
  }, []);

    const [menuOpen, setMenuOpen] = useState(false);
    const toggleMenu = () => {
      menuOpen ? setMenuOpen(false) : setMenuOpen(true);
    }

  return (
    <nav className={`container ${sticky? 'dark-nav' : ''}`}>
        <Link to='hero' smooth={true} offset={-100} duration={500}>
            <img src={logo} alt='logo' className='navbar-logo'/>
        </Link>
        <ul className={menuOpen ? '': 'hide'}>
            <li>
                <Link to='hero' smooth={true} offset={-100} duration={500} onClick={toggleMenu}>Home</Link>
            </li>
            <li>
                <Link to='about' smooth={true} offset={-220} duration={500} onClick={toggleMenu}>About</Link>
            </li>
            <li>
                <Link to='skills' smooth={true} offset={-240} duration={500} onClick={toggleMenu}>Skills</Link>
            </li>
            <li>
                <Link to='portfolio' smooth={true} offset={-260} duration={500} onClick={toggleMenu}>Portfolio</Link>
            </li>
            <li className='btn'> 
                <Link to='contact' smooth={true} offset={-160} duration={500} onClick={toggleMenu}>Contact</Link>
            </li>
        </ul>
        <div className='hamburger-menu' onClick={toggleMenu}><i className={!menuOpen ? 'fa-solid fa-bars' : 'fa-solid fa-xmark'}></i></div>
    </nav>
  )
}

export default Navbar
