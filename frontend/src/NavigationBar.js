import React, { useState } from 'react';
import './NavigationBar.css';
import { GiHamburgerMenu } from 'react-icons/gi';

function NavigationBar() {
  const [isOpen, setIsOpen] = useState(false);
  // const [home, setHome] = useState();
  // const [intoMap, setMap] = useState();


  const toggleNav = () => {
    setIsOpen(!isOpen);
  };

  // const handleHomeChange = () => {
  //   const response = fetch('http://localhost:5000/api/restaurants');
  // }

  // const handleToMap = async () => {
  //   try {
  //     response = await fetch()
  //   } catch (error) {
  //     console.error('Không lấy được map', error);
  //       alert('Đã xảy ra lỗi khi lấy map.');
  //   }
    

  // }

  return (
    <nav className={`navbar ${isOpen ? 'open' : ''}`}>
      <div className="hamburger-icon" onClick={toggleNav}>
        <GiHamburgerMenu size={24} />
      </div>

      
      <ul className={`nav-links ${isOpen ? 'show' : ''}`}>
        <li><a href="#home">Home</a></li>
        <li><a href="#map" >Map</a></li>
        <li><a href="#intro">Intro</a></li>
        <li><a href="#about">About</a></li>
      </ul>
      <div className="auth-links">
        <button className="login-btn">Login</button>
        <button className="signup-btn">Sign Up</button>
        <button className="logo-btn">Logo</button>
      </div>
    </nav>
  );
}

export default NavigationBar;