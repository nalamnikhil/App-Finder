# App Finder Website

A small static website that helps users find the right app or website for common tasks like coding, watching videos, editing photos, making presentations, storing files, and playing browser games.

## Features

- Search-based app suggestions
- Quick action buttons for popular tasks
- Game suggestions added for browser-based play
- Responsive layout for desktop and mobile

## Files

- `index.html` — page structure and UI
- `styles.css` — layout, spacing, and visual styling
- `script.js` — search logic and tool data

## Run locally

1. Open a terminal in the project folder.
2. Start a local server:
   ```powershell
   python -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser.

## Notes

- Search works by matching query keywords against tool names, categories, descriptions, and tags.
- The project is static and requires no backend.
