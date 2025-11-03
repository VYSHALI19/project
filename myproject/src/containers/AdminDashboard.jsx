AdminDashboard.js
import React from 'react';
import ProjectCard from '../components/ProjectCard';
import TaskList from '../components/TaskList';

const AdminDashboard = () => {
  const projects = [
    { id: 1, title: 'Project 1', description: 'This is project 1', deadline: '2024-03-16' },
    { id: 2, title: 'Project 2', description: 'This is project 2', deadline: '2024-03-17' },
  ];

  const tasks = [
    { id: 1, name: 'Task 1' },
    { id: 2, name: 'Task 2' },
  ];

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <ProjectCard project={projects[0]} />
      <TaskList tasks={tasks} />
    </div>
  );
};

export default AdminDashboard;

