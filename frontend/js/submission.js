document.addEventListener('DOMContentLoaded', () => {
  const milestoneId = localStorage.getItem('currentMilestoneId');
  if (!milestoneId) {
    alert('No milestone selected');
    window.location.href = 'milestone.html';
    return;
  }
  fetchSubmissions(milestoneId);
});

function fetchSubmissions(milestoneId) {
  fetch(\`http://localhost:5000/api/submissions/\${milestoneId}\`, {
    credentials: 'include'
  })
  .then(res => res.json())
  .then(submissions => {
    const container = document.getElementById('submissions-container');
    container.innerHTML = '';
    submissions.forEach(sub => {
      const card = document.createElement('div');
      card.className = 'submission-card';
      card.innerHTML = \`
        <h3>\${sub.title}</h3>
      \`;
      container.appendChild(card);
    });
  });
}