console.log("Portfolio script loaded successfully.");

// Mobile navigation menu
const navbar = document.querySelector(".navbar");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");

if (navbar && menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navbar.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Project data (add a new object here to display a new project card)
const projects = [
  {
    title: "Personal Portfolio",
    description:
      "A responsive single-page site built with semantic HTML, CSS Flexbox, and JavaScript.",
    tags: ["HTML/CSS", "JavaScript"],
    link: "#",
  },
  {
    title: "Recipe Collection",
    description:
      "A simple food recipe page practicing lists, headings, and box model spacing.",
    tags: ["HTML/CSS"],
    link: "#",
  },
  {
    title: "Study Notes Hub",
    description:
      "A structured bookmark page styled with CSS variables for consistent colors.",
    tags: ["HTML/CSS"],
    link: "#",
  },
  {
    title: "Interactive Task Tracker",
    description:
      "A lightweight to-do list practicing DOM events, arrays, and dynamic rendering.",
    tags: ["JavaScript"],
    link: "#",
  },
];

const projectsContainer = document.querySelector("#projects-container");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderProjects(activeTag = "All") {
  if (!projectsContainer) return;

  projectsContainer.innerHTML = "";

  const filteredProjects =
    activeTag === "All"
      ? projects
      : projects.filter((project) => project.tags.includes(activeTag));

  const cardsHTML = filteredProjects
    .map(
      (project) => `
        <article class="project-card">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="project-tags">
            ${project.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join("")}
          </div>
          <a href="${project.link}" class="project-link">View Project</a>
        </article>
      `
    )
    .join("");

  projectsContainer.innerHTML = cardsHTML;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

renderProjects("All");
