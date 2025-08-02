document.addEventListener('DOMContentLoaded', () => {
  fetchProjects();
});

function fetchProjects() {
  fetch('http://localhost:5000/api/projects', {
    credentials: 'include'
  })
  .then(res => {
    if (res.status === 401) {
      alert('Please login first');
      window.location.href = 'login.html';
      return;
    }
    return res.json();
  })
  .then(projects => {
    const container = document.getElementById('projects-container');
    container.innerHTML = '';
    projects.forEach(project => {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.innerHTML = \`
        <h3>\${project.name}</h3>
        <p>Milestones: \${project.milestone_count}</p>
        <button onclick="viewMilestones(\${project.id})">View Milestones</button>
      \`;
      container.appendChild(card);
    });
  });
}

function viewMilestones(projectId) {
  localStorage.setItem('currentProjectId', projectId);
  window.location.href = 'milestone.html';
}