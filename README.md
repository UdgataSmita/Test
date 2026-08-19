# Tiny Tasks

A small, dependency-free to-do application built with plain HTML, CSS, and JavaScript.

## Features

- Add, edit (double-click a task), complete, and delete tasks
- Filter by **All / Active / Done**
- "Clear completed" in one click
- Remaining-task counter
- Tasks persist in the browser via `localStorage`
- Light and dark mode (follows your system preference)

## Running it

No build step, no dependencies. Either:

- Open `index.html` directly in a browser, or
- Serve the folder locally:

  ```bash
  python3 -m http.server 8000
  # then visit http://localhost:8000
  ```

## Project structure

```
index.html   # Page markup
style.css    # Styling (light/dark themes)
app.js       # App logic and localStorage persistence
```

## Ideas for extending it

- Due dates and sorting
- Drag-and-drop reordering
- Sync tasks to a backend API
