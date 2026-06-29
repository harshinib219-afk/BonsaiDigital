import React from 'react';
import './Hero.css';
import leftleaf from '../assets/left.png';
import rightleaf from '../assets/topright.png';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';


function Hero() {
  const {isLoggedIn} = useAuth();
  const navigate = useNavigate();

  const handleGetStarted=()=>{
    navigate('/signup')
  }

  return (
    <div className='hero'>
      <img src={leftleaf} alt="leaf" className='leaf left-leaf'/>
      
      <div className='hero-content'>
        <h1 className='hero-title'>Bonsai Digital</h1>
        <h1 className='hero-subtitle'>
          Patience, grown digitally
        </h1>
    
        <p className='hero-description'>
          Bonsai is the Japanese art of growing miniature trees with patience and care. 
          We bring that same mindful approach to modern plant parenting — with personalized 
          guidance, smart reminders, and digital companions that help your plants thrive.
        </p>
        {
          !isLoggedIn &&(
            <button className='hero-btn' onClick={handleGetStarted} >
          Get Started
        </button>
          )
        }
      </div>
      <img src={rightleaf} alt="leaf" className='leaf right-leaf'/>
    </div>
  )
}

export default Hero
