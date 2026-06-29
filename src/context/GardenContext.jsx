import { createContext, useContext, useState, useEffect } from 'react';

const GardenContext = createContext();

export function GardenProvider({ children }) {
  const [myPlants, setMyPlants] = useState([]);
  const [streak, setStreak] = useState(0);
  const [lastStreakDate, setLastStreakDate] = useState(null);

  // Load data from localStorage
  useEffect(() => {
    const savedPlants = localStorage.getItem('myPlants');
    const savedStreak = localStorage.getItem('streak');
    const savedDate = localStorage.getItem('lastStreakDate');

   if (savedStreak !== null) {
    setStreak(parseInt(savedStreak));
  }
  
  if (savedDate) setLastStreakDate(savedDate);
  }, []);

  // Save data to localStorage
 // Save data to localStorage
useEffect(() => {
  localStorage.setItem('myPlants', JSON.stringify(myPlants));
  localStorage.setItem('streak', streak.toString());           // Save as string
  localStorage.setItem('lastStreakDate', lastStreakDate || ''); 
}, [myPlants, streak, lastStreakDate]);

  // Add plant to garden
  const addPlant = (plant) => {
    const alreadyExists = myPlants.some(p => p.id === plant.id);
    if (!alreadyExists) {
      setMyPlants([...myPlants, { ...plant, lastWatered: new Date().toISOString() }]);
    }
  };

  // Water a plant + update streak
  const waterPlant = (plantId) => {
    const today = new Date().toDateString();

    setMyPlants(myPlants.map(plant =>
      plant.id === plantId
        ? { ...plant, lastWatered: new Date().toISOString() }
        : plant
    ));

    // Streak logic
    if (lastStreakDate !== today) {
      if (lastStreakDate) {
        const lastDate = new Date(lastStreakDate);
        const diffDays = Math.floor((new Date() - lastDate) / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
          setStreak(prev => prev + 1); // Continue streak
        } else {
          setStreak(1); // Reset streak
        }
      } else {
        setStreak(1);
      }
      setLastStreakDate(today);
    }
  };

  const removePlant = (plantId) => {
    setMyPlants(myPlants.filter(plant => plant.id !== plantId));
  };

  return (
    <GardenContext.Provider value={{
      myPlants,
      streak,
      addPlant,
      waterPlant,
      removePlant
    }}>
      {children}
    </GardenContext.Provider>
  );
}

export const useGarden = () => useContext(GardenContext);