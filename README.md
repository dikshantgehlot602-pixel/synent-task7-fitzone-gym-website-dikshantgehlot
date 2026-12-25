# FitZone – Fitness & Gym Website

FitZone is a responsive, four-page website for a fictional gym, built with HTML5, CSS3 and vanilla JavaScript.

## Internship Details

| Item | Detail |
|---|---|
| Company | Synent Technologies |
| Internship | Web Development Internship |
| Task | Task 7 – Multi-Page Website |
| Project type | Fitness & Gym Website |
| Developer | Dikshant Gehlot |

## Project Objective

To demonstrate multiple interconnected pages with a consistent UI, responsive layouts, working navigation and a good user experience.

## Technologies Used

- HTML5
- CSS3 (custom properties, Grid, Flexbox, media queries)
- Vanilla JavaScript (ES6+)
- Google Fonts (Barlow Condensed, Inter) and Font Awesome, loaded from CDNs
- Photos from [Pexels](https://www.pexels.com/), loaded from their image CDN

No frameworks, build tools or backend.

## Main Features

- Responsive layouts for desktop, tablet and mobile
- Hamburger menu that closes on link click, outside click or the Escape key
- Active page highlighting
- Contact form using HTML5 validation rules, with inline errors and a success message
- Skip link, labelled form fields, visible focus states and reduced-motion support
- Local fallback graphic if a page photo fails to load

## Pages Overview

| Page | File | Contents |
|---|---|---|
| Home | `index.html` | Hero, introduction, featured services, why choose FitZone, CTA |
| About | `about.html` | Introduction, mission and vision, differences, training philosophy |
| Services | `services.html` | Six service cards and a contact CTA |
| Contact | `contact.html` | Demo contact details and inquiry form |

## Folder Structure

```
FitZone/
├── index.html
├── about.html
├── services.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── fallback.svg
│   └── icons/
│       └── favicon.svg
├── README.md
└── .gitignore
```

## Run Locally

1. Download or clone the repository:
   ```bash
   git clone https://github.com/<your-username>/synent-task7-fitzone-gym-website-dikshantgehlot.git
   ```
2. Open `index.html` in a modern browser. No installation is needed.

An internet connection is required for the photos, fonts and icons.

## Testing Checklist

Tick each item after checking it in a browser.

- [ ] All four pages open
- [ ] Header, footer and CTA links work on every page
- [ ] The active page is highlighted
- [ ] Hamburger menu opens and closes on a narrow screen
- [ ] Submitting an empty form shows errors
- [ ] An invalid email such as `name@site` is rejected
- [ ] A valid submission shows the success message
- [ ] Layout works at about 1440px, 1024px, 768px, 375px and 320px
- [ ] No horizontal scrolling
- [ ] All images load
- [ ] No console errors

## Note

FitZone is a fictional business. The email, phone number and address are demo details, and the contact form does not send or store data.

## Developer

**Dikshant Gehlot**, Web Development Intern, Synent Technologies
