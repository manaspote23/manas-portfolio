# Manas Pote portfolio
Needs Node 20+.
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/

## Edit content
Projects, skills, jobs and links are in `src/data.js`. Research and About text are in `src/App.jsx`.
Replace `public/Manas_Pote_Resume.pdf` to update the download.

## Contact form
Without setup it opens the visitor's email app. To send directly, get a free key at web3forms.com and create `.env`:
    VITE_WEB3FORMS_KEY=your_key
(or `VITE_FORM_ENDPOINT=https://formspree.io/f/your_id`). Restart, and set the same variable on your host.

## Deploy (Vercel)
Push to GitHub, import the repo at vercel.com, keep the Vite preset, deploy.
Netlify: build command `npm run build`, publish directory `dist`.
After deploying, add `og:url` and an `og:image` in index.html.
