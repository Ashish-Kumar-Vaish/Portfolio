# Portfolio

An editorial portfolio built with React, Vite, and Tailwind CSS. It showcases my skills, experience, and projects. The website is responsive and optimized for mobile devices.

## Live Demo

You can visit the live demo [here](https://Ashish-Kumar-Vaish.github.io/Portfolio/).

## Features

- Minimal index layout with a large, cursor-reactive hero wordmark
- Borderless fixed side navigation on desktop and floating controls on mobile
- Wavy hover text, persistent active-navigation motion, and a blue-gray / cobalt palette
- Ledger-style project list with quiet borders and hover thumbnails
- Full-screen case-study view with gallery, thumbnails, keyboard controls, and focus management
- Full-screen mobile menu with focus trap and scroll lock
- Direct email link and handwritten social links
- Scroll reveals and reduced-motion support

## Customization

Edit `src/data/portfolio.json` to update the site content.

### Hero

- `name`, `title`, `subtitle`
- `location`, `availability`
- `cta`: array of `{ text, link }` links

### About

- `bio`, `focus`
- `experience`: array of `{ role, company, period, description }`
- `education`: array of `{ degree, institution, year }`

### Projects

Each project supports:

- `id`, `title`, `category`, `description`
- `technologies`: array of technology names
- `images`: array of image paths under `public/` (e.g. `projects/example.png`)
- `links.github` and optional `links.live`

### Tech stack

- `tech`: array of `{ name, icon, category }` (plus optional `style`, `notColored`), where `category` is one of `languages`, `frontend`, `backend`, `databases`, `data` or `tools`

### Contact

- `subtitle` (split on `?` for bold + script emphasis), `email`
- `socialLinks`: map of social profiles

## Scripts

```bash
npm install       # install dependencies
npm run dev       # start the local dev server
npm run lint      # lint the project
npm run format    # format with Prettier
npm run format:check # check formatting
npm run build     # create a production build
npm run preview   # preview the production build
npm run deploy    # publish dist to GitHub Pages
```
