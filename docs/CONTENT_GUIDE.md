# Portfolio Content Management Guide

## Adding a Project

1. Open `src/data/projects.json`.
2. Copy an existing project object.
3. Assign a unique lowercase, hyphen-separated `id`.
4. Add the project `title`, `subtitle`, `category`, `status`, and `description`.
5. Add `technologies` used, `features`, `problem`, `solution`, `challenges`, and `future`.
6. Add a project `image` (recommended WebP in `public/images/projects/`).
7. Add `github` and `demo` links if available.
8. Save the file, run `npm run dev`, and verify the project page.

## Updating Skills

Open `src/data/skills.json` and add a skill under the appropriate category using the existing `{ "name", "icon", "level" }` structure.

## Adding Certifications

Open `src/data/certifications.json` and add verified certificates only. Place certificate images or PDFs in `public/certificates/`. Do not expose private certificate information unnecessarily.

## Updating Education

Open `src/data/education.json` to update semester details, institution names, dates, grades, and coursework.

## Updating Resume

Replace `public/resume.pdf` with the latest approved resume and set `"available": true` in `src/data/contact.json`.

## Image Guidelines

- Use WebP format where practical.
- Use descriptive lowercase-with-hyphens filenames.
- Avoid uploading unnecessarily large images.
- Do not upload confidential or sensitive personal information.

## Before Publishing

Run:

```bash
npm run lint
npm run build
npm run test
```

Review all changes:

```bash
git diff
```

Publish:

```bash
git add .
git commit -m "content: update portfolio"
git push origin main
```
