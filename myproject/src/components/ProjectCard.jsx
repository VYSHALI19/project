import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div>
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <p>Deadline: {project.deadline}</p>
    </div>
  );
};

export default ProjectCard;

