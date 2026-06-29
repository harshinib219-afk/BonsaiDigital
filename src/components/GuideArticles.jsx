import React, { useState, useEffect } from 'react';
import PlantModal from './PlantModal';
import rose from '../assets/rose.jpg'
import jasmine from '../assets/jasmine.jpg'
import tulsi from '../assets/tulsi.jpg'

function GuideArticles() {
  const [articles, setArticles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedPlantId, setSelectedPlantId] = useState(null);

  const API_KEY = import.meta.env.VITE_PERENUAL_API_KEY;

  useEffect(() => {
    const loadPlants = () => {
      // 1. Try to get cached data first
      const cachedData = localStorage.getItem('cachedPlants');

      if (cachedData) {
        // // Use saved data (no API call)
        // const parsedData = JSON.parse(cachedData);
        // setArticles(parsedData);
        // setLoading(false);
        // return;
        setArticles(JSON.parse(cachedData))
      }else{
           // 2. If no cache, show some demo plants (fallback)
      const demoPlants = [
        { id: 1, common_name: "Rose", watering: "Every 2-3 days", default_image:{ regular_url: rose}},
        { id: 2, common_name: "Tulsi", watering: "Every 2 days", default_image: { regular_url: tulsi} },
        { id: 3, common_name: "Jasmine", watering: "Every 3 days", default_image: { regular_url: jasmine } },
      ];

      setArticles(demoPlants);
        }
      setLoading(false);
    };

    loadPlants();
  }, [])



   

  const filteredArticles = articles.filter((plant) =>
    plant.common_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <p style={{ textAlign: 'center', padding: '40px' }}>Loading plants...</p>;
  }

  return (
    <div className="articles-section">
      <h2 className="section-title">Plant Guide</h2>

      {/* Search Bar */}
      <div className="guide-search">
        <input
          type="text"
          placeholder="Search plants..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="articles-container">
        {filteredArticles.length > 0 ? (
          filteredArticles.map((plant) => (
            <div key={plant.id} className="article-card">
              <img
                src={plant.default_image?.regular_url || 'https://picsum.photos/id/1015/300/180'}
                alt={plant.common_name}
                className="article-image"
              />
              <div className="article-content">
                <h4>{plant.common_name}</h4>
                <p>{plant.watering ? `Watering: ${plant.watering}` : 'Care info available'}</p>
                <button 
                  className="read-more" 
                  onClick={() => setSelectedPlantId(plant)}
                >
                  Read More →
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No plants found for "{searchTerm}"</p>
        )}
      </div>

      {/* Plant Modal */}
      <PlantModal 
        plantId={selectedPlantId} 
        onClose={() => setSelectedPlantId(null)} 
      />
    </div>
  );
}

export default GuideArticles;