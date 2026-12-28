# Ayushman Anupam – Portfolio Website

Live site: https://ayushmanghub.github.io/

This is my personal portfolio website showcasing my work in Data Science, AI Systems, and Quantitative Modeling. It highlights my featured projects, technical skills, resume, and interactive AI portfolio assistant (**ResAgent**).

## Structure

```text
src/
  index.html             # HTML shell
  index.jsx              # React entry point
  App.jsx                # Root layout component
  styles.css             # Global theme and responsive styles
  data/
    siteData.js          # Site config, navigation, bio, skills, and projects
  components/
    Header.jsx           # Fixed top navigation bar
    Home.jsx             # Hero section and resume button
    About.jsx            # About summary and skills list
    Projects.jsx         # Responsive grid of featured projects
    Footer.jsx           # Contact section, ResAgent CTA, and social links
  images/
    socials/             # Email, GitHub, and LinkedIn SVG icons
```

## Scripts

```bash
npm start       # Start Parcel dev server
npm run build   # Build production bundle to dist/
npm run lint    # Run ESLint across src/
npm run format  # Format source files with Prettier
npm run deploy  # Build and publish dist/ to the gh-pages branch
```
