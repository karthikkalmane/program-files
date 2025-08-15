// 5.Design and develop a functional component in React-JS that renders a grid of famous
// landmarks (name, location, country). Use external CSS to apply styles like borders,
// spacing, and hover effects to each item.

import React from 'react';
import './r5.css';

const landmarks = [
  { name: 'Eiffel Tower', location: 'Paris', country: 'France' },
  { name: 'Great Wall', location: 'Beijing', country: 'China' },
  { name: 'Statue of Liberty', location: 'New York', country: 'USA' },
  { name: 'Colosseum', location: 'Rome', country: 'Italy' },
  { name: 'Taj Mahal', location: 'Agra', country: 'India' },
];

const LandmarkGrid = () => {
  return (
    <div className="landmark-grid">
      {landmarks.map((landmark, index) => (
        <div className="landmark-card" key={index}>
          <h2>{landmark.name}</h2>
          <p>{landmark.location}</p>
          <p>{landmark.country}</p>
        </div>
      ))}
    </div>
  );
};

export default LandmarkGrid;