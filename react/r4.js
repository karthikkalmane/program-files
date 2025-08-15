// 4.	Design a class-based React-JS component called CourseCard
//  that receives props such as course title (string), duration in weeks (number), 
//  and instructor name (string). Use prop-types to validate that all props are required and of the correct type.


import React, { Component } from "react";
import PropTypes from "prop-types";

class CourseCard extends Component {
  render() {
    const { title, duration, instructor } = this.props;

    return (
      <div className="course-card">
        <h2>{title}</h2>
        <p><strong>Duration:</strong> {duration} weeks</p>
        <p><strong>Instructor:</strong> {instructor}</p>
      </div>
    );
  }
}

// PropTypes validation
CourseCard.propTypes = {
  title: PropTypes.string.isRequired,
  duration: PropTypes.number.isRequired,
  instructor: PropTypes.string.isRequired,
};

CourseCard.defaultProps={
        title:"React Exam",
        duration:4,
        instructor:"vivek",
    }

export default CourseCard;