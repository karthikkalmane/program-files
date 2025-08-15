// 7.	Design and develop a functional component named UserStatusSwitcher 
// that toggles a user's status between “Online” and “Offline” using a button. Use useState to manage status and onClick to update it. 
// Display the current status with conditional rendering.
//  Style the status text with inline CSS (e.g., green for online, red for offline).

import React, { useState } from 'react';

const UserStatusSwitcher = () => {
  const [isOnline, setIsOnline] = useState(true);

  const toggleStatus = () => {
    setIsOnline((prevStatus) => !prevStatus);
  };

  const statusStyle = {
    color: isOnline ? 'green' : 'red',
    fontWeight: 'bold',
    marginBottom: '10px',
  };

  return (
    <div>
      <p style={statusStyle}>
        Status: {isOnline ? 'Online' : 'Offline'}
      </p>
      <button onClick={toggleStatus}>
        {isOnline ? 'Go Offline' : 'Go Online'}
      </button>
    </div>
  );
};

export default UserStatusSwitcher;