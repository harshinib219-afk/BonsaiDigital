import React from 'react';
import { useGarden } from '../context/GardenContext';

function MyGarden() {
  const { myPlants, waterPlant, removePlant, streak } = useGarden();

  // Calculate plant status + mood
  const getPlantStatus = (plant) => {
    if (!plant.lastWatered) {
      return {
        mood: "Thirsty",
        emoji: "🥵",
        color: "#c62828",
        message: "Water today",
        nextWatering: "Today"
      };
    }

    const lastWatered = new Date(plant.lastWatered);
    const today = new Date();
    const diffDays = Math.floor((today - lastWatered) / (1000 * 60 * 60 * 24));

    // Simple watering frequency logic (you can improve this later)
    const wateringInterval = 3; // Assume plant needs water every 3 days

    const daysSinceWatered = diffDays;
    const daysUntilNextWater = Math.max(0, wateringInterval - daysSinceWatered);

    if (daysSinceWatered === 0) {
      return {
        mood: "Happy",
        emoji: "😊",
        color: "#2e7d32",
        message: "Watered today",
        nextWatering: "In 3 days"
      };
    } else if (daysSinceWatered === 1) {
      return {
        mood: "Happy",
        emoji: "🙂",
        color: "#558b2f",
        message: "Watered yesterday",
        nextWatering: "In 2 days"
      };
    } else if (daysSinceWatered === 2) {
      return {
        mood: "Thirsty",
        emoji: "🥵",
        color: "#f9a825",
        message: "Water today",
        nextWatering: "Today"
      };
    } else {
      return {
        mood: "Sad",
        emoji: "😢",
        color: "#c62828",
        message: `Overdue by ${daysSinceWatered} days`,
        nextWatering: "Urgent"
      };
    }
  };

  if (myPlants.length === 0) {
    return (
      <div style={{ padding: '60px', textAlign: 'center' }}>
        <h2>Your Garden is Empty 🌱</h2>
        <p>Go to the <strong>Guide</strong> page and add some plants!</p>
      </div>
    );
  }

  return (
    <div className="my-garden">
      <h2 className="section-title">My Garden</h2>
      <p style={{ textAlign: 'center', marginBottom: '30px', color: '#555' }}>
        Take care of your plants and keep them happy!
      </p>
      <div style={{
      textAlign: 'center',
      marginBottom: '25px',
      backgroundColor: '#f0f7f0',
      padding: '15px',
      borderRadius: '12px'
    }}>
      <h3 style={{ margin: 0, color: '#2e7d32' }}>
        🔥 Current Streak: {streak} {streak === 1 ? 'Day' : 'Days'}
      </h3>
      <p style={{ margin: '5px 0 0', color: '#555', fontSize: '14px' }}>
        Keep watering to maintain your streak!
      </p>
    </div>

      <div className="articles-container">
        {myPlants.map((plant) => {
          const status = getPlantStatus(plant);

          return (
            <div key={plant.id} className="article-card">
              <img
                src={plant.default_image?.regular_url || 'https://picsum.photos/id/1015/300/180'}
                alt={plant.common_name}
                className="article-image"
              />
              <div className="article-content">
                <h4>{plant.common_name}</h4>
                <p><strong>Watering:</strong> {plant.watering || 'Every few days'}</p>

                {/* Digital Pet Status */}
                <div style={{ margin: '12px 0' }}>
                  <span style={{
                    backgroundColor: status.color,
                    color: 'white',
                    padding: '6px 14px',
                    borderRadius: '25px',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    {status.mood} {status.emoji}
                  </span>
                </div>

                <p style={{ color: status.color, fontWeight: '500', marginBottom: '8px' }}>
                  {status.message}
                </p>

                <p style={{ fontSize: '14px', color: '#666', marginBottom: '15px' }}>
                  Next watering: <strong>{status.nextWatering}</strong>
                </p>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    className="read-more" 
                    onClick={() => waterPlant(plant.id)}
                  >
                    Water Now 💧
                  </button>
                  <button 
                    className="read-more" 
                    style={{ backgroundColor: '#c62828', color: 'white',padding:"5px",borderRadius:"5px" }}
                    onClick={() => removePlant(plant.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MyGarden;