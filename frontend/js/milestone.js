document.addEventListener('DOMContentLoaded', () => {
  const projectId = localStorage.getItem('currentProjectId');
  if (!projectId) {
    alert('No project selected');
    window.location.href = 'dashboard.html';
    return;
  }
  fetchMilestones(projectId);
});

function fetchMilestones(projectId) {
  fetch(\`http://localhost:5000/api/milestones/\${projectId}\`, {
    credentials: 'include'
  })
  .then(res => res.json())
  .then(milestones => {
    const container = document.getElementById('milestones-container');
    container.innerHTML = '';
    milestones.forEach(milestone => {
      const card = document.createElement('div');
      card.className = 'milestone-card';
      card.innerHTML = \`
        <h3>\${milestone.name}</h3>
        <p>Submissions: \${milestone.submission_count}</p>
        <button onclick="viewSubmissions(\${milestone.id})">View Submissions</button>
      \`;
      container.appendChild(card);
    });
  });
}

function viewSubmissions(milestoneId) {
  localStorage.setItem('currentMilestoneId', milestoneId);
  window.location.href = 'submission.html';
}