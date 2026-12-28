/**
 * Hero section displaying name, role titles, and resume link.
 */

import React from "react";
import PropTypes from "prop-types";

const Home = ({ name, titles = [], resumeUrl = "" }) => {
  return (
    <section id="home" className="hero" aria-labelledby="home-heading">
      <div className="hero-content">
        <h1 id="home-heading" className="hero-title">
          {name}
        </h1>

        <div className="hero-subtitles">
          {titles.map((title) => (
            <p key={title} className="hero-subtitle">
              {title}
            </p>
          ))}
        </div>

        {resumeUrl && (
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <span aria-hidden="true">📄 </span>View My Resume
          </a>
        )}
      </div>
    </section>
  );
};

Home.propTypes = {
  name: PropTypes.string.isRequired,
  titles: PropTypes.arrayOf(PropTypes.string),
  resumeUrl: PropTypes.string,
};

export default Home;
