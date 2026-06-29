import React from 'react';
import './PlantModal.css';
import { useGarden } from '../context/GardenContext';

function PlantModal({ plant, onClose }) {
  const { addPlant } = useGarden();

  if (!plant) return null;

  const handleAddToGarden = () => {
    addPlant(plant);
    alert(`${plant.common_name || 'Plant'} has been added to your garden! 🌱`);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>

        <h2>{plant.common_name}</h2>

        <img
          src={plant.default_image?.regular_url || 'https://picsum.photos/id/1015/300/180'}
          alt={plant.common_name}
          className="modal-image"
        />

        <div className="plant-info">
          <div className="info-row">
            <strong>Watering:</strong>
            <span>{plant.watering || 'Not available'}</span>
          </div>
        </div>

        <div className="modal-actions">
          <button className="add-garden-btn" onClick={handleAddToGarden}>
            Add to My Garden 🌱
          </button>
          <button className="close-modal-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default PlantModal;