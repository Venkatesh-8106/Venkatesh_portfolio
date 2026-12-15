# Kadiyala Mani Naga Venkatesh – Portfolio

React + Vite + Tailwind CSS v4 + Framer Motion + Lucide + EmailJS.

## 3D background
The site atmosphere is a lazy-loaded React Three Fiber scene with an
interactive data globe, particles, and floating technology labels. It respects
the system reduced-motion preference and keeps the existing CSS gradient as a
lightweight backdrop while the scene loads.

## Run
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the production build locally
```

## Where to change things
| What | Where |
|---|---|
| Photo | `public/profile.jpg` (replace the file, keep the name) |
| Resume | `public/resume.pdf` (replace the file, keep the name) |
| Name, email, phone, links, intro text | `src/data/profile.js` |
| Projects and their GitHub / Live Demo links | `src/data/projects.js` (empty URL = button hidden) |
| Skills | `src/data/skills.js` |
| Experience, education, achievements | `src/data/timeline.js` |

## Contact form (EmailJS)
Set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and
`VITE_EMAILJS_PUBLIC_KEY` in `.env`, then restart `npm run dev`. The EmailJS template must use
`{{user_name}} {{user_email}} {{subject}} {{message}}`, and its "To Email" must
be your email address.

Form submissions are sent directly through EmailJS. If sending fails, the form
shows an error and does not redirect to the visitor's email app.

Only the PUBLIC key goes in the frontend. Never use the Private Key here.

## Deploy (Vercel or Netlify)
Build command `npm run build`, output directory `dist`. Add the three
`VITE_EMAILJS_*` variables in the host's Environment Variables settings, then redeploy.
In EmailJS > Account > Security you can restrict the key to your deployed domain.
