# CODiFY

A GSAP-focused front-end portfolio project: a multi-page marketing website for **CODiFY**, a fictional tech academy.

> **Concept project.** CODiFY is a fictional brand. This site was built as a personal portfolio piece to showcase front-end development and GSAP animation skills. It is not a real business, and all names, texts and people shown are placeholders.

**Live demo:** [codify-website.vercel.app](https://codify-website.vercel.app)

![CODiFY home page](./docs/Codify-Screenshot.webp)

## Highlights

- **Animated splash and hero** with a sequenced GSAP timeline and an animated CODiFY wordmark
- **Scroll-driven animations** built with GSAP ScrollTrigger: animated section titles, a pinned word-by-word text reveal, and scrubbed headings
- **Interactive cards** for the founders section with tilt and parallax on hover
- **Leadership section** where team members rotate between big and small slots
- **Services list** that works as a tap to open accordion on mobile
- **Animated footer** with a gradient line, staggered link columns and a giant wordmark
- **Contact page** with floating label fields, a magnetic button, validation and an animated success state
- **Location page** with an embedded dark-themed map
- **Soft page transitions** between routes
- **Fixed menu and logo** with a soft fade mask, so page content disappears cleanly under the header
- **Smooth scrolling** across the site using Lenis
- **Responsive design** for mobile, tablet, desktop and ultra-wide screens
- **Reduced motion support** for key animations

## Tech Stack

| Area          | Tools                                   |
| ------------- | --------------------------------------- |
| Framework     | Next.js (App Router), React, TypeScript |
| Styling       | Tailwind CSS                            |
| Animation     | GSAP, ScrollTrigger                     |
| Smooth scroll | Lenis                                   |
| Hosting       | Vercel                                  |

## Pages

| Route         | Description                                                     |
| ------------- | --------------------------------------------------------------- |
| `/`           | Splash, hero, About sections and animated footer                |
| `/about-us`   | Partners slider, services, founders, tech skills and leadership |
| `/contact-us` | Contact form with validation and animated feedback              |
| `/location`   | Address card and map                                            |

## Getting Started

**Requirements:** Node.js 20 or newer and npm.

```bash
git clone https://github.com/ELXIV-Systems/Codify-website.git
cd Codify-website
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production build

```bash
npm run build
npm start
```

## Project Structure

```text
app/
  page.tsx            Home page
  about-us/           About us page
  contact-us/         Contact page
  location/           Location page
components/
  layout/             Header, navigation, page shell and scroll helpers
  sections/           Hero, footer and other page sections
  contact/            Contact form, fields and success message
  location/           Location content settings
  ui/                 Reusable components (section title, magnetic button, background, ...)
```

## Project Status

The front end is complete. The contact form currently simulates sending a message through a separate `sendMessage` function, so a real backend can be plugged in later without changing the form. The backend is planned as a collaboration through this repository.

The live Vercel deployment is connected to this repository and updates with every push to `main`.

## Notes

- Addresses, phone numbers and email addresses in the project are practice values.
- Code is released under the MIT License. Fonts and images are not covered by it and are used for demonstration only.

## Author

Built by **ELXIV Systems**.
