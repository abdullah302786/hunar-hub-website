# Hunar Hub Website

An online skill development and mentorship platform built for our ICT Project. Hunar Hub helps students learn practical digital skills through beginner-friendly courses, short workshops and mentor guidance.

## Live Website

**https://abdullah302786.github.io/hunar-hub-website/**

## Pages and Features

- `index.html` — Home dashboard with sidebar navigation, welcome panel, stats, featured courses and project team
- `pages/courses.html` — Courses and workshops table page (5 courses, 4 workshops) with registration links that preselect the course
- `pages/register.html` — Student registration form with JavaScript validation (name, email, phone, course), duplicate check and localStorage saving
- `pages/mentors.html` — Mentor cards with roles, bios and course links
- `pages/about.html` — About Hunar Hub: mission, stats, team and what we offer
- `pages/admin.html` — Admin dashboard with login simulation (demo: admin / admin123)
- `admin.html` — Redirect page to `pages/admin.html` (old link)
- Responsive design with a shared external stylesheet and favicon on every page

## Project Folder Structure

- `index.html` — Home page
- `pages/` — Courses, registration, mentors, about and admin pages
- `css/style.css` — Shared external stylesheet for all pages
- `js/register.js` — Registration form validation
- `js/admin.js` — Admin login simulation
- `images/` — Website images
- `favicon.svg` — Site favicon

## Team and Tasks

| Team Member | Role | Tasks |
| --- | --- | --- |
| Ibrahim Abdullah (abdullah302786) | Team Leader | Repository setup (#1), home page and navigation (#2) |
| Arooba Ahmed (aroobaahmed2525) | Developer | Courses and workshops table page (#4), registration form with JS validation (#5), About page and website completion |
| Samar Fatima (samartts397-oss) | Designer & Developer | CSS styling and responsive design (#3), mentors page and GitHub Pages deployment (#6) |

## How to Run Locally

Open `index.html` in a browser, or serve the folder with any static file server. No build step is required.

## Deployment

The website is deployed with GitHub Pages from the `main` branch:
https://abdullah302786.github.io/hunar-hub-website/
