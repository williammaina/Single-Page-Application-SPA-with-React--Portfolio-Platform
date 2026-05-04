import React, { useState } from 'react';
import Header from './components/Header';
import ProjectForm from './components/ProjectForm';
import Search from './components/Search';
import ProjectList from './components/ProjectList';
import './App.css';

const App = () => {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const handleAddProject = (newProject) => {
    setProjects([...projects, { ...newProject, id: Date.now() }]);
  };

  // This handles the string passed up from the Search component's submit handler
  const handleSearchSubmit = (term) => {
    setSearchTerm(term);
  };

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <Header />
      <main>
        <ProjectForm onAddProject={handleAddProject} />
        {/* Pass the new handler here */}
        <Search onSearch={handleSearchSubmit} />
        
        {/* Optional: Show a "Clear" message if a search is active */}
        {searchTerm && (
          <p className="search-status">
            Showing results for: <strong>{searchTerm}</strong>
            <button onClick={() => setSearchTerm("")} style={{ marginLeft: '10px' }}>
              Clear
            </button>
          </p>
        )}

        <ProjectList projects={filteredProjects} />
      </main>
    </div>
  );
};

export default App;