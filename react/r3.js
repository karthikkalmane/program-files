// 3.	Design and develop a functional component in React-JS that displays a 5 Vehicle Info Card in a row with details like
//  Model, Manufacturer, Year, and Fuel Type. Use inline CSS to style the card layout and appearance.


import React from 'react';

const VehicleCards = () => {
  const vehicles = [
    {
      id: 1,
      model: 'Maruti Suzuki',
      manufacturer: 'Swift Dezire',
      year: 2022,
      fuelType: 'petrol'
    },
    {
      id: 2,
      model: 'Civic',
      manufacturer: 'Honda',
      year: 2021,
      fuelType: 'Petrol'
    },
    {
      id: 3,
      model: 'Corolla',
      manufacturer: 'Toyota',
      year: 2020,
      fuelType: 'Petrol'
    },
    {
      id: 4,
      model: 'X5',
      manufacturer: 'BMW',
      year: 2023,
      fuelType: 'Diesel'
    },
    {
      id: 5,
      model: 'Mustang Mach-E',
      manufacturer: 'Ford',
      year: 2023,
      fuelType: 'Electric'
    }
  ];

  // Inline styles
  const containerStyle = {
    display: 'flex',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    padding: '20px'
  };

  const cardStyle = {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '15px',
    width: '200px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    textAlign: 'left',
    margin: '10px',
    backgroundColor: '#f9f9f9'
  };

  const titleStyle = {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '8px',
    color:"black"
  };

  const detailStyle = {
    margin: '4px 0',
    color: 'black'
  };

  return (
    <p style={containerStyle}>
      {vehicles.map(vehicle => (
        <p key={vehicle.id} style={cardStyle}>
        <h3 style={detailStyle}>vehicle information</h3>
          <p style={titleStyle}>Model: {vehicle.model}</p>
          <p style={detailStyle}>Manufacturer: {vehicle.manufacturer}</p>
          <p style={detailStyle}>Year: {vehicle.year}</p>
          <p style={detailStyle}>Fuel: {vehicle.fuelType}</p>
        </p>
      ))}
    </p>
  );
};

export default VehicleCards;