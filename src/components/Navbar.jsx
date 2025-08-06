import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header>
      <nav>
        <div className="left">Sohail's Portfolio</div>
        <button 
          className="hamburger" 
          onClick={toggleMenu}
          aria-label="Open navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div className="Right">
          <ul className={isMenuOpen ? 'open' : ''}>
            <li><a href="#home" onClick={closeMenu}>Home</a></li>
            <li><a href="#featured-project" onClick={closeMenu}>Projects</a></li>
            <li><a href="#certificates" onClick={closeMenu}>Certificates</a></li>
            <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
            <li><a href="#contact" onClick={closeMenu}>Contact me</a></li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navbar; 