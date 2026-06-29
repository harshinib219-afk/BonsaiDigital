import React from 'react';
import './FeaturedArticles.css';
import rose from '../assets/rose.jpg';
import tulsi from '../assets/tulsi.jpg';
import  jasmine from '../assets/jasmine.jpg';
import {Link,useNavigate} from 'react-router-dom'

function FeaturedArticles() {
  const navigate = useNavigate();

  const handleReadMore=(plantName)=>{
    navigate('/guide')

  }
  return (
    <div className='articles-section'> <h2 className='section-title'>Featured Guide Articles</h2>
    <div className='articles-container'>
        <div className='article-card'>
            <img src={rose} alt="rose"  className='article-image'/>
            <div className='article-content'>
              <p>Guided article to grow roses</p>
              <Link to='' className='read-more' onClick={()=>{handleReadMore("rose")}}>Read More</Link>
            </div>
          
        </div>
        <div className='article-card'>
            <img src={jasmine} alt="rose"  className='article-image'/>
            <div className='article-content'>
              <p>Guided article to grow roses</p>
                <Link to='' className='read-more' onClick={()=>{handleReadMore("jasmine")}}>Read More</Link>
            </div>
          
        </div>
        <div className='article-card'>
            <img src={tulsi} alt="rose"  className='article-image'/>
            <div className='article-content'>
              <p>Guided article to grow roses</p>
              <Link to='' className='read-more' onClick={()=>{handleReadMore("tulsi")}}>Read More</Link>
            </div>
          
        </div>
    </div>
    </div>
  )
}

export default FeaturedArticles
