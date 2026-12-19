# Ayush — Personal Portfolio

A responsive, single-page developer portfolio built with semantic HTML, mobile-first CSS, and vanilla JavaScript.

## Features
- **Semantic Structure**: Built with `header`, `nav`, `main`, `section`, `article`, and `footer` elements.
- **Mobile-First Responsive Layout**: Uses CSS Flexbox and `min-width` media queries so the layout fits cleanly at 375px with no horizontal scrolling, stacking project cards on phones and showing a balanced two-column grid on larger screens.
- **Mobile Hamburger Menu**: Shows a toggle button only on smaller screens, toggles the `.open` class on the navigation bar, and closes automatically when a nav link is clicked.
- **Dynamic Project Cards**: Stores project data (`title`, `description`, `tags`, `link`) in a JavaScript array and renders cards dynamically with `renderProjects()`.
- **Tag Filtering**: Filter buttons (`All`, `HTML/CSS`, `JavaScript`) re-render matching cards with `Array.prototype.filter()` and highlight the active button.
- **Consistent Styling**: Uses `:root` CSS variables for colours and typography, smooth anchor scrolling, and a subtle hover lift (`translateY(-4px)`) on project cards.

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
Open `index.html` directly in any modern web browser. To add a new project card, add an object to the `projects` array in `script.js`.
