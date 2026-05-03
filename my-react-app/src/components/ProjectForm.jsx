import React, { useState } from 'react';

const ProjectForm = ({ onAddProject }) => {
  const [form, setForm] = useState({ name: '', image: '', category: '', about: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddProject(form);
    setForm({ name: '', image: '', category: '', about: '' }); // Reset
  };

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h3>New Project</h3>
      <input 
        placeholder="Project Title" 
        value={form.name}
        onChange={(e) => setForm({...form, name: e.target.value})} 
        required 
      />
      <input 
        placeholder="Image URL" 
        value={form.image}
        onChange={(e) => setForm({...form, image: e.target.value})} 
        required 
      />
      <select 
        value={form.category} 
        onChange={(e) => setForm({...form, category: e.target.value})}
      >
        <option value="">Select Category</option>
        <option value="Web">Web Design</option>
        <option value="Branding">Branding</option>
        <option value="Mobile">Mobile App</option>
      </select>
      <button type="submit">Publish</button>
    </form>
  );
};

export default ProjectForm;
