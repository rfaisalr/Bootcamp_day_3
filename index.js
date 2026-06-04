const projects = [
  //   {
  //     id: 1,
  //     name: "Udin",
  //     description: "Bootcamp day 3",
  //   },
  //   {
  //     id: 2,
  //     name: "Alex",
  //     description: "Bootcamp day 3",
  //   },
];

function renderProjects() {
  const container = document.getElementById("projectList");

  let projectsHtml = "";

  for (let i = 0; i < projects.length; i++) {
    const project = projects[i];

    projectsHtml += `
    <div class="col">
  <div class="card h-100 shadow-sm border-0 bg-white text-start p-2">
    <div class="card-body p-1 d-flex flex-column justify-content-center text-break">
      
      <div class="d-flex align-items-center mb-1 w-100">      
        <i class="fa-solid fa-circle-user text-primary me-2 flex-shrink-0"></i>
        <h6 class="card-title fw-bold text-dark mb-0 text-truncate">${project.name}</h6>
      </div>

      <p class="card-text text-muted small mb-0">${project.description}</p>
    </div>
  </div>
</div>`;
  }
  container.innerHTML = projectsHtml;
}
// renderProjects();

const form = document.getElementById("projectForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("projectName").value;
  const description = document.getElementById("description").value;

  const newProject = {
    id: projects.length + 1,
    name: name,
    description: description,
  };

  projects.push(newProject);
  renderProjects();
});
