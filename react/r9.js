// 9.	Design and develop a functional component named FeedbackPoll.
//  Display a question such as “How would you rate our tech support?” with three buttons: Good, Neutral, Poor.
//   When a user clicks one, use conditional rendering to show a thank-you message including their selected choice.
//    Use external CSS to style the poll area, buttons, and feedback message.

import React, { useState } from 'react';
import './r9.css';

const FeedbackPoll = () => {
  const [feedback, setFeedback] = useState('');

  const handleClick = (choice) => {
    setFeedback(choice);
  };

  if (feedback) {
    return (
      <div className="poll-container">
        <p className="thank-you">
          Thank you for your feedback! You rated us: <strong>{feedback}</strong>
        </p>
      </div>
    );
  }

  return (
    <div className="poll-container">
      <h2>How would you rate our tech support?</h2>
      <div className="button-group">
        <button onClick={() => handleClick('Good')}>Good</button>
        <button onClick={() => handleClick('Neutral')}>Neutral</button>
        <button onClick={() => handleClick('Poor')}>Poor</button>
      </div>
    </div>
  );
};
export default FeedbackPoll;
