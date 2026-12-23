# Muhammad Rawhi AbuJheisha — Portfolio

A responsive personal portfolio built with Next.js, React, TypeScript, and custom CSS. The content is data-driven so projects, skills, experience, and certificates can be added without redesigning the page.

## Requirements

- Node.js 20.9+ (recommended for Next.js 15)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Add or update content

Most portfolio content lives in `data/portfolio.ts`:

- `projects`: add a project object, then add its image under `public/images/`.
- `skills`: add a category or skill.
- `experience`: add a role and bullet points.
- `educationAndCertificates`: add a certificate or course.
- `profile`: update contact links and the CV path.

For the CV download, place the latest PDF at `public/Muhammad_AbuJheisha_Resume.pdf`.

## Add real project screenshots

Replace the illustrative SVG previews in `public/images/` with optimized screenshots (WebP or PNG), then update each project's `image` field in `data/portfolio.ts`. Keep screenshots free of real user data, API keys, phone numbers, or private information.

## Deploy to Vercel

1. Create a new empty GitHub repository, e.g. `muhammad-abujheisha-portfolio`.
2. In this folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/muhammad-abujheisha-portfolio.git
   git push -u origin main
   ```
3. Sign in to Vercel, choose **Add New → Project**, import the repository, and deploy with the detected Next.js settings.
4. Every push to `main` will trigger a new deployment.

## Important content notes

- Hmoola is presented as a team project; the contribution statement should be adjusted if your exact responsibilities differ.
- The project preview graphics are temporary illustrations, not actual app screenshots.
- Add the real CV PDF to `public/` before deploying if you want the Download CV link to work.
- Check all project links and confirm project ownership/contributions before publishing.
