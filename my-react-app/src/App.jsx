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

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <Header />
      <main>
        <ProjectForm onAddProject={handleAddProject} />
        <Search onSearch={setSearchTerm} />
        <ProjectList projects={filteredProjects} />
      </main>
    </div>
  );
};

export default App;
