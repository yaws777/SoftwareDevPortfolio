# Software Developer Portfolio

Portfolio of Yahweh D. Bernardo. React, Vite, Tailwind CSS and lucide-react.

## Run

```sh
npm install
npm run dev      # local development
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Folder structure

```
index.html              title, meta and Open Graph tags
vite.config.js
vercel.json             sends page routes to index.html on Vercel
public/
  favicon.svg, og.png
  Yahweh-Bernardo-Resume.pdf
  certs/                certificate files
  downloads/Axis.apk    Android build (the iOS file is served from the Axis GitHub release)
  images/               profile photo and project screenshots
  flags/                flags for the quiz demo
  gallery/              project screenshots and thumbnails
  _redirects            sends page routes to index.html on Netlify
src/
  main.jsx, App.jsx, index.css
  data/portfolio.js     profile, projects, services, skills, certificates, about
  data/stories.js       origin story of each project
  data/docs.js          documentation content
  data/countries.js     sample data for the quiz demo
  data/gallery.js       screenshot captions and groups
  pages/                Home, ProjectStory, ProjectDocs, ProjectGallery, NotFound
  hooks/                usePreferences (theme and animation switches), useTitle
  components/           page sections and shared parts; docs/ holds the interactive demos
```

## Deploy

Build command `npm run build`, publish directory `dist` (Netlify, Vercel, Render or Cloudflare).
After the first deploy, set the full address in the `og:image` tag in `index.html`.
