/**
 * About section presenting background summary and core skills.
 */

import React from "react";
import PropTypes from "prop-types";

const About = ({ heading, paragraphs, skills }) => {
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="about-card">
        <h2 id="about-heading">{heading}</h2>

        <div className="about-paragraphs">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <hr className="section-divider" />

        <ul className="skills-list">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

About.propTypes = {
  heading: PropTypes.string.isRequired,
  paragraphs: PropTypes.arrayOf(PropTypes.string).isRequired,
  skills: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default About;
