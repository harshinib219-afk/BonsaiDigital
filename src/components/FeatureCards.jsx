import React from 'react';
import {Calendar,BookSearch} from 'lucide-react';
import './FeatureCards.css'
function FeatureCards() {
  const handleViewDetails = (cardName) =>{
    alert(`you clicked on ${cardName}`)
  }
  return (
    <div>
      <div className='feature-section'>
      
        <div className='feature-container'>
          {/* schedule card */}
          <div className='feature-card'>
            <div className='feature-icon'>
              <Calendar  size={42} color='#5c3317' />
            </div>
            <div className='feature-content'>
              <h3>My Schedule</h3>
              <p>
                Track your plant care routine easily.
                Never miss a watering or fertilizing day again.
              </p>
              <button className='feature-link' onClick={()=>handleViewDetails("My Schedule")}>View Details</button>
            </div>
          </div>
          
          {/* didital guide card */}
         <div className='feature-card'>
          <div className='featrue-icon'>
            <BookSearch size={42} color='#5c3317' />
          </div>
          <div className='feature-content'> 
            <h3>Digital Guide</h3>
            <p>
              Access detailed care guides for hundreads of plants.
              Learn how to grow and maintain them properly
            </p>
            <button className='feature-link' onClick={()=>handleViewDetails("Digital Guide")}>View Details</button>
          </div>
         </div>
        </div>
      </div>
    </div>
  )
}

export default FeatureCards
