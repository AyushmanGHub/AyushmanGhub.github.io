/**
 * Fixed top navigation bar linking to each section of the page.
 */

import React from "react";
import PropTypes from "prop-types";

const Header = ({ navLinks }) => {
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary navigation">
        {navLinks.map(({ label, href }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
};

Header.propTypes = {
  navLinks: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default Header;
