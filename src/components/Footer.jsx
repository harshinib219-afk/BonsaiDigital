import React from 'react';
import {Link} from 'react-router-dom';
import './Footer.css'

function Footer() {
  return (
   <footer className='footer'>
    <div className='footer-container'>
        <div className='footer-content'>
            <h4>Related Links</h4>
            <div className='footer-links'>
                <Link to="/guide">Plant Care Tips</Link>
                <Link to='/guide'>Sesonal Guides</Link>
                <Link to="#">Contact Us</Link>
            </div>
            <div className='footer-bottom'>
              <p>{new Date().getFullYear()} Bonsai Digital</p>
            </div>
        </div>
    </div>
   </footer>
  )
}

export default Footer
