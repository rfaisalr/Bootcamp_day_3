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
    <div class="col-6 col-sm-6 col-md-4 col-lg-3">
      <div class="card h-100 shadow-sm border-1 bg-light text-start p-2">
        <div class="card-body p-2 d-flex flex-column justify-content-center">
          <!-- Ukuran font judul diperkecil (h6) dan lebih rapat (mb-1) -->
          <h6 class="card-title fw-bold text-dark mb-1 text-truncate">${project.name}</h6>
          <!-- Ukuran font deskripsi diperkecil (small) -->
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

// untuk navbar
function myFunction() {
  var x = document.getElementById("myTopnav");
  if (x.className === "topnav") {
    x.className += " responsive";
  } else {
    x.className = "topnav";
  }
}
