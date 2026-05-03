import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <h2>CREATIVE<span>AGENCY</span></h2>
      </div>
      <nav>
        <ul>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#add">Add Work</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
