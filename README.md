# Ayush — Personal Portfolio

A responsive, single-page developer portfolio built with semantic HTML, mobile-first CSS, and vanilla JavaScript.

## Features
- **Semantic Structure**: Built with `header`, `nav`, `main`, `section`, `article`, and `footer` elements.
- **Mobile-First Responsive Layout**: Uses CSS Flexbox, CSS Grid, and `min-width` media queries so the layout fits cleanly at 375px with no horizontal scrolling.
- **Mobile Hamburger Menu**: Shows a toggle button only on smaller screens, toggles `.open` on the navigation bar, and closes automatically when a nav link is clicked.
- **Live GitHub Projects**: Fetches public repositories from the GitHub API (`https://api.github.com/users/ayush-code303/repos`) with `fetch` and `async`/`await`, sorts by stars then recent updates, handles `Loading...` and error states cleanly, and falls back to `No description yet` when descriptions are missing.
- **Language Filter Dropdown**: Dynamically populates a `<select>` dropdown from the unique `language` values across fetched GitHub projects.
- **Light / Dark Theme Toggle**: Swaps CSS colour variables with a `.dark` class on `body` and saves the visitor's choice in `localStorage`.

## Project Structure
```text
ayush-code303_portfolio/
├── index.html
├── style.css
├── script.js
├── images/
│   └── profile.jpg
└── README.md
```

## Viewing Locally
Open `index.html` directly in any modern web browser. To test the error fallback state, temporarily change `GITHUB_REPOS_URL` in `script.js` to an invalid URL and reload once.
