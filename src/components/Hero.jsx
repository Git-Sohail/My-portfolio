import { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import profileImage from '../assets/images/SohailKhan.png';
import githubImage from '../assets/images/githubimage.png';
import cvPdf from '../assets/pdfs/SohailKhanCV.pdf';
import './Hero.css';

const Hero = () => {
  const elementRef = useRef(null);
  const typedRef = useRef(null);

  useEffect(() => {
    if (elementRef.current) {
      typedRef.current = new Typed(elementRef.current, {
        strings: [
          '<span class="purple">Tech Enthusiast,</span>',
          '<span class="purple">Freelancer,</span>',
          '<span class="purple">Passionate Coder,</span>',
          '<span class="purple">Web Developer.</span>',
        ],
        typeSpeed: 50,
        contentType: 'html'
      });
    }

    return () => {
      if (typedRef.current) {
        typedRef.current.destroy();
      }
    };
  }, []);

  return (
    <section className="firstSection" id="home">
      <div className="leftSection">
        Hi, My name is <span className="purple">Sohail Khan</span>
        <div className="normal">
          I'm passionate about technology and enjoy exploring new tools and ideas. I love
          building software that solves problems and makes a positive impact through practical, 
          creative solutions. I am a
        </div>
        <span ref={elementRef}></span>
        <div className="tagline">
          Let's build something great together! <span>↓</span>
        </div>
        <div className="buttons">
          <a 
            href={cvPdf} 
            className="btn btn-primary btn" 
            download 
            aria-label="Download my CV"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="22" 
              height="22" 
              fill="currentColor" 
              viewBox="0 0 20 20" 
              style={{marginRight: '6px'}}
            >
              <path d="M9 2a1 1 0 0 1 2 0v8.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4A1 1 0 0 1 6.707 8.293L9 10.586V2z"></path>
              <path d="M3 16a1 1 0 0 1 1-1h12a1 1 0 1 1 0 2H4a1 1 0 0 1-1-1z"></path>
            </svg>
            Download my CV
          </a>
          <a 
            href="https://github.com/Git-Sohail" 
            className="btn btn-primary btn" 
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label="Visit my GitHub"
          >
            <img src={githubImage} alt="GitHub" />
            Visit my GitHub
          </a>
        </div>
      </div>
      <div className="rightSection">
        <img src={profileImage} alt="Mohammad Sohail's Profile Photo" />
      </div>
    </section>
  );
};

export default Hero; 