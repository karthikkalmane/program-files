// 8.	Design and develop a functional component named Counter that displays a number starting from 0.
//  Add three buttons labeled "Increase", "Decrease", and "Reset". Clicking "Increase" should increment the number 
//  by 1 using useState. Clicking "Decrease" should decrement the number by 1. Clicking "Reset" should set the number back to 0.
//   Use inline CSS to center the content on the page, apply padding, margin, and background color to the buttons, and make the displayed number
//    bold with a slightly larger font size. 

import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div style={styles.container}>
      <h2>Simple Counter</h2>

      <div style={styles.display}>
        Count: <span style={styles.count}>{count}</span>
      </div>

      <div style={styles.buttonGroup}>
        <button onClick={() => setCount(count + 1)}>
          Increase
        </button>

        <button onClick={() => setCount(count - 1)} >
          Decrease
        </button>

        <button onClick={() => setCount(0)} >
          Reset
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: 'center',
    padding: '50px',
    fontFamily: 'Arial, sans-serif'
  },
  
  display: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '30px'
  },
  count: {
    fontSize: '2rem',
    marginLeft: '10px'
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px'
    
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#0077cc',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '1rem',
    cursor: 'pointer'
  }
};

export default Counter;
