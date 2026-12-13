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
- **Contact page** with floating label fields, a magnetic button, validation, an animated success state, and messages stored in MongoDB
- **Location page** with an embedded dark-themed map
- **Soft page transitions** between routes
- **Fixed menu and logo** with a soft fade mask, so page content disappears cleanly under the header
- **Smooth scrolling** across the site using Lenis
- **Responsive design** for mobile, tablet, desktop and ultra-wide screens
- **Reduced motion support** for key animations

## Tech Stack

| Area          | Tools                                    |
| ------------- | ---------------------------------------- |
| Framework     | Next.js (App Router), React, TypeScript  |
| Styling       | Tailwind CSS                             |
| Animation     | GSAP, ScrollTrigger                      |
| Smooth scroll | Lenis                                    |
| Backend       | Next.js API route, MongoDB, Mongoose     |
| Hosting       | Vercel                                   |

## Pages

| Route         | Description                                                     |
| ------------- | --------------------------------------------------------------- |
| `/`           | Splash, hero, About sections and animated footer                |
| `/about-us`   | Partners slider, services, founders, tech skills and leadership |
| `/contact-us` | Contact form with validation and animated feedback              |
| `/location`   | Address card and map                                            |

## Getting Started

**Requirements:** Node.js 20 or newer, npm, and a MongoDB database (see below).

```bash
git clone https://github.com/ELXIV-Systems/Codify-website.git
cd Codify-website
npm install
```

Create your environment file from the template:

```bash
# macOS / Linux
cp .env.example .env.local

# Windows (CMD)
copy .env.example .env.local
```

Set your MongoDB connection string in `.env.local`:

```env
MONGODB_URI=your_mongodb_connection_string
```

Then start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Backend setup

The contact form stores messages in MongoDB. Use your own database:

1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas), or run MongoDB locally (`mongodb://127.0.0.1:27017/codify`).
2. Put the connection string in `.env.local` as `MONGODB_URI`.

The `.env.local` file is never committed. Use `.env.example` as a template.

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
  api/contact/        API route that saves contact messages
components/
  layout/             Header, navigation, page shell and scroll helpers
  sections/           Hero, footer and other page sections
  contact/            Contact form, fields and success message
  location/           Location content settings
  ui/                 Reusable components (section title, magnetic button, background, ...)
lib/
  mongoose.ts         Cached MongoDB connection
models/
  Message.ts          Mongoose model for contact messages
```

## Project Status

The project is complete. The contact form sends messages to the `/api/contact` route, which stores them in MongoDB through Mongoose.

The live Vercel deployment is connected to this repository and updates with every push to `main`. The `MONGODB_URI` variable is set in the Vercel project settings.

## Notes

- Addresses, phone numbers and email addresses in the project are practice values.
- Code is released under the MIT License. Fonts and images are not covered by it and are used for demonstration only.

## Author

Built by **ELXIV Systems**.
