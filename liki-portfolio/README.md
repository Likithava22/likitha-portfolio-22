# Likitha V A | Developer Portfolio

My personal portfolio website: an animated, responsive site that shows my projects, certificates, hackathon achievement and internship availability.

**Live site:** https://likitha-portfolio-22-liki-portfolio.vercel.app/

## About

I'm Likitha (Liki), a B.Tech Information Technology student at Vivekananda College of Engineering (4th semester, graduating 2029). I'm an aspiring full-stack developer looking for a 1 to 3 month internship in frontend, web or software development, onsite, hybrid or remote across India.

## Features

- Dark and light themes with a toggle that remembers your choice
- Sidebar navigation that highlights the current section, with a mobile menu
- Animated avatar that introduces me, with a typed speech bubble and an optional voice
- GSAP animations: loading screen, text reveals, scroll effects and a self-drawing timeline
- Live, interactive demo of the Women's Safety Route Planner embedded in the page
- Project cards with screen recordings and expandable case studies
- Contact form with validation and loading, success and error messages
- Downloadable resume
- Responsive layout for desktop, tablet and mobile, with reduced-motion support

## Projects

| Project | What it is | Links |
| --- | --- | --- |
| **Women's Safety Route Planner** | A hackathon prototype for planning journeys with safety in mind: live map, route comparison, trusted contacts and emergency SOS. Built with Leaflet, OpenStreetMap and OSRM. | Live demo on the site (`projects/women-safety-route-planner.html`) |
| **SkillBridge Nexus** | An academia–industry platform with a 50-question skill assessment, skill-gap analysis and career recommendations. Second Prize at the Auravex Hackathon. | [GitHub](https://github.com/Likithava22/skillbridge-nexus-24-main) |
| **Expense Tracker (SpendWise)** | A personal expense manager with categories, filters, reports, budgets and CSV export. | [GitHub](https://github.com/Likithava22/SpendWise-Expense-Tracker) |

## Built with

HTML, CSS and JavaScript, plus [GSAP](https://gsap.com/) and ScrollTrigger for animation. Fonts: Bricolage Grotesque, Playfair Display, Hanken Grotesk and Caveat (Google Fonts). The route planner demo uses Leaflet.

## Project structure

```
liki-portfolio/
├── index.html
├── css/style.css
├── js/main.js
├── assets/            images, videos, certificates and resume
└── projects/
    └── women-safety-route-planner.html
```

## Run locally

No build step is needed.

1. Download or clone this repository.
2. Open the folder in VS Code and run `index.html` with the **Live Server** extension, or start a server in the folder:
   ```
   python -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser.

An internet connection is needed for fonts, GSAP and the route planner's map.

## Contact form setup

The form in `js/main.js` sends messages to a form service when you set `FORM_ENDPOINT` (for example a free [Formspree](https://formspree.io/) URL). While it is empty, the form opens the visitor's email app with the message filled in.

## Deploy

The site is static. Deploy the repository root on Vercel, Netlify or GitHub Pages, with no framework and no build command. `index.html` must be at the top level of the deployed folder.

## Contact

- Email: likitha3014@gmail.com
- GitHub: [@Likithava22](https://github.com/Likithava22)
- LinkedIn: [likitha2208](https://www.linkedin.com/in/likitha2208)
