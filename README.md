# Mukesh S — Portfolio (React + Vite)

## Quick Start

```bash
npm install
npm run dev
# → open http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
mukesh-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx          ← React entry point
    ├── index.css         ← Global reset + scrollbar
    ├── App.jsx           ← All components + data
    └── assets/
        ├── index.js      ← Imports all images → exports IMG object
        ├── mukesh.PNG    ← Profile photo
        ├── achivement1.JPEG … achivement7.png
        ├── certificate1.png  … certificate7.png
        └── project1.jpeg … project7.PNG
```

## How to Update Content

All data is at the top of `src/App.jsx`:

| Array          | What to edit                              |
|----------------|-------------------------------------------|
| `PROJECTS`     | Project names, images, drive links        |
| `ACHIEVEMENTS` | Achievement titles, images, descriptions  |
| `CERTIFICATES` | Cert titles, org, year, images, links     |
| `JOURNEY`      | Timeline entries, years, status           |
| `TECH_TAGS`    | Technology tags + category                |
| `PAPERS`       | Uncomment & fill when published           |
| `PATENTS`      | Uncomment & fill when filed               |

## Adding New Images

1. Copy image to `src/assets/`
2. Import it in `src/assets/index.js`
3. Add to the relevant array in `IMG`
4. Reference via `IMG.projects[n]` etc. in `App.jsx`
