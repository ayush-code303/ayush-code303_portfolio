console.log("Portfolio script loaded successfully.");

// Theme toggle with localStorage persistence
const THEME_STORAGE_KEY = "portfolio-theme";
const themeToggle = document.querySelector("#theme-toggle");

function readSavedTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch (error) {
    console.warn("Could not read saved theme from localStorage:", error);
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.warn("Could not save theme to localStorage:", error);
  }
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);

  if (themeToggle) {
    themeToggle.textContent = isDark ? "\u2600 Light" : "\u263E Dark";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }
}

const initialTheme = readSavedTheme() === "dark" ? "dark" : "light";
applyTheme(initialTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
    applyTheme(nextTheme);
    saveTheme(nextTheme);
  });
}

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

// GitHub public projects (live API fetch + language filter dropdown)
const GITHUB_USERNAME = "ayush-code303";
const GITHUB_REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`;

const reposContainer = document.querySelector("#repos-container");
const reposStatus = document.querySelector("#repos-status");
const languageFilter = document.querySelector("#language-filter");

let allRepos = [];

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });
}

function getSafeRepoUrl(url) {
  if (typeof url === "string" && /^https?:\/\//i.test(url)) {
    return escapeHTML(url);
  }
  return `https://github.com/${GITHUB_USERNAME}`;
}

function setReposStatus(message, isError = false) {
  if (!reposStatus) return;

  if (!message) {
    reposStatus.textContent = "";
    reposStatus.classList.remove("error");
    reposStatus.hidden = true;
    return;
  }

  reposStatus.textContent = message;
  reposStatus.classList.toggle("error", isError);
  reposStatus.hidden = false;
}

function populateLanguageFilter(repos) {
  if (!languageFilter) return;

  const uniqueLanguages = [
    ...new Set(repos.map((repo) => repo.language).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b));

  const optionsHTML = [
    '<option value="All">All languages</option>',
    ...uniqueLanguages.map(
      (language) =>
        `<option value="${escapeHTML(language)}">${escapeHTML(language)}</option>`
    ),
  ].join("");

  languageFilter.innerHTML = optionsHTML;
  languageFilter.disabled = uniqueLanguages.length === 0;
}

function renderRepos(selectedLanguage = "All") {
  if (!reposContainer) return;

  reposContainer.innerHTML = "";

  const filteredRepos =
    selectedLanguage === "All"
      ? allRepos
      : allRepos.filter((repo) => repo.language === selectedLanguage);

  if (filteredRepos.length === 0) {
    setReposStatus("No projects found for the selected language.");
    return;
  }

  setReposStatus("");

  const repoCardsHTML = filteredRepos
    .map((repo) => {
      const name = escapeHTML(repo.name || "Untitled repository");
      const description = escapeHTML(repo.description || "No description yet");
      const language = escapeHTML(repo.language || "Not specified");
      const stars = Number.isFinite(repo.stargazers_count)
        ? repo.stargazers_count
        : 0;
      const url = getSafeRepoUrl(repo.html_url);

      return `
        <article class="repo-card">
          <h3>${name}</h3>
          <p>${description}</p>
          <div class="repo-meta">
            <span class="repo-lang">${language}</span>
            <span class="repo-stars" aria-label="${stars} stars">&#9733; ${stars}</span>
          </div>
          <a href="${url}" target="_blank" rel="noopener noreferrer" class="project-link">
            View on GitHub
          </a>
        </article>
      `;
    })
    .join("");

  reposContainer.innerHTML = repoCardsHTML;
}

async function loadRepos() {
  if (!reposContainer) return;

  setReposStatus("Loading...");
  reposContainer.innerHTML = "";
  if (languageFilter) {
    languageFilter.disabled = true;
  }

  try {
    const response = await fetch(GITHUB_REPOS_URL);

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error(
          "GitHub API rate limit reached. Please try again in a little while."
        );
      }
      throw new Error(`Request failed with status ${response.status}.`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Received unexpected data from the GitHub API.");
    }

    allRepos = [...data].sort((a, b) => {
      const starDiff = (b.stargazers_count || 0) - (a.stargazers_count || 0);
      if (starDiff !== 0) return starDiff;
      return new Date(b.updated_at || 0) - new Date(a.updated_at || 0);
    });

    if (allRepos.length === 0) {
      setReposStatus("No public GitHub projects found yet.");
      return;
    }

    populateLanguageFilter(allRepos);
    renderRepos("All");
  } catch (error) {
    console.error("Failed to load GitHub repositories:", error);
    const detail =
      error instanceof Error && error.message
        ? ` (${error.message.replace(/\.$/, "")}).`
        : ".";
    setReposStatus(
      `Sorry, could not load GitHub projects right now${detail} Visit github.com/${GITHUB_USERNAME} directly.`,
      true
    );
  }
}

if (languageFilter) {
  languageFilter.addEventListener("change", () => {
    renderRepos(languageFilter.value);
  });
}

loadRepos();
