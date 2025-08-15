// 1.	Develop a React-JS application using a functional component that renders 
// a list of countries with their capitals using .map().
// Each list item must have a unique key, and the list should be styled using an external CSS file.

import React from 'react';
import './r1.css';

const countries = [
  { id: 1, name: 'India', capital: 'New Delhi' },
  { id: 2, name: 'United States', capital: 'Washington, D.C.' },
  { id: 3, name: 'Japan', capital: 'Tokyo' },
  { id: 4, name: 'Germany', capital: 'Berlin' },
  { id: 5, name: 'Australia', capital: 'Canberra' }
];

const CountryList = () => {
  return (
    <div className="container">
      <h1>Country and Capital List</h1>
      <ul className="country-list">
        {countries.map(country => (
          <li key={country.id} className="country-item">
            <strong>{country.name}</strong> - {country.capital}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CountryList;