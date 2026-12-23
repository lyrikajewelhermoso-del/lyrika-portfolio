# Lyrika Jewel Hermoso – Portfolio

A responsive personal portfolio built with **React + Vite + Tailwind CSS** (plain JavaScript).
All your content lives in the `src/data/` folder, so you can update the site without touching the layout code.

## 1. Requirements

Install **Node.js 22.12 or later** from <https://nodejs.org> (choose an LTS version). Vite also supports Node.js 20 starting at 20.19.
Check it worked by running `node -v` in a terminal.

## 2. Install and run locally

```bash
npm install      # downloads the packages (only needed once)
npm run dev      # opens the portfolio in your browser and prints its local URL
```

Changes you save appear in the browser automatically.

## 3. Build for production

```bash
npm run build    # creates the optimized site in the "dist" folder
npm run preview  # (optional) preview the built site locally
```

## 4. Deploy to Vercel

**Option A – with GitHub (recommended)**
1. Create a GitHub repository and push this project to it.
2. Go to <https://vercel.com>, sign in, and click **Add New… → Project**.
3. Import your repository. Vercel detects Vite automatically (`vercel.json` is already included).
4. Click **Deploy**. Every future `git push` updates your live site.

**Option B – with the Vercel CLI**
```bash
npm install -g vercel
vercel          # follow the prompts
vercel --prod   # publish to production
```

## 5. How to update your content

Edit the files in `src/data/`. Anything that is empty (`""`) or starts with `[Add` shows as a muted
placeholder on the site, so you can see what is still missing.

| File | What it controls |
|---|---|
| `profile.js` | Name, animated roles on Home, bio, focus areas, education, photos |
| `links.js` | Email, LinkedIn, GitHub, resume |
| `skills.js` | Tech Stack categories and items (Portfolio ? Tech Stack) |
| `projects.js` | Project cards and their detail windows (Portfolio ? Projects) |
| `experience.js` | Internship / professional experience (About page; shows "Soon" while empty) |
| `certificates.js` | Certificate tiles (Portfolio ? Certificates) |
| `creativeWorks.js` | Creative Works / graphic design gallery (brochures, posters, publications) |
| `achievements.js` | Award cards (Portfolio ? Achievements) |

### Add your links and resume
1. Open `src/data/links.js` and fill in `email`, `linkedin` and `github` (full URLs for the last two).
   Empty values show as disabled "Coming soon" buttons.
2. Copy your resume PDF into `public/resume/` and set `resume: '/resume/YourFile.pdf'`.

### Add your profile photo or a project screenshot
1. Copy the image into `src/assets/images/` (WebP or JPG, ideally under 300 KB).
2. At the top of the data file, import it, then use it as the value:
   ```js
   import profilePhoto from '../assets/images/profile.webp'
   // ...
   photo: profilePhoto,
   ```
   For projects, set `image: tuklasShot` and write a short `imageAlt` description.

### Add a new project
Copy an existing object in `src/data/projects.js`, change its `id` and details, and save.
Delete the `project-template` entry when you no longer need it.

### Add certificates or internship experience
- Certificates: edit `src/data/certificates.js` (replace the 4 placeholders).
- Internship/job: add an entry to the `experience` list in `src/data/experience.js` (an example is in the file). It replaces "Soon" on the About page.
- The About page numbers (Projects, Certification, Awards) are counted automatically from these files; placeholders are not counted.

### Change the animated roles on the Home page
Edit `roles` in `src/data/profile.js`.

### Dark / light mode
The moon/sun button in the navbar switches the theme and remembers the choice. Dark colors are in the `.dark` block of `src/index.css`.

### Change colors or fonts
Edit the `@theme` block (light) and the `.dark` block (dark) at the top of `src/index.css` (lavender/purple palette, Inter font).

## 6. Project structure

```
src/
├─ data/         ← your content (edit these)
├─ sections/     ← one file per page section
├─ components/
│  ├─ layout/    Navbar, Footer, Section
│  ├─ ui/        Button, Badge, Editable, Reveal, ImageFrame, Icon
│  └─ cards/     ProjectCard, ProjectModal, AwardCard, TimelineItem
├─ hooks/        scroll-spy
├─ App.jsx, main.jsx, index.css
public/resume/   ← put your resume PDF here
```

## 7. Accessibility and performance notes
- Semantic landmarks, skip link, keyboard-friendly menu and native dialog for project details.
- Animations are disabled for visitors who prefer reduced motion.
- Fonts are self-hosted, images lazy-load, and the project details window is loaded only when opened.
