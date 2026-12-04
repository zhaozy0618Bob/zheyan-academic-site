# Zheyan Zhao — Academic Personal Website

A bilingual personal website focused on agricultural economics, operations, supply-chain research, Chinese teaching, and learning in public.

## Pages

- `index.html` — personal introduction, selected journey, projects, notes, and interests
- `projects.html` — detailed project notes
- `notes.html` — tools, reading, research methods, and learning logs
- `courses.html` — Chinese courses for international learners
- `beyond.html` — photography, reading, and everyday observations

The language switch is stored in the browser and keeps visitors on the current page. Pages support light and dark themes.

## Project materials

Project entries reserve space for future media through the `.project-gallery` and `.attachment-list` styles. Add local images or PDF links inside the relevant project entry when the material is ready.

## Local preview

Open `index.html` directly, or serve the directory:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment

The site is plain HTML, CSS, and JavaScript. GitHub Pages publishes it directly from the root of the `main` branch without a build step.
