# Mukesh Kanna K. — Portfolio & Coding Tracker

A responsive personal developer portfolio and browser-based coding progress dashboard built with React, Vite and Tailwind CSS.

## Features

### Portfolio
- Personal introduction, profile photo, contact information and GitHub profile link.
- Technical skills, professional experience, projects, education and certifications.
- Project search, category filters and detail views.
- Resume PDF preview and download.
- Contact form that opens a pre-filled draft in the visitor's email application.

### Coding tracker
- Add, edit, delete and filter DSA problem records.
- Track difficulty, topic, platform, status, date, URL, complexity and notes.
- Log coding sessions and review session history.
- Dashboard statistics, solved-topic percentages, streaks, charts and a 26-week activity heatmap.
- GitHub public profile, recent repositories and limited public-event activity via GitHub's unauthenticated REST API.
- Export and restore tracker data as JSON.

## Technology
React 18, Vite 7, Tailwind CSS 4, Recharts, Lucide React and Simple Icons.

This project is a frontend application. Tracker records are stored in the current browser's `localStorage`; they are not uploaded to a server and do not automatically sync across devices. GitHub data is fetched from the public GitHub API and is subject to its unauthenticated rate limits. GitHub's public events feed is limited and is not the official contribution graph. The contact form opens an email draft; it does not send messages from the website.

## Requirements
Node.js 20.19+ or 22.12+ and npm.

## Run locally

```bash
npm install
npm run dev
```

## Verify and build

```bash
npm test
npm run build
npm run preview
```

The production build is written to `dist/`.

## Personal configuration

- Profile and contact details: `src/config/profile.js`
- Skills: `src/config/skills.js`
- Projects and their completion labels: `src/config/projects.js`
- Profile image: `public/images/mukesh-profile.jpg`
- Resume PDF: `public/resume/resume.pdf`

Only add repository or deployment links to projects after verifying those destinations. Ongoing work is explicitly labelled In Progress or Under Development.

## Deploy

The project includes `netlify.toml` for Netlify deployment. Connect the repository to Netlify and use the default Vite build command `npm run build` with publish directory `dist`.

## Data safety

Use the Backup tab in the Coding Tracker to export a JSON copy of your records periodically. Importing a backup replaces the current browser records after confirmation. Clearing browser site data or switching browsers/devices can remove or hide locally stored records.
