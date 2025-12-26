const container = document.getElementById("projects-container");

projects.forEach(project => {
  const card = document.createElement("div");
  card.className = "project-card";

  card.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.description}</p>

    <div class="tech">
      ${project.tech.map(t => `<span>${t}</span>`).join("")}
    </div>

    <a href="${project.github}" target="_blank">GitHub</a> |
    <a href="${project.live}" target="_blank">Live Demo</a>
  `;

  container.appendChild(card);
});

