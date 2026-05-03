import React from 'react';

const Search = ({ onSearch }) => {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search projects by name..."
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
};

export default Search;
