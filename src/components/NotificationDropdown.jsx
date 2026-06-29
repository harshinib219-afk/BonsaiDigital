import React from 'react';
import { useGarden } from '../context/GardenContext';
import { Link } from 'react-router-dom';

function NotificationDropdown({ onClose }) {
  const { myPlants, waterPlant } = useGarden();

  // Get plants that need watering (Thirsty or Sad)
  const plantsNeedingWater = myPlants.filter(plant => {
    if (!plant.lastWatered) return true;

    const lastWatered = new Date(plant.lastWatered);
    const today = new Date();
    const diffDays = Math.floor((today - lastWatered) / (1000 * 60 * 60 * 24));

    return diffDays >= 2; // Show if not watered for 2+ days
  });

  const handleWaterPlant = (plantId) => {
    waterPlant(plantId);
    // Optionally close dropdown after watering
    // onClose();
  };

  return (
    <div className="notification-dropdown">
      <div className="notification-header">
        <h4>Watering Reminders</h4>
        {plantsNeedingWater.length > 0 && (
          <span className="notification-count">{plantsNeedingWater.length}</span>
        )}
      </div>

      {plantsNeedingWater.length === 0 ? (
        <div className="notification-empty">
          <p>All your plants are happy! 🌱</p>
          <p>No plants need watering right now.</p>
        </div>
      ) : (
        <div className="notification-list">
          {plantsNeedingWater.map((plant) => (
            <div key={plant.id} className="notification-item">
              <div className="notification-info">
                <strong>{plant.common_name}</strong>
                <span className="notification-status">Needs water</span>
              </div>
              <button 
                className="water-btn" 
                onClick={() => handleWaterPlant(plant.id)}
              >
                Water 💧
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="notification-footer">
        <Link to="/my-garden" className="view-all-link" onClick={onClose}>
          View My Garden →
        </Link>
      </div>
    </div>
  );
}

export default NotificationDropdown;