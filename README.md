# Abdullah Zayan — Portfolio

Personal portfolio told as a scroll story, in seven chapters.

**Live:** https://personal-web2027.vercel.app/

## Structure

```
BestPortfolio/
├── frontend/   React + Vite + Tailwind CSS + GSAP + Motion
└── backend/    (later)
```

## Run the frontend

```bash
cd frontend
npm install
npm run dev      # local dev server
npm run build    # production build → frontend/dist
```

## Updating content

- **Text, projects, experience, certificates:** `frontend/src/data/content.js`
- **CV:** replace `frontend/public/Abdullah-Zayan-CV.pdf` (keep the same file name)
- **Photo:** replace `frontend/public/abdullah.jpg`
- **Certificates:** add the PDF + a JPG preview to `frontend/public/certificates/`, then add an entry in `content.js`
- **Theme colours:** the `:root` block in `frontend/src/index.css` (same format tweakcn.com exports)

## Deploying on Vercel

Import the GitHub repository and set **Root Directory** to `frontend`.
Vercel detects Vite automatically (build: `npm run build`, output: `dist`).
