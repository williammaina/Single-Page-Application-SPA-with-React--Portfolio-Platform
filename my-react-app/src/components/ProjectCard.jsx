import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="card">
      <img src={project.image || "https://placeholder.com"} alt={project.name} />
      <div className="container">
        <h4><b>{project.name}</b></h4>
        <p className="category-tag">{project.category}</p>
        <p>{project.about}</p>
      </div>
    </div>
  );
};

export default ProjectCard;
