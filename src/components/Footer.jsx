/**
 * Footer and contact section featuring the interactive AI portfolio link and social icons.
 */

import React from "react";
import PropTypes from "prop-types";

import envelopeIcon from "../images/socials/envelope.svg";
import githubIcon from "../images/socials/github.svg";
import linkedinIcon from "../images/socials/linkedin.svg";

const Footer = ({ name, socialLinks = {}, assistantAppUrl = "" }) => {
  const { email, github, linkedin } = socialLinks;

  return (
    <footer id="contact" className="site-footer" aria-labelledby="contact-heading">
      {assistantAppUrl && (
        <div className="footer-cta">
          <h2 id="contact-heading" className="footer-cta-heading">
            <span aria-hidden="true">🚀 </span>Try My AI Portfolio App
          </h2>

          <a
            href={assistantAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <span aria-hidden="true">🌐 </span>Open Live App
          </a>

          <p className="footer-cta-description">
            My Streamlit-based portfolio application where you can explore my projects in detail and
            interact with a smart personal AI resume assistant called <strong>“ResAgent”</strong>.
          </p>
        </div>
      )}

      {!assistantAppUrl && (
        <h2 id="contact-heading" className="footer-cta-heading">
          Contact
        </h2>
      )}

      <div className="social-links">
        {email && (
          <a href={`mailto:${email}`} aria-label={`Email ${name}`}>
            <img src={envelopeIcon} alt="" className="social-icon" />
          </a>
        )}

        {github && (
          <a
            href={`https://github.com/${github}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <img src={githubIcon} alt="" className="social-icon" />
          </a>
        )}

        {linkedin && (
          <a
            href={`https://www.linkedin.com/in/${linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <img src={linkedinIcon} alt="" className="social-icon" />
          </a>
        )}
      </div>

      <p className="footer-credit">Created by {name}</p>
    </footer>
  );
};

Footer.propTypes = {
  name: PropTypes.string.isRequired,
  socialLinks: PropTypes.shape({
    email: PropTypes.string,
    github: PropTypes.string,
    linkedin: PropTypes.string,
  }),
  assistantAppUrl: PropTypes.string,
};

export default Footer;
