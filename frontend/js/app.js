const addBtn = document.getElementById("addProjectBtn");
const projectNameInput = document.getElementById("projectName");
const grid = document.getElementById("projectGrid");

let projects = [];

// Load projects from localStorage on page load
const storedProjects = localStorage.getItem("projects");
if (storedProjects) {
  projects = JSON.parse(storedProjects);
  renderProjects();
}

addBtn.addEventListener("click", () => {
  const name = projectNameInput.value.trim();
  if (name) {
    const newProject = {
      id: Date.now(),
      name
    };
    projects.push(newProject);
    saveProjects();
    projectNameInput.value = "";
    renderProjects();
  }
});

function renderProjects() {
  grid.innerHTML = "";
  projects.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
      <div class="card-actions">
        <button onclick="editProject(${project.id})">✏️</button>
        <button onclick="deleteProject(${project.id})">🗑️</button>
      </div>
      <h3>${project.name}</h3>
      <p>Click to view milestones</p>
    `;
    card.addEventListener("click", () => {
      openMilestonePage(project.id);
    });
    grid.appendChild(card);
  });
}

function editProject(id) {
  const project = projects.find(p => p.id === id);
  const newName = prompt("Edit project name:", project.name);
  if (newName) {
    project.name = newName;
    saveProjects();
    renderProjects();
  }
}

function deleteProject(id) {
  projects = projects.filter(p => p.id !== id);
  saveProjects();
  renderProjects();
}

function openMilestonePage(id) {
  const project = projects.find(p => p.id === id);
  localStorage.setItem("selectedProject", JSON.stringify(project));
  window.location.href = "milestone.html";
}

function saveProjects() {
  localStorage.setItem("projects", JSON.stringify(projects));
}